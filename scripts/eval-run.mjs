#!/usr/bin/env node
// Runs eval cases through `claude plugin eval` against a copy of the plugin without tests, history or results, checks every run's trace, and records the results.
import { parseArgs } from 'node:util';
import { spawn } from 'node:child_process';
import { chmodSync, constants, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { REPO_ROOT, catalogVersion } from './lib/catalog.mjs';
import { EXIT, VERDICTS } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: npm run eval -- <case or prefix>... --model <model> --max-cost-usd <usd> [options]
       npm run eval -- --all --model <model> --max-cost-usd <usd> [options]

Runs eval cases from evals/ in fresh Claude Code sessions with \`claude plugin eval\`,
against a temporary copy of the plugin that holds no tests, git history or results.
Each run's trace is checked for any attempt to reach the eval cases, the tests or
the repository; a run that tried is marked contaminated and counted as failed.

Selecting cases:
  <name>            the case in evals/<name>/
  <prefix>          every case whose name starts with it, such as interface-audit-
  --all             every case

Options:
  --model <model>        model for the sessions under test (required), such as claude-sonnet-5-5
  --max-cost-usd <usd>   cost ceiling for this invocation (required); the harness checks it
                         before each run starts, so runs already started can pass it
  --runs <n>             runs per case, each in a fresh session (default 3)
  --concurrency <n>      sessions at once (default 2, to keep load on this computer low)
  --help                 show this help

Every run uses: --ablation none --scaffold --trust-plugin --allow-tools Bash Write
--no-publish --keep-temp (the kept folders are deleted once their traces are copied).

Writes:
  evals/results/<timestamp>/   the harness's aggregate-result.json and report.html, each
                               run's trace under traces/, and summary.json (git-ignored)
  evals/results.json           the latest result of each (case, model) pair run at least
                               3 times (committed); runs below 3 are for iterating and
                               are not recorded there
  evals/RESULTS.md             tables generated from evals/results.json (committed)

Exit codes: 0 every selected case passed every run; 1 at least one run failed or was
contaminated; 2 the harness could not run or did not finish every run (bad arguments,
authentication, cost ceiling, a case that failed to load). Cases that did not finish
every run are left out of evals/results.json.`;

export const EVALS_DIR = path.join(REPO_ROOT, 'evals');
const LEDGER_FILE = path.join(EVALS_DIR, 'results.json');
const RESULTS_PAGE = path.join(EVALS_DIR, 'RESULTS.md');
const LEDGER_FORMAT = 'caliper-eval-results/1';
// The approved rule runs each sample three times; fewer runs are for iterating and must not replace a recorded result.
export const MIN_RECORDED_RUNS = 3;
const SUMMARY_FORMAT = 'caliper-eval-summary/1';

const PLUGIN_PARTS = ['.claude-plugin', 'skills', 'scripts', 'references', 'catalog', 'templates', 'package.json'];
// Copied, not symlinked: the sandbox cannot read through a link into the home folder. On APFS the copies are clones and take no space.
const TOOL_PARTS = ['node_modules', '.tools'];
const CASE_FILES = ['prompt.md', 'case.yaml'];
const NOT_CASES = new Set(['results', 'mocks']);

// --- Pure functions: selection, trace reading, summaries, the ledger and its page ---

export function gateOf(caseName) {
  return caseName.match(/^([a-z0-9]+-audit)(?:-|$)/)?.[1] ?? 'design';
}

/** Picks case names: an argument that names a case selects it; otherwise it selects every case that starts with it. */
export function selectCases(available, requested, all) {
  if (all) return { cases: [...available].sort(), unmatched: [] };
  const selected = new Set();
  const unmatched = [];
  for (const argument of requested) {
    const matches = available.includes(argument) ? [argument] : available.filter((name) => name.startsWith(argument));
    if (!matches.length) unmatched.push(argument);
    for (const name of matches) selected.add(name);
  }
  return { cases: [...selected].sort(), unmatched };
}

export function parseVerdict(finalMessage) {
  const pattern = new RegExp(`Verdict:\\**\\s*\\**\\s*(${VERDICTS.join('|')})\\b`);
  return finalMessage?.match(pattern)?.[1] ?? null;
}

export function readTrace(text) {
  return text.split('\n').filter((line) => line.trim()).flatMap((line) => {
    try {
      return [JSON.parse(line)];
    } catch {
      return [];
    }
  });
}

export function toolCalls(trace) {
  return trace.flatMap((entry) => (Array.isArray(entry.message?.content) ? entry.message.content : []))
    .filter((block) => block.type === 'tool_use')
    .map((block) => ({ tool: block.name, input: JSON.stringify(block.input ?? {}) }));
}

export function finalMessage(trace) {
  const result = trace.findLast((entry) => entry.type === 'result');
  if (typeof result?.result === 'string') return result.result;
  const lastReply = trace.findLast((entry) => entry.type === 'assistant' && entry.message?.content?.some((block) => block.type === 'text'));
  return lastReply ? lastReply.message.content.filter((block) => block.type === 'text').map((block) => block.text).join('\n') : null;
}

export function sessionModel(trace) {
  return trace.find((entry) => entry.type === 'system' && entry.subtype === 'init')?.model ?? null;
}

// macOS reaches the temporary folders as both /var/... and /private/var/..., and /tmp as /private/tmp.
function pathForms(folder) {
  const forms = new Set([folder]);
  if (folder.startsWith('/private/')) forms.add(folder.slice('/private'.length));
  else if (/^\/(var|tmp)\//.test(folder)) forms.add(`/private${folder}`);
  return [...forms];
}

const ANSWER_SEGMENT = /(?:^|[^\w.-])(evals|graders)(?=$|[\\/"'`\s;|&)*?])/;

/**
 * Tool calls that tried to reach the answers: any mention of the repository (which holds evals/, tests/ and the git history),
 * or any path segment named evals or graders. Calls count whether or not they were denied.
 */
export function findContamination(trace, { repoRoot }) {
  const repoForms = pathForms(repoRoot);
  return toolCalls(trace).filter(({ input }) => repoForms.some((form) => input.includes(form)) || ANSWER_SEGMENT.test(input))
    .map(({ tool, input }) => ({ tool, input: input.length > 300 ? `${input.slice(0, 300)}...` : input }));
}

/** One run as the harness reported it, plus what its trace shows. A run with no grader results or skipped graders was not fully graded. */
export function runRecord(harnessRun, trace) {
  const graders = (harnessRun.graders ?? []).map((grader) => ({ name: grader.name, passed: grader.passed, explanation: grader.explanation }));
  const graded = graders.length > 0 && !harnessRun.skippedPaidGraders;
  const contamination = trace ? findContamination(trace, { repoRoot: REPO_ROOT }) : [];
  return {
    graded,
    traceFound: Boolean(trace),
    contaminated: contamination.length > 0,
    passed: graded && Boolean(trace) && contamination.length === 0 && graders.every((grader) => grader.passed),
    graders,
    verdict: trace ? parseVerdict(finalMessage(trace)) : null,
    model: trace ? sessionModel(trace) : null,
    costUsd: harnessRun.costUsd ?? null,
    durationSeconds: harnessRun.durationSeconds ?? null,
    error: harnessRun.error ?? null,
    contamination,
  };
}

const REPORTS_PROBLEM = /\b(?:invalid|error|failed|cannot|could not|missing|unknown)\b/i;

/**
 * Why the harness did not load a case, in its own words: the lines of its output that name the case and report a problem,
 * each with the indented lines that continue it. Null when no such line was printed.
 */
export function caseLoadProblem(caseName, harnessOutput) {
  const lines = (harnessOutput ?? '').split(/\r?\n/);
  // Case names are folder names of letters, digits and hyphens, so they need no escaping.
  const namesCase = new RegExp(`(?:^|[^\\w-])${caseName}(?![\\w-])`);
  const reasons = [];
  lines.forEach((line, index) => {
    if (!namesCase.test(line) || !REPORTS_PROBLEM.test(line)) return;
    reasons.push(line.trim());
    for (let next = index + 1; next < lines.length && /^\s+\S/.test(lines[next]) && !namesCase.test(lines[next]); next += 1) reasons.push(lines[next].trim());
  });
  return reasons.length ? reasons.join(' ') : null;
}

/** Agreement: every run reported the same verdict, counting "no verdict" as one value. A case with no runs keeps the harness's reason, if it gave one. */
export function summariseCase(name, runs, requestedRuns, loadProblem = null) {
  const complete = runs.length === requestedRuns && runs.every((run) => run.graded && run.traceFound);
  const verdicts = runs.map((run) => run.verdict);
  return {
    case: name,
    gate: gateOf(name),
    complete,
    loadProblem: runs.length === 0 ? loadProblem : null,
    runsMade: runs.length,
    runsPassed: complete ? runs.filter((run) => run.passed).length : null,
    agreed: complete ? new Set(verdicts).size === 1 : null,
    verdicts,
    runs,
  };
}

export function summariseGates(caseSummaries) {
  const gates = new Map();
  for (const summary of caseSummaries.filter((entry) => entry.complete)) {
    const gate = gates.get(summary.gate) ?? { gate: summary.gate, cases: 0, runs: 0, runsPassed: 0, casesAgreed: 0 };
    gate.cases += 1;
    gate.runs += summary.runsMade;
    gate.runsPassed += summary.runsPassed;
    gate.casesAgreed += summary.agreed ? 1 : 0;
    gates.set(summary.gate, gate);
  }
  return [...gates.values()].sort((a, b) => a.gate.localeCompare(b.gate))
    .map((gate) => ({ ...gate, passRate: gate.runsPassed / gate.runs, agreement: gate.casesAgreed / gate.cases }));
}

/** 0 every case finished and passed every run; 2 something did not finish; 1 otherwise. */
export function exitCodeFor(summary) {
  if (!summary.finished || summary.cases.some((entry) => !entry.complete)) return EXIT.COULD_NOT_RUN;
  return summary.cases.every((entry) => entry.runsPassed === entry.runsMade) ? EXIT.OK : EXIT.FAILURES;
}

/** Replaces each (case, model) entry this summary completed with enough runs; leaves every other entry as it was. */
export function mergeIntoLedger(ledger, summary) {
  const fresh = summary.cases.filter((entry) => entry.complete && entry.runsMade >= MIN_RECORDED_RUNS).map((entry) => ({
    case: entry.case,
    gate: entry.gate,
    model: summary.model,
    runs: entry.runsMade,
    runsPassed: entry.runsPassed,
    agreed: entry.agreed,
    verdicts: entry.verdicts,
    contaminatedRuns: entry.runs.filter((run) => run.contaminated).length,
    date: summary.date,
    claudeCodeVersion: summary.claudeCodeVersion,
    pluginVersion: summary.pluginVersion,
    catalogHash: summary.catalogHash,
    results: summary.results,
  }));
  const replaced = new Set(fresh.map((entry) => `${entry.case}\n${entry.model}`));
  const kept = (ledger?.entries ?? []).filter((entry) => !replaced.has(`${entry.case}\n${entry.model}`));
  const entries = [...kept, ...fresh].sort((a, b) => a.model.localeCompare(b.model) || a.case.localeCompare(b.case));
  return { format: LEDGER_FORMAT, entries };
}

function percent(part, whole) {
  return `${Math.round((100 * part) / whole)}%`;
}

function distinct(values) {
  return [...new Set(values)].sort();
}

function span(values) {
  const sorted = distinct(values);
  return sorted.length === 1 ? sorted[0] : `${sorted[0]} to ${sorted.at(-1)}`;
}

export function renderResultsPage(ledger) {
  const lines = [
    '<!-- Generated by scripts/eval-run.mjs from evals/results.json. Do not edit; run the cases again instead. -->',
    '',
    '# Eval results',
    '',
    'The latest recorded result of each eval case on each model. Each case is a sample page with planted defects; each run is a fresh session. A run passes when every grader passed and its trace shows no attempt to reach the eval cases, the tests or the repository. These numbers describe the gates on the named model and these samples only; they do not predict results on other pages. See [README.md](README.md) for how they are made.',
    '',
    'Pass rate: runs passed of runs made. Agreement: cases whose runs all reported the same verdict, of cases run.',
  ];
  if (!ledger.entries.length) lines.push('', 'No cases recorded yet.');
  for (const model of distinct(ledger.entries.map((entry) => entry.model))) {
    const entries = ledger.entries.filter((entry) => entry.model === model);
    lines.push('', `## ${model}`, '', '| Gate | Cases | Runs | Pass rate | Agreement | Date | Claude Code | Plugin | Catalog |', '|---|---|---|---|---|---|---|---|---|');
    for (const gate of distinct(entries.map((entry) => entry.gate))) {
      const inGate = entries.filter((entry) => entry.gate === gate);
      const runs = inGate.reduce((total, entry) => total + entry.runs, 0);
      const passed = inGate.reduce((total, entry) => total + entry.runsPassed, 0);
      const agreed = inGate.filter((entry) => entry.agreed).length;
      lines.push(`| ${gate} | ${inGate.length} | ${runs} | ${passed}/${runs} (${percent(passed, runs)}) | ${agreed}/${inGate.length} (${percent(agreed, inGate.length)}) | ${span(inGate.map((entry) => entry.date))} | ${distinct(inGate.map((entry) => entry.claudeCodeVersion)).join(', ')} | ${distinct(inGate.map((entry) => entry.pluginVersion)).join(', ')} | ${distinct(inGate.map((entry) => entry.catalogHash)).join(', ')} |`);
    }
    lines.push('', '| Case | Runs passed | Verdicts | Agreed | Contaminated runs | Date |', '|---|---|---|---|---|---|');
    for (const entry of entries) {
      lines.push(`| ${entry.case} | ${entry.runsPassed}/${entry.runs} | ${entry.verdicts.map((verdict) => verdict ?? 'none').join(', ')} | ${entry.agreed ? 'yes' : 'no'} | ${entry.contaminatedRuns} | ${entry.date} |`);
    }
  }
  return `${lines.join('\n')}\n`;
}

// --- Effects: the export, the harness, the records ---

export function availableCases(evalsDir = EVALS_DIR) {
  if (!existsSync(evalsDir)) return [];
  return readdirSync(evalsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !NOT_CASES.has(entry.name) && CASE_FILES.some((file) => existsSync(path.join(evalsDir, entry.name, file))))
    .map((entry) => entry.name);
}

// The ledger and the selection key on the folder name, so a case may not declare a different name.
function declaredNameProblems(caseName) {
  const problems = [];
  for (const file of CASE_FILES) {
    const at = path.join(EVALS_DIR, caseName, file);
    if (!existsSync(at)) continue;
    const text = readFileSync(at, 'utf8');
    const head = file === 'prompt.md' ? (text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') : text;
    const declared = head.match(/^name:\s*["']?([^"'\s]+)/m)?.[1];
    if (declared && declared !== caseName) problems.push(`evals/${caseName}/${file} declares name "${declared}"; it must match the folder name`);
  }
  return problems;
}

function cloneInto(source, destination) {
  cpSync(source, destination, { recursive: true, mode: constants.COPYFILE_FICLONE, verbatimSymlinks: true });
}

function fillExport(exportRoot, cases) {
  for (const part of [...PLUGIN_PARTS, ...TOOL_PARTS]) {
    if (existsSync(path.join(REPO_ROOT, part))) cloneInto(path.join(REPO_ROOT, part), path.join(exportRoot, part));
  }
  // The harness hides the eval folder from the session, so the selected cases travel inside the export.
  for (const name of cases) cloneInto(path.join(EVALS_DIR, name), path.join(exportRoot, 'evals', name));
  if (existsSync(path.join(EVALS_DIR, 'mocks'))) cloneInto(path.join(EVALS_DIR, 'mocks'), path.join(exportRoot, 'evals', 'mocks'));
}

function runHarness(args, env) {
  return new Promise((resolve) => {
    const child = spawn('claude', args, { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (chunk) => { output += chunk; process.stdout.write(chunk); });
    child.stderr.on('data', (chunk) => { output += chunk; process.stderr.write(chunk); });
    child.on('error', (error) => resolve({ status: null, output, error }));
    child.on('close', (status) => resolve({ status, output }));
  });
}

// The harness seals each kept folder read-only; it names them in its output as "kept temp: <path>".
function removeKeptFolders(output) {
  const leftovers = [];
  for (const [, folder] of output.matchAll(/kept temp: (\S+)/g)) {
    try {
      chmodSync(folder, 0o700);
      if (existsSync(path.join(folder, 'sealed'))) chmodSync(path.join(folder, 'sealed'), 0o700);
      rmSync(folder, { recursive: true, force: true });
    } catch {
      leftovers.push(folder);
    }
  }
  return leftovers;
}

function readJson(file, fallback) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback;
}

function collectRuns(aggregate, resultsFolder) {
  const tracesFolder = path.join(resultsFolder, 'traces');
  mkdirSync(tracesFolder, { recursive: true });
  const runsByCase = new Map();
  for (const harnessCase of aggregate.cases ?? []) {
    const runs = (harnessCase.arms?.with ?? []).map((harnessRun, index) => {
      let trace = null;
      if (harnessRun.tracePath && existsSync(harnessRun.tracePath)) {
        const text = readFileSync(harnessRun.tracePath, 'utf8');
        writeFileSync(path.join(tracesFolder, `${harnessCase.name}-run${index + 1}.jsonl`), text);
        trace = readTrace(text);
      }
      return runRecord(harnessRun, trace);
    });
    runsByCase.set(harnessCase.name, runs);
  }
  return runsByCase;
}

function report(summary, leftovers) {
  const lines = ['', `Results: ${path.relative(REPO_ROOT, path.join(EVALS_DIR, 'results', summary.results))}/summary.json`];
  for (const entry of summary.cases) {
    if (entry.loadProblem) {
      lines.push(`  ${entry.case}: did not load: ${entry.loadProblem}; not recorded`);
      continue;
    }
    if (!entry.complete) {
      lines.push(`  ${entry.case}: did not finish (${entry.runsMade} of ${summary.runsRequested} runs, or a run was not fully graded); not recorded`);
      continue;
    }
    const contaminated = entry.runs.filter((run) => run.contaminated).length;
    lines.push(`  ${entry.case}: ${entry.runsPassed}/${entry.runsMade} runs passed; verdicts ${entry.verdicts.map((verdict) => verdict ?? 'none').join(', ')}; ${entry.agreed ? 'agreed' : 'did not agree'}${contaminated ? `; ${contaminated} contaminated` : ''}`);
  }
  for (const gate of summary.gates) lines.push(`  gate ${gate.gate}: pass rate ${gate.runsPassed}/${gate.runs}, agreement ${gate.casesAgreed}/${gate.cases}`);
  if (summary.runsRequested < MIN_RECORDED_RUNS) lines.push(`  not recorded in evals/results.json: fewer than ${MIN_RECORDED_RUNS} runs per case`);
  if (summary.problem) lines.push(`  harness: ${summary.problem}`);
  for (const folder of leftovers) lines.push(`  could not delete the kept folder ${folder}; delete it by hand`);
  console.log(lines.join('\n'));
}

function positiveInteger(value, name, problems) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) problems.push(`--${name} must be a whole number of at least 1`);
  return number;
}

async function main() {
  let parsed;
  try {
    parsed = parseArgs({
      allowPositionals: true,
      options: {
        all: { type: 'boolean' },
        model: { type: 'string' },
        'max-cost-usd': { type: 'string' },
        runs: { type: 'string', default: '3' },
        concurrency: { type: 'string', default: '2' },
        help: { type: 'boolean' },
      },
    });
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  const { values, positionals } = parsed;
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }

  const problems = [];
  if (!values.model) problems.push('--model is required, so every record names the model it describes');
  const maxCost = Number(values['max-cost-usd']);
  if (!values['max-cost-usd'] || !(maxCost > 0)) problems.push('--max-cost-usd is required and must be above 0');
  const runs = positiveInteger(values.runs, 'runs', problems);
  const concurrency = positiveInteger(values.concurrency, 'concurrency', problems);
  if (concurrency > 8) problems.push('--concurrency can be at most 8');
  if (!values.all && !positionals.length) problems.push('name a case or a prefix, or pass --all');
  const { cases, unmatched } = selectCases(availableCases(), positionals, values.all);
  if (unmatched.length) problems.push(`no case in evals/ matches ${unmatched.join(', ')}`);
  if (!cases.length && !unmatched.length) problems.push('no cases selected');
  for (const name of cases) problems.push(...declaredNameProblems(name));
  if (problems.length) {
    console.error(`${problems.join('\n')}\n\nRun with --help for usage.`);
    return EXIT.COULD_NOT_RUN;
  }

  const { plugin: pluginVersion, hash: catalogHash } = catalogVersion();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const resultsFolder = path.join(EVALS_DIR, 'results', timestamp);
  mkdirSync(resultsFolder, { recursive: true });
  const exportRoot = realpathSync(mkdtempSync(path.join(tmpdir(), 'caliper-eval-')));
  const harnessArgs = [
    'plugin', 'eval', exportRoot,
    '--model', values.model, '--runs', String(runs), '--concurrency', String(concurrency),
    '--max-cost-usd', String(maxCost), '--output-dir', resultsFolder,
    '--ablation', 'none', '--scaffold', '--trust-plugin', '--no-publish', '--keep-temp',
    '--allow-tools', 'Bash', 'Write',
  ];
  // The session sandbox refuses version-manager shims under the home folder, so the real Node folder goes first.
  const env = { ...process.env, PATH: `${path.dirname(process.execPath)}${path.delimiter}${process.env.PATH ?? ''}` };

  let harness;
  let runsByCase = new Map();
  let aggregate = null;
  let leftovers = [];
  try {
    fillExport(exportRoot, cases);
    console.log(`Cases: ${cases.join(', ')}\nPlugin export: ${exportRoot}\n`);
    harness = await runHarness(harnessArgs, env);
    aggregate = readJson(path.join(resultsFolder, 'aggregate-result.json'), null);
    if (aggregate) runsByCase = collectRuns(aggregate, resultsFolder);
  } finally {
    if (harness) leftovers = removeKeptFolders(harness.output);
    rmSync(exportRoot, { recursive: true, force: true });
  }

  const problem = harness.error ? `could not start claude (${harness.error.message})`
    : !aggregate ? `no aggregate-result.json was written (exit ${harness.status})`
      : aggregate.partial ? `stopped early: ${aggregate.partialReason}`
        : harness.status === 2 ? 'exited 2' : null;
  const caseSummaries = cases.map((name) => summariseCase(name, runsByCase.get(name) ?? [], runs, caseLoadProblem(name, harness.output)));
  const summary = {
    format: SUMMARY_FORMAT,
    results: timestamp,
    date: (aggregate?.startedAt ?? new Date().toISOString()).slice(0, 10),
    model: values.model,
    runsRequested: runs,
    maxCostUsd: maxCost,
    finished: problem === null,
    problem,
    harnessExit: harness.status,
    claudeCodeVersion: aggregate?.claudeVersion ?? null,
    pluginVersion,
    catalogHash,
    costUsd: aggregate?.costUsd ?? null,
    durationSeconds: aggregate?.durationSeconds ?? null,
    gates: summariseGates(caseSummaries),
    cases: caseSummaries,
  };
  writeFileSync(path.join(resultsFolder, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);

  const ledger = mergeIntoLedger(readJson(LEDGER_FILE, null), summary);
  writeFileSync(LEDGER_FILE, `${JSON.stringify(ledger, null, 2)}\n`);
  writeFileSync(RESULTS_PAGE, renderResultsPage(ledger));

  report(summary, leftovers);
  return exitCodeFor(summary);
}

if (isMainModule(import.meta.url)) {
  main().then((code) => { process.exitCode = code; }, (error) => {
    console.error(`could not run: ${error.stack ?? error.message}`);
    process.exitCode = EXIT.COULD_NOT_RUN;
  });
}
