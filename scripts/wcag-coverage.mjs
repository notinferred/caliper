#!/usr/bin/env node
// Checks that every WCAG 2.2 Level A and AA success criterion in catalog/wcag22.json is cited by an active rule, or is recorded as out of scope.
import { parseArgs } from 'node:util';
import path from 'node:path';
import { CATALOG_DIR, readJson, loadBenchmarks, activeRules } from './lib/catalog.mjs';
import { LAYERS, EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/wcag-coverage.mjs [--allow-missing]

Lists the WCAG 2.2 Level A and AA success criteria in catalog/wcag22.json that no active benchmark rule cites.
A rule cites a criterion when its source mentions WCAG and its source.clause holds the criterion's number, or when
its source.url points to the criterion. A criterion may instead carry "out_of_scope": { "reason": "..." }.

  --allow-missing  Report uncited criteria as notes and exit 0, as accessibility-audit does when it lists what no rule tests
  --help           Show this help

Exit codes: 0 every criterion covered (or allowed); 1 a criterion is uncited or the list is malformed; 2 could not run.`;

export const WCAG_FILE = path.join(CATALOG_DIR, 'wcag22.json');
const CRITERION_KEYS = ['number', 'name', 'level', 'url', 'layers', 'out_of_scope'];
const isText = (value) => typeof value === 'string' && value.trim().length > 0;

export function wcagListProblems(list) {
  const problems = [];
  const criteria = Array.isArray(list?.criteria) ? list.criteria : null;
  if (!criteria) return ['wcag22.json: "criteria" must be a list'];
  const seen = new Set();
  for (const criterion of criteria) {
    const at = `wcag22.json ${criterion?.number ?? '(criterion without number)'}`;
    for (const key of Object.keys(criterion ?? {}).filter((key) => !CRITERION_KEYS.includes(key))) problems.push(`${at}: unknown field "${key}"`);
    if (!/^[1-4]\.\d{1,2}\.\d{1,2}$/.test(criterion?.number ?? '')) problems.push(`${at}: number must look like 1.4.3`);
    if (seen.has(criterion?.number)) problems.push(`${at}: listed twice`);
    seen.add(criterion?.number);
    if (!isText(criterion?.name)) problems.push(`${at}: name is missing`);
    if (!['A', 'AA'].includes(criterion?.level)) problems.push(`${at}: level must be A or AA`);
    if (!String(criterion?.url ?? '').startsWith('https://www.w3.org/TR/WCAG22/#')) problems.push(`${at}: url must point into https://www.w3.org/TR/WCAG22/`);
    if (!Array.isArray(criterion?.layers) || !criterion.layers.length || !criterion.layers.every((layer) => layer in LAYERS)) problems.push(`${at}: layers must list one or more layer ids`);
    if ('out_of_scope' in (criterion ?? {}) && !isText(criterion.out_of_scope?.reason)) problems.push(`${at}: out_of_scope must be { "reason": "..." }`);
  }
  return problems;
}

const anchorOf = (url) => String(url).split('#')[1] ?? null;

export function citesCriterion(rule, criterion) {
  const source = rule.source ?? {};
  const anchor = anchorOf(criterion.url);
  const url = String(source.url ?? '');
  if (url.startsWith('https://www.w3.org/TR/WCAG22/') && anchorOf(url) === anchor) return true;
  if (url.includes(`/WCAG22/Understanding/${anchor}.html`)) return true;
  const mentionsWcag = /WCAG/i.test([source.name, source.clause, source.note, url].join(' '));
  const number = criterion.number.replace(/\./g, '\\.');
  return mentionsWcag && new RegExp(`(^|[^\\d.])${number}(?![\\d]|\\.\\d)`).test(source.clause ?? '');
}

/**
 * Returns { problems, notes, uncited }. Uncited criteria are problems, or notes under allowMissing.
 */
export function wcagCoverage(list, rules, { allowMissing = false } = {}) {
  const problems = wcagListProblems(list);
  const notes = [];
  if (problems.length) return { problems, notes, uncited: [] };
  const active = activeRules(rules);
  const uncited = list.criteria.filter((criterion) => !criterion.out_of_scope && !active.some((rule) => citesCriterion(rule, criterion)));
  const outOfScope = list.criteria.filter((criterion) => criterion.out_of_scope);
  if (outOfScope.length) notes.push(`${outOfScope.length} criterion(s) recorded as out of scope: ${outOfScope.map((criterion) => criterion.number).join(', ')}`);
  if (uncited.length) {
    const byLayer = {};
    for (const criterion of uncited) for (const layer of criterion.layers) (byLayer[layer] ??= []).push(criterion.number);
    const text = `${uncited.length} of ${list.criteria.length} WCAG 2.2 A/AA criteria are cited by no rule: ${Object.entries(byLayer).map(([layer, numbers]) => `${layer} ${numbers.join(', ')}`).join('; ')}`;
    if (allowMissing) notes.push(`${text} (allowed by --allow-missing)`);
    else problems.push(text);
  }
  return { problems, notes, uncited };
}

export function checkWcagCoverage({ allowMissing = false } = {}) {
  let list;
  try {
    list = readJson(WCAG_FILE);
  } catch (error) {
    return { problems: [`wcag22.json: ${error.message}`], notes: [], uncited: [] };
  }
  return wcagCoverage(list, loadBenchmarks().rules, { allowMissing });
}

function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { 'allow-missing': { type: 'boolean' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  const { problems, notes } = checkWcagCoverage({ allowMissing: values['allow-missing'] });
  for (const problem of problems) console.log(`FAIL ${problem}`);
  for (const note of notes) console.log(`note: ${note}`);
  if (!problems.length && !notes.length) console.log('Every WCAG 2.2 A/AA criterion is cited by a rule.');
  return problems.length ? EXIT.FAILURES : EXIT.OK;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = main();
}
