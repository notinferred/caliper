import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const FIXTURES = path.join(REPO, 'tests', 'fixtures');

export function runScript(script, args, options = {}) {
  const result = spawnSync(process.execPath, [path.join(options.root ?? REPO, script), ...args], { encoding: 'utf8', timeout: 120000, cwd: options.cwd ?? REPO });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

// A temporary folder outside the repository, removed by the returned cleanup function.
export function tempFolder(t) {
  const folder = mkdtempSync(path.join(tmpdir(), 'caliper-test-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

// Each finding that did not pass, with its reason and evidence, so a failed assertion can be diagnosed from the log alone.
export function describeFindings(findings) {
  const lines = findings.filter((finding) => finding.state !== 'pass').flatMap((finding) => [
    `${finding.rule} ${finding.state}${finding.reason ? `: ${finding.reason}` : ''}`,
    ...finding.evidence.map((pointer) => `  ${pointer.selector}: ${pointer.value} (threshold: ${pointer.threshold})${pointer.note ? `; ${pointer.note}` : ''}`),
  ]);
  return lines.length ? lines.join('\n') : 'every finding passed';
}

// A minimal saved audit; each rule is [id, severity, state, method?].
export function auditWith(rules, extra = {}) {
  return {
    format: 'caliper-audit/1',
    gate: 'interface-audit',
    target: 'http://localhost:3000/settings',
    date: '2026-12-06',
    rules: rules.map(([id, severity, state, method = 'measured', reason]) => ({ id, severity, state, method, reason, statement: `${id} statement.`, evidence: [] })),
    exceptions: [],
    ...extra,
  };
}
