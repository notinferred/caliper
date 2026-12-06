import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { decideVerdict, evaluateAudit, coverageLine, passRate } from '../scripts/lib/verdict.mjs';
import { auditWith, runScript, tempFolder } from './helpers.mjs';

const rule = (id, severity, state, excepted = false) => ({ id, severity, state, excepted });

test('golden cases: each branch of the verdict rule', () => {
  const cases = [
    { name: 'all pass', rules: [rule('A', 'veto', 'pass'), rule('B', 'major', 'pass'), rule('C', 'minor', 'pass')], verdict: 'SHIP' },
    { name: 'only a minor fails', rules: [rule('A', 'veto', 'pass'), rule('B', 'major', 'pass'), rule('C', 'minor', 'fail')], verdict: 'SHIP' },
    { name: 'a minor is unknown', rules: [rule('A', 'major', 'pass'), rule('C', 'minor', 'unknown')], verdict: 'SHIP' },
    { name: 'a major fails', rules: [rule('A', 'veto', 'pass'), rule('B', 'major', 'fail')], verdict: 'FIX' },
    { name: 'a veto fails', rules: [rule('A', 'veto', 'fail'), rule('B', 'major', 'pass')], verdict: 'BLOCK' },
    { name: 'a major is unknown', rules: [rule('A', 'veto', 'pass'), rule('B', 'major', 'unknown')], verdict: 'UNDECIDED' },
    { name: 'a veto is unknown', rules: [rule('A', 'veto', 'unknown'), rule('B', 'major', 'pass')], verdict: 'UNDECIDED' },
    { name: 'no rules apply', rules: [rule('A', 'major', 'n/a')], verdict: 'SHIP' },
  ];
  for (const { name, rules, verdict } of cases) assert.equal(decideVerdict(rules), verdict, name);
});

test('precedence: BLOCK beats UNDECIDED, UNDECIDED beats FIX', () => {
  assert.equal(decideVerdict([rule('A', 'veto', 'fail'), rule('B', 'major', 'unknown'), rule('C', 'major', 'fail')]), 'BLOCK');
  assert.equal(decideVerdict([rule('A', 'veto', 'unknown'), rule('C', 'major', 'fail')]), 'UNDECIDED');
  assert.equal(decideVerdict([rule('B', 'major', 'unknown'), rule('C', 'major', 'fail')]), 'UNDECIDED');
});

test('n/a and excepted rules do not count', () => {
  assert.equal(decideVerdict([rule('A', 'veto', 'n/a'), rule('B', 'major', 'pass')]), 'SHIP');
  assert.equal(decideVerdict([rule('B', 'major', 'fail', true), rule('C', 'major', 'pass')]), 'SHIP');
  assert.equal(decideVerdict([rule('B', 'major', 'unknown', true)]), 'SHIP');
});

const exception = (ruleId, overrides = {}) => ({ rule: ruleId, scope: '*', reason: 'Accepted for now', approvedBy: 'Owner', expires: '2027-01-31', ...overrides });

test('a valid exception removes a major failure from the verdict but keeps it reported', () => {
  const audit = auditWith([['INF-001', 'major', 'fail'], ['INF-002', 'major', 'pass']], { exceptions: [exception('INF-001')] });
  const result = evaluateAudit(audit);
  assert.equal(result.verdict, 'SHIP');
  const excepted = result.rules.find((entry) => entry.id === 'INF-001');
  assert.equal(excepted.state, 'fail');
  assert.equal(excepted.excepted, true);
  assert.equal(result.exceptions[0].status, 'applied');
  assert.match(result.coverage, /1 excepted/);
});

test('an expired exception does not apply; the audit date decides, not today', () => {
  const audit = auditWith([['INF-001', 'major', 'fail']], { exceptions: [exception('INF-001', { expires: '2026-12-05' })] });
  const result = evaluateAudit(audit);
  assert.equal(result.verdict, 'FIX');
  assert.equal(result.exceptions[0].status, 'expired');
  assert.equal(evaluateAudit({ ...audit, date: '2026-12-05' }).verdict, 'SHIP', 'still valid on its expiry date');
});

test('an exception on a veto rule is rejected', () => {
  const audit = auditWith([['INF-009', 'veto', 'fail']], { exceptions: [exception('INF-009')] });
  const result = evaluateAudit(audit);
  assert.equal(result.verdict, 'BLOCK');
  assert.equal(result.exceptions[0].status, 'rejected');
  assert.match(result.exceptions[0].problems.join(), /veto/);
});

test('an exception outside its scope does not apply', () => {
  const audit = auditWith([['INF-001', 'major', 'fail']], { exceptions: [exception('INF-001', { scope: 'http://localhost:3000/admin/*' })] });
  const result = evaluateAudit(audit);
  assert.equal(result.verdict, 'FIX');
  assert.equal(result.exceptions[0].status, 'out of scope');
  assert.equal(evaluateAudit({ ...audit, target: 'http://localhost:3000/admin/users' }).verdict, 'SHIP');
});

test('coverage line names unknown rules and their reasons; pass rate leaves out excepted and undecided rules', () => {
  const rules = [
    { id: 'INF-001', method: 'measured', state: 'pass' },
    { id: 'INF-002', method: 'measured', state: 'unknown', reason: 'browser not installed' },
    { id: 'INF-003', method: 'judged', state: 'fail' },
    { id: 'INF-004', method: 'judged', state: 'n/a' },
    { id: 'INF-005', method: 'judged', state: 'fail', excepted: true },
  ];
  assert.equal(
    coverageLine(rules, 'no intent on file'),
    'Coverage: 4 of 5 rules checked (1 measured, 3 judged); 1 n/a; 1 excepted; unknown: INF-002 (browser not installed); intent: no intent on file.',
  );
  assert.deepEqual(passRate(rules), { passed: 1, decided: 2 });
});

test('verdict.mjs recomputes from the file and exits 0, 1 or 2 by verdict', (t) => {
  const folder = tempFolder(t);
  const cases = [
    { rules: [['INF-001', 'major', 'pass']], verdict: 'SHIP', status: 0 },
    { rules: [['INF-001', 'major', 'fail']], verdict: 'FIX', status: 1 },
    { rules: [['INF-001', 'veto', 'fail']], verdict: 'BLOCK', status: 1 },
    { rules: [['INF-001', 'major', 'unknown']], verdict: 'UNDECIDED', status: 2 },
  ];
  for (const { rules, verdict, status } of cases) {
    const file = path.join(folder, `${verdict}.json`);
    writeFileSync(file, JSON.stringify(auditWith(rules, { verdict: 'SHIP' })));
    const run = runScript('scripts/verdict.mjs', [file, '--json']);
    assert.equal(run.status, status, verdict);
    const output = JSON.parse(run.stdout);
    assert.equal(output.verdict, verdict);
    if (verdict !== 'SHIP') assert.match(output.notes.join(), /records SHIP/);
  }
});

test('verdict.mjs exits 2 on an unreadable or malformed file', (t) => {
  const folder = tempFolder(t);
  assert.equal(runScript('scripts/verdict.mjs', [path.join(folder, 'missing.json')]).status, 2);
  const broken = path.join(folder, 'broken.json');
  writeFileSync(broken, '{ not json');
  assert.equal(runScript('scripts/verdict.mjs', [broken]).status, 2);
  const shapeless = path.join(folder, 'shapeless.json');
  writeFileSync(shapeless, JSON.stringify({ format: 'caliper-audit/1', rules: [] }));
  assert.equal(runScript('scripts/verdict.mjs', [shapeless]).status, 2);
});
