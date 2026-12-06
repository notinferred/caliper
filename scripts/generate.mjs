#!/usr/bin/env node
// Writes the readable benchmark files and the README tables from the catalogs; --check reports drift instead.
import { parseArgs } from 'node:util';
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, loadBenchmarks, loadSkillCatalog, loadGates, rulesForGate } from './lib/catalog.mjs';
import { LAYERS, EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/generate.mjs [--check]

Generates references/benchmarks/<LAYER>.md from catalog/benchmarks/<LAYER>.json, and the marked tables in README.md
from the catalogs.

  --check  Write nothing; exit 1 if any generated file differs from what the catalogs produce
  --help   Show this help

Exit codes: 0 written, or no drift; 1 drift found (with --check); 2 the catalogs have problems.`;

const BENCHMARK_OUT = path.join(REPO_ROOT, 'references', 'benchmarks');
const README = path.join(REPO_ROOT, 'README.md');
const cell = (text) => String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

function sourceLink(source) {
  const label = source.clause ? `${source.name}, ${source.clause}` : source.name;
  return `[${label}](${source.url})`;
}

export function benchmarkMarkdown(layer, rules) {
  const lines = [
    `<!-- Generated from catalog/benchmarks/${layer}.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->`,
    '',
    `# ${LAYERS[layer]} benchmark (${layer})`,
    '',
    `Every rule the ${LAYERS[layer]} layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.`,
    '',
    '| ID | Statement | Method | Severity | Quality | Source |',
    '|---|---|---|---|---|---|',
  ];
  for (const rule of rules) {
    const id = rule.retired ? `${rule.id} (retired)` : rule.id;
    lines.push(`| ${id} | ${cell(rule.statement)} | ${rule.method} | ${rule.severity} | ${rule.quality ?? '—'} | ${cell(sourceLink(rule.source))} |`);
  }
  for (const rule of rules) {
    lines.push('', `## ${rule.id}${rule.retired ? ' (retired)' : ''}`, '', rule.statement, '');
    if (rule.retired) lines.push(`- **Retired** on ${rule.retired.on}: ${rule.retired.reason}`);
    if (rule.method === 'measured') {
      lines.push(`- **Method:** measured, by the check \`${rule.check.name}\``, `- **Threshold:** ${rule.check.threshold}`);
    } else {
      lines.push('- **Method:** judged, in these steps:');
      rule.check.steps.forEach((step, index) => lines.push(`  ${index + 1}. ${step}`));
    }
    lines.push(
      `- **Evidence:** ${rule.evidence.kinds.join(' or ')} pointer. ${rule.evidence.description}`,
      `- **Severity:** ${rule.severity}`,
      `- **Quality:** ${rule.quality ?? 'none'}`,
      `- **Source:** ${sourceLink(rule.source)}${rule.source.note ? `. ${rule.source.note}` : ''}`,
      `- **Applies:** ${rule.not_applicable_when ? `always, except it is n/a when: ${rule.not_applicable_when}` : 'always; this rule is never n/a'}`,
    );
  }
  return `${lines.join('\n')}\n`;
}

function skillsTable(skills) {
  const lines = ['| ID | Skill | Layer | Phase | Status | Use when | Produces |', '|---|---|---|---|---|---|---|'];
  for (const skill of skills) {
    lines.push(`| ${skill.id} | \`${skill.name}\` | ${skill.layer} | ${skill.phase ?? '—'} | ${skill.status} | ${cell(skill.trigger)} | ${cell(skill.output)} |`);
  }
  return lines.join('\n');
}

function benchmarksTable(rules, gates) {
  const lines = ['| Layer | Rules | Veto | Major | Minor | Measured | Judged | Benchmark |', '|---|---|---|---|---|---|---|---|'];
  for (const [layer, title] of Object.entries(LAYERS)) {
    const own = rules.filter((rule) => rule.id.startsWith(`${layer}-`) && !rule.retired);
    if (!own.length) continue;
    const count = (key, value) => own.filter((rule) => rule[key] === value).length;
    lines.push(`| ${title} (${layer}) | ${own.length} | ${count('severity', 'veto')} | ${count('severity', 'major')} | ${count('severity', 'minor')} | ${count('method', 'measured')} | ${count('method', 'judged')} | [${layer}.md](references/benchmarks/${layer}.md) |`);
  }
  lines.push('', '| Gate | Rules it checks |', '|---|---|');
  for (const gate of gates) lines.push(`| \`${gate.name}\` | ${rulesForGate(gate, rules).length} (${cell(gate.description)}) |`);
  return lines.join('\n');
}

function replaceMarked(text, name, body) {
  const start = `<!-- caliper:generated ${name} -->`;
  const end = `<!-- /caliper:generated ${name} -->`;
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from === -1 || to === -1 || to < from) throw new Error(`README.md is missing the markers ${start} … ${end}`);
  return `${text.slice(0, from + start.length)}\n${body}\n${text.slice(to)}`;
}

// Returns [{ file, content }] for every generated file.
export function generatedFiles() {
  const benchmarks = loadBenchmarks();
  const skills = loadSkillCatalog();
  const gates = loadGates();
  const problems = [...benchmarks.problems, ...skills.problems, ...gates.problems];
  if (problems.length) throw new Error(problems.join('\n'));
  const files = benchmarks.catalogs.map(({ layer, catalog }) => ({
    file: path.join(BENCHMARK_OUT, `${layer}.md`),
    content: benchmarkMarkdown(layer, catalog.rules),
  }));
  let readme = readFileSync(README, 'utf8');
  readme = replaceMarked(readme, 'skills', skillsTable(skills.skills));
  readme = replaceMarked(readme, 'benchmarks', benchmarksTable(benchmarks.rules, gates.gates));
  files.push({ file: README, content: readme });
  return files;
}

// Generated files that differ, and benchmark files left behind by a catalog that no longer exists.
export function findDrift() {
  const files = generatedFiles();
  const drift = files.filter(({ file, content }) => !existsSync(file) || readFileSync(file, 'utf8') !== content).map(({ file }) => path.relative(REPO_ROOT, file));
  const expected = new Set(files.map(({ file }) => file));
  if (existsSync(BENCHMARK_OUT)) {
    for (const name of readdirSync(BENCHMARK_OUT)) {
      const file = path.join(BENCHMARK_OUT, name);
      if (name.endsWith('.md') && !expected.has(file)) drift.push(`${path.relative(REPO_ROOT, file)} (no catalog for it)`);
    }
  }
  return drift;
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { check: { type: 'boolean' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  try {
    if (values.check) {
      const drift = findDrift();
      if (drift.length) {
        console.error(`Generated files differ from the catalogs; run npm run generate:\n${drift.map((file) => `  ${file}`).join('\n')}`);
        return EXIT.FAILURES;
      }
      console.log('Generated files match the catalogs.');
      return EXIT.OK;
    }
    mkdirSync(BENCHMARK_OUT, { recursive: true });
    for (const { file, content } of generatedFiles()) writeFileSync(file, content);
    console.log('Generated files written.');
    return EXIT.OK;
  } catch (error) {
    console.error(error.message);
    return EXIT.COULD_NOT_RUN;
  }
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
