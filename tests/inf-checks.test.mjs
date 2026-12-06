import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { deflateSync } from 'node:zlib';
import { judgeInventory, run as runTokenUse } from '../scripts/measure/checks/token-use.mjs';
import { decodePng } from '../scripts/measure/checks/text-contrast.mjs';
import { FIXTURES, runScript, tempFolder } from './helpers.mjs';

const pages = path.join(FIXTURES, 'pages');
const sources = path.join(FIXTURES, 'source');

function measure(t, target, rules, extra = []) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', target, '--rules', rules, '--out', out, ...extra]);
  return { ...run, findings: JSON.parse(readFileSync(out, 'utf8')).findings };
}

test('text-contrast decides text over a gradient from the pixels behind it', (t) => {
  const run = measure(t, path.join(pages, 'text-contrast-fail.html'), 'INF-001');
  const pointer = run.findings[0].evidence.find((entry) => entry.selector === '#plan-banner');
  assert.ok(pointer, 'the pale gradient banner is reported');
  assert.equal(pointer.threshold, '4.5:1');
  const passing = measure(t, path.join(pages, 'text-contrast-pass.html'), 'INF-001');
  assert.equal(passing.findings[0].values.decidedFromPixels, 1);
});

test('text-contrast leaves text over a gradient unknown when part of the background passes and part fails', (t) => {
  const page = path.join(tempFolder(t), 'mixed.html');
  writeFileSync(page, '<!doctype html><html lang="en"><title>Mixed</title><p id="mixed" style="padding:1rem;color:#808080;background:linear-gradient(90deg,#000,#fff)">Grey text across black to white</p></html>');
  const run = measure(t, page, 'INF-001');
  assert.equal(run.findings[0].state, 'unknown');
  assert.match(run.findings[0].values.undecided[0].why, /ranges from/);
});

test('decodePng reads the pixels of an RGB image with filtered rows', () => {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(2, 0);
  header.writeUInt32BE(2, 4);
  header.set([8, 2, 0, 0, 0], 8);
  // Row 1 unfiltered; row 2 uses the "up" filter, so its bytes are differences from row 1.
  const raw = Buffer.from([0, 10, 20, 30, 40, 50, 60, 2, 1, 1, 1, 2, 2, 2]);
  const chunk = (type, body) => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(body.length);
    return Buffer.concat([length, Buffer.from(type), body, Buffer.alloc(4)]);
  };
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  const image = decodePng(png);
  assert.deepEqual([image.width, image.height], [2, 2]);
  assert.deepEqual(image.pixel(1, 0), [40, 50, 60]);
  assert.deepEqual(image.pixel(1, 1), [42, 52, 62]);
});

