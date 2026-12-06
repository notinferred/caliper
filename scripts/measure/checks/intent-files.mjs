// Intent files: each of product.md, principles.md and voice.md exists, is no longer the untouched template, and has its required parts filled in.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { resolveDesignDir, UNFILLED_MARKER } from '../../lib/project.mjs';

export const name = 'intent-files';
export const rules = ['INT-001', 'INT-002', 'INT-003'];
export const needs = 'source';

export const REQUIREMENTS = {
  'INT-001': { file: 'product.md', sections: ['What it is', 'Audience', 'Key tasks', 'Platforms', 'Constraints'], numberedItem: false },
  'INT-002': { file: 'principles.md', sections: [], numberedItem: true },
  'INT-003': { file: 'voice.md', sections: ['Voice', 'Tone by situation'], numberedItem: false },
};

// Comments are template guidance, not content; blanking them keeps every line number where it was.
const withoutComments = (text) => text.replace(/<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, ''));

const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const NUMBERED_ITEM = /^\s*\d+[.)]\s+\S/;

/**
 * Reads one Intent file's text and lists what is missing from it.
 * Returns [{ line, problem }], each line counted from 1; an empty list means the file is filled in.
 */
export function inspectIntentText(text, { sections, numberedItem }) {
  const original = text.split('\n');
  const lines = withoutComments(text).split('\n');
  const gaps = [];

  const markerLine = original.findIndex((line) => line.includes(UNFILLED_MARKER));
  if (markerLine !== -1) gaps.push({ line: markerLine + 1, problem: 'still marked as an unfilled template; remove the marker line once the file is filled in' });

  const headings = lines.flatMap((line, index) => {
    const match = line.match(HEADING);
    return match ? [{ index, level: match[1].length, title: match[2].trim().toLowerCase() }] : [];
  });
  for (const section of sections) {
    const heading = headings.find((entry) => entry.level === 2 && entry.title === section.toLowerCase());
    if (!heading) {
      gaps.push({ line: 1, problem: `no "## ${section}" section` });
      continue;
    }
    const next = headings.find((entry) => entry.index > heading.index && entry.level <= 2);
    const body = lines.slice(heading.index + 1, next ? next.index : lines.length);
    if (!body.some((line) => line.trim() && !HEADING.test(line))) gaps.push({ line: heading.index + 1, problem: `"## ${section}" has no content` });
  }
  if (numberedItem && !lines.some((line) => NUMBERED_ITEM.test(line))) {
    gaps.push({ line: 1, problem: 'no numbered principle with text' });
  }
  return gaps;
}

export async function run({ sourceDir, rules: requested }) {
  const designDir = resolveDesignDir(sourceDir);
  return requested.map(({ id }) => {
    const requirement = REQUIREMENTS[id];
    const absolute = path.join(designDir.absolute, requirement.file);
    const relative = path.relative(sourceDir, absolute).split(path.sep).join('/');
    if (!existsSync(absolute)) {
      return {
        rule: id, state: 'fail', values: { file: relative, exists: false },
        evidence: [{ kind: 'file', path: relative, absent: true, note: `${requirement.file} does not exist in the design folder` }],
      };
    }
    const gaps = inspectIntentText(readFileSync(absolute, 'utf8'), requirement);
    const values = { file: relative, exists: true, gaps: gaps.map((gap) => gap.problem) };
    if (!gaps.length) return { rule: id, state: 'pass', values };
    return { rule: id, state: 'fail', values, evidence: gaps.map((gap) => ({ kind: 'file', path: relative, line: gap.line, note: gap.problem })) };
  });
}
