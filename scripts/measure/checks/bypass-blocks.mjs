// Bypass blocks: the page has a main landmark, a heading, or a first link that jumps to content on the same page.
export const name = 'bypass-blocks';
export const rules = ['STR-008'];
export const needs = 'browser';

function findBypassMechanisms() {
  const isRendered = (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
  const mainLandmark = [...document.querySelectorAll('main, [role="main"]')].some(isRendered);
  const heading = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')].some(isRendered);

  // A skip link may sit off screen until focused, so only display none and visibility hidden rule it out.
  const firstLink = document.querySelector('a[href]');
  let skipLink = null;
  if (firstLink) {
    const href = firstLink.getAttribute('href');
    const style = getComputedStyle(firstLink);
    const pointsHere = href.startsWith('#') && href.length > 1;
    let targetId = pointsHere ? href.slice(1) : null;
    try {
      if (targetId) targetId = decodeURIComponent(targetId);
    } catch {
      // A malformed escape is matched as written.
    }
    const target = targetId ? (document.getElementById(targetId) ?? document.getElementsByName(targetId)[0]) : null;
    skipLink = { href, targetExists: Boolean(target), usable: style.display !== 'none' && style.visibility !== 'hidden' };
  }
  return { mainLandmark, heading, skipLink };
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const found = await page.evaluate(findBypassMechanisms);
  const workingSkipLink = Boolean(found.skipLink?.targetExists && found.skipLink?.usable);
  const values = { mainLandmark: found.mainLandmark, heading: found.heading, firstLink: found.skipLink, workingSkipLink };

  if (found.mainLandmark || found.heading || workingSkipLink) return [{ rule: 'STR-008', state: 'pass', values }];
  return [{
    rule: 'STR-008',
    state: 'fail',
    values,
    evidence: [{
      kind: 'measurement',
      value: 'no main landmark, no heading, and no working skip link as the first link',
      threshold: 'at least one of: a main landmark, a heading, a first link to an element on the same page',
      selector: 'html',
      url,
    }],
  }];
}
