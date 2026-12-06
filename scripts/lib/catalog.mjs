// Loads and validates the benchmark catalogs, the skill catalog and the gates file.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LAYERS, SKILL_LAYERS, PHASES, METHODS, SEVERITIES, QUALITIES, POINTER_KINDS,
  RULE_ID, SKILL_NAME, isValidIsoDate,
} from './vocabulary.mjs';

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const CATALOG_DIR = path.join(REPO_ROOT, 'catalog');

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

const isText = (value) => typeof value === 'string' && value.trim().length > 0;

function isHttpsUrl(value) {
  if (!isText(value)) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

function unknownKeys(object, allowed) {
  return Object.keys(object).filter((key) => !allowed.includes(key));
}

const RULE_KEYS = ['id', 'statement', 'method', 'check', 'evidence', 'severity', 'quality', 'source', 'not_applicable_when', 'retired'];

// Returns a list of problems; an empty list means the rule is valid.
export function validateRule(rule, layer) {
  const problems = [];
  const at = isText(rule?.id) ? rule.id : '(rule without id)';
  const problem = (text) => problems.push(`${at}: ${text}`);
  if (!rule || typeof rule !== 'object') return [`${at}: not an object`];

  for (const key of unknownKeys(rule, RULE_KEYS)) problem(`unknown field "${key}"`);
  if (!RULE_ID.test(rule.id ?? '')) problem('id must look like INF-001 (layer prefix, hyphen, three digits)');
  else if (layer && !rule.id.startsWith(`${layer}-`)) problem(`id prefix does not match catalog layer ${layer}`);

  if (!isText(rule.statement)) problem('statement is missing');
  else if (rule.statement.includes('\n') || !/[.]$/.test(rule.statement.trim())) problem('statement must be one sentence ending with a full stop');

  if (!METHODS.includes(rule.method)) problem(`method must be one of ${METHODS.join(', ')}`);
  const check = rule.check;
  if (!check || typeof check !== 'object') problem('check is missing');
  else if (rule.method === 'measured') {
    for (const key of unknownKeys(check, ['name', 'threshold'])) problem(`check has unknown field "${key}"`);
    if (!SKILL_NAME.test(check.name ?? '')) problem('measured check.name must be a lowercase hyphenated check name');
    if (!isText(check.threshold)) problem('measured check.threshold is missing');
  } else if (rule.method === 'judged') {
    for (const key of unknownKeys(check, ['steps'])) problem(`check has unknown field "${key}"`);
    if (!Array.isArray(check.steps) || check.steps.length === 0 || !check.steps.every(isText)) problem('judged check.steps must be a non-empty list of steps');
  }

  const evidence = rule.evidence;
  if (!evidence || typeof evidence !== 'object') problem('evidence is missing');
  else {
    for (const key of unknownKeys(evidence, ['kinds', 'description'])) problem(`evidence has unknown field "${key}"`);
    if (!Array.isArray(evidence.kinds) || evidence.kinds.length === 0 || !evidence.kinds.every((kind) => POINTER_KINDS.includes(kind))) {
      problem(`evidence.kinds must list one or more of ${POINTER_KINDS.join(', ')}`);
    }
    if (!isText(evidence.description)) problem('evidence.description is missing');
  }

  if (!SEVERITIES.includes(rule.severity)) problem(`severity must be one of ${SEVERITIES.join(', ')}`);
  if (!('quality' in rule)) problem('quality is missing (use null for none)');
  else if (rule.quality !== null && !QUALITIES.includes(rule.quality)) problem(`quality must be null or one of ${QUALITIES.join(', ')}`);

  const source = rule.source;
  if (!source || typeof source !== 'object') problem('source is missing');
  else {
    for (const key of unknownKeys(source, ['name', 'clause', 'url', 'note'])) problem(`source has unknown field "${key}"`);
    if (!isText(source.name)) problem('source.name is missing');
    if (typeof source.clause !== 'string') problem('source.clause is missing (use an empty string when the source has no clause)');
    if (!isHttpsUrl(source.url)) problem('source.url must be an https URL');
    if ('note' in source && !isText(source.note)) problem('source.note, when present, must be text');
  }

  if ('not_applicable_when' in rule && !isText(rule.not_applicable_when)) problem('not_applicable_when, when present, must be text');
  if ('retired' in rule) {
    const retired = rule.retired;
    if (!retired || !isValidIsoDate(retired.on) || !isText(retired.reason)) problem('retired must be { "on": "YYYY-MM-DD", "reason": "..." }');
  }
  return problems;
}

export function benchmarkFiles(catalogDir = CATALOG_DIR) {
  const benchmarkDir = path.join(catalogDir, 'benchmarks');
  if (!existsSync(benchmarkDir)) return [];
  return readdirSync(benchmarkDir).filter((name) => name.endsWith('.json')).sort();
}

// Loads every layer catalog; returns { catalogs, rules, problems }. Tests pass a fixture catalogDir.
export function loadBenchmarks(catalogDir = CATALOG_DIR) {
  const catalogs = [];
  const problems = [];
  for (const fileName of benchmarkFiles(catalogDir)) {
    const layer = fileName.replace(/\.json$/, '');
    const file = path.join(catalogDir, 'benchmarks', fileName);
    let catalog;
    try {
      catalog = readJson(file);
    } catch (error) {
      problems.push(`${fileName}: not valid JSON (${error.message})`);
      continue;
    }
    if (!(layer in LAYERS)) problems.push(`${fileName}: file name must be a layer id (${Object.keys(LAYERS).join(', ')})`);
    if (catalog.layer !== layer) problems.push(`${fileName}: "layer" must be "${layer}"`);
    if (catalog.title !== LAYERS[layer]) problems.push(`${fileName}: "title" must be "${LAYERS[layer]}"`);
    for (const key of unknownKeys(catalog, ['layer', 'title', 'rules'])) problems.push(`${fileName}: unknown field "${key}"`);
    if (!Array.isArray(catalog.rules)) {
      problems.push(`${fileName}: "rules" must be a list`);
      continue;
    }
    for (const rule of catalog.rules) problems.push(...validateRule(rule, layer).map((text) => `${fileName}: ${text}`));
    const numbers = catalog.rules.map((rule) => rule.id);
    const sorted = [...numbers].sort();
    if (numbers.join() !== sorted.join()) problems.push(`${fileName}: rules must be listed in id order`);
    catalogs.push({ layer, file, catalog });
  }
  const rules = catalogs.flatMap(({ catalog }) => catalog.rules);
  const seen = new Set();
  for (const rule of rules) {
    if (seen.has(rule.id)) problems.push(`duplicate rule id ${rule.id}`);
    seen.add(rule.id);
  }
  return { catalogs, rules, problems };
}

export function activeRules(rules) {
  return rules.filter((rule) => !rule.retired);
}

// A content hash of every catalog file, so an audit records exactly which rule text it used.
export function catalogVersion(catalogDir = CATALOG_DIR) {
  const hash = createHash('sha256');
  for (const name of ['skills.json', 'gates.json']) {
    const file = path.join(catalogDir, name);
    if (existsSync(file)) hash.update(name).update(readFileSync(file));
  }
  for (const name of benchmarkFiles(catalogDir)) hash.update(name).update(readFileSync(path.join(catalogDir, 'benchmarks', name)));
  const manifest = readJson(path.join(REPO_ROOT, '.claude-plugin', 'plugin.json'));
  return { plugin: manifest.version, hash: `sha256:${hash.digest('hex').slice(0, 16)}` };
}

const SKILL_KEYS = ['id', 'name', 'layer', 'phase', 'status', 'trigger', 'input', 'output', 'warrant'];
const WARRANT_BASES = ['requested', 'standard'];

export function validateSkillEntry(skill) {
  const problems = [];
  const at = isText(skill?.name) ? skill.name : isText(skill?.id) ? skill.id : '(skill without name)';
  const problem = (text) => problems.push(`skills.json ${at}: ${text}`);
  if (!skill || typeof skill !== 'object') return [`skills.json ${at}: not an object`];
  for (const key of unknownKeys(skill, SKILL_KEYS)) problem(`unknown field "${key}"`);
  if (!(skill.layer in SKILL_LAYERS)) problem(`layer must be one of ${Object.keys(SKILL_LAYERS).join(', ')}`);
  if (!new RegExp(`^${skill.layer}-\\d+$`).test(skill.id ?? '')) problem('id must be the layer id, a hyphen and a number, such as INF-5');
  if (!SKILL_NAME.test(skill.name ?? '') || skill.name.length > 64) problem('name must be lowercase words joined by single hyphens, at most 64 characters');
  if (skill.layer === 'PRO') {
    if (skill.phase !== null) problem('protocol skills have phase null');
  } else if (!PHASES.includes(skill.phase)) problem(`phase must be one of ${PHASES.join(', ')}`);
  if (!['v1', 'later'].includes(skill.status)) problem('status must be "v1" or "later"');
  for (const key of ['trigger', 'input', 'output']) if (!isText(skill[key])) problem(`${key} is missing`);
  const warrant = skill.warrant;
  if (!warrant || !WARRANT_BASES.includes(warrant.basis) || !isText(warrant.detail)) {
    problem(`warrant must be { "basis": "${WARRANT_BASES.join('" or "')}", "detail": "..." }`);
  }
  if (skill.name?.endsWith('-audit') && skill.phase !== 'Verify') problem('a gate (name ending in -audit) must be in the Verify phase');
  return problems;
}

export function loadSkillCatalog() {
  const file = path.join(CATALOG_DIR, 'skills.json');
  const problems = [];
  let skills = [];
  try {
    const data = readJson(file);
    for (const key of unknownKeys(data, ['skills'])) problems.push(`skills.json: unknown field "${key}"`);
    skills = Array.isArray(data.skills) ? data.skills : [];
    if (!Array.isArray(data.skills)) problems.push('skills.json: "skills" must be a list');
  } catch (error) {
    return { skills, problems: [`skills.json: ${error.message}`] };
  }
  for (const skill of skills) problems.push(...validateSkillEntry(skill));
  for (const key of ['id', 'name']) {
    const seen = new Set();
    for (const skill of skills) {
      if (seen.has(skill[key])) problems.push(`skills.json: duplicate ${key} ${skill[key]}`);
      seen.add(skill[key]);
    }
  }
  return { skills, problems };
}

export function loadGates(catalogDir = CATALOG_DIR) {
  const file = path.join(catalogDir, 'gates.json');
  const problems = [];
  let gates = [];
  try {
    const data = readJson(file);
    gates = Array.isArray(data.gates) ? data.gates : [];
    if (!Array.isArray(data.gates)) problems.push('gates.json: "gates" must be a list');
  } catch (error) {
    return { gates, problems: [`gates.json: ${error.message}`] };
  }
  const seen = new Set();
  for (const gate of gates) {
    const at = `gates.json ${gate?.name ?? '(gate without name)'}`;
    if (!SKILL_NAME.test(gate?.name ?? '') || !gate.name.endsWith('-audit')) problems.push(`${at}: name must end in -audit`);
    if (seen.has(gate?.name)) problems.push(`${at}: duplicate gate`);
    seen.add(gate?.name);
    for (const key of unknownKeys(gate ?? {}, ['name', 'description', 'select'])) problems.push(`${at}: unknown field "${key}"`);
    if (!isText(gate?.description)) problems.push(`${at}: description is missing`);
    const select = gate?.select;
    if (!select || typeof select !== 'object') {
      problems.push(`${at}: select is missing`);
      continue;
    }
    for (const key of unknownKeys(select, ['all', 'layers', 'quality'])) problems.push(`${at}: select has unknown field "${key}"`);
    if ('all' in select && select.all !== true) problems.push(`${at}: select.all, when present, must be true`);
    if ('layers' in select && !(Array.isArray(select.layers) && select.layers.every((layer) => layer in LAYERS))) problems.push(`${at}: select.layers must list layer ids`);
    if ('quality' in select && !(Array.isArray(select.quality) && select.quality.every((quality) => QUALITIES.includes(quality)))) problems.push(`${at}: select.quality must list quality tags`);
    if (!select.all && !select.layers?.length && !select.quality?.length) problems.push(`${at}: select chooses no rules`);
  }
  return { gates, problems };
}

// A rule belongs to a gate when the gate selects all rules, the rule's layer, or the rule's quality tag.
export function rulesForGate(gate, rules) {
  const { all, layers = [], quality = [] } = gate.select;
  return activeRules(rules).filter((rule) => all || layers.includes(rule.id.slice(0, 3)) || (rule.quality && quality.includes(rule.quality)));
}

export function findGate(name, catalogDir = CATALOG_DIR) {
  const { gates } = loadGates(catalogDir);
  return gates.find((gate) => gate.name === name);
}
