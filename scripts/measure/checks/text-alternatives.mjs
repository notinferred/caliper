// Text alternatives: every image-like element has one or is marked decorative, decided by axe-core.
export const name = 'text-alternatives';
export const rules = ['CON-001'];
export const needs = 'browser';

const AXE_RULES = ['image-alt', 'input-image-alt', 'area-alt', 'role-img-alt', 'svg-img-alt', 'object-alt'];
const MAX_POINTERS = 25;
const MAX_LISTED = 60;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// Lists every image-like element with the text alternative a screen reader would announce, for judging CON-002.
function listImages(maxListed) {
  window.axe.setup(document);
  const images = [];
  for (const element of document.querySelectorAll('img, input[type="image"], area[href], [role="img"], [role="image"], svg, object[data]')) {
    if (images.length >= maxListed) break;
    if (element.tagName.toLowerCase() === 'svg' && !element.getAttribute('role') && !element.closest('a[href], button')) continue;
    const virtual = window.axe.utils.getNodeFromTree(element);
    const decorative = element.getAttribute('alt') === '' || element.getAttribute('aria-hidden') === 'true'
      || ['presentation', 'none'].includes(element.getAttribute('role'));
    images.push({
      selector: window.axe.utils.getSelector(element),
      textAlternative: virtual ? window.axe.commons.text.accessibleTextVirtual(virtual) : '',
      decorative,
      insideControl: Boolean(element.closest('a[href], button, [role="link"], [role="button"]')),
      source: (element.currentSrc || element.getAttribute('src') || element.getAttribute('data') || '').replace(/^(data:[^,;]*)[^]*$/, '$1,…').slice(0, 200),
    });
  }
  window.axe.teardown();
  return images;
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((axeRules) => window.axe.run(document, {
    runOnly: { type: 'rule', values: axeRules },
    resultTypes: ['violations', 'incomplete'],
  }), AXE_RULES);
  const images = await page.evaluate(listImages, MAX_LISTED);

  const failing = result.violations.flatMap((violation) => violation.nodes.map((node) => ({ rule: violation.id, node })));
  const undecided = result.incomplete.flatMap((entry) => entry.nodes.map((node) => ({ rule: entry.id, node })));
  const values = { images, failingElements: failing.length, undecidedElements: undecided.length };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map(({ rule, node }) => ({
      kind: 'measurement',
      value: 'no text alternative',
      threshold: 'a text alternative, or marked decorative',
      selector: selectorOf(node),
      url,
      note: `axe-core rule ${rule}`,
    }));
    return [{ rule: 'CON-001', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map(({ rule, node }) => ({ selector: selectorOf(node), rule }));
    return [{ rule: 'CON-001', state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} element(s); see values.undecided` }];
  }
  return [{ rule: 'CON-001', state: 'pass', values }];
}
