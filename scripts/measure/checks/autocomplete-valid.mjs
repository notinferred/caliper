// Autocomplete values, decided by axe-core's autocomplete-valid rule; n/a when no rendered field has the attribute.
export const name = 'autocomplete-valid';
export const rules = ['ACT-016'];
export const needs = 'browser';

const MAX_POINTERS = 25;
const selectorOf = (node) => node.target.flat(Infinity).join(' ');

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['autocomplete-valid'] },
    resultTypes: ['violations', 'incomplete', 'passes'],
  }));
  const failing = result.violations.flatMap((entry) => entry.nodes);
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const passing = result.passes.flatMap((entry) => entry.nodes);
  const values = { fields: failing.length + undecided.length + passing.length, failing: failing.length, undecided: undecided.length };
  if (failing.length) {
    const evidence = await Promise.all(failing.slice(0, MAX_POINTERS).map(async (node) => ({
      kind: 'measurement',
      value: `autocomplete="${await page.evaluate((selector) => document.querySelector(selector)?.getAttribute('autocomplete') ?? '', selectorOf(node))}"`,
      threshold: 'a token from the HTML autofill list that suits the field type, or on or off',
      selector: selectorOf(node),
      url,
    })));
    return [{ rule: 'ACT-016', state: 'fail', values, evidence }];
  }
  if (undecided.length) return [{ rule: 'ACT-016', state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} field(s)` }];
  if (!passing.length) return [{ rule: 'ACT-016', state: 'n/a', values, reason: 'no rendered field has an autocomplete attribute' }];
  return [{ rule: 'ACT-016', state: 'pass', values }];
}
