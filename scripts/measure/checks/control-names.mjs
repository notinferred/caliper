// Control names: every link and button has an accessible name, decided by axe-core. Also lists candidate links for judging CON-005 and CON-015.
export const name = 'control-names';
export const rules = ['CON-003', 'CON-004'];
export const needs = 'browser';

const AXE_RULES = { 'CON-003': ['link-name'], 'CON-004': ['button-name', 'input-button-name'] };
const MAX_POINTERS = 25;
const MAX_LISTED = 40;

// English only. Link text that is only one of these phrases says nothing about the destination by itself;
// WCAG lets context supply the purpose, so these are candidates for judging, never failures.
const GENERIC_LINK_TEXT = [
  'click', 'click here', 'click this', 'continue', 'continue reading', 'details', 'find out more', 'go', 'here',
  'learn more', 'link', 'more', 'more details', 'more info', 'more information', 'read more', 'see more', 'this', 'this link', 'view',
];

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

function listLinks({ generic, maxListed }) {
  window.axe.setup(document);
  const normalise = (text) => text.toLowerCase().replace(/\s+/g, ' ').replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
  const links = [];
  for (const element of document.querySelectorAll('a[href], area[href], [role="link"]')) {
    const virtual = window.axe.utils.getNodeFromTree(element);
    if (!virtual || !window.axe.commons.dom.isVisibleToScreenReaders(element)) continue;
    const linkName = window.axe.commons.text.accessibleTextVirtual(virtual).trim();
    const target = element.href ? element.href.replace(/\/$/, '') : '';
    links.push({ selector: window.axe.utils.getSelector(element), name: linkName, key: normalise(linkName), target });
  }
  window.axe.teardown();

  const groupBy = (field, other) => {
    const groups = new Map();
    for (const link of links.filter((entry) => entry.key && entry[field])) {
      if (!groups.has(link[field])) groups.set(link[field], []);
      groups.get(link[field]).push(link);
    }
    return [...groups.values()]
      .filter((group) => new Set(group.map((link) => link[other])).size > 1)
      .slice(0, maxListed)
      .map((group) => group.map(({ selector, name: linkName, target }) => ({ selector, name: linkName, target })));
  };
  return {
    linkCount: links.length,
    genericLinks: links.filter((link) => generic.includes(link.key)).slice(0, maxListed).map(({ selector, name: linkName, target }) => ({ selector, name: linkName, target })),
    sameNameDifferentTarget: groupBy('key', 'target'),
    sameTargetDifferentName: groupBy('target', 'key'),
  };
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((axeRules) => window.axe.run(document, {
    runOnly: { type: 'rule', values: axeRules },
    resultTypes: ['violations', 'incomplete'],
  }), Object.values(AXE_RULES).flat());
  const linkLists = await page.evaluate(listLinks, { generic: GENERIC_LINK_TEXT, maxListed: MAX_LISTED });

  return Object.entries(AXE_RULES).map(([rule, axeRules]) => {
    const failing = result.violations.filter((violation) => axeRules.includes(violation.id))
      .flatMap((violation) => violation.nodes.map((node) => ({ axeRule: violation.id, node })));
    const undecided = result.incomplete.filter((entry) => axeRules.includes(entry.id)).flatMap((entry) => entry.nodes);
    const values = rule === 'CON-003' ? { ...linkLists, failingElements: failing.length } : { failingElements: failing.length };

    if (failing.length) {
      const evidence = failing.slice(0, MAX_POINTERS).map(({ axeRule, node }) => ({
        kind: 'measurement',
        value: 'no accessible name',
        threshold: 'an accessible name',
        selector: selectorOf(node),
        url,
        note: `axe-core rule ${axeRule}: ${node.html.slice(0, 160)}`,
      }));
      return { rule, state: 'fail', values, evidence };
    }
    if (undecided.length) {
      values.undecided = undecided.slice(0, MAX_POINTERS).map(selectorOf);
      return { rule, state: 'unknown', values, reason: `axe-core could not decide the name of ${undecided.length} element(s); see values.undecided` };
    }
    return { rule, state: 'pass', values };
  });
}
