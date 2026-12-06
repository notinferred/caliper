// Validates evidence pointers and findings before they may decide a rule's state.
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { POINTER_KINDS, STATES } from './vocabulary.mjs';

const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isPositiveInteger = (value) => Number.isInteger(value) && value > 0;

const POINTER_URL_PROTOCOLS = ['http:', 'https:', 'file:'];
// A shell variable left unexpanded, such as $URL or ${URL}, means the pointer was never filled in.
const SHELL_VARIABLE = /\$(\{[A-Za-z_][A-Za-z0-9_]*\}|[A-Za-z_][A-Za-z0-9_]*)/;

function isUrl(value) {
  if (!isText(value)) return false;
  try {
    return POINTER_URL_PROTOCOLS.includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function unexpandedVariableProblems(pointer) {
  return Object.entries(pointer)
    .filter(([, value]) => typeof value === 'string' && SHELL_VARIABLE.test(value))
    .map(([field, value]) => `"${field}" holds an unexpanded shell variable (${value.match(SHELL_VARIABLE)[0]})`);
}

function resolveInProject(filePath, projectRoot) {
  return path.isAbsolute(filePath) ? filePath : path.resolve(projectRoot, filePath);
}

function checkFileAndLine(filePath, line, projectRoot, problems) {
  const absolute = resolveInProject(filePath, projectRoot);
  if (!existsSync(absolute) || !statSync(absolute).isFile()) {
    problems.push(`file not found: ${filePath}`);
    return;
  }
  const lineCount = readFileSync(absolute, 'utf8').split('\n').length;
  if (line > lineCount) problems.push(`line ${line} is past the end of ${filePath} (${lineCount} lines)`);
}

function isRegion(region) {
  if (isText(region)) return true;
  return region && ['x', 'y', 'width', 'height'].every((key) => typeof region[key] === 'number');
}

// Returns a list of problems; an empty list means the pointer is valid. Files are checked when projectRoot is given.
export function validatePointer(pointer, { projectRoot } = {}) {
  const problems = [];
  if (!pointer || typeof pointer !== 'object') return ['pointer is not an object'];
  problems.push(...unexpandedVariableProblems(pointer));
  if ('url' in pointer && !isUrl(pointer.url)) problems.push('"url" must be an absolute http:, https: or file: URL');
  switch (pointer.kind) {
    case 'file':
      // A required file that does not exist has no line to point to; "absent": true says so, and is checked.
      if (pointer.absent === true) {
        if (!isText(pointer.path)) problems.push('file pointer needs "path"');
        if ('line' in pointer) problems.push('an absent-file pointer has no "line"');
        if (!problems.length && projectRoot && existsSync(resolveInProject(pointer.path, projectRoot))) problems.push(`file is not absent: ${pointer.path}`);
        break;
      }
      if (!isText(pointer.path)) problems.push('file pointer needs "path"');
      if (!isPositiveInteger(pointer.line)) problems.push('file pointer needs "line", a whole number from 1');
      if (!problems.length && projectRoot) checkFileAndLine(pointer.path, pointer.line, projectRoot, problems);
      break;
    case 'selector':
      if (!isText(pointer.selector)) problems.push('selector pointer needs "selector"');
      if (!('url' in pointer)) problems.push('selector pointer needs "url", the page it was found on');
      break;
    case 'measurement': {
      if (!(isText(pointer.value) || typeof pointer.value === 'number')) problems.push('measurement pointer needs "value"');
      if (!isText(pointer.threshold)) problems.push('measurement pointer needs "threshold"');
      const onPage = isText(pointer.selector) && 'url' in pointer;
      const inFile = isText(pointer.path) && isPositiveInteger(pointer.line);
      if (!onPage && !inFile) problems.push('measurement pointer needs "selector" and "url", or "path" and "line"');
      if (inFile && projectRoot) checkFileAndLine(pointer.path, pointer.line, projectRoot, problems);
      break;
    }
    case 'screenshot':
      if (!isText(pointer.path)) problems.push('screenshot pointer needs "path"');
      if (!isRegion(pointer.region)) problems.push('screenshot pointer needs "region": a description of where, or { x, y, width, height }');
      if (isText(pointer.path) && projectRoot && !existsSync(resolveInProject(pointer.path, projectRoot))) problems.push(`screenshot not found: ${pointer.path}`);
      break;
    default:
      problems.push(`pointer kind must be one of ${POINTER_KINDS.join(', ')}`);
  }
  return problems;
}

/**
 * Checks one finding against its rule. A rejected finding must leave the rule `unknown`.
 * finding: { rule, state, evidence?, inspected?, reason? }
 */
export function validateFinding(finding, rule, { projectRoot, method } = {}) {
  const problems = [];
  if (!STATES.includes(finding?.state)) return [`state must be one of ${STATES.join(', ')}`];
  const pointers = finding.evidence ?? [];
  if (!Array.isArray(pointers)) return ['evidence must be a list of pointers'];

  pointers.forEach((pointer, index) => {
    for (const text of validatePointer(pointer, { projectRoot })) problems.push(`evidence[${index}]: ${text}`);
    if (pointer?.kind && rule.evidence?.kinds && !rule.evidence.kinds.includes(pointer.kind)) {
      problems.push(`evidence[${index}]: ${rule.id} accepts ${rule.evidence.kinds.join(', ')} pointers, not ${pointer.kind}`);
    }
  });

  if (finding.state === 'fail' && pointers.length === 0) problems.push('a fail needs at least one evidence pointer');
  if (finding.state === 'pass' && method === 'judged' && ['veto', 'major'].includes(rule.severity) && !isText(finding.inspected)) {
    problems.push(`a judged pass on a ${rule.severity} rule must say what was inspected ("inspected")`);
  }
  if (finding.state === 'n/a') {
    if (!rule.not_applicable_when) problems.push(`${rule.id} always applies, so it cannot be n/a`);
    if (!isText(finding.reason)) problems.push('n/a needs a "reason" saying why the rule does not apply');
  }
  return problems;
}
