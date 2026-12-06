#!/usr/bin/env node
// Generates the token and component inventory from a project's source. The output is never edited by hand.
import { parseArgs } from 'node:util';
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync, lstatSync } from 'node:fs';
import path from 'node:path';
import { resolveDesignDir } from './lib/project.mjs';
import { EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/inventory.mjs --source <dir> [--out <dir>]

Scans a project's source as text and writes inventory.json and README.md to the inventory folder.

  --source <dir>  The project root to scan
  --out <dir>     Where to write; defaults to <design folder>/inventory inside the source folder
  --help          Show this help

Collects: CSS custom properties, Sass and Less variables and Tailwind theme values (tokens); colour and length
literals written outside those definitions (literals, with file, line and, where known, the CSS property); whether
the project uses Tailwind; and component files. Minified files (*.min.*) and var() fallbacks are not counted.

Exit codes: 0 written; 2 could not run.`;

const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit', '.astro', '.output', 'coverage', 'vendor', '.tools', '.cache', '.turbo', '.vercel']);
const STYLE_EXTENSIONS = new Set(['.css', '.scss', '.sass', '.less', '.styl', '.pcss', '.postcss']);
const MARKUP_EXTENSIONS = new Set(['.html', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const TAILWIND_CONFIG = /^tailwind\.config\.(js|cjs|mjs|ts)$/;
const MAX_FILE_BYTES = 1024 * 1024;

const COLOUR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)/g;
const LENGTH = /(?<![\w.#-])-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|vh|vw|vmin|vmax|dvh|svh|lvh|ch|ex|pt|%)(?![\w-])/g;
const CUSTOM_PROPERTY = /(--[A-Za-z0-9_-]+)\s*:\s*([^;{}]+)/g;
const SASS_VARIABLE = /^\s*\$([\w-]+)\s*:\s*([^;]+)/;
const LESS_VARIABLE = /^\s*@([\w-]+)\s*:\s*([^;]+);/;
const TAILWIND_ARBITRARY = /([a-z][a-z0-9-]*)-\[(-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|vh|vw|%))\]/g;
const STYLE_ATTRIBUTE = /style\s*=\s*("[^"]*"|'[^']*'|\{\{.*?\}\})/g;
const DECLARATION = /(^|[;{\s"'])([a-zA-Z-]+)\s*:\s*([^;{}"']+)/g;
const TAILWIND_IN_STYLESHEET = /@tailwind\s|@import\s+["']tailwindcss/;
const MINIFIED = /\.min\.[a-z]+$/i;
// Tailwind utility prefixes whose arbitrary value is spacing, mapped to the CSS property they set.
const TAILWIND_SPACING = { p: 'padding', m: 'margin', gap: 'gap', space: 'margin' };

function* walk(root, skip) {
  for (const name of readdirSync(root).sort()) {
    const full = path.join(root, name);
    const info = lstatSync(full);
    if (info.isSymbolicLink()) continue;
    if (info.isDirectory()) {
      if (!IGNORED_DIRS.has(name) && full !== skip) yield* walk(full, skip);
    } else if (info.size <= MAX_FILE_BYTES && !MINIFIED.test(name)) {
      yield full;
    }
  }
}

const matchesOf = (pattern, text) => [...text.matchAll(pattern)].map((match) => match[0]);
const blank = (text) => ' '.repeat(text.length);

// Blanks every var(...) call, nested parentheses included, so a fallback value is not counted as a literal.
function blankVarCalls(text) {
  let output = text;
  for (let start = output.indexOf('var('); start !== -1; start = output.indexOf('var(', start)) {
    let depth = 0;
    let end = start + 3;
    for (; end < output.length; end += 1) {
      if (output[end] === '(') depth += 1;
      if (output[end] === ')' && (depth -= 1) === 0) break;
    }
    output = output.slice(0, start) + blank(output.slice(start, end + 1)) + output.slice(end + 1);
  }
  return output;
}

// Records each colour and length literal in text, with the CSS property of the declaration it sits in, if any.
function recordLiterals(text, record) {
  const declarations = [...text.matchAll(DECLARATION)].map((match) => {
    const start = match.index + match[1].length;
    return { start, end: start + match[0].length - match[1].length, property: match[2].toLowerCase() };
  });
  const propertyAt = (index) => declarations.find((span) => index >= span.start && index < span.end)?.property ?? null;
  for (const match of text.matchAll(COLOUR)) record.literal({ type: 'colour', value: match[0], property: propertyAt(match.index) });
  for (const match of text.replace(COLOUR, blank).matchAll(LENGTH)) record.literal({ type: 'length', value: match[0], property: propertyAt(match.index) });
}

// Removes /* */ comments line by line, carrying an open comment to the next line.
function stripBlockComments(line, state) {
  let output = '';
  let rest = line;
  while (rest.length) {
    if (state.inComment) {
      const end = rest.indexOf('*/');
      if (end === -1) return output;
      state.inComment = false;
      rest = rest.slice(end + 2);
    } else {
      const start = rest.indexOf('/*');
      if (start === -1) return output + rest;
      output += rest.slice(0, start);
      state.inComment = true;
      rest = rest.slice(start + 2);
    }
  }
  return output;
}

function scanStyleLine(line, extension, record) {
  for (const match of line.matchAll(CUSTOM_PROPERTY)) record.token({ name: match[1], value: match[2].trim(), kind: 'custom-property' });
  const sass = (extension === '.scss' || extension === '.sass') && line.match(SASS_VARIABLE);
  const less = extension === '.less' && line.match(LESS_VARIABLE);
  if (sass) record.token({ name: `$${sass[1]}`, value: sass[2].trim(), kind: 'sass-variable' });
  if (less) record.token({ name: `@${less[1]}`, value: less[2].trim(), kind: 'less-variable' });
  if (sass || less) return;
  // Literals inside a custom property's own value are the token, not a use outside the system.
  recordLiterals(blankVarCalls(line.replace(CUSTOM_PROPERTY, blank)), record);
}

function tailwindProperty(utility) {
  const [prefix] = utility.split('-');
  if (/^[pm][xytrblse]?$/.test(prefix)) return TAILWIND_SPACING[prefix[0]];
  return TAILWIND_SPACING[prefix] ?? null;
}

function scanMarkupLine(rawLine, record) {
  const line = blankVarCalls(rawLine);
  const styleAttributes = [...line.matchAll(STYLE_ATTRIBUTE)];
  for (const match of styleAttributes) recordLiterals(match[1], record);
  const rest = styleAttributes.reduce((text, match) => text.replace(match[0], blank(match[0])), line);
  for (const value of matchesOf(COLOUR, rest)) record.literal({ type: 'colour', value, property: null });
  for (const match of rest.matchAll(TAILWIND_ARBITRARY)) record.literal({ type: 'length', value: match[2], property: tailwindProperty(match[1]) });
}

function scanTailwindConfigLine(line, record) {
  const entry = line.match(/['"]?([\w-]+)['"]?\s*:\s*['"]([^'"]+)['"]/);
  if (entry && (matchesOf(COLOUR, entry[2]).length || matchesOf(LENGTH, entry[2]).length)) {
    record.token({ name: entry[1], value: entry[2], kind: 'tailwind-theme' });
  }
}

export function scanFile(relativePath, text) {
  const tokens = [];
  const literals = [];
  const extension = path.extname(relativePath).toLowerCase();
  const isStyle = STYLE_EXTENSIONS.has(extension);
  const isMarkup = MARKUP_EXTENSIONS.has(extension);
  const isTailwindConfig = TAILWIND_CONFIG.test(path.basename(relativePath));
  if (!isStyle && !isMarkup && !isTailwindConfig) return { tokens, literals };

  const comments = { inComment: false };
  let inStyleBlock = false;
  text.split('\n').forEach((rawLine, index) => {
    const line = index + 1;
    const record = {
      token: (token) => tokens.push({ ...token, file: relativePath, line }),
      literal: (literal) => literals.push({ ...literal, file: relativePath, line }),
    };
    if (isTailwindConfig) return scanTailwindConfigLine(rawLine, record);
    if (isStyle) return scanStyleLine(stripBlockComments(rawLine, comments), extension, record);
    if (/<style[\s>]/i.test(rawLine)) inStyleBlock = true;
    if (inStyleBlock) scanStyleLine(stripBlockComments(rawLine.replace(/<\/?style[^>]*>/gi, ''), comments), '.css', record);
    else scanMarkupLine(rawLine, record);
    if (/<\/style>/i.test(rawLine)) inStyleBlock = false;
    return undefined;
  });
  return { tokens, literals };
}

const ROUTE_DIRS = new Set(['pages', 'routes', 'app', 'layouts']);
const NOT_COMPONENTS = /\.(test|spec|stories|story)\.[jt]sx?$/;

// Component files by common conventions: single-file components outside route folders, PascalCase JSX/TSX, or files in a components folder.
export function componentFor(relativePath) {
  const extension = path.extname(relativePath).toLowerCase();
  const base = path.basename(relativePath, extension);
  const folders = path.dirname(relativePath).split(/[\\/]/);
  if (NOT_COMPONENTS.test(relativePath) || base.startsWith('+')) return null;
  const inComponentsFolder = folders.includes('components');
  const inRouteFolder = folders.some((folder) => ROUTE_DIRS.has(folder));
  const name = base === 'index' ? folders.at(-1) : base;
  if (['.vue', '.svelte', '.astro'].includes(extension) && (inComponentsFolder || !inRouteFolder)) {
    return { name, file: relativePath, framework: extension.slice(1) };
  }
  if (['.jsx', '.tsx'].includes(extension) && (inComponentsFolder || /^[A-Z][A-Za-z0-9]*$/.test(base))) {
    return { name, file: relativePath, framework: 'jsx' };
  }
  return null;
}

export function buildInventory(sourceDir, skipDir) {
  const tokens = [];
  const literals = [];
  const components = [];
  let tailwind = false;
  for (const file of walk(sourceDir, skipDir)) {
    const relative = path.relative(sourceDir, file).split(path.sep).join('/');
    const component = componentFor(relative);
    if (component) components.push(component);
    const text = readFileSync(file, 'utf8');
    if (TAILWIND_CONFIG.test(path.basename(relative)) || (STYLE_EXTENSIONS.has(path.extname(relative).toLowerCase()) && TAILWIND_IN_STYLESHEET.test(text))) tailwind = true;
    const scanned = scanFile(relative, text);
    tokens.push(...scanned.tokens);
    literals.push(...scanned.literals);
  }
  const countBy = (items, key) => Object.entries(items.reduce((counts, item) => ({ ...counts, [item[key]]: (counts[item[key]] ?? 0) + 1 }), {}))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([value, count]) => ({ value, count }));
  return {
    format: 'caliper-inventory/1',
    summary: {
      tokens: tokens.length,
      colourLiterals: literals.filter((literal) => literal.type === 'colour').length,
      lengthLiterals: literals.filter((literal) => literal.type === 'length').length,
      components: components.length,
    },
    tailwind,
    tokens,
    literals,
    literalCounts: {
      colour: countBy(literals.filter((literal) => literal.type === 'colour'), 'value'),
      length: countBy(literals.filter((literal) => literal.type === 'length'), 'value'),
    },
    components,
  };
}

export function inventoryReadme(inventory) {
  const cell = (text) => text.replace(/\|/g, '\\|');
  const shownTokens = inventory.tokens.slice(0, 60);
  const tokenRows = (shownTokens.map((token) => `| \`${cell(token.name)}\` | \`${cell(token.value)}\` | ${token.file}:${token.line} |`).join('\n') || '| none | | |')
    + (inventory.tokens.length > shownTokens.length ? `\n\n${inventory.tokens.length - shownTokens.length} more in \`inventory.json\`.` : '');
  const top = (list) => list.slice(0, 15).map(({ value, count }) => `| \`${value.replace(/\|/g, '\\|')}\` | ${count} |`).join('\n') || '| none | 0 |';
  return `<!-- Generated by caliper's scripts/inventory.mjs from the project source. Do not edit: run the inventory again instead. -->

# Design inventory

What the code uses today, found by scanning the source as text. The full lists, with file and line for every item, are in \`inventory.json\`.

| Found | Count |
|---|---|
| Tokens (custom properties, Sass and Less variables, Tailwind theme values) | ${inventory.summary.tokens} |
| Colour literals outside token definitions | ${inventory.summary.colourLiterals} |
| Length literals outside token definitions | ${inventory.summary.lengthLiterals} |
| Component files | ${inventory.summary.components} |

Tailwind: ${inventory.tailwind ? 'used (its theme scale counts as tokens)' : 'not found'}.

## Tokens

| Name | Value | Where |
|---|---|---|
${tokenRows}

## Most used colour literals

| Value | Uses |
|---|---|
${top(inventory.literalCounts.colour)}

## Most used length literals

| Value | Uses |
|---|---|
${top(inventory.literalCounts.length)}
`;
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { source: { type: 'string' }, out: { type: 'string' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  if (!values.source) {
    console.error(`--source is required.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  try {
    const sourceDir = path.resolve(values.source);
    if (!statSync(sourceDir).isDirectory()) throw new Error(`${values.source} is not a folder`);
    const designDir = resolveDesignDir(sourceDir);
    const outDir = path.resolve(values.out ?? path.join(designDir.absolute, 'inventory'));
    // The design folder holds generated output and audits, not source, so it is not scanned.
    const inventory = buildInventory(sourceDir, designDir.absolute);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'inventory.json'), `${JSON.stringify(inventory, null, 2)}\n`);
    writeFileSync(path.join(outDir, 'README.md'), inventoryReadme(inventory));
    const { summary } = inventory;
    console.log(`Inventory written to ${outDir}: ${summary.tokens} tokens, ${summary.colourLiterals} colour literals, ${summary.lengthLiterals} length literals, ${summary.components} components.`);
    return EXIT.OK;
  } catch (error) {
    console.error(`Could not build the inventory: ${error.message}`);
    return EXIT.COULD_NOT_RUN;
  }
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
