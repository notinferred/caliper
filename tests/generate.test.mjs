import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { findDrift, benchmarkMarkdown, generatedFiles } from '../scripts/generate.mjs';
import { loadBenchmarks } from '../scripts/lib/catalog.mjs';
import { FIXTURES, REPO, runScript } from './helpers.mjs';

test('generated files in the repository match the catalogs', () => {
  assert.deepEqual(findDrift(), []);
});

test('generation is deterministic', () => {
  assert.deepEqual(generatedFiles(), generatedFiles());
});

test('a benchmark file shows every rule with its full definition', () => {
  const { catalogs } = loadBenchmarks(path.join(FIXTURES, 'catalog'));
  const { layer, catalog } = catalogs.find((entry) => entry.layer === 'INF');
  const markdown = benchmarkMarkdown(layer, catalog.rules);
  for (const rule of catalog.rules) {
    assert.ok(markdown.includes(`## ${rule.id}`), rule.id);
    assert.ok(markdown.includes(rule.source.url), `${rule.id} source`);
  }
  const retired = benchmarkMarkdown(layer, [{ ...catalog.rules[0], retired: { on: '2027-01-01', reason: 'Replaced.' } }]);
  assert.match(retired, /INF-001 \(retired\)/);
});

test('a benchmark file without a catalog counts as drift', (t) => {
  const stray = path.join(REPO, 'references', 'benchmarks', 'ZZZ.md');
  writeFileSync(stray, '# stray\n');
  t.after(() => rmSync(stray, { force: true }));
  assert.match(findDrift().join(), /ZZZ\.md \(no catalog for it\)/);
});

test('generate.mjs --check exits 0 when nothing drifted', () => {
  assert.equal(runScript('scripts/generate.mjs', ['--check']).status, 0);
});
