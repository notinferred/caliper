// Heading outline: a level-one heading exists and no heading skips a level going down, decided by axe-core.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'heading-outline';
export const rules = ['STR-003'];
export const needs = 'browser';

const AXE_RULES = ['page-has-heading-one', 'heading-order'];
const MAX_POINTERS = 25;
const MAX_LISTED_HEADINGS = 200;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// The page's headings in code order, so judged rules can compare the outline with what the screen shows.
function listHeadings(selectorFor, maxHeadings) {
  const levelOf = (element) => {
    const fromTag = /^H([1-6])$/.exec(element.tagName);
    if (element.getAttribute('role') === 'heading') return Number(element.getAttribute('aria-level')) || 2;
    return fromTag ? Number(fromTag[1]) : null;
  };
  return [...document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')]
    .filter((element) => element.getClientRects().length > 0)
    .slice(0, maxHeadings)
    .map((element) => ({ level: levelOf(element), text: element.textContent.trim().replace(/\s+/g, ' ').slice(0, 120), selector: selectorFor(element) }));
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const headings = await evaluateWithSelector(page, listHeadings, MAX_LISTED_HEADINGS);
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((ruleIds) => window.axe.run(document, {
    runOnly: { type: 'rule', values: ruleIds },
    resultTypes: ['violations', 'incomplete'],
  }), AXE_RULES);

  const violationsOf = (ruleId) => result.violations.filter((entry) => entry.id === ruleId).flatMap((entry) => entry.nodes);
  const missingTop = violationsOf('page-has-heading-one');
  const skipped = violationsOf('heading-order');
  const undecided = result.incomplete.flatMap((entry) => entry.nodes.map((node) => ({ rule: entry.id, selector: selectorOf(node) })));
  const values = { headings, hasLevelOneHeading: missingTop.length === 0, skippedLevels: skipped.length };

  if (missingTop.length || skipped.length) {
    const evidence = [];
    if (missingTop.length) evidence.push({ kind: 'measurement', value: 'no level-one heading', threshold: 'at least one h1, or role heading with aria-level 1', selector: 'html', url });
    for (const node of skipped.slice(0, MAX_POINTERS)) {
      const selector = selectorOf(node);
      const index = headings.findIndex((heading) => heading.selector === selector);
      const level = index >= 0 ? headings[index].level : null;
      const previous = index > 0 ? headings[index - 1].level : null;
      evidence.push({
        kind: 'measurement',
        value: level && previous ? `level ${level} after level ${previous}` : 'heading skips a level',
        threshold: 'at most one level deeper than the heading before it',
        selector,
        url,
      });
    }
    return [{ rule: 'STR-003', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS);
    return [{ rule: 'STR-003', state: 'unknown', values, reason: `axe-core could not decide the heading outline for ${undecided.length} element(s)` }];
  }
  return [{ rule: 'STR-003', state: 'pass', values }];
}
