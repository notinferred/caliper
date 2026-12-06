// Assembles an audit from measured and judged findings, and renders its readable report.
import path from 'node:path';
import { validateFinding } from './evidence.mjs';
import { evaluateAudit, formatPassRate } from './verdict.mjs';
import { STATES, SEVERITIES, METHODS } from './vocabulary.mjs';

export const AUDIT_FORMAT = 'caliper-audit/1';

const firstLine = (problems) => problems.join('; ');

/**
 * Decides every rule of a gate. Measured rules take their state only from the measuring runner's output;
 * judged rules only from the judged findings. Invalid or missing findings leave a rule unknown.
 * Returns { rules, warnings }.
 */
export function decideRules({ rules, measured, judged, projectRoot }) {
  const warnings = [];
  const measuredById = new Map((measured?.findings ?? []).map((finding) => [finding.rule, finding]));
  const judgedById = new Map();
  for (const finding of judged?.findings ?? []) {
    const rule = rules.find((candidate) => candidate.id === finding?.rule);
    if (!rule) warnings.push(`judged finding for ${finding?.rule ?? '(no rule id)'} ignored: not a rule of this gate`);
    else if (rule.method === 'measured') warnings.push(`judged finding for ${rule.id} ignored: measured rules take their state only from the measuring runner`);
    else if (judgedById.has(rule.id)) warnings.push(`second judged finding for ${rule.id} ignored`);
    else judgedById.set(rule.id, finding);
  }

  const decided = rules.map((rule) => {
    const base = { id: rule.id, statement: rule.statement, severity: rule.severity, method: rule.method, quality: rule.quality };
    const finding = rule.method === 'measured' ? measuredById.get(rule.id) : judgedById.get(rule.id);
    if (!finding) {
      let reason = 'not judged';
      if (rule.method === 'measured') reason = measured ? 'missing from the measuring output' : 'measuring runner output not supplied';
      return { ...base, state: 'unknown', reason, evidence: [] };
    }
    const problems = validateFinding(finding, rule, { projectRoot, method: rule.method });
    if (problems.length) {
      return { ...base, state: 'unknown', reason: `${rule.method} finding rejected: ${firstLine(problems)}`, evidence: finding.evidence ?? [], rejected: { state: finding.state, problems } };
    }
    const entry = { ...base, state: finding.state, reason: finding.reason ?? null, evidence: finding.evidence ?? [] };
    if (rule.method === 'measured') Object.assign(entry, { check: finding.check, values: finding.values ?? {} });
    if (finding.inspected) entry.inspected = finding.inspected;
    return entry;
  });
  return { rules: decided, warnings };
}

// Problems with a saved audit's shape that stop its verdict from being recomputed.
export function auditShapeProblems(audit) {
  const problems = [];
  if (audit?.format !== AUDIT_FORMAT) problems.push(`format must be "${AUDIT_FORMAT}"`);
  if (typeof audit?.target !== 'string' || typeof audit?.date !== 'string') problems.push('target and date are required');
  if (!Array.isArray(audit?.rules) || audit.rules.length === 0) problems.push('rules must be a non-empty list');
  else {
    for (const rule of audit.rules) {
      if (!SEVERITIES.includes(rule?.severity) || !STATES.includes(rule?.state) || !METHODS.includes(rule?.method) || typeof rule?.id !== 'string') {
        problems.push(`rule ${rule?.id ?? '(no id)'} needs id, severity, method and state`);
      }
    }
  }
  if (audit && 'exceptions' in audit && !Array.isArray(audit.exceptions)) problems.push('exceptions must be a list');
  return problems;
}

export function slugForTarget(target) {
  let base = target;
  if (/^[a-z]+:\/\//i.test(target)) {
    const url = new URL(target);
    base = url.protocol === 'file:' ? path.basename(url.pathname) : `${url.hostname}${url.pathname}`;
  } else {
    base = path.basename(target);
  }
  base = base.replace(/\.[a-z0-9]+$/i, '');
  const slug = base.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
  return slug || 'page';
}

