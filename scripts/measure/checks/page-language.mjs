// Page language: the html element and every lang attribute name a valid language, decided by axe-core.
export const name = 'page-language';
export const rules = ['CON-006'];
export const needs = 'browser';

const AXE_RULES = ['html-has-lang', 'html-lang-valid', 'html-xml-lang-mismatch', 'valid-lang'];
const MAX_POINTERS = 25;
const MAX_LISTED = 60;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// Lists the lang attributes in the page, html first, for judging CON-007.
function listLangAttributes(maxListed) {
  window.axe.setup(document);
  const listed = [...document.querySelectorAll('[lang]')].slice(0, maxListed).map((element) => ({
    selector: window.axe.utils.getSelector(element),
    lang: element.getAttribute('lang'),
    text: (element.innerText ?? '').replace(/\s+/g, ' ').trim().slice(0, 120),
  }));
  window.axe.teardown();
  return listed;
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((axeRules) => window.axe.run(document, {
    runOnly: { type: 'rule', values: axeRules },
    resultTypes: ['violations', 'incomplete'],
  }), AXE_RULES);
  const langAttributes = await page.evaluate(listLangAttributes, MAX_LISTED);
  const htmlLang = await page.evaluate(() => document.documentElement.getAttribute('lang'));

  const failing = result.violations.flatMap((violation) => violation.nodes.map((node) => ({ axeRule: violation.id, node })));
  const undecided = result.incomplete.flatMap((entry) => entry.nodes);
  const values = { htmlLang, langAttributes, failingElements: failing.length };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map(({ axeRule, node }) => {
      const found = node.html.match(/\blang="([^"]*)"/)?.[1];
      return {
        kind: 'measurement',
        value: found === undefined ? 'lang missing' : `lang="${found}"`,
        threshold: 'a lang attribute naming a valid language',
        selector: selectorOf(node),
        url,
        note: `axe-core rule ${axeRule}`,
      };
    });
    return [{ rule: 'CON-006', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS).map(selectorOf);
    return [{ rule: 'CON-006', state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} element(s); see values.undecided` }];
  }
  return [{ rule: 'CON-006', state: 'pass', values }];
}
