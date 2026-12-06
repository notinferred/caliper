// Token use: where a project defines colour or spacing tokens, its source writes those values through the tokens.
import { buildInventory } from '../../inventory.mjs';
import { resolveDesignDir } from '../../lib/project.mjs';

export const name = 'token-use';
export const rules = ['INF-012', 'INF-013'];
export const needs = 'source';

const MAX_POINTERS = 25;
const COLOUR_RULE = 'INF-012';
const SPACING_RULE = 'INF-013';

const SPACING_PROPERTY = /^(margin|padding)(-|$)|^(row-|column-|grid-)?gap$|^grid-(row|column)-gap$/;
const SPACING_TOKEN_NAME = /spac|gap|gutter/i;
const COLOUR_LITERAL = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/;
// Percentages and viewport units size a layout in proportion to its container; they are not steps on a spacing scale.
const SCALE_UNIT = /(px|rem|em)$/;
const isZero = (value) => /^-?0*\.?0+[a-z]*$/.test(value);

export function colourTokens(inventory) {
  return inventory.tokens.filter((token) => COLOUR_LITERAL.test(token.value));
}

export function spacingTokens(inventory) {
  return inventory.tokens.filter((token) => SPACING_TOKEN_NAME.test(token.name));
}

function decide(rule, { systemSize, systemLabel, offenders, threshold }) {
  const values = { tokens: systemSize, literals: offenders.length };
  if (!offenders.length) return { rule, state: 'pass', values };
  const evidence = offenders.slice(0, MAX_POINTERS).map((literal) => ({
    kind: 'measurement',
    value: literal.property ? `${literal.property}: ${literal.value}` : literal.value,
    threshold,
    path: literal.file,
    line: literal.line,
  }));
  values.distinctValues = [...new Set(offenders.map((literal) => literal.value))].length;
  return { rule, state: 'fail', values, evidence, reason: `${offenders.length} literal(s) where the project defines ${systemLabel}` };
}

export function judgeInventory(inventory) {
  const results = [];
  const colours = colourTokens(inventory);
  if (!colours.length && !inventory.tailwind) {
    results.push({ rule: COLOUR_RULE, state: 'n/a', values: { tokens: 0 }, reason: 'the project defines no colour tokens and does not use Tailwind' });
  } else {
    const offenders = inventory.literals.filter((literal) => literal.type === 'colour');
    results.push(decide(COLOUR_RULE, {
      systemSize: colours.length, systemLabel: 'colour tokens', offenders, threshold: 'a colour token, not a literal value',
    }));
  }

  const spacing = spacingTokens(inventory);
  if (!spacing.length && !inventory.tailwind) {
    results.push({ rule: SPACING_RULE, state: 'n/a', values: { tokens: 0 }, reason: 'the project defines no spacing tokens and does not use Tailwind' });
  } else {
    const offenders = inventory.literals.filter((literal) => literal.type === 'length'
      && SPACING_PROPERTY.test(literal.property ?? '') && SCALE_UNIT.test(literal.value) && !isZero(literal.value));
    results.push(decide(SPACING_RULE, {
      systemSize: spacing.length, systemLabel: 'spacing tokens', offenders, threshold: 'a spacing token, not a literal value',
    }));
  }
  return results;
}

export async function run({ sourceDir }) {
  let designDir;
  try {
    designDir = resolveDesignDir(sourceDir).absolute;
  } catch {
    designDir = undefined;
  }
  return judgeInventory(buildInventory(sourceDir, designDir));
}
