#!/usr/bin/env node
// The measuring runner: decides every measured rule of a gate (or a list of rules) and writes one findings file.
import { parseArgs } from 'node:util';
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadBenchmarks, activeRules, findGate, rulesForGate } from '../lib/catalog.mjs';
import { validateFinding } from '../lib/evidence.mjs';
import { launchBrowser, installCommand } from '../lib/tools.mjs';
import { EXIT } from '../lib/vocabulary.mjs';
import { openTarget, normaliseTarget } from './target.mjs';
import { isMainModule } from '../lib/cli.mjs';

const HELP = `Usage: node scripts/measure/run.mjs --target <url|file|folder> (--gate <name> | --rules <ids>) --out <file> [options]

Decides the measured rules of a gate, or of the listed rules, and writes one findings JSON file.

  --target <t>      A URL (http, https or file), a local HTML file, or a folder to serve for the run (its index.html is opened)
  --gate <name>     A gate from catalog/gates.json, such as interface-audit
  --rules <ids>     Comma-separated rule ids, such as INF-001,INF-002 (instead of --gate)
  --out <file>      Where to write the findings JSON
  --source <dir>    The project's source folder, for checks that read code
  --tools-dir <dir> Folder holding Playwright, axe-core and the browser (see scripts/tools-install.mjs);
                    when absent or incomplete, this repository's node_modules and .tools/browsers are tried
  --help            Show this help

Exit codes: 0 every measured rule ran and passed; 1 at least one failed; 2 at least one could not be measured
(no browser, page unreachable, check error, no source folder). Rules that could not be measured are "unknown".`;

const CHECKS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'checks');

export async function loadChecks() {
  const checks = [];
  for (const file of readdirSync(CHECKS_DIR).filter((name) => name.endsWith('.mjs')).sort()) {
    const module = await import(pathToFileURL(path.join(CHECKS_DIR, file)).href);
    checks.push({ file, ...module });
  }
  return checks;
}

const unknown = (rule, check, reason) => ({ rule: rule.id, state: 'unknown', method: 'measured', check, values: {}, evidence: [], reason });

async function measure({ target, rules, sourceDir, toolsDir }) {
  const checks = await loadChecks();
  const problems = [];
  const findings = [];
  const plan = [];
  for (const rule of rules) {
    const check = checks.find((candidate) => candidate.name === rule.check.name && candidate.rules.includes(rule.id));
    if (check) plan.push({ rule, check });
    else findings.push(unknown(rule, rule.check.name, `no measuring check named ${rule.check.name} decides ${rule.id}`));
  }

  const forBrowser = plan.filter(({ check }) => check.needs === 'browser');
  const forSource = plan.filter(({ check }) => check.needs === 'source');
  let tools = null;
  let resolvedUrl = null;

  if (forBrowser.length) {
    let opened;
    try {
      opened = await openTarget(target);
      resolvedUrl = opened.url;
    } catch (error) {
      problems.push(error.message);
    }
    const launched = opened ? await launchBrowser(toolsDir) : { problems: [] };
    if (opened && !launched.browser) {
      problems.push(`could not start the browser: ${launched.problems.join('; ')}. Install the tools with: ${installCommand(toolsDir)}`);
    }
    try {
      if (launched.browser) {
        tools = launched.versions;
        // One page for the whole run: in single-process mode Chromium supports only one browser context.
        const browserContext = await launched.browser.newContext();
        const page = await browserContext.newPage();
        const reachable = await checkReachable(page, opened.url);
        if (reachable !== true) problems.push(`page unreachable: ${reachable}`);
        else findings.push(...(await runBrowserChecks(forBrowser, { browserContext, page, axeSource: launched.axeSource }, opened.url)));
      }
    } finally {
      await launched.browser?.close();
      await opened?.close();
    }
    const decided = new Set(findings.map((finding) => finding.rule));
    for (const { rule, check } of forBrowser) {
      if (!decided.has(rule.id)) findings.push(unknown(rule, check.name, problems.at(-1) ?? 'not measured'));
    }
  }

  for (const { rule, check } of forSource) {
    if (!sourceDir) {
      findings.push(unknown(rule, check.name, 'no --source folder given'));
      continue;
    }
    findings.push(...(await runChecked(check, [rule], { sourceDir: path.resolve(sourceDir), rules: [rule] })));
  }

  findings.sort((a, b) => a.rule.localeCompare(b.rule));
  return { findings, problems, tools, url: resolvedUrl };
}

async function checkReachable(page, url) {
  try {
    const response = await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    if (response && response.status() >= 400) return `HTTP ${response.status()}`;
    return true;
  } catch (error) {
    return error.message.split('\n')[0];
  }
}

