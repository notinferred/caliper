#!/usr/bin/env node
// Recomputes a saved audit's verdict from its rule states and exceptions.
import { parseArgs } from 'node:util';
import { readFileSync } from 'node:fs';
import { auditShapeProblems } from './lib/audit.mjs';
import { catalogVersion } from './lib/catalog.mjs';
import { evaluateAudit, formatPassRate } from './lib/verdict.mjs';
import { EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/verdict.mjs <audit.json> [--json]

Recomputes the verdict of a saved audit from the rule states, severities and exceptions recorded in it.
The verdict stored in the file is not trusted; a mismatch is reported.

  --json   Print the result as JSON instead of text
  --help   Show this help

Exit codes: 0 SHIP; 1 FIX or BLOCK; 2 UNDECIDED, or the file could not be read or is not an audit.`;

async function main() {
  let parsed;
  try {
    parsed = parseArgs({ allowPositionals: true, options: { json: { type: 'boolean' }, help: { type: 'boolean' } } });
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  const { values, positionals } = parsed;
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  if (positionals.length !== 1) {
    console.error(`Give exactly one audit file.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }

  let audit;
  try {
    audit = JSON.parse(readFileSync(positionals[0], 'utf8'));
  } catch (error) {
    console.error(`Could not read ${positionals[0]}: ${error.message}`);
    return EXIT.COULD_NOT_RUN;
  }
  const problems = auditShapeProblems(audit);
  if (problems.length) {
    console.error(`${positionals[0]} is not a usable audit: ${problems.join('; ')}`);
    return EXIT.COULD_NOT_RUN;
  }

  const result = evaluateAudit(audit);
  const notes = [];
  if (audit.verdict && audit.verdict !== result.verdict) notes.push(`the file records ${audit.verdict}, but its rule states give ${result.verdict}`);
  const current = catalogVersion();
  if (audit.catalog?.hash && audit.catalog.hash !== current.hash) notes.push(`audited against catalog ${audit.catalog.hash}; the current catalog is ${current.hash}, so a new audit may differ`);

  if (values.json) {
    console.log(JSON.stringify({
      verdict: result.verdict,
      exitCode: result.exitCode,
      coverage: result.coverage,
      passRate: result.passRate,
      rules: result.rules.map(({ id, severity, method, state, excepted, reason }) => ({ id, severity, method, state, excepted, reason })),
      exceptions: result.exceptions,
      notes,
    }, null, 2));
  } else {
    console.log(`Verdict: ${result.verdict}`);
    console.log(result.coverage);
    console.log(formatPassRate(result.passRate));
    for (const note of notes) console.log(`Note: ${note}`);
  }
  return result.exitCode;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
