// Label in name: a control's accessible name contains its visible text, decided by axe-core's label-content-name-mismatch rule.
export const name = 'label-in-name';
export const rules = ['CON-014'];
export const needs = 'browser';

const MAX_POINTERS = 25;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

function describe(selectors) {
  window.axe.setup(document);
  const described = selectors.map((selector) => {
    const element = document.querySelector(selector);
    const virtual = element && window.axe.utils.getNodeFromTree(element);
    return {
      visibleText: element ? element.innerText.replace(/\s+/g, ' ').trim() : '',
      accessibleName: virtual ? window.axe.commons.text.accessibleTextVirtual(virtual) : '',
    };
  });
  window.axe.teardown();
  return described;
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['label-content-name-mismatch'] },
    resultTypes: ['violations', 'incomplete'],
  }));
  const failing = result.violations.flatMap((violation) => violation.nodes).slice(0, MAX_POINTERS);
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const values = { failingElements: failing.length, undecidedElements: undecided.length };

  if (failing.length) {
    const texts = await page.evaluate(describe, failing.map(selectorOf));
    const evidence = failing.map((node, index) => ({
      kind: 'measurement',
      value: `name "${texts[index].accessibleName}"`,
      threshold: `a name containing the visible text "${texts[index].visibleText}"`,
      selector: selectorOf(node),
      url,
    }));
    return [{ rule: 'CON-014', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map(selectorOf);
    return [{ rule: 'CON-014', state: 'unknown', values, reason: `axe-core could not compare name and visible text for ${undecided.length} element(s); see values.undecided` }];
  }
  return [{ rule: 'CON-014', state: 'pass', values }];
}
