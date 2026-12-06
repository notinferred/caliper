import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { resolveDesignDir, readIntent, gitBlobHash, UNFILLED_MARKER } from '../scripts/lib/project.mjs';
import { setupDesign } from '../scripts/setup-design.mjs';
import { tempFolder } from './helpers.mjs';

test('the design folder is design/ unless caliper.json names another', (t) => {
  const root = tempFolder(t);
  assert.equal(resolveDesignDir(root).relative, 'design');
  writeFileSync(path.join(root, 'caliper.json'), JSON.stringify({ designDir: 'docs/design' }));
  assert.equal(resolveDesignDir(root).absolute, path.join(root, 'docs', 'design'));
  writeFileSync(path.join(root, 'caliper.json'), JSON.stringify({ designDir: '../elsewhere' }));
  assert.throws(() => resolveDesignDir(root), /inside the project/);
});

test('the version hash equals git hash-object', () => {
  assert.equal(gitBlobHash(Buffer.from('hello\n')), 'ce013625030ba8dba906f756967f9e9ca394464a');
});

test('intent status: none, partial, unfilled templates and on file', (t) => {
  const root = tempFolder(t);
  const design = path.join(root, 'design');
  assert.equal(readIntent(design, root).status, 'no intent on file');
  mkdirSync(design);
  writeFileSync(path.join(design, 'product.md'), '# Product\n');
  const partial = readIntent(design, root);
  assert.equal(partial.status, 'partial (missing or unfilled: principles.md, voice.md)');
  assert.match(partial.files[0].version, /^git-blob:[0-9a-f]{40}$/);
  assert.equal(partial.files[0].path, 'design/product.md');
  writeFileSync(path.join(design, 'principles.md'), `${UNFILLED_MARKER}\n# Principles\n`);
  writeFileSync(path.join(design, 'voice.md'), '# Voice\n');
  assert.equal(readIntent(design, root).status, 'partial (missing or unfilled: principles.md)');
  writeFileSync(path.join(design, 'principles.md'), '# Principles\n');
  assert.equal(readIntent(design, root).status, 'on file');
});

test('setup creates missing files from the templates and never overwrites', (t) => {
  const root = tempFolder(t);
  mkdirSync(path.join(root, 'design'));
  writeFileSync(path.join(root, 'design', 'product.md'), 'Our own product notes\n');
  const first = setupDesign({ projectRoot: root });
  assert.ok(first.kept.includes('design/product.md'));
  assert.ok(first.created.includes('design/exceptions.md'));
  assert.ok(first.created.includes('design/audits/README.md'));
  assert.equal(readFileSync(path.join(root, 'design', 'product.md'), 'utf8'), 'Our own product notes\n');
  assert.equal(setupDesign({ projectRoot: root }).created.length, 0);
  assert.equal(readIntent(path.join(root, 'design'), root).status, 'partial (missing or unfilled: principles.md, voice.md)');
});

test('setup in another folder records it in caliper.json', (t) => {
  const root = tempFolder(t);
  const { created } = setupDesign({ projectRoot: root, designDir: 'docs/design' });
  assert.ok(created.includes('caliper.json'));
  assert.ok(existsSync(path.join(root, 'docs', 'design', 'voice.md')));
  assert.equal(resolveDesignDir(root).relative, 'docs/design');
  assert.throws(() => setupDesign({ projectRoot: root, designDir: '../outside' }), /inside the project/);
});
