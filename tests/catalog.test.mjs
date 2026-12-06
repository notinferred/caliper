import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { validateRule, validateSkillEntry, loadBenchmarks, loadSkillCatalog, loadGates, rulesForGate } from '../scripts/lib/catalog.mjs';
import { FIXTURES } from './helpers.mjs';

// The first rule of the fixture catalog: a valid measured rule that does not change when the real catalogs do.
const validRule = () => JSON.parse(readFileSync(path.join(FIXTURES, 'catalog', 'benchmarks', 'INF.json'), 'utf8')).rules[0];

test('the repository catalogs are valid', () => {
  assert.deepEqual(loadBenchmarks().problems, []);
  assert.deepEqual(loadSkillCatalog().problems, []);
  assert.deepEqual(loadGates().problems, []);
});

test('the skill catalog holds the 29 skills of the architecture: 24 in v1, 5 later', () => {
  const { skills } = loadSkillCatalog();
  assert.equal(skills.length, 29);
  assert.equal(skills.filter((skill) => skill.status === 'v1').length, 24);
  assert.equal(skills.filter((skill) => skill.status === 'later').length, 5);
});

test('a rule missing any field is rejected', () => {
  for (const field of ['id', 'statement', 'method', 'check', 'evidence', 'severity', 'quality', 'source']) {
    const rule = validRule();
    delete rule[field];
    assert.ok(validateRule(rule, 'INF').length, `missing ${field}`);
  }
});

test('rule ids, sources and fields are checked', () => {
  const problemsWith = (change) => {
    const rule = validRule();
    change(rule);
    return validateRule(rule, 'INF').join('\n');
  };
  assert.equal(problemsWith(() => {}), '');
  assert.match(problemsWith((rule) => { rule.id = 'INF-1'; }), /three digits/);
  assert.match(problemsWith((rule) => { rule.id = 'STR-001'; }), /does not match catalog layer/);
  assert.match(problemsWith((rule) => { rule.source.url = 'http://example.com'; }), /https URL/);
  assert.match(problemsWith((rule) => { delete rule.source.url; }), /https URL/);
  assert.match(problemsWith((rule) => { rule.severity = 'critical'; }), /severity/);
  assert.match(problemsWith((rule) => { rule.quality = 'usability'; }), /quality/);
  assert.match(problemsWith((rule) => { rule.statement = 'No full stop'; }), /one sentence/);
  assert.match(problemsWith((rule) => { rule.check = { steps: ['look'] }; }), /check\.name/);
  assert.match(problemsWith((rule) => { rule.evidence.kinds = ['vibe']; }), /evidence\.kinds/);
  assert.match(problemsWith((rule) => { rule.score = 10; }), /unknown field "score"/);
  assert.match(problemsWith((rule) => { rule.retired = { on: 'soon' }; }), /retired/);
  assert.equal(problemsWith((rule) => { rule.retired = { on: '2027-01-01', reason: 'Replaced by INF-010.' }; }), '');
});

test('a skill entry needs every field and a valid layer, phase and warrant', () => {
  const { skills } = loadSkillCatalog();
  const entry = { ...skills.find((skill) => skill.name === 'interface-audit') };
  assert.deepEqual(validateSkillEntry(entry), []);
  assert.match(validateSkillEntry({ ...entry, phase: 'Build' }).join(), /phase/);
  assert.match(validateSkillEntry({ ...entry, id: 'STR-5' }).join(), /id must be/);
  assert.match(validateSkillEntry({ ...entry, warrant: { basis: 'nice to have', detail: 'x' } }).join(), /warrant/);
  assert.match(validateSkillEntry({ ...entry, phase: 'Define' }).join(), /Verify/);
  assert.match(validateSkillEntry({ ...entry, name: 'Interface_Audit' }).join(), /lowercase/);
});

test('gates select rules by layer, by quality tag, or all, and skip retired rules', () => {
  const rules = [
    { id: 'INF-001', quality: 'accessibility' },
    { id: 'INF-002', quality: null },
    { id: 'ACT-001', quality: 'accessibility' },
    { id: 'ACT-002', quality: 'accessibility', retired: { on: '2026-01-01', reason: 'x' } },
  ];
  const ids = (select) => rulesForGate({ select }, rules).map((rule) => rule.id);
  assert.deepEqual(ids({ layers: ['INF'] }), ['INF-001', 'INF-002']);
  assert.deepEqual(ids({ quality: ['accessibility'] }), ['INF-001', 'ACT-001']);
  assert.deepEqual(ids({ all: true }), ['INF-001', 'INF-002', 'ACT-001']);
});
