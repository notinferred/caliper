import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadSkillCatalog } from '../scripts/lib/catalog.mjs';
import { REPO } from './helpers.mjs';

const table = readFileSync(path.join(REPO, 'skills', 'design', 'references', 'routing.md'), 'utf8');
const rows = [...table.matchAll(/^\| `([a-z0-9-]+)` \| ([A-Z]{3}) \| ([^|]+?) \|/gm)].map(([, name, layer, phase]) => ({ name, layer, phase: phase === '—' ? null : phase }));
const { skills } = loadSkillCatalog();
const v1 = skills.filter((skill) => skill.status === 'v1' && skill.name !== 'design');

test('the routing table lists every v1 skill except the router itself', () => {
  const listed = new Set(rows.map((row) => row.name));
  assert.deepEqual(v1.map((skill) => skill.name).filter((name) => !listed.has(name)), []);
});

test('the routing table names only v1 skills, each once, with the catalog layer and phase', () => {
  assert.equal(new Set(rows.map((row) => row.name)).size, rows.length);
  for (const row of rows) {
    const skill = v1.find((entry) => entry.name === row.name);
    assert.ok(skill, `${row.name} is not a v1 skill in catalog/skills.json`);
    assert.equal(row.layer, skill.layer, `${row.name} layer`);
    assert.equal(row.phase, skill.phase, `${row.name} phase`);
  }
});

test('the router and the table never route to a skill the catalog does not have', () => {
  const known = new Set(skills.map((skill) => skill.name));
  const router = readFileSync(path.join(REPO, 'skills', 'design', 'SKILL.md'), 'utf8');
  for (const text of [router, table]) {
    for (const [, name] of text.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)+)`/g)) {
      assert.ok(known.has(name), `${name} is named but is not in catalog/skills.json`);
    }
  }
});
