import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { buildInventory, scanFile, componentFor } from '../scripts/inventory.mjs';
import { FIXTURES, runScript, tempFolder } from './helpers.mjs';

const projectDir = path.join(FIXTURES, 'project');

test('collects tokens from custom properties, Sass variables and the Tailwind theme', () => {
  const { tokens } = buildInventory(projectDir);
  const names = tokens.map((token) => `${token.kind}:${token.name}=${token.value}@${token.file}:${token.line}`).sort();
  assert.deepEqual(names, [
    'custom-property:--color-accent=rgb(31 95 191)@styles/tokens.css:3',
    'custom-property:--color-text=#1a1a1a@styles/tokens.css:2',
    'custom-property:--space-2=0.5rem@styles/tokens.css:4',
    'sass-variable:$radius=4px@styles/app.scss:1',
    'tailwind-theme:brand=#1f5fbf@tailwind.config.js:4',
  ]);
});

test('collects literals outside token definitions, with file and line, and skips comments and build output', () => {
  const { literals } = buildInventory(projectDir);
  const found = literals.map((literal) => `${literal.type}:${literal.value}@${literal.file}:${literal.line}`).sort();
  assert.deepEqual(found, [
    'colour:#333333@src/components/Button.tsx:2',
    'colour:#cccccc@styles/app.scss:6',
    'colour:hsl(0 0% 98%)@src/components/Card.vue:5',
    'length:12px@styles/app.scss:5',
    'length:13px@src/components/Button.tsx:2',
    'length:8px@src/components/Card.vue:2',
  ]);
});

test('finds component files by convention and leaves out route files', () => {
  const { components } = buildInventory(projectDir);
  assert.deepEqual(components.map((component) => component.file), ['src/components/Button.tsx', 'src/components/Card.vue']);
  assert.equal(componentFor('src/routes/+page.svelte'), null);
  assert.equal(componentFor('src/lib/Modal.svelte').framework, 'svelte');
  assert.equal(componentFor('src/components/button/index.jsx').name, 'button');
  assert.equal(componentFor('src/utils/format.ts'), null);
  assert.equal(componentFor('src/components/Button.stories.tsx'), null);
});

test('a custom property value is a token, not a literal, even with other declarations on the line', () => {
  const { tokens, literals } = scanFile('a.css', '.x { color: #ff0000; --gap: 12px; }');
  assert.deepEqual(tokens.map((token) => token.name), ['--gap']);
  assert.deepEqual(literals.map((literal) => literal.value), ['#ff0000']);
});

test('inventory.mjs writes inventory.json and a README into the design folder, with no timestamps', (t) => {
  const out = tempFolder(t);
  const run = runScript('scripts/inventory.mjs', ['--source', projectDir, '--out', out]);
  assert.equal(run.status, 0, run.stderr);
  const first = readFileSync(path.join(out, 'inventory.json'), 'utf8');
  assert.equal(JSON.parse(first).summary.components, 2);
  assert.match(readFileSync(path.join(out, 'README.md'), 'utf8'), /Do not edit/);
  runScript('scripts/inventory.mjs', ['--source', projectDir, '--out', out]);
  assert.equal(readFileSync(path.join(out, 'inventory.json'), 'utf8'), first, 'a second run on unchanged code gives the same file');
});
