import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  checkAutoCommand,
  checkDescription,
  checkDesignCommand,
  checkManifest,
  checkReferences,
  checkSkillFile,
  checkSkillMentions,
  findSkills,
  parseFrontmatter,
  runChecks,
  skillLocation,
  tableRows,
} from '../scripts/check.mjs';

const GOOD = 'Use when someone asks for a flow; produces a flow file. Not for a single form, use form-design.';

function skillFile(name, description = GOOD) {
  return `---\nname: ${name}\ndescription: "${description}"\n---\n\nBody.\n`;
}

/** Writes files into a fresh temporary folder and returns its path; the caller removes it. */
function fixture(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'caliper-check-'));
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  }
  return root;
}

const DESIGN_COMMAND = '| Phase | Skill | Use when |\n|---|---|---|\n| produce | user-flows | x |\n| produce | form-design | x |\n';
const AUTO_COMMAND = ['| Folder | Owns the decision | Status | Entry point |', '|---|---|---|---|',
  ...['product', 'architecture', 'engineering', 'writing', 'operations', 'moments'].map((folder) => `| ${folder} | x | not built | none |`),
  '| design | x | built | Follow `commands/design.md` |'].join('\n');

function wholeLibrary(overrides = {}) {
  const files = {
    '.claude-plugin/plugin.json': JSON.stringify({ name: 'caliper', skills: ['./design/produce/', './protocol/'] }),
    'design/produce/user-flows/SKILL.md': skillFile('user-flows', 'Use when someone maps a flow; produces a flow. Not for a form, use form-design.'),
    'design/produce/form-design/SKILL.md': skillFile('form-design', 'Use when someone designs a form; produces a form spec. Not for a flow, use user-flows.'),
    'protocol/setup/SKILL.md': skillFile('setup', 'Use when starting; produces the design folder. Not for the product brief, which belongs to Product.'),
    'commands/design.md': DESIGN_COMMAND,
    'commands/auto.md': AUTO_COMMAND,
  };
  for (const folder of ['product', 'design', 'architecture', 'engineering', 'writing', 'operations', 'moments']) files[`${folder}/README.md`] = '# x\n';
  return fixture({ ...files, ...overrides });
}

test('parseFrontmatter reads quoted and plain values, and returns null without a block', () => {
  assert.deepEqual(parseFrontmatter('---\nname: a\ndescription: "b: c"\n---\nbody'), { name: 'a', description: 'b: c' });
  assert.equal(parseFrontmatter('no frontmatter'), null);
});

test('skillLocation accepts Design phase folders and protocol, and nothing else', () => {
  assert.deepEqual(skillLocation('design/produce/user-flows'), { discipline: 'design', phase: 'produce' });
  assert.deepEqual(skillLocation('protocol/setup'), { protocol: true });
  assert.equal(skillLocation('skills/user-flows'), null);
  assert.equal(skillLocation('design/build/user-flows'), null);
  assert.equal(skillLocation('product/understand/personas'), null, 'Product has no phases until it is built');
  assert.equal(skillLocation('design/produce/user-flows/extra'), null);
});

test('checkDescription accepts the pattern and a near-miss owned by a discipline or phase', () => {
  const names = new Set(['form-design']);
  assert.deepEqual(checkDescription(GOOD, names), []);
  assert.deepEqual(checkDescription('Use when x; produces y. Not for code, which belongs to the Engineering discipline (not built yet).', names), []);
  assert.deepEqual(checkDescription('Use when x; produces y. Not for fixing it, which is the produce phase\'s work; not for a form, use form-design.', names), []);
});

test('checkDescription rejects a missing part and a skill that does not exist', () => {
  const names = new Set(['form-design']);
  assert.match(checkDescription('When x; produces y. Not for z, use form-design.', names).join(), /Use when/);
  assert.match(checkDescription('Use when x, produces y. Not for z, use form-design.', names).join(), /produces/);
  assert.match(checkDescription('Use when x; produces y.', names).join(), /Not for/);
  assert.match(checkDescription('Use when x; produces y. Not for z, use build-ui.', names).join(), /"build-ui", which is not a skill/);
  assert.match(checkDescription('Use when x; produces y. Not for z, ask someone.', names).join(), /must end with/);
});

