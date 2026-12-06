// Lints skill files against the anatomy in references/skill-contract.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { REPO_ROOT } from './catalog.mjs';
import { SKILL_NAME } from './vocabulary.mjs';

export const SKILLS_DIR = path.join(REPO_ROOT, 'skills');
const SECTIONS = ['Contract', 'Steps', 'References'];
const CONTRACT_FIELDS = ['Reads', 'Writes', 'Done when', 'Next skill'];
const MAX_LINES = 500;
const TARGET_WORDS = 500;
const PLUGIN_PATH = /\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+[\w/])/g;

// Frontmatter values must be single-line; a plain value with ": " or " #" would not parse as YAML, and Claude Code then drops every field silently.
function parseFrontmatterValue(raw, key, problems) {
  const value = raw.trim();
  if (value.startsWith('"')) {
    if (!/^"(?:[^"\\]|\\.)*"$/.test(value)) problems.push(`${key}: double-quoted value is not closed on the same line`);
    return value.slice(1, -1).replace(/\\(.)/g, '$1');
  }
  if (value.startsWith("'")) {
    if (!/^'(?:[^']|'')*'$/.test(value)) problems.push(`${key}: single-quoted value is not closed on the same line`);
    return value.slice(1, -1).replace(/''/g, "'");
  }
  if (/^[>|&*!%@`{[]/.test(value)) problems.push(`${key}: write the value on one line, plain or in double quotes`);
  if (value.includes(': ') || value.includes(' #')) problems.push(`${key}: a plain value cannot contain ": " or " #"; wrap it in double quotes`);
  return value;
}

export function parseSkillFile(text) {
  const problems = [];
  const lines = text.split('\n');
  if (lines[0] !== '---') return { problems: ['the file must start with a --- frontmatter line'] };
  const close = lines.indexOf('---', 1);
  if (close === -1) return { problems: ['the frontmatter has no closing --- line'] };
  const fields = {};
  for (const line of lines.slice(1, close)) {
    const match = line.match(/^([A-Za-z_-]+):(.*)$/);
    if (!match) {
      problems.push(`frontmatter line is not "key: value" on one line: ${line}`);
      continue;
    }
    fields[match[1]] = parseFrontmatterValue(match[2], match[1], problems);
  }
  return { fields, body: lines.slice(close + 1).join('\n'), lineCount: lines.length, problems };
}

export function descriptionProblems(description) {
  const problems = [];
  if (!description) return ['description is missing'];
  if (description.length > 1024) problems.push(`description is ${description.length} characters; the limit is 1024`);
  if (/[<>]/.test(description)) problems.push('description must not contain angle brackets (they show as &lt; and &gt;)');
  const pattern = /^Use when .+; produces .+\. Not for .+, use .+\.$/;
  if (!pattern.test(description)) problems.push('description must follow "Use when <triggers>; produces <output>. Not for <near-miss>, use <other-skill>."');
  return problems;
}

export function bodyProblems(body) {
  const problems = [];
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  if (headings.join('|') !== SECTIONS.join('|')) problems.push(`body sections must be exactly ${SECTIONS.map((name) => `"## ${name}"`).join(', ')}, in that order; found ${headings.map((name) => `"## ${name}"`).join(', ') || 'none'}`);
  if (/^# /m.test(body)) problems.push('body must not have a "# " title; the purpose paragraph comes first');
  const purpose = body.split(/^## /m)[0].trim();
  if (!purpose) problems.push('body must open with a one-paragraph purpose');
  else if (/\n\s*\n/.test(purpose)) problems.push('the purpose must be one paragraph');
  const section = (name) => body.split(new RegExp(`^## ${name}\\s*$`, 'm'))[1]?.split(/^## /m)[0] ?? '';
  const contract = section('Contract');
  for (const field of CONTRACT_FIELDS) {
    if (!new RegExp(`^- \\*\\*${field}:\\*\\*\\s+\\S`, 'm').test(contract)) problems.push(`## Contract needs a line "- **${field}:** …"`);
  }
  if (!/^1\. \S/m.test(section('Steps'))) problems.push('## Steps must be a numbered list starting at 1.');
  return problems;
}

/**
 * Lints one skill folder. Returns { problems, warnings }.
 */
export function lintSkill(folder) {
  const name = path.basename(folder);
  const file = path.join(folder, 'SKILL.md');
  const at = (text) => `skills/${name}: ${text}`;
  if (!existsSync(file)) return { problems: [at('SKILL.md is missing')], warnings: [] };
  const text = readFileSync(file, 'utf8');
  const parsed = parseSkillFile(text);
  const problems = [...parsed.problems];
  const warnings = [];
  if (parsed.fields) {
    const keys = Object.keys(parsed.fields);
    const extra = keys.filter((key) => !['name', 'description'].includes(key));
    if (extra.length) problems.push(`frontmatter may hold only name and description; found ${extra.join(', ')}`);
    if (parsed.fields.name !== name) problems.push(`name must equal the folder name "${name}"`);
    if (!SKILL_NAME.test(name) || name.length > 64) problems.push('folder name must be lowercase words joined by single hyphens, at most 64 characters');
    problems.push(...descriptionProblems(parsed.fields.description));
    problems.push(...bodyProblems(parsed.body));
    if (parsed.lineCount > MAX_LINES) problems.push(`SKILL.md has ${parsed.lineCount} lines; the limit is ${MAX_LINES}`);
    const words = parsed.body.split(/\s+/).filter(Boolean).length;
    if (words > TARGET_WORDS) warnings.push(at(`body has ${words} words; aim for under about ${TARGET_WORDS}, moving detail to references`));
    for (const match of text.matchAll(PLUGIN_PATH)) {
      const target = match[1].replace(/[.,;:]+$/, '');
      if (!existsSync(path.join(REPO_ROOT, target))) problems.push(`refers to \${CLAUDE_PLUGIN_ROOT}/${target}, which does not exist`);
    }
  }
  return { problems: problems.map(at), warnings };
}

export function skillFolders(skillsDir = SKILLS_DIR) {
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

/**
 * Compares skill folders with the skill catalog. A v1 skill without a folder is an error unless allowMissing is set,
 * which is only for the build while skills are still being written.
 */
export function skillCatalogProblems(catalogSkills, { allowMissing = false, skillsDir = SKILLS_DIR } = {}) {
  const problems = [];
  const notes = [];
  const folders = new Set(skillFolders(skillsDir));
  const byName = new Map(catalogSkills.map((skill) => [skill.name, skill]));
  for (const folder of folders) {
    const entry = byName.get(folder);
    if (!entry) problems.push(`skills/${folder} has no entry in catalog/skills.json`);
    else if (entry.status === 'later') problems.push(`skills/${folder} exists but catalog/skills.json marks it "later"; set it to "v1"`);
  }
  const missing = catalogSkills.filter((skill) => skill.status === 'v1' && !folders.has(skill.name)).map((skill) => skill.name);
  if (missing.length) {
    const text = `${missing.length} v1 skill(s) have no folder yet: ${missing.join(', ')}`;
    if (allowMissing) notes.push(`${text} (allowed by --allow-missing)`);
    else problems.push(text);
  }
  return { problems, notes };
}
