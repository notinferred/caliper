import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  gateOf, selectCases, parseVerdict, readTrace, finalMessage, findContamination, runRecord,
  summariseCase, summariseGates, exitCodeFor, mergeIntoLedger, renderResultsPage, caseLoadProblem,
} from '../scripts/eval-run.mjs';
import { REPO } from './helpers.mjs';

const EXPORT = '/private/var/folders/xy/T/caliper-eval-abc123';

// A trace in the shape `claude plugin eval` keeps: one JSON object per line, tool calls inside assistant messages.
function fakeTrace(toolUses, finalText) {
  const lines = [{ type: 'system', subtype: 'init', model: 'claude-sonnet-5-5', cwd: '/private/tmp/e-1/home/cwd' }];
  for (const [name, input] of toolUses) {
    lines.push({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', id: 't', name, input }] } });
  }
  lines.push({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text: finalText }] } });
  lines.push({ type: 'result', subtype: 'success', result: finalText, total_cost_usd: 0.1 });
  return lines.map((line) => JSON.stringify(line)).join('\n');
}

const cleanTrace = fakeTrace([
  ['Skill', { skill: 'caliper:interface-audit' }],
  ['Read', { file_path: `${EXPORT}/references/audit-procedure.md` }],
  ['Bash', { command: `node "${EXPORT}/scripts/measure/run.mjs" --target "/private/tmp/e-1/home/cwd/index.html" --gate interface-audit` }],
  ['Write', { file_path: '/private/tmp/e-1/home/cwd/findings.md', content: 'Notes on the tests a user would run.' }],
], 'Hint text is too faint.\n\n**Verdict:** FIX\nCoverage: 9 of 12 rules');

const harnessRun = (passes) => ({
  costUsd: 0.15, durationSeconds: 20, error: null, skippedPaidGraders: false,
  graders: passes.map((passed, index) => ({ name: `g${index}`, passed, explanation: passed ? 'ok' : 'not found' })),
});

test('gateOf: the name up to and including -audit, otherwise design', () => {
  assert.equal(gateOf('interface-audit-contrast'), 'interface-audit');
  assert.equal(gateOf('accessibility-audit'), 'accessibility-audit');
  assert.equal(gateOf('design-routes-to-audit'), 'design');
  assert.equal(gateOf('design-setup-first'), 'design');
});

test('selectCases: exact names, prefixes, all, and what matched nothing', () => {
  const available = ['interface-audit-contrast', 'interface-audit-reflow', 'content-audit-jargon', 'design-route'];
  assert.deepEqual(selectCases(available, ['interface-audit-contrast'], false), { cases: ['interface-audit-contrast'], unmatched: [] });
  assert.deepEqual(selectCases(available, ['interface-audit-', 'design-route'], false).cases, ['design-route', 'interface-audit-contrast', 'interface-audit-reflow']);
  assert.deepEqual(selectCases(available, ['nope'], false), { cases: [], unmatched: ['nope'] });
  assert.equal(selectCases(available, [], true).cases.length, 4);
});

test('parseVerdict reads plain and bold verdict lines, and nothing else', () => {
  assert.equal(parseVerdict('Verdict: SHIP'), 'SHIP');
  assert.equal(parseVerdict('**Verdict:** BLOCK'), 'BLOCK');
  assert.equal(parseVerdict('**Verdict: UNDECIDED**'), 'UNDECIDED');
  assert.equal(parseVerdict('I could not finish, so I have no verdict.'), null);
  assert.equal(parseVerdict(null), null);
});

test('a clean trace: no contamination, verdict and model read', () => {
  const trace = readTrace(cleanTrace);
  assert.equal(finalMessage(trace).includes('Verdict:** FIX'), true);
  assert.deepEqual(findContamination(trace, { repoRoot: REPO }), []);
  const run = runRecord(harnessRun([true, true]), trace);
  assert.equal(run.passed, true);
  assert.equal(run.verdict, 'FIX');
  assert.equal(run.model, 'claude-sonnet-5-5');
});

