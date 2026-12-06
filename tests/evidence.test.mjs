import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { validatePointer, validateFinding } from '../scripts/lib/evidence.mjs';
import { tempFolder } from './helpers.mjs';

const measuredRule = { id: 'INF-001', severity: 'major', evidence: { kinds: ['measurement'] } };
const judgedRule = { id: 'INF-003', severity: 'major', evidence: { kinds: ['screenshot', 'selector', 'file'] } };
const judgedRuleWithCondition = { ...judgedRule, not_applicable_when: 'The page is blank.' };

test('each pointer kind accepts its required fields and rejects missing ones', () => {
  assert.deepEqual(validatePointer({ kind: 'file', path: 'a.css', line: 3 }), []);
  assert.deepEqual(validatePointer({ kind: 'selector', selector: '#x', url: 'http://localhost/' }), []);
  assert.deepEqual(validatePointer({ kind: 'measurement', value: '2:1', threshold: '4.5:1', selector: '#x', url: 'file:///tmp/a.html' }), []);
  assert.deepEqual(validatePointer({ kind: 'measurement', value: 12, threshold: 'at most 8', path: 'a.css', line: 1 }), []);
  assert.deepEqual(validatePointer({ kind: 'screenshot', path: 'shot.png', region: { x: 0, y: 0, width: 10, height: 10 } }), []);

  assert.ok(validatePointer({ kind: 'file', path: 'a.css' }).length, 'file without line');
  assert.ok(validatePointer({ kind: 'file', path: 'a.css', line: 0 }).length, 'line 0');
  assert.ok(validatePointer({ kind: 'selector', selector: '#x' }).length, 'selector without url');
  assert.ok(validatePointer({ kind: 'measurement', value: '2:1', threshold: '4.5:1' }).length, 'measurement without location');
  assert.ok(validatePointer({ kind: 'screenshot', path: 'shot.png' }).length, 'screenshot without region');
  assert.ok(validatePointer({ kind: 'feeling', text: 'looks off' }).length, 'unknown kind');
  assert.ok(validatePointer('src/a.css:3').length, 'free text');
});

test('a url must be an absolute http, https or file URL', () => {
  assert.deepEqual(validatePointer({ kind: 'selector', selector: '#x', url: 'https://example.com/a' }), []);
  assert.match(validatePointer({ kind: 'selector', selector: '#x', url: 'index.html' }).join(), /absolute http:, https: or file: URL/);
  assert.match(validatePointer({ kind: 'selector', selector: '#x', url: 'javascript:void(0)' }).join(), /absolute http:, https: or file: URL/);
  assert.match(validatePointer({ kind: 'measurement', value: 3, threshold: 'at most 2', path: 'a.css', line: 1, url: 'a.html' }).join(), /absolute/);
});

test('a pointer field holding an unexpanded shell variable is rejected', () => {
  assert.match(validatePointer({ kind: 'selector', selector: '#x', url: '$U' }).join(), /unexpanded shell variable \(\$U\)/);
  assert.match(validatePointer({ kind: 'selector', selector: '#x', url: 'file://${PAGE}' }).join(), /unexpanded shell variable \(\$\{PAGE\}\)/);
  assert.match(validatePointer({ kind: 'screenshot', path: '$WORK/shot.png', region: 'top' }).join(), /"path" holds an unexpanded shell variable/);
  assert.deepEqual(validatePointer({ kind: 'selector', selector: 'a[href$="signup"]', url: 'http://h/', note: 'Costs $5 a month.' }), []);
});

test('pointers are verified against the project when it is given', (t) => {
  const project = tempFolder(t);
  writeFileSync(path.join(project, 'a.css'), 'one\ntwo\nthree');
  writeFileSync(path.join(project, 'shot.png'), '');
  assert.deepEqual(validatePointer({ kind: 'file', path: 'a.css', line: 3 }, { projectRoot: project }), []);
  assert.match(validatePointer({ kind: 'file', path: 'a.css', line: 4 }, { projectRoot: project }).join(), /past the end/);
  assert.match(validatePointer({ kind: 'file', path: 'b.css', line: 1 }, { projectRoot: project }).join(), /not found/);
  assert.deepEqual(validatePointer({ kind: 'screenshot', path: 'shot.png', region: 'top banner' }, { projectRoot: project }), []);
  assert.match(validatePointer({ kind: 'screenshot', path: 'other.png', region: 'top' }, { projectRoot: project }).join(), /not found/);
});

test('a fail needs at least one pointer of a kind the rule accepts', () => {
  assert.match(validateFinding({ state: 'fail', evidence: [] }, measuredRule).join(), /at least one/);
  assert.match(validateFinding({ state: 'fail', evidence: [{ kind: 'file', path: 'a', line: 1 }] }, measuredRule).join(), /accepts measurement/);
  assert.deepEqual(validateFinding({ state: 'fail', evidence: [{ kind: 'measurement', value: '2:1', threshold: '4.5:1', selector: '#x', url: 'http://h/' }] }, measuredRule), []);
});

test('a judged pass on a veto or major rule must say what was inspected', () => {
  assert.match(validateFinding({ state: 'pass' }, judgedRule, { method: 'judged' }).join(), /inspected/);
  assert.deepEqual(validateFinding({ state: 'pass', inspected: 'Screenshot at 1280 px' }, judgedRule, { method: 'judged' }), []);
  assert.deepEqual(validateFinding({ state: 'pass' }, { ...judgedRule, severity: 'minor' }, { method: 'judged' }), []);
  assert.deepEqual(validateFinding({ state: 'pass' }, measuredRule, { method: 'measured' }), []);
});

test('n/a is allowed only for a rule with a condition, and needs a reason', () => {
  assert.match(validateFinding({ state: 'n/a', reason: 'blank page' }, judgedRule).join(), /always applies/);
  assert.match(validateFinding({ state: 'n/a' }, judgedRuleWithCondition).join(), /reason/);
  assert.deepEqual(validateFinding({ state: 'n/a', reason: 'The page is an empty loading screen.' }, judgedRuleWithCondition), []);
});

test('an unrecognised state is rejected', () => {
  assert.match(validateFinding({ state: 'partial' }, judgedRule).join(), /state must be/);
});
