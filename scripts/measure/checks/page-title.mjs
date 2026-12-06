// Page title: after load, the document has a title that is not empty.
export const name = 'page-title';
export const rules = ['STR-001'];
export const needs = 'browser';

const THRESHOLD = 'a title with at least one character that is not white space';

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const found = await page.evaluate(() => ({
    title: document.title,
    hasTitleElement: Boolean(document.querySelector('head title, title')),
  }));
  const values = { title: found.title };
  if (found.title.trim().length > 0) return [{ rule: 'STR-001', state: 'pass', values }];
  return [{
    rule: 'STR-001',
    state: 'fail',
    values,
    evidence: [{
      kind: 'measurement',
      value: found.hasTitleElement ? 'title element is empty' : 'no title element',
      threshold: THRESHOLD,
      selector: found.hasTitleElement ? 'title' : 'html',
      url,
    }],
  }];
}
