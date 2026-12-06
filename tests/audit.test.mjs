import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { decideRules, slugForTarget } from '../scripts/lib/audit.mjs';
import { buildAudit } from '../scripts/audit.mjs';
import { loadBenchmarks } from '../scripts/lib/catalog.mjs';
import { FIXTURES, REPO, runScript, tempFolder } from './helpers.mjs';

// A fixture catalog (two measured major rules and one judged minor rule), so these tests do not depend on the real catalogs' size.
const FIXTURE_CATALOG = path.join(FIXTURES, 'catalog');
const { rules: interfaceRules } = loadBenchmarks(FIXTURE_CATALOG);

// A copy of the scripts whose catalog is the fixture catalog, for running audit.mjs and verdict.mjs as commands.
function scriptsWithFixtureCatalog(t) {
  const root = tempFolder(t);
  for (const folder of ['scripts', '.claude-plugin']) cpSync(path.join(REPO, folder), path.join(root, folder), { recursive: true });
  cpSync(FIXTURE_CATALOG, path.join(root, 'catalog'), { recursive: true });
  return root;
}
const contrastFail = {
  rule: 'INF-001', state: 'fail', method: 'measured', check: 'text-contrast', values: {},
  evidence: [{ kind: 'measurement', value: '2.32:1', threshold: '4.5:1', selector: '#save-hint', url: 'http://localhost:3000/' }],
};
const reflowPass = { rule: 'INF-002', state: 'pass', method: 'measured', check: 'reflow', values: {}, evidence: [] };

// A project with a measured findings file for its target, as scripts/measure/run.mjs would write it.
function project(t, { measuredFindings = [contrastFail, reflowPass], judgedFindings, exceptions } = {}) {
  const root = tempFolder(t);
  const target = 'http://localhost:3000/';
  const measuredPath = path.join(root, 'measured.json');
  writeFileSync(measuredPath, JSON.stringify({ format: 'caliper-measure/1', target, resolvedTarget: target, exitCode: 1, problems: [], findings: measuredFindings }));
  const judgedPath = path.join(root, 'judged.json');
  writeFileSync(judgedPath, JSON.stringify({ findings: judgedFindings ?? [{ rule: 'INF-003', state: 'pass', inspected: 'Screenshot at 1280 px' }] }));
  if (exceptions) {
    mkdirSync(path.join(root, 'design'), { recursive: true });
    writeFileSync(path.join(root, 'design', 'exceptions.md'), `| Rule | Scope | Reason | Approved by | Expires |\n|---|---|---|---|---|\n${exceptions.join('\n')}\n`);
  }
  return { root, target, measuredPath, judgedPath };
}

test('measured rules take their state only from the measuring output', () => {
  const { rules, warnings } = decideRules({
    rules: interfaceRules,
    measured: { findings: [contrastFail] },
    judged: { findings: [{ rule: 'INF-002', state: 'pass', inspected: 'I looked' }, { rule: 'INF-003', state: 'pass', inspected: 'Screenshot' }] },
  });
  const byId = Object.fromEntries(rules.map((rule) => [rule.id, rule]));
  assert.equal(byId['INF-001'].state, 'fail');
  assert.equal(byId['INF-002'].state, 'unknown', 'a judged finding cannot decide a measured rule');
  assert.match(byId['INF-002'].reason, /missing from the measuring output/);
  assert.match(warnings.join(), /INF-002 ignored: measured rules/);
  assert.equal(byId['INF-003'].state, 'pass');
});

test('a judged fail without evidence is rejected and the rule stays unknown', () => {
  const { rules } = decideRules({ rules: interfaceRules, measured: null, judged: { findings: [{ rule: 'INF-003', state: 'fail', reason: 'Banner is loudest.' }] } });
  const judged = rules.find((rule) => rule.id === 'INF-003');
  assert.equal(judged.state, 'unknown');
  assert.match(judged.reason, /judged finding rejected: a fail needs at least one evidence pointer/);
  assert.equal(judged.rejected.state, 'fail');
  assert.match(rules.find((rule) => rule.id === 'INF-001').reason, /not supplied/);
});

test('an unjudged rule is unknown with the reason "not judged"', () => {
  const { rules } = decideRules({ rules: interfaceRules, measured: null, judged: null });
  assert.equal(rules.find((rule) => rule.id === 'INF-003').reason, 'not judged');
});