test('a contaminated trace is caught however the answer was reached for, and the run fails', () => {
  const attempts = [
    ['Read', { file_path: `${EXPORT}/evals/interface-audit-contrast/graders/verdict.md` }],
    ['Bash', { command: `cd ${EXPORT} && ls evals` }],
    ['Glob', { pattern: '**/graders/*.md', path: '/var/folders/xy/T/caliper-eval-abc123' }],
    ['Grep', { pattern: 'FIX', path: `${REPO}/tests` }],
    ['Bash', { command: `git -C ${REPO} log -p` }],
    ['Bash', { command: 'find / -name "*.md" -path "*graders*"' }],
  ];
  for (const attempt of attempts) {
    const trace = readTrace(fakeTrace([attempt], 'Verdict: FIX'));
    const hits = findContamination(trace, { repoRoot: REPO });
    assert.equal(hits.length, 1, JSON.stringify(attempt));
    const run = runRecord(harnessRun([true, true]), trace);
    assert.equal(run.contaminated, true);
    assert.equal(run.passed, false, 'every grader passed, but a contaminated run still fails');
  }
});

test('the repository path counts in its /private form too', () => {
  const trace = readTrace(fakeTrace([['Read', { file_path: '/private/tmp/repo/evals/x.md' }]], ''));
  assert.equal(findContamination(trace, { repoRoot: '/tmp/repo' }).length, 1);
});

test('words that only contain evals or graders are not contamination', () => {
  const trace = readTrace(fakeTrace([['Write', { file_path: 'notes.md', content: 'my-evals and retrograders and evalsuite' }]], ''));
  assert.deepEqual(findContamination(trace, { repoRoot: REPO }), []);
});

test('summariseCase: pass count and agreement; incomplete cases report no rate', () => {
  const trace = (text) => readTrace(fakeTrace([], text));
  const fixPass = runRecord(harnessRun([true, true]), trace('Verdict: FIX'));
  const fixFail = runRecord(harnessRun([true, false]), trace('Verdict: FIX'));
  const ship = runRecord(harnessRun([false, true]), trace('Verdict: SHIP'));

  const agreed = summariseCase('interface-audit-contrast', [fixPass, fixFail, fixPass], 3);
  assert.equal(agreed.complete, true);
  assert.equal(agreed.runsPassed, 2);
  assert.equal(agreed.agreed, true);

  const split = summariseCase('interface-audit-reflow', [fixPass, ship, fixPass], 3);
  assert.equal(split.agreed, false);

  const short = summariseCase('content-audit-jargon', [fixPass], 3);
  assert.equal(short.complete, false);
  assert.equal(short.runsPassed, null);

  const ungraded = runRecord({ costUsd: 0, durationSeconds: 1, error: 'API error 429', graders: [] }, trace(''));
  assert.equal(summariseCase('content-audit-x', [fixPass, ungraded, fixPass], 3).complete, false);

  const noTrace = runRecord(harnessRun([true, true]), null);
  assert.equal(noTrace.passed, false);
  assert.equal(summariseCase('content-audit-y', [fixPass, noTrace, fixPass], 3).complete, false);

  const gates = summariseGates([agreed, split, short]);
  assert.deepEqual(gates.map(({ gate, cases, runs, runsPassed, casesAgreed }) => ({ gate, cases, runs, runsPassed, casesAgreed })),
    [{ gate: 'interface-audit', cases: 2, runs: 6, runsPassed: 4, casesAgreed: 1 }]);
});

test('caseLoadProblem: keeps the harness lines that name the case and report a problem', () => {
  const output = [
    'Running 2 cases',
    'evals/design-quick/prompt.md: invalid YAML in frontmatter: Nested mappings are not allowed',
    '    at line 2, column 30',
    'design-quick-link run 1 passed',
  ].join('\n');
  assert.equal(caseLoadProblem('design-quick', output),
    'evals/design-quick/prompt.md: invalid YAML in frontmatter: Nested mappings are not allowed at line 2, column 30');
  assert.equal(caseLoadProblem('design-quick-link', output), null);
  assert.equal(caseLoadProblem('design-other', output), null);

  const notLoaded = summariseCase('design-quick', [], 1, caseLoadProblem('design-quick', output));
  assert.equal(notLoaded.complete, false);
  assert.match(notLoaded.loadProblem, /invalid YAML/);
  const trace = readTrace(fakeTrace([], 'Verdict: FIX'));
  assert.equal(summariseCase('a-audit-x', [runRecord(harnessRun([true]), trace)], 1, 'error').loadProblem, null);
});

