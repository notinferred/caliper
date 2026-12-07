#!/usr/bin/env node
// Checks that the library's layout, skill files, commands and manifest agree with each other. No model, no network.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DISCIPLINES = ['product', 'design', 'architecture', 'engineering', 'writing', 'operations', 'moments'];
// Only Design's phases are decided; a discipline's phases are added here when it is built.
export const PHASES = { design: ['understand', 'specify', 'produce', 'evaluate'] };
export const PROTOCOL = 'protocol';
const DISCIPLINE_LABELS = ['Product', 'Design', 'Architecture', 'Engineering', 'Writing', 'Operations', 'Moments'];
const SKIPPED_FOLDERS = new Set(['.git', 'node_modules', 'tests']);
const PLUGIN_PATH = /\$\{CLAUDE_PLUGIN_ROOT\}\/([^\s`"')]+)/g;

export function parseFrontmatter(text) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split('\n')) {
    const pair = /^([a-z-]+):\s*(.*)$/.exec(line);
    if (!pair) continue;
    let value = pair[2].trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1).replace(/\\"/g, '"');
    fields[pair[1]] = value;
  }
  return fields;
}

/** Every SKILL.md under the root, as { file, folder, name } with paths relative to the root. */
export function findSkills(root) {
  const skills = [];
  const walk = (relative) => {
    for (const entry of readdirSync(path.join(root, relative), { withFileTypes: true })) {
      const next = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isDirectory() && !SKIPPED_FOLDERS.has(entry.name)) walk(next);
      else if (entry.name === 'SKILL.md') skills.push({ file: next, folder: relative, name: path.posix.basename(relative) });
    }
  };
  walk('');
  return skills.sort((a, b) => a.file.localeCompare(b.file));
}

/** The skill's location: { discipline, phase } for a phase folder, { protocol: true } for protocol/, or null. */
export function skillLocation(folder) {
  const parts = folder.split('/');
  if (parts.length === 2 && parts[0] === PROTOCOL) return { protocol: true };
  if (parts.length === 3 && (PHASES[parts[0]] ?? []).includes(parts[1])) return { discipline: parts[0], phase: parts[1] };
  return null;
}

export function checkLocations(skills) {
  return skills
    .filter((skill) => !skillLocation(skill.folder))
    .map((skill) => `${skill.file}: a skill must sit in <discipline>/<phase>/<skill>/ (phases: ${JSON.stringify(PHASES)}) or in ${PROTOCOL}/<skill>/`);
}

/**
 * Checks the description pattern "Use when ...; produces .... Not for ..., use <skill>."
 * A "Not for" clause may instead point at a discipline or a phase, for a near-miss no built skill covers.
 */
export function checkDescription(description, skillNames) {
  const problems = [];
  if (!description.startsWith('Use when ')) problems.push('description must start with "Use when "');
  if (!description.includes('; produces ')) problems.push('description must say "; produces " after the triggers');
  const notFor = description.indexOf('. Not for ');
  if (notFor === -1) {
    problems.push('description must have a ". Not for ..." sentence naming the closest near-miss');
  } else {
    const allPhases = Object.values(PHASES).flat();
    const clauses = description.slice(notFor + 2).split(/;\s*(?=not for )/i);
    for (const clause of clauses) {
      const pointsAtSkill = /, use [a-z0-9-]+\.?$/.test(clause.trim());
      const pointsElsewhere = DISCIPLINE_LABELS.some((label) => clause.includes(label)) || allPhases.some((phase) => clause.includes(`${phase} phase`));
      if (!pointsAtSkill && !pointsElsewhere) problems.push(`"${clause.trim()}" must end with ", use <skill>" or name the discipline or phase that owns it`);
    }
  }
  for (const [, name] of description.matchAll(/, use ([a-z0-9]+(?:-[a-z0-9]+)*)/g)) {
    if (!skillNames.has(name)) problems.push(`description names "${name}", which is not a skill`);
  }
  return problems;
}

export function checkSkillFile(root, skill, skillNames) {
  const text = readFileSync(path.join(root, skill.file), 'utf8');
  const fields = parseFrontmatter(text);
  if (!fields) return [`${skill.file}: no frontmatter block`];
  const problems = [];
  if (!fields.name) problems.push('no name in frontmatter');
  else if (fields.name !== skill.name) problems.push(`name "${fields.name}" must equal its folder "${skill.name}"`);
  if (!fields.description) problems.push('no description in frontmatter');
  else problems.push(...checkDescription(fields.description, skillNames));
  return problems.map((problem) => `${skill.file}: ${problem}`);
}

/** Files a Markdown file points at: ${CLAUDE_PLUGIN_ROOT}/... paths, and references/... paths relative to its own folder. */
export function referencedFiles(text) {
  const fromRoot = [...text.matchAll(PLUGIN_PATH)].map((match) => match[1].replace(/[.,;:]+$/, ''));
  const local = [...text.matchAll(/`(references\/[^`\s]+)`/g)].map((match) => match[1]);
  return { fromRoot, local };
}

export function checkReferences(root, file) {
  const { fromRoot, local } = referencedFiles(readFileSync(path.join(root, file), 'utf8'));
  const missing = [
    ...fromRoot.filter((target) => !existsSync(path.join(root, target))),
    ...local.filter((target) => !existsSync(path.join(root, path.dirname(file), target))),
  ];
  return missing.map((target) => `${file}: points at ${target}, which does not exist`);
}

function markdownFiles(root, folder) {
  const files = [];
  for (const entry of readdirSync(path.join(root, folder), { withFileTypes: true })) {
    const next = `${folder}/${entry.name}`;
    if (entry.isDirectory()) files.push(...markdownFiles(root, next));
    else if (entry.name.endsWith('.md')) files.push(next);
  }
  return files;
}

/** Rows of every Markdown table in the text whose header starts with the given column, as arrays of trimmed cells. */
export function tableRows(text, firstColumn) {
  const rows = [];
  let inTable = false;
  for (const line of text.split('\n')) {
    if (!line.startsWith('|')) {
      inTable = false;
      continue;
    }
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (cells[0] === firstColumn) inTable = true;
    else if (inTable && !/^-+$/.test(cells[0])) rows.push(cells);
  }
  return rows;
}

export function checkDesignCommand(text, skills) {
  const problems = [];
  const listed = tableRows(text, 'Phase').map(([phase, skill]) => `${phase}/${skill}`);
  const expected = skills.filter((skill) => skillLocation(skill.folder)?.discipline === 'design').map((skill) => `${skillLocation(skill.folder).phase}/${skill.name}`);
  for (const entry of listed) if (!expected.includes(entry)) problems.push(`commands/design.md routes to ${entry}, which is not a skill in design/`);
  for (const entry of expected) if (!listed.includes(entry)) problems.push(`commands/design.md leaves out ${entry}`);
  return problems;
}

export function checkAutoCommand(text, skills) {
  const problems = [];
  const rows = tableRows(text, 'Folder');
  const built = new Set(skills.map((skill) => skillLocation(skill.folder)?.discipline).filter(Boolean));
  const listed = rows.map(([folder]) => folder);
  for (const folder of listed) if (!DISCIPLINES.includes(folder)) problems.push(`commands/auto.md lists "${folder}", which is not a discipline folder`);
  for (const folder of DISCIPLINES) if (!listed.includes(folder)) problems.push(`commands/auto.md leaves out ${folder}`);
  for (const [folder, , status] of rows) {
    if (!DISCIPLINES.includes(folder)) continue;
    const hasSkills = built.has(folder);
    // A discipline with skills may be a skeleton or fully built; the check can tell only whether skills exist.
    const allowed = hasSkills ? ['skeleton', 'built'] : ['not built'];
    if (!allowed.includes(status)) problems.push(`commands/auto.md marks ${folder} "${status}"; it ${hasSkills ? 'has skills, so it is "skeleton" or "built"' : 'has no skills, so it is "not built"'}`);
  }
  return problems;
}

export function checkSkillMentions(file, text, skillNames) {
  return [...text.matchAll(/caliper:([a-z0-9]+(?:-[a-z0-9]+)*)/g)]
    .map((match) => match[1])
    .filter((name) => !skillNames.has(name))
    .map((name) => `${file}: names caliper:${name}, which is not a skill`);
}

export function checkReadmes(root) {
  return DISCIPLINES
    .filter((folder) => !existsSync(path.join(root, folder, 'README.md')))
    .map((folder) => `${folder}/README.md is missing: every discipline folder needs one`);
}

/** The manifest must list exactly the phase folders that hold skills, plus protocol/. */
export function checkManifest(manifest, skills) {
  const normalise = (entry) => `./${entry.replace(/^\.\//, '').replace(/\/$/, '')}/`;
  const listed = [manifest.skills ?? []].flat().map(normalise).sort();
  const expected = [...new Set(skills.map((skill) => {
    const where = skillLocation(skill.folder);
    if (!where) return null;
    return where.protocol ? `./${PROTOCOL}/` : `./${where.discipline}/${where.phase}/`;
  }).filter(Boolean))].sort();
  const problems = [];
  for (const entry of listed) if (!expected.includes(entry)) problems.push(`plugin.json lists ${entry} under skills, but it holds no skill`);
  for (const entry of expected) if (!listed.includes(entry)) problems.push(`plugin.json does not list ${entry} under skills, so its skills would not load`);
  return problems;
}

export function runChecks(root) {
  const skills = findSkills(root);
  const skillNames = new Set(skills.map((skill) => skill.name));
  const problems = [...checkLocations(skills), ...checkReadmes(root)];
  for (const skill of skills) {
    problems.push(...checkSkillFile(root, skill, skillNames));
    for (const file of markdownFiles(root, skill.folder)) problems.push(...checkReferences(root, file));
  }
  const seen = new Map();
  for (const skill of skills) {
    if (seen.has(skill.name)) problems.push(`${skill.file}: the name "${skill.name}" is also used by ${seen.get(skill.name)}`);
    seen.set(skill.name, skill.file);
  }
  for (const command of ['design', 'auto']) {
    const file = `commands/${command}.md`;
    if (!existsSync(path.join(root, file))) {
      problems.push(`${file} is missing`);
      continue;
    }
    const text = readFileSync(path.join(root, file), 'utf8');
    problems.push(...checkReferences(root, file), ...checkSkillMentions(file, text, skillNames));
    problems.push(...(command === 'design' ? checkDesignCommand(text, skills) : checkAutoCommand(text, skills)));
  }
  const manifestFile = path.join(root, '.claude-plugin', 'plugin.json');
  if (!existsSync(manifestFile)) problems.push('.claude-plugin/plugin.json is missing');
  else problems.push(...checkManifest(JSON.parse(readFileSync(manifestFile, 'utf8')), skills));
  return { skills, problems };
}

const isMain = process.argv[1] && statSync(process.argv[1]).isFile() && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { skills, problems } = runChecks(root);
  for (const problem of problems) console.error(`✗ ${problem}`);
  console.log(problems.length ? `${problems.length} problem(s) in ${skills.length} skills.` : `✓ ${skills.length} skills, both commands, the manifest and the discipline folders agree.`);
  process.exitCode = problems.length ? 1 : 0;
}
