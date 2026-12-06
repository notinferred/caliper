import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { inspectIntentText, REQUIREMENTS } from '../scripts/measure/checks/intent-files.mjs';
import { validatePointer } from '../scripts/lib/evidence.mjs';
import { FIXTURES, REPO, runScript, tempFolder } from './helpers.mjs';

const RULES = 'INT-001,INT-002,INT-003';
const sources = path.join(FIXTURES, 'source');

function measure(t, project, args, options) {
  const out = path.join(tempFolder(t), 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', path.join(project, 'design'), '--source', project, '--out', out, ...args], options);
  return { ...run, out, output: JSON.parse(readFileSync(out, 'utf8')) };
}

test('intent-files: the passing project exits 0 and every rule passes', (t) => {
  const run = measure(t, path.join(sources, 'intent-files-pass'), ['--rules', RULES]);
  assert.equal(run.status, 0, run.stderr || run.stdout);
  assert.deepEqual(run.output.findings.map((finding) => finding.state), ['pass', 'pass', 'pass']);
});

test('intent-files: the failing project exits 1, and every pointer holds against the project', (t) => {
  const project = path.join(sources, 'intent-files-fail');
  const run = measure(t, project, ['--rules', RULES]);
  assert.equal(run.status, 1, run.stderr || run.stdout);
  const byRule = Object.fromEntries(run.output.findings.map((finding) => [finding.rule, finding]));
  assert.deepEqual(byRule['INT-001'].values.gaps, ['"## Audience" has no content', 'no "## Constraints" section']);
  assert.deepEqual(byRule['INT-002'].evidence, [{ kind: 'file', path: 'design/principles.md', absent: true, note: 'principles.md does not exist in the design folder' }]);
  assert.match(byRule['INT-003'].evidence[0].note, /unfilled template/);
  for (const finding of run.output.findings) {
    assert.equal(finding.state, 'fail');
    for (const pointer of finding.evidence) assert.deepEqual(validatePointer(pointer, { projectRoot: project }), []);
  }
});

test('intent-files: the untouched templates count as unfilled', () => {
  for (const { file, ...requirement } of Object.values(REQUIREMENTS)) {
    const text = readFileSync(path.join(REPO, 'templates', 'design', file), 'utf8');
    const gaps = inspectIntentText(text, requirement);
    assert.match(gaps[0].problem, /unfilled template/, file);
    assert.ok(gaps.length > 1, `${file}: the template's sections must also read as empty`);
  }
});

test('intent-files: a section holding only comments or a subheading is empty; text under a subheading is content', () => {
  const requirement = { sections: ['Audience'], numberedItem: false };
  assert.equal(inspectIntentText('## Audience\n<!-- who -->\n\n## Next\ntext', requirement).length, 1);
  assert.equal(inspectIntentText('## Audience\n### Primary\n', requirement).length, 1);
  assert.deepEqual(inspectIntentText('## audience\n### Primary\nBookkeepers', requirement), []);
  assert.equal(inspectIntentText('1. <!-- principle -->', { sections: [], numberedItem: true }).length, 1);
});

test('intent-files: the design folder named in caliper.json is the one checked', (t) => {
  const project = tempFolder(t);
  cpSync(path.join(sources, 'intent-files-pass', 'design'), path.join(project, 'docs', 'product-design'), { recursive: true });
  writeFileSync(path.join(project, 'caliper.json'), JSON.stringify({ designDir: 'docs/product-design' }));
  const out = path.join(project, 'measured.json');
  const run = runScript('scripts/measure/run.mjs', ['--target', path.join(project, 'docs', 'product-design'), '--source', project, '--rules', RULES, '--out', out]);
  assert.equal(run.status, 0, run.stderr || run.stdout);
});

test('absent-file pointers: valid only while the file is missing, and never with a line', (t) => {
  const project = tempFolder(t);
  writeFileSync(path.join(project, 'here.md'), 'x');
  assert.deepEqual(validatePointer({ kind: 'file', path: 'gone.md', absent: true }, { projectRoot: project }), []);
  assert.match(validatePointer({ kind: 'file', path: 'here.md', absent: true }, { projectRoot: project }).join(), /not absent/);
  assert.match(validatePointer({ kind: 'file', path: 'gone.md', absent: true, line: 1 }).join(), /no "line"/);
});

test('intent-audit runs on a folder target without a browser: no tools needed, no page opened', (t) => {
  // A copy of the scripts with no node_modules or .tools beside them, so a browser could not start if one were asked for.
  const copy = tempFolder(t);
  for (const folder of ['scripts', 'catalog', '.claude-plugin']) cpSync(path.join(REPO, folder), path.join(copy, folder), { recursive: true });
  const run = measure(t, path.join(sources, 'intent-files-fail'), ['--gate', 'intent-audit', '--tools-dir', path.join(copy, 'tools')], { root: copy });
  assert.equal(run.status, 1, run.stderr || run.stdout);
  assert.equal(run.output.tools, null);
  assert.equal(run.output.url, null);
  assert.deepEqual(run.output.problems, []);
});

test('intent-audit: a filled-in project with every judged rule passing gets SHIP', (t) => {
  const project = tempFolder(t);
  cpSync(path.join(sources, 'intent-files-pass'), project, { recursive: true });
  const work = tempFolder(t);
  const measured = path.join(work, 'measured.json');
  assert.equal(runScript('scripts/measure/run.mjs', ['--target', path.join(project, 'design'), '--source', project, '--gate', 'intent-audit', '--out', measured]).status, 0);
  const judged = path.join(work, 'judged.json');
  const judgedRules = ['INT-004', 'INT-005', 'INT-006', 'INT-007', 'INT-008', 'INT-009', 'INT-010', 'INT-011'];
  writeFileSync(judged, JSON.stringify({ findings: judgedRules.map((rule) => ({ rule, state: 'pass', inspected: 'The design folder files of the fixture.' })) }));
  const run = runScript('scripts/audit.mjs', ['--gate', 'intent-audit', '--project', project, '--measured', measured, '--judged', judged, '--dry-run']);
  assert.equal(run.status, 0, run.stderr || run.stdout);
  assert.match(run.stdout, /Verdict: SHIP/);
  assert.match(run.stdout, /intent: on file/);
});

test('intent-audit: an empty project gets FIX, with content rules n/a and the gaps reported once', (t) => {
  const project = tempFolder(t);
  mkdirSync(path.join(project, 'design'));
  const work = tempFolder(t);
  const measured = path.join(work, 'measured.json');
  assert.equal(runScript('scripts/measure/run.mjs', ['--target', path.join(project, 'design'), '--source', project, '--gate', 'intent-audit', '--out', measured]).status, 1);
  const notFilled = 'The file it reads is absent; the existence rule reports that.';
  const judged = path.join(work, 'judged.json');
  const judgedRules = ['INT-004', 'INT-005', 'INT-006', 'INT-007', 'INT-008', 'INT-009', 'INT-010', 'INT-011'];
  writeFileSync(judged, JSON.stringify({ findings: judgedRules.map((rule) => ({ rule, state: 'n/a', reason: notFilled })) }));
  const run = runScript('scripts/audit.mjs', ['--gate', 'intent-audit', '--project', project, '--measured', measured, '--judged', judged, '--date', '2026-12-06']);
  assert.equal(run.status, 1, run.stderr || run.stdout);
  assert.match(run.stdout, /Verdict: FIX/);
  assert.match(run.stdout, /intent: no intent on file/);
  assert.doesNotMatch(run.stdout, /Warning/);
  const saved = readdirSync(path.join(project, 'design', 'audits', 'intent-audit'));
  assert.deepEqual(saved.sort(), ['2026-12-06-design.json', '2026-12-06-design.md']);
  assert.match(readFileSync(path.join(project, 'design', 'audits', 'intent-audit', '2026-12-06-design.md'), 'utf8'), /`design\/product\.md` \(absent\)/);
});