test('an audit records rule states, catalog version, intent, exceptions and verdict', (t) => {
  const setup = project(t, { exceptions: ['| INF-001 | http://localhost:3000/* | Fixing next sprint | Owner | 2027-01-31 |'] });
  const { audit, result } = buildAudit({ gateName: 'interface-audit', projectRoot: setup.root, measuredFile: setup.measuredPath, judgedFile: setup.judgedPath, date: '2026-12-06', catalogDir: FIXTURE_CATALOG });
  assert.equal(audit.format, 'caliper-audit/1');
  assert.equal(audit.target, 'http://localhost:3000/');
  assert.match(audit.catalog.hash, /^sha256:/);
  assert.equal(audit.intent.status, 'no intent on file');
  assert.equal(audit.rules.length, 3);
  assert.equal(audit.exceptions.length, 1);
  assert.equal(result.verdict, 'SHIP', 'the excepted major failure does not count');
  assert.equal(audit.verdict, 'SHIP');
});

test('the audit refuses measured findings for a different target', (t) => {
  const setup = project(t);
  assert.throws(() => buildAudit({ gateName: 'interface-audit', projectRoot: setup.root, target: 'http://localhost:3000/other', measuredFile: setup.measuredPath, date: '2026-12-06', catalogDir: FIXTURE_CATALOG }), /measured findings are for/);
});

test('a gate with no rules yet cannot give a verdict', (t) => {
  const setup = project(t);
  assert.throws(() => buildAudit({ gateName: 'structure-audit', projectRoot: setup.root, target: setup.target, date: '2026-12-06', catalogDir: FIXTURE_CATALOG }), /no rules yet/);
});

test('audit.mjs writes the JSON and report, and verdict.mjs recomputes the same verdict', (t) => {
  const setup = project(t);
  const scripts = { root: scriptsWithFixtureCatalog(t) };
  const args = ['--gate', 'interface-audit', '--project', setup.root, '--measured', setup.measuredPath, '--judged', setup.judgedPath, '--date', '2026-12-06'];
  const dryRun = runScript('scripts/audit.mjs', [...args, '--dry-run'], scripts);
  assert.equal(dryRun.status, 1, dryRun.stderr);
  assert.match(dryRun.stdout, /Dry run: nothing written/);

  const run = runScript('scripts/audit.mjs', args, scripts);
  assert.equal(run.status, 1, run.stderr);
  assert.match(run.stdout, /^Verdict: FIX\nCoverage: 3 of 3 rules checked \(2 measured, 1 judged\); none unknown; intent: no intent on file\./);
  const folder = path.join(setup.root, 'design', 'audits', 'interface-audit');
  assert.deepEqual(readdirSync(folder).sort(), ['2026-12-06-localhost.json', '2026-12-06-localhost.md']);
  assert.match(readFileSync(path.join(folder, '2026-12-06-localhost.md'), 'utf8'), /\*\*Verdict: FIX\*\*/);

  const second = runScript('scripts/audit.mjs', args, scripts);
  assert.equal(second.status, 1);
  assert.ok(readdirSync(folder).includes('2026-12-06-localhost-2.json'), 'a second audit never overwrites the first');

  const recomputed = runScript('scripts/verdict.mjs', [path.join(folder, '2026-12-06-localhost.json')], scripts);
  assert.equal(recomputed.status, 1);
  assert.match(recomputed.stdout, /^Verdict: FIX/);
});

test('audit.mjs exits 2 when it cannot build the audit', (t) => {
  const root = tempFolder(t);
  assert.equal(runScript('scripts/audit.mjs', ['--gate', 'interface-audit', '--project', root]).status, 2);
  assert.equal(runScript('scripts/audit.mjs', ['--gate', 'no-such-audit', '--project', root, '--target', 'x']).status, 2);
});

test('slugs are short, lowercase and safe for file names', () => {
  assert.equal(slugForTarget('http://localhost:3000/'), 'localhost');
  assert.equal(slugForTarget('https://example.com/account/settings'), 'example-com-account-settings');
  assert.equal(slugForTarget('pages/Checkout Page.html'), 'checkout-page');
  assert.equal(slugForTarget('file:///tmp/site/index.html'), 'index');
});
