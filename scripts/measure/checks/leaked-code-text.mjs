// Leaked code text: no visible text shows an unfilled template placeholder, a raw programming value or placeholder copy.
export const name = 'leaked-code-text';
export const rules = ['CON-018'];
export const needs = 'browser';

const MAX_POINTERS = 25;

// Pattern sources, not RegExp objects, because they cross into the page.
const PATTERNS = [
  ['the word undefined', '\\bundefined\\b'],
  ['the word NaN', '\\bNaN\\b'],
  ['an [object …] value', '\\[object [A-Z][A-Za-z]*\\]'],
  ['a {{ }} placeholder', '\\{\\{[^}]*\\}\\}'],
  ['a ${ } placeholder', '\\$\\{[^}]*\\}'],
  ['lorem ipsum', '\\blorem ipsum\\b'],
];

function findLeaks({ patterns, maxPointers }) {
  window.axe.setup(document);
  const compiled = patterns.map(([label, source]) => [label, new RegExp(source, label === 'lorem ipsum' ? 'i' : '')]);
  const ignored = 'code, pre, kbd, samp, textarea, script, style, noscript, template';
  const visible = (element) => element.checkVisibility({ visibilityProperty: true }) && !element.closest(ignored);
  const matchOf = (text) => compiled.find(([, pattern]) => pattern.test(text));
  const leaks = [];
  const record = (element, text, where) => {
    const match = matchOf(text);
    if (match && leaks.length < maxPointers) leaks.push({ selector: window.axe.utils.getSelector(element), text: text.replace(/\s+/g, ' ').trim().slice(0, 120), found: match[0], where });
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node.parentElement;
    if (!element || seen.has(element) || !visible(element) || !node.textContent.trim()) continue;
    seen.add(element);
    // Only the element's own text, so text inside an ignored child such as code is not counted against its parent.
    const ownText = [...element.childNodes].filter((child) => child.nodeType === Node.TEXT_NODE).map((child) => child.textContent).join(' ');
    record(element, ownText, 'text');
  }
  for (const attribute of ['alt', 'aria-label', 'placeholder', 'title']) {
    for (const element of document.body.querySelectorAll(`[${attribute}]`)) {
      if (visible(element)) record(element, element.getAttribute(attribute), `${attribute} attribute`);
    }
  }
  window.axe.teardown();
  return leaks;
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const leaks = await page.evaluate(findLeaks, { patterns: PATTERNS, maxPointers: MAX_POINTERS });
  const values = { leaks: leaks.length };
  if (leaks.length === 0) return [{ rule: 'CON-018', state: 'pass', values }];
  const evidence = leaks.map((leak) => ({
    kind: 'measurement',
    value: `"${leak.text}" (${leak.where}: ${leak.found})`,
    threshold: 'no unfilled placeholder, raw programming value or placeholder copy',
    selector: leak.selector,
    url,
  }));
  return [{ rule: 'CON-018', state: 'fail', values, evidence }];
}
