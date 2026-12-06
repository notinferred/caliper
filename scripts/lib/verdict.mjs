// The verdict rule. See references/verdict-rule.md for the rule in words.
import { resolveExceptions } from './exceptions.mjs';
import { EXIT } from './vocabulary.mjs';

/**
 * rules: [{ id, severity, state, excepted }]. Rules that are n/a or validly excepted do not count.
 * Checked in this order: BLOCK, UNDECIDED, FIX, SHIP.
 */
export function decideVerdict(rules) {
  const counted = rules.filter((rule) => rule.state !== 'n/a' && !rule.excepted);
  const any = (severities, state) => counted.some((rule) => severities.includes(rule.severity) && rule.state === state);
  if (any(['veto'], 'fail')) return 'BLOCK';
  if (any(['veto', 'major'], 'unknown')) return 'UNDECIDED';
  if (any(['major'], 'fail')) return 'FIX';
  return 'SHIP';
}

export function exitCodeForVerdict(verdict) {
  if (verdict === 'SHIP') return EXIT.OK;
  if (verdict === 'FIX' || verdict === 'BLOCK') return EXIT.FAILURES;
  return EXIT.COULD_NOT_RUN;
}

// Pass rate over rules that were decided and count toward the verdict. Reported for trend only.
export function passRate(rules) {
  const decided = rules.filter((rule) => !rule.excepted && (rule.state === 'pass' || rule.state === 'fail'));
  const passed = decided.filter((rule) => rule.state === 'pass').length;
  return { passed, decided: decided.length };
}

export function coverageLine(rules, intentStatus) {
  const checked = rules.filter((rule) => rule.state !== 'unknown');
  const count = (method) => checked.filter((rule) => rule.method === method).length;
  const notApplicable = rules.filter((rule) => rule.state === 'n/a').length;
  const excepted = rules.filter((rule) => rule.excepted).length;
  const unknown = rules.filter((rule) => rule.state === 'unknown');
  const parts = [`${checked.length} of ${rules.length} rules checked (${count('measured')} measured, ${count('judged')} judged)`];
  if (notApplicable) parts.push(`${notApplicable} n/a`);
  if (excepted) parts.push(`${excepted} excepted`);
  parts.push(unknown.length ? `unknown: ${unknown.map((rule) => `${rule.id} (${rule.reason || 'no reason recorded'})`).join('; ')}` : 'none unknown');
  if (intentStatus) parts.push(`intent: ${intentStatus}`);
  return `Coverage: ${parts.join('; ')}.`;
}

/**
 * Recomputes everything a report needs from a saved audit: exceptions, verdict, coverage and pass rate.
 * Nothing stored in the audit's own verdict field is trusted.
 */
export function evaluateAudit(audit) {
  const severityOf = (id) => audit.rules.find((rule) => rule.id === id)?.severity;
  const exceptions = resolveExceptions(audit.exceptions ?? [], { severityOf, target: audit.target, date: audit.date });
  const exceptedIds = new Set(exceptions.filter((entry) => entry.status === 'applied').map((entry) => entry.rule));
  const rules = audit.rules.map((rule) => ({ ...rule, excepted: exceptedIds.has(rule.id) }));
  const verdict = decideVerdict(rules);
  return {
    verdict,
    exitCode: exitCodeForVerdict(verdict),
    coverage: coverageLine(rules, audit.intent?.status),
    passRate: passRate(rules),
    rules,
    exceptions,
  };
}

export function formatPassRate({ passed, decided }) {
  if (decided === 0) return 'Pass rate (trend only): no rules decided.';
  return `Pass rate (trend only): ${passed} of ${decided} decided rules passed (${Math.round((passed / decided) * 100)}%).`;
}