async function runBrowserChecks(plan, { browserContext, page: firstPage, axeSource }, url) {
  let page = firstPage;
  const findings = [];
  const byCheck = new Map();
  for (const { rule, check } of plan) {
    if (!byCheck.has(check)) byCheck.set(check, []);
    byCheck.get(check).push(rule);
  }
  // Each check gets the page freshly loaded at the viewport it asks for, so no check sees another's changes.
  const openPage = async ({ viewport } = {}) => {
    await page.setViewportSize(viewport ?? { width: 1280, height: 800 });
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    // Web fonts can arrive after the load event and change the layout checks measure; the check's time limit bounds this wait.
    await page.evaluate(() => document.fonts.ready.then(() => true));
    return page;
  };
  // A check that timed out may still be driving its page, so the checks after it get a new page.
  const replacePage = async () => {
    await page.close().catch(() => {});
    page = await browserContext.newPage();
  };
  for (const [check, rules] of byCheck) {
    findings.push(...(await runChecked(check, rules, { url, openPage, axeSource, rules }, { onTimeout: replacePage })));
  }
  return findings;
}

const CHECK_TIMEOUT_MS = 60000;

class CheckTimeout extends Error {}

function withTimeout(promise, milliseconds, message) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new CheckTimeout(message)), milliseconds);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// Runs one check and keeps only well-formed findings for the rules it was asked about; anything else becomes unknown.
async function runChecked(check, rules, context, { onTimeout } = {}) {
  let results;
  try {
    results = await withTimeout(check.run(context), CHECK_TIMEOUT_MS, `no result within ${CHECK_TIMEOUT_MS / 1000} seconds`);
  } catch (error) {
    if (error instanceof CheckTimeout) await onTimeout?.();
    return rules.map((rule) => unknown(rule, check.name, `check ${check.name} failed: ${error.message.split('\n')[0]}`));
  }
  return rules.map((rule) => {
    const result = results.find((candidate) => candidate.rule === rule.id);
    if (!result) return unknown(rule, check.name, `check ${check.name} returned no result for ${rule.id}`);
    const finding = { rule: rule.id, state: result.state, method: 'measured', check: check.name, values: result.values ?? {}, evidence: result.evidence ?? [], reason: result.reason ?? null };
    const problems = validateFinding(finding, rule, { method: 'measured' });
    return problems.length ? unknown(rule, check.name, `check ${check.name} gave an invalid finding: ${problems.join('; ')}`) : finding;
  });
}

export function exitCodeForFindings(findings) {
  if (findings.some((finding) => finding.state === 'unknown')) return EXIT.COULD_NOT_RUN;
  if (findings.some((finding) => finding.state === 'fail')) return EXIT.FAILURES;
  return EXIT.OK;
}

function selectRules(values) {
  const { rules, problems } = loadBenchmarks();
  if (problems.length) throw new Error(`catalog problems:\n${problems.join('\n')}`);
  if (values.gate) {
    const gate = findGate(values.gate);
    if (!gate) throw new Error(`no gate named ${values.gate} in catalog/gates.json`);
    return rulesForGate(gate, rules);
  }
  const ids = values.rules.split(',').map((id) => id.trim()).filter(Boolean);
  const active = activeRules(rules);
  const missing = ids.filter((id) => !active.some((rule) => rule.id === id));
  if (missing.length) throw new Error(`no active rule ${missing.join(', ')}`);
  return active.filter((rule) => ids.includes(rule.id));
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        target: { type: 'string' }, gate: { type: 'string' }, rules: { type: 'string' }, out: { type: 'string' },
        source: { type: 'string' }, 'tools-dir': { type: 'string' }, help: { type: 'boolean' },
      },
    }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  if (!values.target || !values.out || !(values.gate || values.rules) || (values.gate && values.rules)) {
    console.error(`--target, --out and one of --gate or --rules are required.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }

  let selected;
  try {
    selected = selectRules(values).filter((rule) => rule.method === 'measured');
  } catch (error) {
    console.error(error.message);
    return EXIT.COULD_NOT_RUN;
  }

  const { findings, problems, tools, url } = await measure({
    target: values.target, rules: selected, sourceDir: values.source, toolsDir: values['tools-dir'],
  });
  const exitCode = exitCodeForFindings(findings);
  const output = {
    format: 'caliper-measure/1',
    target: values.target,
    resolvedTarget: normaliseTarget(values.target),
    url,
    gate: values.gate ?? null,
    measuredAt: new Date().toISOString(),
    exitCode,
    problems,
    tools,
    findings,
  };
  mkdirSync(path.dirname(path.resolve(values.out)), { recursive: true });
  writeFileSync(values.out, `${JSON.stringify(output, null, 2)}\n`);

  for (const problem of problems) console.error(`could not run: ${problem}`);
  for (const finding of findings) {
    const detail = finding.state === 'unknown' ? ` (${finding.reason})` : finding.state === 'fail' ? ` (${finding.evidence.length} evidence pointer(s))` : '';
    console.log(`${finding.rule} ${finding.state}${detail}`);
  }
  console.log(`Findings written to ${values.out}; exit ${exitCode}.`);
  return exitCode;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
