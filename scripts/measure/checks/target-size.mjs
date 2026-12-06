// Pointer target size, decided by axe-core's target-size rule (WCAG 2.5.8, with its spacing and inline exceptions).
export const name = 'target-size';
export const rules = ['ACT-009'];
export const needs = 'browser';

const MAX_POINTERS = 25;
const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// axe reports the target's own size (target-size check) and its clearance from neighbours (target-offset check).
function describe(node) {
  const size = node.any.find((check) => check.id === 'target-size')?.data ?? {};
  const offset = node.any.find((check) => check.id === 'target-offset')?.data ?? {};
  const parts = [];
  if (size.width !== undefined) parts.push(`${size.width} by ${size.height} px`);
  if (offset.closestOffset !== undefined) parts.push(`spacing ${offset.closestOffset} px to the nearest target`);
  return parts.join('; ') || 'below 24 px with no room for the spacing exception';
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  // target-size is off by default in axe-core; naming it in runOnly turns it on.
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['target-size'] },
    resultTypes: ['violations', 'incomplete'],
  }));
  const failing = result.violations.flatMap((entry) => entry.nodes);
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const values = { failingTargets: failing.length, undecidedTargets: undecided.length };
  if (failing.length) {
    return [{
      rule: 'ACT-009',
      state: 'fail',
      values,
      evidence: failing.slice(0, MAX_POINTERS).map((node) => ({
        kind: 'measurement', value: describe(node), threshold: 'at least 24 by 24 CSS px, or a 24 px circle clear of other targets', selector: selectorOf(node), url,
      })),
    }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map((node) => ({ selector: selectorOf(node), why: node.any.map((check) => check.data?.messageKey).filter(Boolean).join(', ') || 'not given' }));
    return [{ rule: 'ACT-009', state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} target(s), for example ones partly covered by other content` }];
  }
  return [{ rule: 'ACT-009', state: 'pass', values }];
}
