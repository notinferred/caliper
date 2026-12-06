// List and table markup: axe-core's WCAG 1.3.1 rules for lists and data tables report no violations.
export const name = 'list-and-table-markup';
export const rules = ['STR-005'];
export const needs = 'browser';

const AXE_RULES = ['list', 'listitem', 'definition-list', 'dlitem', 'th-has-data-cells', 'td-headers-attr'];
const MAX_POINTERS = 25;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((ruleIds) => window.axe.run(document, {
    runOnly: { type: 'rule', values: ruleIds },
    resultTypes: ['violations', 'incomplete'],
  }), AXE_RULES);

  const failing = result.violations.flatMap((entry) => entry.nodes.map((node) => ({ rule: entry.id, help: entry.help, node })));
  const undecided = result.incomplete.flatMap((entry) => entry.nodes.map((node) => ({ rule: entry.id, selector: selectorOf(node) })));
  const values = { violations: failing.length, undecided: undecided.length, rulesRun: AXE_RULES };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map(({ rule, help, node }) => ({
      kind: 'measurement',
      value: `axe-core ${rule} violation`,
      threshold: help,
      selector: selectorOf(node),
      url,
      note: node.failureSummary?.split('\n').slice(1).join(' ').trim() || undefined,
    }));
    return [{ rule: 'STR-005', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecidedElements = undecided.slice(0, MAX_POINTERS);
    return [{ rule: 'STR-005', state: 'unknown', values, reason: `axe-core could not decide list or table markup for ${undecided.length} element(s)` }];
  }
  return [{ rule: 'STR-005', state: 'pass', values }];
}
