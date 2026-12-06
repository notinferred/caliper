import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { zoomProblems } from '../scripts/measure/checks/viewport-zoom.mjs';
import { FIXTURES, runScript, tempFolder } from './helpers.mjs';

const pages = path.join(FIXTURES, 'pages');

function measure(t, target, rules) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', target, '--rules', rules, '--out', out]);
  return { ...run, findings: JSON.parse(readFileSync(out, 'utf8')).findings };
}

const finding = (run, rule) => run.findings.find((entry) => entry.rule === rule);

test('load-vitals reports the median of three loads, the LCP element and the element that moved', (t) => {
  const run = measure(t, path.join(pages, 'load-vitals-fail.html'), 'DEL-001,DEL-002');
  const lcp = finding(run, 'DEL-001');
  assert.equal(lcp.values.loadsSeconds.length, 3);
  // The fixture blocks painting for 3 seconds, so every load is at least that slow.
  assert.ok(lcp.values.loadsSeconds.every((seconds) => seconds >= 3));
  assert.equal(lcp.evidence[0].selector, '#content > p');
  assert.equal(lcp.evidence[0].threshold, 'at most 2.5 s');
  const cls = finding(run, 'DEL-002');
  assert.ok(cls.values.median > 0.1);
  assert.equal(cls.evidence[0].selector, '#content');
});

test('load-errors names the missing file and the uncaught error', (t) => {
  const run = measure(t, path.join(pages, 'load-errors-fail.html'), 'DEL-004,DEL-005');
  assert.match(finding(run, 'DEL-004').evidence[0].note, /load-errors-missing-styles\.css$/);
  assert.match(finding(run, 'DEL-005').evidence[0].value, /renderSettingsPanel is not defined/);
});

test('load-errors over HTTP reports the status of a missing same-origin file', (t) => {
  const site = tempFolder(t);
  copyFileSync(path.join(pages, 'load-errors-fail.html'), path.join(site, 'index.html'));
  const run = measure(t, site, 'DEL-004');
  const [pointer] = finding(run, 'DEL-004').evidence;
  assert.equal(pointer.value, 'HTTP 404');
  assert.match(pointer.note, /\/load-errors-missing-styles\.css$/);
});

test('load-errors over HTTP passes a clean page, so the browser\'s own requests are not counted', (t) => {
  const site = tempFolder(t);
  copyFileSync(path.join(pages, 'load-errors-pass.html'), path.join(site, 'index.html'));
  const run = measure(t, site, 'DEL-004,DEL-005');
  assert.equal(run.status, 0, run.stdout);
});

test('a missing rendered image fails DEL-006 only; DEL-004 still reports a missing image that is not rendered', (t) => {
  const site = tempFolder(t);
  copyFileSync(path.join(pages, 'broken-images-fail.html'), path.join(site, 'index.html'));
  const run = measure(t, site, 'DEL-004,DEL-006');
  assert.deepEqual(finding(run, 'DEL-006').evidence.map((pointer) => pointer.selector), ['#team-photo']);
  const requests = finding(run, 'DEL-004');
  assert.deepEqual(requests.evidence.map((pointer) => pointer.note), [`request ${requests.evidence[0].url}broken-images-missing-hidden.png`]);
  assert.deepEqual(requests.values.reportedByOtherRules.map((entry) => [path.basename(entry.url), entry.reportedBy]), [['broken-images-missing-photo.png', 'DEL-006']]);
});

test('broken-images reports the broken image and skips one that is not rendered', (t) => {
  const run = measure(t, path.join(pages, 'broken-images-fail.html'), 'DEL-006');
  const result = finding(run, 'DEL-006');
  assert.equal(result.values.imagesChecked, 2);
  assert.deepEqual(result.evidence.map((pointer) => pointer.selector), ['#team-photo']);
});

test('viewport-zoom follows the ACT rule: user-scalable=no or maximum-scale below 2 fails', () => {
  assert.deepEqual(zoomProblems('width=device-width, initial-scale=1'), []);
  assert.deepEqual(zoomProblems('width=device-width, maximum-scale=2'), []);
  assert.deepEqual(zoomProblems('width=device-width; user-scalable=yes'), []);
  assert.deepEqual(zoomProblems('width=device-width, maximum-scale=1.5').map((problem) => problem.property), ['maximum-scale']);
  assert.deepEqual(zoomProblems('Width=device-width, User-Scalable = NO').map((problem) => problem.property), ['user-scalable']);
  // Values as browsers translate them, as ACT rule b4f0c3's examples do: 0 means no, yes means a maximum scale of 1, a negative maximum is dropped.
  assert.deepEqual(zoomProblems('width=device-width, user-scalable=0').map((problem) => problem.property), ['user-scalable']);
  assert.deepEqual(zoomProblems('width=device-width, user-scalable=1'), []);
  assert.deepEqual(zoomProblems('width=device-width, maximum-scale=yes').map((problem) => problem.property), ['maximum-scale']);
  assert.deepEqual(zoomProblems('width=device-width, maximum-scale=-1'), []);
  assert.deepEqual(zoomProblems('width=device-width, maximum-scale=device-width'), []);
});

test('viewport-zoom points to the meta element', (t) => {
  const run = measure(t, path.join(pages, 'viewport-zoom-fail.html'), 'DEL-007');
  const result = finding(run, 'DEL-007');
  assert.deepEqual(result.evidence.map((pointer) => pointer.value).sort(), ['maximum-scale=1', 'user-scalable=no']);
  assert.equal(result.evidence[0].selector, 'head > meta:nth-of-type(2)');
});
