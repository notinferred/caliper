// Text contrast, decided by axe-core's color-contrast rule.
export const name = 'text-contrast';
export const rules = ['INF-001'];
export const needs = 'browser';

const MAX_POINTERS = 25;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['color-contrast'] },
    resultTypes: ['violations', 'incomplete'],
  }));
  const failing = result.violations.flatMap((violation) => violation.nodes);
  // axe marks text it cannot decide (text over images or gradients, overlapping layers) as incomplete.
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const ratios = failing.map((node) => node.any[0]?.data?.contrastRatio).filter((ratio) => typeof ratio === 'number');
  const values = {
    failingElements: failing.length,
    undecidedElements: undecided.length,
    lowestRatio: ratios.length ? Math.min(...ratios) : null,
  };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map((node) => {
      const data = node.any[0]?.data ?? {};
      return {
        kind: 'measurement',
        value: `${data.contrastRatio}:1`,
        threshold: data.expectedContrastRatio,
        selector: selectorOf(node),
        url,
        note: `text ${data.fgColor} on ${data.bgColor}, ${data.fontSize} ${data.fontWeight}`,
      };
    });
    return [{ rule: 'INF-001', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map((node) => ({ selector: selectorOf(node), why: node.any[0]?.data?.messageKey ?? node.any[0]?.message ?? 'not given' }));
    return [{ rule: 'INF-001', state: 'unknown', values, reason: `contrast could not be computed for ${undecided.length} text element(s), such as text over an image or gradient` }];
  }
  return [{ rule: 'INF-001', state: 'pass', values }];
}