test('text-clipping reports text cut off at 200% zoom, and text cut off or overlapping after the spacing override', (t) => {
  const run = measure(t, path.join(pages, 'text-clipping-fail.html'), 'INF-004,INF-005');
  const resize = run.findings.find((finding) => finding.rule === 'INF-004');
  assert.deepEqual(resize.evidence.map((pointer) => pointer.selector), ['#summary']);
  assert.match(resize.evidence[0].value, /cut off by \d+ px at the edge of #summary/);
  const spacing = run.findings.find((finding) => finding.rule === 'INF-005');
  assert.deepEqual(spacing.evidence.map((pointer) => pointer.selector).sort(), ['#delivery-heading', '#track-label']);
  assert.match(spacing.evidence.find((pointer) => pointer.selector === '#delivery-heading').value, /overlaps the text of #delivery-note/);
});

test('text-clipping counts ellipsis truncation as cut off, and an inline !important spacing as preventing the override', (t) => {
  const page = path.join(tempFolder(t), 'page.html');
  writeFileSync(page, `<!doctype html><html lang="en"><title>Spacing</title><body style="font:16px/1.5 monospace">
    <p id="name" style="width:9em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Account holder</p>
    <p id="fixed" style="letter-spacing:0 !important">Letters stay tight.</p></body></html>`);
  const run = measure(t, page, 'INF-005');
  const values = Object.fromEntries(run.findings[0].evidence.map((pointer) => [pointer.selector, pointer.value]));
  assert.match(values['#name'], /cut off/);
  assert.match(values['#fixed'], /keeps letter-spacing/);
});

test('orientation reports the content a landscape-only notice hides', (t) => {
  const run = measure(t, path.join(pages, 'orientation-fail.html'), 'INF-006');
  const selectors = run.findings[0].evidence.map((pointer) => pointer.selector);
  assert.ok(selectors.includes('#flight'));
  assert.match(run.findings[0].evidence.find((pointer) => pointer.selector === '#flight').value, /in landscape/);
});

test('orientation reports content covered by a full-screen notice in one orientation, but not a footer the page scrolls under', (t) => {
  const page = path.join(tempFolder(t), 'overlay.html');
  writeFileSync(page, `<!doctype html><html lang="en"><title>Overlay</title>
    <style>.notice { display: none; } @media (orientation: landscape) { .notice { display: block; position: fixed; inset: 0; background: #fff; } }
    footer { position: fixed; bottom: 0; left: 0; right: 0; height: 150px; background: #222; color: #fff; }</style>
    <main><h1 id="title">Boarding pass</h1><p id="seat" style="margin-top: 280px">Seat 14C</p></main><div class="notice">Turn your device</div><footer>Cookie notice</footer></html>`);
  const run = measure(t, page, 'INF-006');
  const lost = run.findings[0].evidence.filter((pointer) => /in landscape/.test(pointer.value)).map((pointer) => pointer.selector);
  assert.ok(lost.includes('#title'));
  writeFileSync(page, readFileSync(page, 'utf8').replace('<div class="notice">Turn your device</div>', ''));
  assert.equal(measure(t, page, 'INF-006').findings[0].state, 'pass');
});

test('orientation reports a page turned a quarter turn in one orientation', (t) => {
  const page = path.join(tempFolder(t), 'rotated.html');
  writeFileSync(page, '<!doctype html><html lang="en"><title>Rotated</title><style>@media (orientation: portrait) { main { transform: rotate(90deg); } }</style><main id="app"><p>Seat 14C</p></main></html>');
  const run = measure(t, page, 'INF-006');
  assert.equal(run.findings[0].state, 'fail');
  assert.match(run.findings[0].evidence[0].value, /rotated 90 degrees in portrait/);
});

test('link-distinction reports the ratio between an underline-free link and its text, and is n/a without links in text', (t) => {
  const run = measure(t, path.join(pages, 'link-distinction-fail.html'), 'INF-007');
  const [pointer] = run.findings[0].evidence;
  assert.equal(pointer.selector, '#returns-policy');
  assert.equal(pointer.value, '2.21:1 with the surrounding text');
  const page = path.join(tempFolder(t), 'nolinks.html');
  writeFileSync(page, '<!doctype html><html lang="en"><title>No links</title><p>Plain text only.</p></html>');
  assert.equal(measure(t, page, 'INF-007').findings[0].state, 'n/a');
});

test('field-boundary-contrast reports the best ratio of a pale field and exempts fields the browser draws', (t) => {
  const run = measure(t, path.join(pages, 'field-boundary-contrast-fail.html'), 'INF-009');
  const [pointer] = run.findings[0].evidence;
  assert.equal(pointer.selector, '#email');
  assert.equal(pointer.value, '1.61:1 (best part: top border)');
  const page = path.join(tempFolder(t), 'plain.html');
  writeFileSync(page, '<!doctype html><html lang="en"><title>Plain</title><label>Name <input></label><label><input type="checkbox"> Updates</label></html>');
  assert.equal(measure(t, page, 'INF-009').findings[0].state, 'n/a');
  const native = path.join(tempFolder(t), 'native.html');
  writeFileSync(native, '<!doctype html><html lang="en"><title>Native</title><style>body { color: #1a1a1a; } input { background: #fff; border: 1px solid #767676; }</style><label><input type="checkbox"> Updates</label><label><input type="radio" name="r"> One</label></html>');
  assert.equal(measure(t, native, 'INF-009').findings[0].state, 'n/a', 'a native checkbox or radio is exempt even when a broad rule sets its border and background');
});

test('token-use passes a project that writes values through its tokens and fails one-off literals with file and line', async () => {
  const passing = await runTokenUse({ sourceDir: path.join(sources, 'token-use-pass') });
  assert.deepEqual(passing.map((result) => result.state), ['pass', 'pass']);
  const failing = await runTokenUse({ sourceDir: path.join(sources, 'token-use-fail') });
  const [colour, spacing] = failing;
  assert.deepEqual(colour.evidence.map((pointer) => `${pointer.path}:${pointer.line} ${pointer.value}`), ['styles/app.css:3 color: #222222']);
  assert.deepEqual(spacing.evidence.map((pointer) => `${pointer.path}:${pointer.line} ${pointer.value}`).sort(), ['src/Badge.vue:3 margin-left: 6px', 'styles/app.css:4 padding: 13px']);
});

test('token-use is n/a for a project with no tokens, and Tailwind counts as a token system', () => {
  const literal = { type: 'colour', value: '#123456', property: 'color', file: 'a.css', line: 1 };
  const none = judgeInventory({ tokens: [], literals: [literal], tailwind: false });
  assert.deepEqual(none.map((result) => result.state), ['n/a', 'n/a']);
  const tailwind = judgeInventory({ tokens: [], literals: [literal], tailwind: true });
  assert.deepEqual(tailwind.map((result) => result.state), ['fail', 'pass']);
});

test('the runner decides token-use from --source and leaves it unknown without one', (t) => {
  const page = path.join(pages, 'reflow-pass.html');
  const withSource = measure(t, page, 'INF-012,INF-013', ['--source', path.join(sources, 'token-use-fail')]);
  assert.equal(withSource.status, 1);
  const withoutSource = measure(t, page, 'INF-012');
  assert.equal(withoutSource.findings[0].state, 'unknown');
});
