import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readJson } from '../scripts/lib/catalog.mjs';
import { WCAG_FILE, wcagCoverage, wcagListProblems, citesCriterion } from '../scripts/wcag-coverage.mjs';

const list = readJson(WCAG_FILE);

const criterion = (number, anchor, extra = {}) => ({ number, name: `Criterion ${number}`, level: 'A', url: `https://www.w3.org/TR/WCAG22/#${anchor}`, layers: ['INF'], ...extra });
const rule = (id, source, extra = {}) => ({ id, source: { name: 'WCAG 2.2', url: 'https://www.w3.org/TR/WCAG22/', ...source }, ...extra });

test('the list holds every WCAG 2.2 A and AA criterion and is well formed', () => {
  assert.deepEqual(wcagListProblems(list), []);
  assert.equal(list.criteria.length, 55);
  assert.equal(list.criteria.filter((entry) => entry.level === 'A').length, 31);
  assert.equal(list.criteria.filter((entry) => entry.level === 'AA').length, 24);
  // 4.1.1 Parsing is obsolete and removed in WCAG 2.2.
  assert.ok(!list.criteria.some((entry) => entry.number === '4.1.1'));
});

test('a criterion cited by no rule fails, and only warns under allow-missing', () => {
  const small = { criteria: [criterion('1.4.3', 'contrast-minimum'), criterion('1.4.10', 'reflow')] };
  const rules = [rule('INF-001', { clause: 'Success Criterion 1.4.3 Contrast (Minimum), Level AA' })];
  const strict = wcagCoverage(small, rules);
  assert.equal(strict.problems.length, 1);
  assert.match(strict.problems[0], /1\.4\.10/);
  const lenient = wcagCoverage(small, rules, { allowMissing: true });
  assert.deepEqual(lenient.problems, []);
  assert.match(lenient.notes[0], /1\.4\.10.*allowed by --allow-missing/);
});

test('a criterion recorded as out of scope with a reason needs no rule; without a reason it is malformed', () => {
  assert.deepEqual(wcagCoverage({ criteria: [criterion('1.2.4', 'captions-live', { out_of_scope: { reason: 'No live media in scope.' } })] }, []).problems, []);
  assert.equal(wcagListProblems({ criteria: [criterion('1.2.4', 'captions-live', { out_of_scope: {} })] }).length, 1);
});

test('a citation is the number in a WCAG clause or a link to the criterion; 1.4.1 is not 1.4.10', () => {
  const useOfColor = criterion('1.4.1', 'use-of-color');
  assert.equal(citesCriterion(rule('X', { clause: 'Success Criterion 1.4.10 Reflow' }), useOfColor), false);
  assert.equal(citesCriterion(rule('X', { clause: 'Success Criteria 1.4.1 and 1.4.11' }), useOfColor), true);
  assert.equal(citesCriterion(rule('X', { clause: '', url: 'https://www.w3.org/TR/WCAG22/#use-of-color' }), useOfColor), true);
  assert.equal(citesCriterion(rule('X', { name: 'Some book', clause: 'Section 1.4.1', url: 'https://example.org/' }), useOfColor), false);
});

test('a retired rule cites nothing', () => {
  const small = { criteria: [criterion('1.4.3', 'contrast-minimum')] };
  const retired = rule('INF-001', { clause: 'Success Criterion 1.4.3' }, { retired: { on: '2026-12-06', reason: 'Replaced.' } });
  assert.equal(wcagCoverage(small, [retired]).problems.length, 1);
});