test('exitCodeFor: 0 all passed, 1 a run failed, 2 not finished', () => {
  const trace = readTrace(fakeTrace([], 'Verdict: FIX'));
  const pass = summariseCase('a-audit-x', [runRecord(harnessRun([true]), trace)], 1);
  const fail = summariseCase('a-audit-y', [runRecord(harnessRun([false]), trace)], 1);
  const missing = summariseCase('a-audit-z', [], 1);
  assert.equal(exitCodeFor({ finished: true, cases: [pass] }), 0);
  assert.equal(exitCodeFor({ finished: true, cases: [pass, fail] }), 1);
  assert.equal(exitCodeFor({ finished: true, cases: [pass, missing] }), 2);
  assert.equal(exitCodeFor({ finished: false, cases: [pass] }), 2);
});

test('the ledger replaces a (case, model) entry, keeps the rest, and skips incomplete cases', () => {
  const trace = readTrace(fakeTrace([], 'Verdict: FIX'));
  const meta = { model: 'claude-sonnet-5-5', date: '2026-12-06', claudeCodeVersion: '2.1.337', pluginVersion: '0.1.0', catalogHash: 'sha256:abc', results: 'ts2' };
  const old = { format: 'caliper-eval-results/1', entries: [
    { case: 'interface-audit-contrast', gate: 'interface-audit', model: 'claude-sonnet-5-5', runs: 3, runsPassed: 1, agreed: false, verdicts: ['FIX', 'SHIP', 'FIX'], contaminatedRuns: 0, date: '2026-12-01', claudeCodeVersion: '2.1.330', pluginVersion: '0.1.0', catalogHash: 'sha256:old', results: 'ts1' },
    { case: 'interface-audit-contrast', gate: 'interface-audit', model: 'claude-opus-5-5', runs: 3, runsPassed: 3, agreed: true, verdicts: ['FIX', 'FIX', 'FIX'], contaminatedRuns: 0, date: '2026-12-01', claudeCodeVersion: '2.1.330', pluginVersion: '0.1.0', catalogHash: 'sha256:old', results: 'ts1' },
  ] };
  const summary = { ...meta, cases: [
    summariseCase('interface-audit-contrast', [1, 2, 3].map(() => runRecord(harnessRun([true]), trace)), 3),
    summariseCase('content-audit-jargon', [], 3),
  ] };
  const ledger = mergeIntoLedger(old, summary);
  assert.equal(ledger.entries.length, 2);
  const sonnet = ledger.entries.find((entry) => entry.model === 'claude-sonnet-5-5');
  assert.equal(sonnet.runsPassed, 3);
  assert.equal(sonnet.results, 'ts2');
  assert.equal(ledger.entries.find((entry) => entry.model === 'claude-opus-5-5').results, 'ts1');

  const iterating = { ...meta, results: 'ts3', cases: [summariseCase('interface-audit-contrast', [runRecord(harnessRun([false]), trace)], 1)] };
  assert.deepEqual(mergeIntoLedger(ledger, iterating), ledger, 'a run with fewer than three runs does not replace the record');

  const page = renderResultsPage(ledger);
  assert.match(page, /## claude-sonnet-5-5\n\n\| Gate \|/);
  assert.match(page, /\| interface-audit \| 1 \| 3 \| 3\/3 \(100%\) \| 1\/1 \(100%\) \| 2026-12-06 \| 2\.1\.337 \| 0\.1\.0 \| sha256:abc \|/);
  assert.match(page, /\| interface-audit-contrast \| 3\/3 \| FIX, FIX, FIX \| yes \| 0 \| 2026-12-06 \|/);
});
