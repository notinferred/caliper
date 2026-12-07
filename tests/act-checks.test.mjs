// The Interaction layer's measuring checks, each on the pages that plant its defects.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launchBrowser } from '../scripts/lib/tools.mjs';
import * as keyboardWalk from '../scripts/measure/checks/keyboard-walk.mjs';
import { FIXTURES, describeFindings, runScript, tempFolder } from './helpers.mjs';

const pages = path.join(FIXTURES, 'pages');

function measure(t, page, rules) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', path.join(pages, page), '--rules', rules, '--out', out]);
  const findings = JSON.parse(readFileSync(out, 'utf8')).findings;
  return { ...run, byRule: Object.fromEntries(findings.map((finding) => [finding.rule, finding])) };
}

const selectors = (finding) => finding.evidence.map((pointer) => pointer.selector);
const KEYBOARD_RULES = 'ACT-001,ACT-002,ACT-003,ACT-004,ACT-005';

test('keyboard-walk finds each planted defect on its own element', (t) => {
  const { byRule } = measure(t, 'keyboard-walk-fail.html', KEYBOARD_RULES);
  assert.deepEqual(selectors(byRule['ACT-001']), ['#fake-delete']);
  assert.match(byRule['ACT-001'].evidence[0].note, /click handler/);
  assert.deepEqual(selectors(byRule['ACT-002']), ['#code']);
  assert.ok(selectors(byRule['ACT-003']).includes('#no-ring'));
  assert.ok(!selectors(byRule['ACT-003']).includes('#help'));
  assert.deepEqual(selectors(byRule['ACT-004']), ['#terms']);
  assert.match(byRule['ACT-004'].evidence[0].note, /footer/);
  assert.deepEqual(selectors(byRule['ACT-005']), ['#news']);
  assert.equal(byRule['ACT-005'].evidence[0].value, 'opened a new window');
});

test('keyboard-walk carries on past a trap and records the tab order', (t) => {
  const { byRule } = measure(t, 'keyboard-walk-fail.html', 'ACT-001');
  assert.deepEqual(byRule['ACT-001'].values.tabOrder, ['#help', '#no-ring', '#news', '#code', '#after-trap', '#terms']);
});

test('keyboard-walk reports focus that opens another page, and still reaches the rest', (t) => {
  const { byRule } = measure(t, 'keyboard-walk-navigate.html', KEYBOARD_RULES);
  const explained = describeFindings(Object.values(byRule));
  assert.deepEqual(selectors(byRule['ACT-005']), ['#country'], explained);
  assert.equal(byRule['ACT-005'].evidence[0].value, 'opened another page');
  assert.equal(byRule['ACT-001'].state, 'pass', explained);
  assert.equal(byRule['ACT-003'].state, 'pass', explained);
});

// A slowed renderer lets the browser act on a navigation or new window after the key press returns, as a slow machine does.
test('keyboard-walk reports changes of context on focus when the browser is slow', async (t) => {
  const { browser, problems } = await launchBrowser();
  assert.ok(browser, problems?.join('; '));
  t.after(() => browser.close());
  const walkSlowly = async (page) => {
    const url = pathToFileURL(path.join(pages, page)).href;
    const tab = await browser.newPage();
    const session = await tab.context().newCDPSession(tab);
    const openPage = async ({ viewport }) => {
      await tab.setViewportSize(viewport);
      await tab.goto(url, { waitUntil: 'load' });
      await session.send('Emulation.setCPUThrottlingRate', { rate: 6 });
      return tab;
    };
    const results = await keyboardWalk.run({ url, openPage });
    await tab.close();
    return Object.fromEntries(results.map((result) => [result.rule, { evidence: [], ...result }]));
  };

  const navigating = await walkSlowly('keyboard-walk-navigate.html');
  assert.deepEqual(selectors(navigating['ACT-005']), ['#country'], describeFindings(Object.values(navigating)));
  assert.equal(navigating['ACT-001'].state, 'pass', describeFindings(Object.values(navigating)));
  const opening = await walkSlowly('keyboard-walk-fail.html');
  assert.deepEqual(selectors(opening['ACT-005']), ['#news'], describeFindings(Object.values(opening)));
  assert.equal(opening['ACT-005'].evidence[0].value, 'opened a new window');
});

