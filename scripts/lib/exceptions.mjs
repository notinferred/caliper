// Parses exceptions.md and decides which exceptions apply to an audit.
import { RULE_ID, isValidIsoDate } from './vocabulary.mjs';

const COLUMNS = ['rule', 'scope', 'reason', 'approved by', 'expires'];

function splitRow(line) {
  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/);
  return cells.map((cell) => cell.trim().replace(/\\\|/g, '|'));
}

const isSeparatorRow = (cells) => cells.every((cell) => /^:?-{3,}:?$/.test(cell));

/**
 * Reads the exceptions table from the Markdown text of exceptions.md.
 * Returns { entries: [{ rule, scope, reason, approvedBy, expires, line }], problems }.
 */
export function parseExceptions(markdown) {
  const lines = markdown.split('\n');
  const entries = [];
  const problems = [];
  const headerIndex = lines.findIndex((line) => {
    if (!line.trim().startsWith('|')) return false;
    const cells = splitRow(line).map((cell) => cell.toLowerCase());
    return cells.length === COLUMNS.length && cells.every((cell, index) => cell === COLUMNS[index]);
  });
  if (headerIndex === -1) return { entries, problems };

  for (let index = headerIndex + 1; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim().startsWith('|')) break;
    const cells = splitRow(line);
    if (isSeparatorRow(cells)) continue;
    const lineNumber = index + 1;
    if (cells.length !== COLUMNS.length) {
      problems.push(`line ${lineNumber}: expected ${COLUMNS.length} cells, found ${cells.length}`);
      continue;
    }
    const [rule, scope, reason, approvedBy, expires] = cells;
    entries.push({ rule, scope, reason, approvedBy, expires, line: lineNumber });
  }
  return { entries, problems };
}

// Problems that make an exception invalid whatever the audit: a bad field, an unknown rule, or a veto rule.
export function exceptionProblems(entry, severityOf) {
  const problems = [];
  if (!RULE_ID.test(entry.rule)) problems.push('rule must be a rule id such as INF-002');
  else if (!severityOf(entry.rule)) problems.push(`no rule ${entry.rule} in this audit's catalog`);
  else if (severityOf(entry.rule) === 'veto') problems.push(`${entry.rule} is a veto rule, and veto rules cannot be excepted`);
  if (!entry.scope) problems.push('scope is empty (use * for every target)');
  if (!entry.reason) problems.push('reason is empty');
  if (!entry.approvedBy) problems.push('approved by is empty');
  if (!isValidIsoDate(entry.expires)) problems.push('expires must be a date written YYYY-MM-DD');
  return problems;
}

function globToRegExp(glob) {
  const escaped = glob.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*');
  return new RegExp(`^${escaped}$`);
}

export function scopeMatches(scope, target) {
  return scope === '*' || globToRegExp(scope).test(target);
}

/**
 * Decides each exception's status for one audit: applied, expired, out of scope, or rejected.
 * The audit date, not today's date, decides expiry, so a saved audit always recomputes the same way.
 */
export function resolveExceptions(entries, { severityOf, target, date }) {
  return entries.map((entry) => {
    const problems = exceptionProblems(entry, severityOf);
    if (problems.length) return { ...entry, status: 'rejected', problems };
    if (entry.expires < date) return { ...entry, status: 'expired' };
    if (!scopeMatches(entry.scope, target)) return { ...entry, status: 'out of scope' };
    return { ...entry, status: 'applied' };
  });
}