export function describePointer(pointer) {
  switch (pointer.kind) {
    case 'file': return pointer.absent === true ? `\`${pointer.path}\` (absent)` : `\`${pointer.path}:${pointer.line}\``;
    case 'selector': return `\`${pointer.selector}\` on ${pointer.url}`;
    case 'measurement': {
      const where = pointer.selector ? `\`${pointer.selector}\`` : `\`${pointer.path}:${pointer.line}\``;
      return `${pointer.value} (threshold ${pointer.threshold}) at ${where}`;
    }
    case 'screenshot': {
      const region = typeof pointer.region === 'string' ? pointer.region : `x ${pointer.region.x}, y ${pointer.region.y}, ${pointer.region.width}×${pointer.region.height}`;
      return `screenshot \`${pointer.path}\`, ${region}`;
    }
    default: return JSON.stringify(pointer);
  }
}

const escapeCell = (text) => String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

function ruleLines(rule) {
  const label = rule.excepted ? `${rule.state}, excepted` : rule.state;
  const lines = [`- **${rule.id}** ${label} (${rule.severity}): ${rule.statement}`];
  if (rule.state === 'unknown' || rule.state === 'n/a') lines.push(`  - Why: ${rule.reason ?? 'no reason recorded'}`);
  if (rule.inspected) lines.push(`  - Inspected: ${rule.inspected}`);
  for (const pointer of rule.evidence ?? []) lines.push(`  - Evidence: ${describePointer(pointer)}${pointer.note ? `; ${pointer.note}` : ''}`);
  return lines;
}

export function renderReport(audit) {
  const result = evaluateAudit(audit);
  const lines = [
    `# ${audit.gate}: ${audit.target}`,
    '',
    `**Verdict: ${result.verdict}**`,
    '',
    result.coverage,
    '',
    formatPassRate(result.passRate),
    '',
    `Date ${audit.date} · catalog ${audit.catalog?.plugin ?? '?'} (${audit.catalog?.hash ?? '?'}) · intent: ${audit.intent?.status ?? 'not recorded'}`,
    '',
    'Generated from the audit JSON beside it; caliper\'s `scripts/verdict.mjs` recomputes the verdict from that file.',
  ];
  for (const method of ['measured', 'judged']) {
    const rules = result.rules.filter((rule) => rule.method === method);
    if (!rules.length) continue;
    lines.push('', `## ${method === 'measured' ? 'Measured' : 'Judged'}`, '');
    const order = { fail: 0, unknown: 1, pass: 2, 'n/a': 3 };
    for (const rule of [...rules].sort((a, b) => order[a.state] - order[b.state] || a.id.localeCompare(b.id))) lines.push(...ruleLines(rule));
  }
  if (result.exceptions.length) {
    lines.push('', '## Exceptions', '', '| Rule | Scope | Expires | Status | Reason |', '|---|---|---|---|---|');
    for (const entry of result.exceptions) {
      const status = entry.problems ? `${entry.status}: ${entry.problems.join('; ')}` : entry.status;
      lines.push(`| ${escapeCell(entry.rule)} | ${escapeCell(entry.scope)} | ${escapeCell(entry.expires)} | ${escapeCell(status)} | ${escapeCell(entry.reason)} |`);
    }
  }
  if (audit.intent?.files?.length) {
    lines.push('', '## Intent files read', '');
    for (const file of audit.intent.files) lines.push(`- \`${file.path}\`: ${file.state === 'missing' ? 'missing' : `${file.state}, ${file.version}, modified ${file.modified}`}`);
  }
  if (audit.warnings?.length) {
    lines.push('', '## Warnings', '');
    for (const warning of audit.warnings) lines.push(`- ${warning}`);
  }
  return `${lines.join('\n')}\n`;
}