test('keyboard-walk measures focus where the page scrolls smoothly', (t) => {
  const { byRule } = measure(t, 'keyboard-walk-smooth-scroll.html', KEYBOARD_RULES);
  const explained = describeFindings(Object.values(byRule));
  assert.deepEqual(selectors(byRule['ACT-004']), ['#covered'], explained);
  assert.ok(!selectors(byRule['ACT-003']).includes('#below'), explained);
  assert.equal(byRule['ACT-001'].state, 'pass', explained);
});

test('keyboard-walk accepts a modal dialog that Escape closes and a tab list with one Tab stop', (t) => {
  const run = measure(t, 'keyboard-walk-widgets.html', KEYBOARD_RULES);
  assert.equal(run.status, 0, run.stdout);
  for (const finding of Object.values(run.byRule)) assert.equal(finding.state, 'pass', `${finding.rule}: ${finding.reason}`);
  assert.ok(!run.byRule['ACT-001'].values.tabOrder.includes('#tab-yearly'));
});

test('name-role-value names the unlabelled field, the radio group, the unnamed button and the invalid ARIA value', (t) => {
  const { byRule } = measure(t, 'name-role-value-fail.html', 'ACT-013,ACT-014');
  assert.deepEqual(selectors(byRule['ACT-013']).sort(), ['#email', '#speed-standard']);
  assert.deepEqual(selectors(byRule['ACT-014']).sort(), ['#close', '#terms']);
  assert.deepEqual(byRule['ACT-014'].values.byRule, { 'aria-command-name': 1, 'aria-valid-attr-value': 1 });
});

test('a link or button with no name fails CON-003 or CON-004 only, not ACT-014 as well', (t) => {
  const { byRule } = measure(t, 'control-names-fail.html', 'ACT-014,CON-003,CON-004');
  assert.equal(byRule['CON-003'].state, 'fail');
  assert.equal(byRule['CON-004'].state, 'fail');
  assert.equal(byRule['ACT-014'].state, 'pass', JSON.stringify(byRule['ACT-014'].values));
});

test('target-size reports the size and spacing of small, crowded targets', (t) => {
  const { byRule } = measure(t, 'target-size-fail.html', 'ACT-009');
  assert.deepEqual(selectors(byRule['ACT-009']), ['#edit', '#remove']);
  assert.match(byRule['ACT-009'].evidence[0].value, /^16 by 16 px; spacing \d+(\.\d+)? px to the nearest target$/);
});

test('autocomplete-valid reports the invalid value, and is n/a without autocomplete attributes', (t) => {
  const failing = measure(t, 'autocomplete-valid-fail.html', 'ACT-016');
  assert.deepEqual(selectors(failing.byRule['ACT-016']), ['#email']);
  assert.equal(failing.byRule['ACT-016'].evidence[0].value, 'autocomplete="e-mail"');
  const none = measure(t, 'target-size-pass.html', 'ACT-016');
  assert.equal(none.status, 0);
  assert.equal(none.byRule['ACT-016'].state, 'n/a');
});

test('credential-paste reports the field that blocks paste, and is n/a without credential fields', (t) => {
  const failing = measure(t, 'credential-paste-fail.html', 'ACT-021');
  assert.deepEqual(selectors(failing.byRule['ACT-021']), ['#password']);
  assert.equal(failing.byRule['ACT-021'].evidence[0].value, 'cancels paste');
  const none = measure(t, 'target-size-pass.html', 'ACT-021');
  assert.equal(none.byRule['ACT-021'].state, 'n/a');
});
