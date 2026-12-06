import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parseExceptions, resolveExceptions, scopeMatches } from '../scripts/lib/exceptions.mjs';
import { REPO } from './helpers.mjs';

const severities = { 'INF-001': 'major', 'INF-002': 'minor', 'INF-009': 'veto' };
const severityOf = (id) => severities[id];

test('reads the exceptions table and ignores text around it', () => {
  const markdown = `# Exceptions

Some explanation.

| Rule | Scope | Reason | Approved by | Expires |
|---|---|---|---|---|
| INF-001 | http://localhost:3000/map | Map needs two-dimensional scrolling \\| for now | Owner | 2027-03-31 |
| INF-002 | * | Legacy page | Owner | 2027-01-01 |

Text after the table.
`;
  const { entries, problems } = parseExceptions(markdown);
  assert.deepEqual(problems, []);
  assert.equal(entries.length, 2);
  assert.deepEqual(entries[0], { rule: 'INF-001', scope: 'http://localhost:3000/map', reason: 'Map needs two-dimensional scrolling | for now', approvedBy: 'Owner', expires: '2027-03-31', line: 7 });
});

test('the template parses to no exceptions', () => {
  const template = readFileSync(path.join(REPO, 'templates', 'design', 'exceptions.md'), 'utf8');
  assert.deepEqual(parseExceptions(template), { entries: [], problems: [] });
});

test('a row with the wrong number of cells is reported', () => {
  const { problems } = parseExceptions('| Rule | Scope | Reason | Approved by | Expires |\n|---|---|---|---|---|\n| INF-001 | * | reason |\n');
  assert.match(problems.join(), /expected 5 cells/);
});

test('invalid exceptions are rejected with the reason', () => {
  const resolved = resolveExceptions([
    { rule: 'INF-009', scope: '*', reason: 'r', approvedBy: 'Owner', expires: '2027-01-01' },
    { rule: 'INF-404', scope: '*', reason: 'r', approvedBy: 'Owner', expires: '2027-01-01' },
    { rule: 'INF-001', scope: '*', reason: '', approvedBy: '', expires: '31/01/2027' },
  ], { severityOf, target: 'x', date: '2026-12-06' });
  assert.deepEqual(resolved.map((entry) => entry.status), ['rejected', 'rejected', 'rejected']);
  assert.match(resolved[0].problems.join(), /veto/);
  assert.match(resolved[1].problems.join(), /no rule INF-404/);
  assert.match(resolved[2].problems.join(), /reason is empty.*approved by is empty.*YYYY-MM-DD/);
});

test('scope matches the target exactly or by * wildcard', () => {
  assert.ok(scopeMatches('*', 'anything'));
  assert.ok(scopeMatches('http://localhost:3000/admin/*', 'http://localhost:3000/admin/users'));
  assert.ok(!scopeMatches('http://localhost:3000/admin/*', 'http://localhost:3000/settings'));
  assert.ok(scopeMatches('pages/index.html', 'pages/index.html'));
  assert.ok(!scopeMatches('pages/index.html', 'pages/index.htm'));
  assert.ok(!scopeMatches('a.b', 'aXb'), 'dots are literal');
});
