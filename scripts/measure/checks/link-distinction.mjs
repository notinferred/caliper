// Links in text: told apart from the surrounding text without relying on colour, decided by axe-core's link-in-text-block rule.
export const name = 'link-distinction';
export const rules = ['INF-007'];
export const needs = 'browser';

const MAX_POINTERS = 25;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['link-in-text-block'] },
    resultTypes: ['violations', 'incomplete', 'passes'],
  }));
  const failing = result.violations.flatMap((violation) => violation.nodes);
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const passing = result.passes.flatMap((entry) => entry.nodes);
  const values = { failingLinks: failing.length, undecidedLinks: undecided.length, passingLinks: passing.length };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map((node) => {
      const check = [...node.any, ...node.all, ...node.none].find((entry) => entry.data?.contrastRatio !== undefined) ?? node.any[0];
      const data = check?.data ?? {};
      return {
        kind: 'measurement',
        value: data.contrastRatio !== undefined ? `${data.contrastRatio}:1 with the surrounding text` : 'distinguished by colour only',
        threshold: 'a non-colour style difference, or at least 3:1 with the surrounding text',
        selector: selectorOf(node),
        url,
        note: data.nodeColor ? `link ${data.nodeColor}, surrounding text ${data.parentColor}` : undefined,
      };
    });
    return [{ rule: 'INF-007', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map((node) => ({ selector: selectorOf(node), why: node.any[0]?.data?.messageKey ?? node.any[0]?.message ?? 'not given' }));
    return [{ rule: 'INF-007', state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} link(s) in text, such as links over a background image` }];
  }
  if (!passing.length) return [{ rule: 'INF-007', state: 'n/a', values, reason: 'the page has no link inside a block of text' }];
  return [{ rule: 'INF-007', state: 'pass', values }];
}
