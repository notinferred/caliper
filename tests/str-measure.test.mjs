// The Structure layer's measuring checks: the value and selector each reports on its failing page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { FIXTURES, runScript, tempFolder } from './helpers.mjs';

const pages = path.join(FIXTURES, 'pages');

function measure(t, target, rules) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', target, '--rules', rules, '--out', out]);
  return { ...run, findings: JSON.parse(readFileSync(out, 'utf8')).findings };
}

function pageWith(t, body, title = 'Test page') {
  const file = path.join(tempFolder(t), 'page.html');
  writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head><body>${body}</body></html>`);
  return file;
}

test('page-title reports an empty title element', (t) => {
  const [finding] = measure(t, path.join(pages, 'page-title-fail.html'), 'STR-001').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.evidence[0].selector, 'title');
  assert.equal(finding.evidence[0].value, 'title element is empty');
});

test('heading-outline reports the heading that skips a level, and lists the headings', (t) => {
  const [finding] = measure(t, path.join(pages, 'heading-outline-fail.html'), 'STR-003').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.evidence.length, 1);
  assert.equal(finding.evidence[0].selector, '#profile-heading');
  assert.equal(finding.evidence[0].value, 'level 3 after level 1');
  assert.deepEqual(finding.values.headings.map((heading) => heading.level), [1, 3]);
});

test('heading-outline fails a page with no level-one heading', (t) => {
  const [finding] = measure(t, pageWith(t, '<main><h2>Profile</h2></main>'), 'STR-003').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.evidence[0].value, 'no level-one heading');
  assert.equal(finding.evidence[0].selector, 'html');
});

test('list-and-table-markup names the stray list item and the axe-core rule', (t) => {
  const [finding] = measure(t, path.join(pages, 'list-and-table-markup-fail.html'), 'STR-005').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.evidence[0].selector, '#stray-item');
  assert.equal(finding.evidence[0].value, 'axe-core listitem violation');
});

test('list-and-table-markup fails a headers attribute that points to no header cell', (t) => {
  const body = '<main><h1>Prices</h1><table><tr><th id="plan">Plan</th><th id="price">Price</th></tr>'
    + '<tr><td headers="plan">Basic</td><td id="cost" headers="nowhere">5 euros</td></tr></table></main>';
  const [finding] = measure(t, pageWith(t, body), 'STR-005').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.evidence[0].value, 'axe-core td-headers-attr violation');
});

test('list-and-table-markup leaves a header cell axe-core cannot decide unknown, never pass', (t) => {
  const body = '<main><h1>Prices</h1><table><tr><th>Plan</th><th>Price</th></tr></table></main>';
  const [finding] = measure(t, pageWith(t, body), 'STR-005').findings;
  assert.equal(finding.state, 'unknown');
  assert.match(finding.reason, /could not decide/);
});

test('main-landmark reports a page with none, and passes two mains with different labels', (t) => {
  const [missing] = measure(t, path.join(pages, 'main-landmark-fail.html'), 'STR-006').findings;
  assert.equal(missing.state, 'fail');
  assert.equal(missing.evidence[0].value, 'no main landmark');
  assert.ok(missing.values.landmarks.some((landmark) => landmark.role === 'navigation'));

  const labelled = '<main aria-label="Inbox"><h1>Inbox</h1></main><main aria-label="Message"><p>Hello</p></main>';
  assert.equal(measure(t, pageWith(t, labelled), 'STR-006').findings[0].state, 'pass');
  const unlabelled = '<main id="first"><h1>Inbox</h1></main><div role="main" id="second"><p>Hello</p></div>';
  const [twice] = measure(t, pageWith(t, unlabelled), 'STR-006').findings;
  assert.equal(twice.state, 'fail');
  assert.deepEqual(twice.evidence.map((pointer) => pointer.selector), ['#first', '#second']);
});

test('bypass-blocks does not accept a first link whose target is missing', (t) => {
  const body = '<a href="#nowhere">Skip to content</a><div><a href="a.html">A</a></div><div><p>Text</p></div>';
  const [finding] = measure(t, pageWith(t, body), 'STR-008').findings;
  assert.equal(finding.state, 'fail');
  assert.equal(finding.values.firstLink.targetExists, false);
});

test('bypass-blocks passes the skip-link page on its skip link alone', (t) => {
  const [finding] = measure(t, path.join(pages, 'bypass-blocks-pass.html'), 'STR-008').findings;
  assert.equal(finding.state, 'pass');
  assert.equal(finding.values.mainLandmark, false);
  assert.equal(finding.values.heading, false);
  assert.equal(finding.values.workingSkipLink, true);
});