test('checkSkillFile requires the name to equal the folder', () => {
  const root = fixture({ 'design/produce/user-flows/SKILL.md': skillFile('flows') });
  try {
    const [skill] = findSkills(root);
    assert.match(checkSkillFile(root, skill, new Set(['form-design'])).join(), /must equal its folder "user-flows"/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('checkReferences finds plugin-root and local references that do not exist', () => {
  const root = fixture({
    'design/produce/a/SKILL.md': 'See `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md` and `references/format.md` and `${CLAUDE_PLUGIN_ROOT}/scripts/gone.mjs`.',
    'design/produce/a/references/format.md': 'x',
    'protocol/references/shared-files.md': 'x',
  });
  try {
    assert.deepEqual(checkReferences(root, 'design/produce/a/SKILL.md'), ['design/produce/a/SKILL.md: points at scripts/gone.mjs, which does not exist']);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('tableRows reads only the table with the named first column', () => {
  const text = '| Other | x |\n|---|---|\n| no | no |\n\n| Phase | Skill |\n|---|---|\n| produce | a |\n';
  assert.deepEqual(tableRows(text, 'Phase'), [['produce', 'a']]);
});

test('checkDesignCommand reports a skill named but missing, and a skill on disk but left out', () => {
  const skills = [{ folder: 'design/produce/user-flows', name: 'user-flows' }, { folder: 'design/understand/research-synthesis', name: 'research-synthesis' }];
  const problems = checkDesignCommand('| Phase | Skill | Use when |\n|---|---|---|\n| produce | user-flows | x |\n| produce | build-ui | x |\n', skills);
  assert.deepEqual(problems, ['commands/design.md routes to produce/build-ui, which is not a skill in design/', 'commands/design.md leaves out understand/research-synthesis']);
});

test('checkAutoCommand requires every discipline once, marked skeleton or built exactly when it has skills', () => {
  const skills = [{ folder: 'design/produce/user-flows', name: 'user-flows' }];
  assert.deepEqual(checkAutoCommand(AUTO_COMMAND, skills), []);
  assert.deepEqual(checkAutoCommand(AUTO_COMMAND.replace('| design | x | built |', '| design | x | skeleton |'), skills), []);
  const wrong = AUTO_COMMAND.replace('| design | x | built |', '| design | x | not built |').replace('| moments | x | not built | none |\n', '');
  assert.deepEqual(checkAutoCommand(wrong, skills), ['commands/auto.md leaves out moments', 'commands/auto.md marks design "not built"; it has skills, so it is "skeleton" or "built"']);
  const product = AUTO_COMMAND.replace('| product | x | not built |', '| product | x | skeleton |');
  assert.deepEqual(checkAutoCommand(product, skills), ['commands/auto.md marks product "skeleton"; it has no skills, so it is "not built"']);
});

test('checkSkillMentions flags caliper:<name> for a skill that does not exist', () => {
  assert.deepEqual(checkSkillMentions('commands/x.md', 'run `caliper:setup`, then `caliper:no-such-skill`', new Set(['setup'])), ['commands/x.md: names caliper:no-such-skill, which is not a skill']);
});

test('checkManifest requires exactly the phase folders that hold skills, plus protocol', () => {
  const skills = [{ folder: 'design/produce/user-flows' }, { folder: 'protocol/setup' }];
  assert.deepEqual(checkManifest({ skills: ['./design/produce', './protocol/'] }, skills), []);
  assert.deepEqual(checkManifest({ skills: ['./design/specify/', './protocol/'] }, skills), [
    'plugin.json lists ./design/specify/ under skills, but it holds no skill',
    'plugin.json does not list ./design/produce/ under skills, so its skills would not load',
  ]);
});

test('runChecks passes a consistent library and reports each kind of drift', () => {
  const good = wholeLibrary();
  const drifted = wholeLibrary({ 'skills/old/SKILL.md': skillFile('old'), 'design/produce/user-flows/SKILL.md': skillFile('user-flows', 'Use when x; produces y. Not for z, use build-ui.') });
  rmSync(path.join(drifted, 'writing', 'README.md'));
  try {
    assert.deepEqual(runChecks(good).problems, []);
    const problems = runChecks(drifted).problems.join('\n');
    assert.match(problems, /skills\/old\/SKILL.md: a skill must sit in/);
    assert.match(problems, /writing\/README.md is missing/);
    assert.match(problems, /"build-ui", which is not a skill/);
  } finally {
    rmSync(good, { recursive: true, force: true });
    rmSync(drifted, { recursive: true, force: true });
  }
});
