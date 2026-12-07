import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, copyFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { loadChecks } from '../scripts/measure/run.mjs';
import { validatePointer } from '../scripts/lib/evidence.mjs';
import { FIXTURES, REPO, describeFindings, runScript, tempFolder } from './helpers.mjs';

const checks = await loadChecks();
const pages = path.join(FIXTURES, 'pages');
const sources = path.join(FIXTURES, 'source');
const browserCheckNames = new Set(checks.filter((check) => check.needs === 'browser').map((check) => check.name));

function measure(t, args) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', [...args, '--out', out]);
  return { ...run, findings: JSON.parse(readFileSync(out, 'utf8')).findings };
}

// Every browser check must pass its passing page and fail its failing page, with valid evidence.
for (const check of checks.filter((entry) => entry.needs === 'browser')) {
  const rules = check.rules.join(',');

  test(`${check.name}: passing page exits 0 and every rule passes`, (t) => {
    const run = measure(t, ['--target', path.join(pages, `${check.name}-pass.html`), '--rules', rules]);
    assert.equal(run.status, 0, `${run.stderr}${describeFindings(run.findings)}`);
    for (const finding of run.findings) assert.equal(finding.state, 'pass', describeFindings([finding]));
  });

  test(`${check.name}: failing page exits 1 with evidence for each failure`, (t) => {
    const run = measure(t, ['--target', path.join(pages, `${check.name}-fail.html`), '--rules', rules]);
    assert.equal(run.status, 1, `${run.stderr}${describeFindings(run.findings)}`);
    const failures = run.findings.filter((finding) => finding.state === 'fail');
    assert.ok(failures.length > 0, describeFindings(run.findings));
    assert.ok(run.findings.every((finding) => finding.state !== 'unknown'), describeFindings(run.findings));
    for (const finding of failures) {
      assert.ok(finding.evidence.length > 0);
      for (const pointer of finding.evidence) assert.deepEqual(validatePointer(pointer), []);
    }
  });
}

test('text-contrast reports the measured ratio, the threshold and the selector', (t) => {
  const run = measure(t, ['--target', path.join(pages, 'text-contrast-fail.html'), '--rules', 'INF-001']);
  const [pointer] = run.findings[0].evidence;
  assert.equal(pointer.selector, '#save-hint');
  assert.equal(pointer.value, '2.32:1');
  assert.equal(pointer.threshold, '4.5:1');
});

test('reflow reports the element that overflows, and allows a table that scrolls in its own box', (t) => {
  const failing = measure(t, ['--target', path.join(pages, 'reflow-fail.html'), '--rules', 'INF-002']);
  assert.equal(failing.findings[0].evidence[0].selector, '#promo-banner');
  assert.ok(failing.findings[0].values.scrollWidth > failing.findings[0].values.viewportWidth);
});

test('a folder target is served for the run, and the run ends', (t) => {
  const site = tempFolder(t);
  copyFileSync(path.join(pages, 'reflow-fail.html'), path.join(site, 'index.html'));
  // With a source folder too, every measured rule of the gate can be decided, so the run exits 1, not 2.
  const run = measure(t, ['--target', site, '--gate', 'interface-audit', '--source', path.join(sources, 'token-use-pass')]);
  assert.equal(run.status, 1, run.findings.filter((finding) => finding.state === 'unknown').map((finding) => `${finding.rule}: ${finding.reason}`).join('; '));
  assert.match(run.findings.find((finding) => finding.rule === 'INF-002').evidence[0].url, /^http:\/\/127\.0\.0\.1:\d+\/$/);
});

test('an unreachable page exits 2 and leaves every measured rule unknown', (t) => {
  const run = measure(t, ['--target', 'http://127.0.0.1:9/', '--gate', 'interface-audit']);
  assert.equal(run.status, 2);
  assert.ok(run.findings.length > 0);
  for (const finding of run.findings) assert.equal(finding.state, 'unknown');
  // Only browser checks need the page; checks that read source files are unknown for their own reason.
  const browserFindings = run.findings.filter((finding) => browserCheckNames.has(finding.check));
  assert.ok(browserFindings.length > 0);
  for (const finding of browserFindings) assert.match(finding.reason, /unreachable/);
});

test('a missing target file exits 2', (t) => {
  const run = measure(t, ['--target', path.join(pages, 'no-such-page.html'), '--gate', 'interface-audit']);
  assert.equal(run.status, 2);
  assert.ok(run.findings.every((finding) => finding.state === 'unknown'));
});

test('without Playwright or the browser, the runner exits 2 and names the install command', (t) => {
  // A copy of the scripts with no node_modules or .tools beside them, so no tools can be found.
  const copy = tempFolder(t);
  for (const folder of ['scripts', 'catalog', '.claude-plugin']) cpSync(path.join(REPO, folder), path.join(copy, folder), { recursive: true });
  const out = path.join(copy, 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', path.join(pages, 'text-contrast-pass.html'), '--gate', 'interface-audit', '--out', out, '--tools-dir', path.join(copy, 'tools')], { root: copy });
  assert.equal(run.status, 2);
  assert.match(run.stderr, /tools-install\.mjs/);
  const { findings } = JSON.parse(readFileSync(out, 'utf8'));
  assert.ok(findings.every((finding) => finding.state === 'unknown'));
});

test('bad arguments exit 2 with the usage', () => {
  const run = runScript('scripts/measure/run.mjs', ['--target', 'x']);
  assert.equal(run.status, 2);
  assert.match(run.stderr, /Usage/);
});
