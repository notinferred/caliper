// Content (CON) measuring checks: the specific values, selectors and edge cases beyond the shared pass and fail pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { FIXTURES, runScript, tempFolder } from './helpers.mjs';

const pages = path.join(FIXTURES, 'pages');

function measure(t, target, rules) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', target, '--rules', rules, '--out', out]);
  const findings = JSON.parse(readFileSync(out, 'utf8')).findings;
  return { ...run, findings, finding: (rule) => findings.find((entry) => entry.rule === rule) };
}

function pageIn(t, body, files = {}) {
  const folder = tempFolder(t);
  for (const [name, content] of Object.entries(files)) writeFileSync(path.join(folder, name), content);
  const file = path.join(folder, 'index.html');
  writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>t</title></head><body>${body}</body></html>`);
  return { folder, file };
}

const VTT = 'WEBVTT\n\n00:00.000 --> 00:01.000\nHello\n';

test('text-alternatives names the image with no alternative and lists every image for judging', (t) => {
  const run = measure(t, path.join(pages, 'text-alternatives-fail.html'), 'CON-001');
  const finding = run.finding('CON-001');
  assert.equal(finding.evidence[0].selector, '#sales-chart');
  assert.deepEqual(finding.values.images.map((image) => [image.selector, image.decorative]), [['#sales-chart', false], ['#divider', true]]);
});

test('control-names fails the nameless link and button, and lists generic and inconsistent links as candidates only', (t) => {
  const failing = measure(t, path.join(pages, 'control-names-fail.html'), 'CON-003,CON-004');
  assert.equal(failing.finding('CON-003').evidence[0].selector, '#profile-link');
  assert.equal(failing.finding('CON-004').evidence[0].selector, '#close-button');

  const { file } = pageIn(t, '<p><a href="/a">Click here</a> <a href="/b">click here.</a> <a href="/home">Home</a> <a href="/home">Start page</a></p>');
  const passing = measure(t, file, 'CON-003');
  const links = passing.finding('CON-003');
  assert.equal(links.state, 'pass');
  assert.equal(links.values.genericLinks.length, 2);
  assert.equal(links.values.sameNameDifferentTarget.length, 1);
  assert.deepEqual(links.values.sameTargetDifferentName[0].map((link) => link.name), ['Home', 'Start page']);
});

test('page-language reports a missing html lang and an invalid lang on a part', (t) => {
  const run = measure(t, path.join(pages, 'page-language-fail.html'), 'CON-006');
  const values = run.finding('CON-006').evidence.map((pointer) => [pointer.selector, pointer.value]);
  assert.deepEqual(values, [['html', 'lang missing'], ['#french-link', 'lang="xx-francais"']]);
});

test('label-in-name reports the accessible name and the visible text it should contain', (t) => {
  const [pointer] = measure(t, path.join(pages, 'label-in-name-fail.html'), 'CON-014').finding('CON-014').evidence;
  assert.equal(pointer.selector, '#subscribe-button');
  assert.equal(pointer.value, 'name "Sign up"');
  assert.match(pointer.threshold, /"Subscribe"/);
});

test('media-captions: a missing captions file fails; a local captions file beside the page passes', (t) => {
  const failing = measure(t, path.join(pages, 'media-captions-fail.html'), 'CON-008');
  assert.equal(failing.finding('CON-008').evidence[0].selector, '#intro-video');

  const { file } = pageIn(t, '<video id="v" controls><track kind="captions" src="captions.vtt" srclang="en"></video>', { 'captions.vtt': VTT });
  assert.equal(measure(t, file, 'CON-008').finding('CON-008').state, 'pass');
});

test('media-captions: a captions file served over http passes', (t) => {
  const { folder } = pageIn(t, '<video id="v" controls><track kind="captions" src="captions.vtt" srclang="en"></video>', { 'captions.vtt': VTT });
  const run = measure(t, folder, 'CON-008');
  assert.equal(run.finding('CON-008').state, 'pass', run.finding('CON-008').reason);
});

test('media-captions: a video with no captions track is unknown, since open captions or silence cannot be detected', (t) => {
  const { file } = pageIn(t, '<video id="v" controls></video>');
  const run = measure(t, file, 'CON-008');
  assert.equal(run.status, 2);
  assert.equal(run.finding('CON-008').state, 'unknown');
  assert.match(run.finding('CON-008').reason, /#v/);
});

test('media-captions: a page without video is n/a and still lists its audio and frames', (t) => {
  const { file } = pageIn(t, '<audio id="podcast" controls></audio><iframe id="player" src="about:blank"></iframe>');
  const finding = measure(t, file, 'CON-008').finding('CON-008');
  assert.equal(finding.state, 'n/a');
  assert.equal(finding.values.audios[0].selector, '#podcast');
  assert.equal(finding.values.frames[0].selector, '#player');
});

test('leaked-code-text reports each leak with its selector and ignores code shown on purpose', (t) => {
  const run = measure(t, path.join(pages, 'leaked-code-text-fail.html'), 'CON-018');
  assert.deepEqual(run.finding('CON-018').evidence.map((pointer) => pointer.selector), ['#greeting', '#count']);

  const { file } = pageIn(t, '<p>Set it to <code>undefined</code> or <code>{{ name }}</code>.</p><p>The Nan of the family.</p>');
  assert.equal(measure(t, file, 'CON-018').finding('CON-018').state, 'pass');
});
