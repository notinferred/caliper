#!/usr/bin/env node
// Assembles a gate's audit from the measuring runner's output and the model's judged findings, then saves and reports it.
import { parseArgs } from 'node:util';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { CATALOG_DIR, loadBenchmarks, findGate, rulesForGate, catalogVersion } from './lib/catalog.mjs';
import { decideRules, renderReport, slugForTarget, AUDIT_FORMAT } from './lib/audit.mjs';
import { parseExceptions } from './lib/exceptions.mjs';
import { resolveDesignDir, readIntent } from './lib/project.mjs';
import { evaluateAudit, formatPassRate } from './lib/verdict.mjs';
import { EXIT, isValidIsoDate } from './lib/vocabulary.mjs';
import { normaliseTarget, isUrl } from './measure/target.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/audit.mjs --gate <name> --project <dir> [--target <t>] [--measured <file>] [--judged <file>] [--date YYYY-MM-DD]

Builds one audit for a gate and writes <design folder>/audits/<gate>/<date>-<slug>.json and .md in the project.

  --gate <name>      A gate from catalog/gates.json, such as interface-audit
  --project <dir>    The project root; its design folder is design/ unless caliper.json names another
  --target <t>       What was audited (URL or path). Defaults to the target in the measured findings
  --measured <file>  Findings JSON from scripts/measure/run.mjs. Without it, measured rules are unknown
  --judged <file>    Judged findings JSON: { "findings": [{ "rule", "state", "evidence", "inspected", "reason" }] }
  --date <date>      The audit date, which also decides whether an exception has expired. Defaults to today
  --dry-run          Validate and print the result without writing anything, to catch rejected findings first
  --help             Show this help

Exit codes: 0 SHIP; 1 FIX or BLOCK; 2 UNDECIDED, or the audit could not be built (the message says why).`;

function readJsonFile(file, label) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${label} ${file} could not be read: ${error.message}`);
  }
}

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

// Never overwrite an earlier audit: a second audit on the same day gets a numbered name.
function freeBaseName(folder, base) {
  let name = base;
  for (let counter = 2; existsSync(path.join(folder, `${name}.json`)); counter += 1) name = `${base}-${counter}`;
  return name;
}

export function buildAudit({ gateName, projectRoot, target, measuredFile, judgedFile, date, catalogDir = CATALOG_DIR }) {
  const { rules: catalogRules, problems } = loadBenchmarks(catalogDir);
  if (problems.length) throw new Error(`catalog problems:\n${problems.join('\n')}`);
  const gate = findGate(gateName, catalogDir);
  if (!gate) throw new Error(`no gate named ${gateName} in catalog/gates.json`);
  const rules = rulesForGate(gate, catalogRules);
  if (!rules.length) throw new Error(`gate ${gateName} has no rules yet, so it cannot give a verdict`);

  const measured = measuredFile ? readJsonFile(measuredFile, 'measured findings') : null;
  if (measured && measured.format !== 'caliper-measure/1') throw new Error(`${measuredFile} is not output of scripts/measure/run.mjs`);
  const auditTarget = target ?? measured?.target;
  if (!auditTarget) throw new Error('--target is required when no measured findings are given');
  if (measured && measured.resolvedTarget !== normaliseTarget(auditTarget)) {
    throw new Error(`the measured findings are for ${measured.resolvedTarget}, not ${normaliseTarget(auditTarget)}`);
  }
  const judged = judgedFile ? readJsonFile(judgedFile, 'judged findings') : null;
  if (judged && !Array.isArray(judged.findings)) throw new Error(`${judgedFile} must hold { "findings": [ ... ] }`);

  const designDir = resolveDesignDir(projectRoot);
  const decided = decideRules({ rules, measured, judged, projectRoot });
  const exceptionsPath = path.join(designDir.absolute, 'exceptions.md');
  const parsedExceptions = existsSync(exceptionsPath) ? parseExceptions(readFileSync(exceptionsPath, 'utf8')) : { entries: [], problems: [] };
  const warnings = [...decided.warnings, ...parsedExceptions.problems.map((problem) => `exceptions.md ${problem}`)];
  if (measured?.problems?.length) warnings.push(...measured.problems.map((problem) => `measuring runner could not run: ${problem}`));

  const displayTarget = isUrl(auditTarget) ? auditTarget : path.relative(projectRoot, path.resolve(auditTarget)).split(path.sep).join('/');
  const audit = {
    format: AUDIT_FORMAT,
    gate: gate.name,
    target: displayTarget,
    date,
    createdAt: new Date().toISOString(),
    catalog: catalogVersion(catalogDir),
    intent: readIntent(designDir.absolute, projectRoot),
    measurement: measured ? { exitCode: measured.exitCode, measuredAt: measured.measuredAt, tools: measured.tools, problems: measured.problems } : null,
    exceptions: parsedExceptions.entries.map(({ rule, scope, reason, approvedBy, expires }) => ({ rule, scope, reason, approvedBy, expires })),
    rules: decided.rules,
    warnings,
  };
  const result = evaluateAudit(audit);
  audit.verdict = result.verdict;
  return { audit, result, designDir };
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        gate: { type: 'string' }, project: { type: 'string' }, target: { type: 'string' }, measured: { type: 'string' },
        judged: { type: 'string' }, date: { type: 'string' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean' },
      },
    }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  if (!values.gate || !values.project) {
    console.error(`--gate and --project are required.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  const date = values.date ?? today();
  if (!isValidIsoDate(date)) {
    console.error('--date must be written YYYY-MM-DD');
    return EXIT.COULD_NOT_RUN;
  }

  let built;
  try {
    built = buildAudit({
      gateName: values.gate, projectRoot: path.resolve(values.project), target: values.target,
      measuredFile: values.measured, judgedFile: values.judged, date,
    });
  } catch (error) {
    console.error(`Could not build the audit: ${error.message}`);
    return EXIT.COULD_NOT_RUN;
  }
  const { audit, result, designDir } = built;
  if (values['dry-run']) {
    console.log(`Verdict: ${result.verdict}`);
    console.log(result.coverage);
    for (const warning of audit.warnings) console.log(`Warning: ${warning}`);
    console.log('Dry run: nothing written.');
    return result.exitCode;
  }
  const folder = path.join(designDir.absolute, 'audits', audit.gate);
  mkdirSync(folder, { recursive: true });
  const baseName = freeBaseName(folder, `${date}-${slugForTarget(audit.target)}`);
  const jsonPath = path.join(folder, `${baseName}.json`);
  const reportPath = path.join(folder, `${baseName}.md`);
  writeFileSync(jsonPath, `${JSON.stringify(audit, null, 2)}\n`);
  writeFileSync(reportPath, renderReport(audit));

  console.log(`Verdict: ${result.verdict}`);
  console.log(result.coverage);
  console.log(formatPassRate(result.passRate));
  for (const warning of audit.warnings) console.log(`Warning: ${warning}`);
  console.log(`Audit: ${jsonPath}`);
  console.log(`Report: ${reportPath}`);
  return result.exitCode;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
