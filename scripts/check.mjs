#!/usr/bin/env node
// Runs every automated check: catalogs, skills, generated files, check registry, then the test suite. No model calls.
import { parseArgs } from 'node:util';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, loadBenchmarks, loadSkillCatalog, loadGates, activeRules } from './lib/catalog.mjs';
import { lintSkill, skillFolders, skillCatalogProblems, SKILLS_DIR } from './lib/skills.mjs';
import { findDrift } from './generate.mjs';
import { loadChecks } from './measure/run.mjs';
import { EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';
import { checkWcagCoverage } from './wcag-coverage.mjs';

const HELP = `Usage: node scripts/check.mjs [--allow-missing] [--skip-tests]

Runs every automated check of the repository, then the test suite (npm test).

  --allow-missing  Allow v1 skills in catalog/skills.json that have no folder yet (only while the build is in progress)
  --skip-tests     Run the static checks only
  --help           Show this help

Exit codes: 0 all checks passed; 1 at least one failed; 2 a check could not run.`;

const FIXTURE_PAGES = path.join(REPO_ROOT, 'tests', 'fixtures', 'pages');
const FIXTURE_SOURCES = path.join(REPO_ROOT, 'tests', 'fixtures', 'source');

export async function checkRegistryProblems(rules) {
  const problems = [];
  const checks = await loadChecks();
  const measured = activeRules(rules).filter((rule) => rule.method === 'measured');
  for (const check of checks) {
    const at = `scripts/measure/checks/${check.file}`;
    if (typeof check.name !== 'string' || `${check.name}.mjs` !== check.file) problems.push(`${at}: must export name equal to its file name`);
    if (!Array.isArray(check.rules) || !check.rules.length) problems.push(`${at}: must export rules, the ids it decides`);
    if (!['browser', 'source'].includes(check.needs)) problems.push(`${at}: must export needs, "browser" or "source"`);
    if (typeof check.run !== 'function') problems.push(`${at}: must export an async run function`);
    for (const id of check.rules ?? []) {
      const rule = measured.find((candidate) => candidate.id === id);
      if (!rule) problems.push(`${at}: decides ${id}, which is not an active measured rule`);
      else if (rule.check.name !== check.name) problems.push(`${at}: decides ${id}, but ${id}'s check.name is ${rule.check.name}`);
    }
    const fixtures = check.needs === 'source'
      ? [path.join(FIXTURE_SOURCES, `${check.name}-pass`), path.join(FIXTURE_SOURCES, `${check.name}-fail`)]
      : [path.join(FIXTURE_PAGES, `${check.name}-pass.html`), path.join(FIXTURE_PAGES, `${check.name}-fail.html`)];
    for (const fixture of fixtures) if (!existsSync(fixture)) problems.push(`${at}: fixture ${path.relative(REPO_ROOT, fixture)} is missing`);
  }
  for (const rule of measured) {
    if (!checks.some((check) => check.name === rule.check.name && check.rules?.includes(rule.id))) {
      problems.push(`${rule.id} is measured by "${rule.check.name}", but no module in scripts/measure/checks/ decides it`);
    }
  }
  return problems;
}

function gateSkillProblems(skills, gates) {
  const problems = [];
  const gateNames = new Set(gates.map((gate) => gate.name));
  for (const skill of skills.filter((entry) => entry.name.endsWith('-audit'))) {
    if (!gateNames.has(skill.name)) problems.push(`catalog/skills.json lists gate ${skill.name}, but catalog/gates.json does not define it`);
  }
  for (const gate of gates) {
    if (!skills.some((skill) => skill.name === gate.name)) problems.push(`catalog/gates.json defines ${gate.name}, but catalog/skills.json has no skill of that name`);
  }
  return problems;
}

async function staticChecks({ allowMissing }) {
  const results = [];
  const record = (name, problems, notes = []) => results.push({ name, problems, notes });

  const benchmarks = loadBenchmarks();
  record(`Benchmark catalogs (${benchmarks.rules.length} rules)`, benchmarks.problems);
  const skills = loadSkillCatalog();
  record(`Skill catalog (${skills.skills.length} skills)`, skills.problems);
  const gates = loadGates();
  record(`Gates (${gates.gates.length})`, [...gates.problems, ...gateSkillProblems(skills.skills, gates.gates)]);

  const folders = skillFolders();
  const lint = folders.map((folder) => lintSkill(path.join(SKILLS_DIR, folder)));
  const coverage = skillCatalogProblems(skills.skills, { allowMissing });
  record(`Skill files (${folders.length})`, [...lint.flatMap((entry) => entry.problems), ...coverage.problems], [...lint.flatMap((entry) => entry.warnings), ...coverage.notes]);

  try {
    record('Measuring check registry', await checkRegistryProblems(benchmarks.rules));
  } catch (error) {
    record('Measuring check registry', [`could not load the checks: ${error.message}`]);
  }
  const wcag = checkWcagCoverage({ allowMissing });
  record('WCAG 2.2 A/AA coverage', wcag.problems, wcag.notes);
  try {
    record('Generated files match catalogs', findDrift().map((file) => `${file} is out of date; run npm run generate`));
  } catch (error) {
    record('Generated files match catalogs', [`could not generate: ${error.message}`]);
  }
  return results;
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { 'allow-missing': { type: 'boolean' }, 'skip-tests': { type: 'boolean' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }

  const results = await staticChecks({ allowMissing: values['allow-missing'] });
  let failed = false;
  for (const { name, problems, notes } of results) {
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}`);
    for (const problem of problems) console.log(`     - ${problem}`);
    for (const note of notes) console.log(`     note: ${note}`);
    failed ||= problems.length > 0;
  }
  if (!values['skip-tests']) {
    console.log('\nTests (npm test):');
    const test = spawnSync('npm', ['test', '--silent'], { cwd: REPO_ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
    if (test.status !== 0) failed = true;
    console.log(`${test.status === 0 ? 'ok  ' : 'FAIL'} Tests`);
  }
  console.log(failed ? '\nChecks failed.' : '\nAll checks passed.');
  return failed ? EXIT.FAILURES : EXIT.OK;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
