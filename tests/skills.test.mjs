import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { tempFolder } from './helpers.mjs';
import { parseSkillFile, descriptionProblems, bodyProblems, lintSkill, skillFolders, skillCatalogProblems, SKILLS_DIR } from '../scripts/lib/skills.mjs';

const goodBody = `
Does one thing, for a reason.

## Contract

- **Reads:** product.md.
- **Writes:** nothing.
- **Done when:** the user has the answer.
- **Next skill:** none.

## Steps

1. Do the thing.

## References

- none
`;

test('every skill folder in the repository passes the lint', () => {
  for (const folder of skillFolders()) {
    assert.deepEqual(lintSkill(path.join(SKILLS_DIR, folder)).problems, [], folder);
  }
});

test('frontmatter is read from single-line values, and unsafe plain values are caught', () => {
  const parsed = parseSkillFile('---\nname: demo\ndescription: "Use when x: y; produces z. Not for a, use b."\n---\nbody');
  assert.deepEqual(parsed.problems, []);
  assert.equal(parsed.fields.description, 'Use when x: y; produces z. Not for a, use b.');
  assert.match(parseSkillFile('---\nname: demo\ndescription: Use when x: y\n---\n').problems.join(), /wrap it in double quotes/);
  assert.match(parseSkillFile('---\nname: demo\ndescription: >\n  folded\n---\n').problems.join(), /one line/);
  assert.match(parseSkillFile('# no frontmatter').problems.join(), /must start/);
});

test('the description must follow the pattern', () => {
  assert.deepEqual(descriptionProblems('Use when people ask for a thing; produces the thing. Not for the other thing, use other-skill.'), []);
  assert.ok(descriptionProblems('Creates design tokens.').length);
  assert.ok(descriptionProblems('Use when x; produces y.').length, 'no near-miss');
  assert.match(descriptionProblems('Use when <x>; produces y. Not for z, use w.').join(), /angle brackets/);
  assert.match(descriptionProblems(`Use when ${'x'.repeat(1100)}; produces y. Not for z, use w.`).join(), /1024/);
});

test('the body must have purpose, Contract, Steps and References in order', () => {
  assert.deepEqual(bodyProblems(goodBody), []);
  assert.match(bodyProblems(goodBody.replace('## Steps', '## How')).join(), /exactly/);
  assert.match(bodyProblems(goodBody.replace('- **Writes:** nothing.\n', '')).join(), /Writes/);
  assert.match(bodyProblems(goodBody.replace('1. Do the thing.', '- Do the thing.')).join(), /numbered/);
  assert.match(bodyProblems(goodBody.replace('Does one thing, for a reason.', 'One.\n\nTwo.')).join(), /one paragraph/);
});

test('v1 skills without a folder fail unless explicitly allowed', (t) => {
  // A fixture skills folder, so the test does not depend on which skills the repository has written.
  const skillsDir = tempFolder(t);
  for (const folder of ['interface-audit', 'design-setup']) mkdirSync(path.join(skillsDir, folder));
  const catalog = [
    { name: 'interface-audit', status: 'v1' },
    { name: 'design-setup', status: 'v1' },
    { name: 'not-written-yet', status: 'v1' },
  ];
  assert.match(skillCatalogProblems(catalog, { skillsDir }).problems.join(), /not-written-yet/);
  const allowed = skillCatalogProblems(catalog, { allowMissing: true, skillsDir });
  assert.deepEqual(allowed.problems, []);
  assert.match(allowed.notes.join(), /not-written-yet/);
  assert.match(skillCatalogProblems([{ name: 'design-setup', status: 'v1' }], { skillsDir }).problems.join(), /skills\/interface-audit has no entry/);
});
