// Reflow: at 320 CSS pixels wide the page must not scroll sideways.
export const name = 'reflow';
export const rules = ['INF-002'];
export const needs = 'browser';

const WIDTH = 320;
// WCAG states only the width; the height is an ordinary phone height and does not affect the result.
const HEIGHT = 640;
const MAX_POINTERS = 20;

function findOverflow(maxPointers) {
  const viewportWidth = document.documentElement.clientWidth;
  const scrollWidth = document.documentElement.scrollWidth;

  const selectorFor = (element) => {
    if (element.id && document.querySelectorAll(`#${CSS.escape(element.id)}`).length === 1) return `#${CSS.escape(element.id)}`;
    const steps = [];
    for (let node = element; node && node.nodeType === 1 && node !== document.documentElement; node = node.parentElement) {
      if (node.id && document.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
        steps.unshift(`#${CSS.escape(node.id)}`);
        break;
      }
      const tag = node.tagName.toLowerCase();
      const sameTag = [...(node.parentElement?.children ?? [])].filter((sibling) => sibling.tagName === node.tagName);
      steps.unshift(sameTag.length > 1 ? `${tag}:nth-of-type(${sameTag.indexOf(node) + 1})` : tag);
    }
    return steps.join(' > ');
  };

  // Content inside its own scrolling or clipping box does not make the page scroll; WCAG allows that for tables and the like.
  const insideScrollBox = (element) => {
    for (let node = element.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      if (['auto', 'scroll', 'hidden', 'clip'].includes(getComputedStyle(node).overflowX)) return true;
    }
    return false;
  };

  const offenders = [];
  if (scrollWidth > viewportWidth) {
    for (const element of document.body.querySelectorAll('*')) {
      const box = element.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) continue;
      if (box.right <= viewportWidth + 0.5 && box.left >= -0.5) continue;
      if (insideScrollBox(element)) continue;
      if (offenders.some((outer) => outer.element.contains(element))) continue;
      offenders.push({ element, right: Math.round(box.right), width: Math.round(box.width) });
      if (offenders.length >= maxPointers) break;
    }
  }
  return {
    viewportWidth,
    scrollWidth,
    offenders: offenders.map(({ element, right, width }) => ({ selector: selectorFor(element), right, width })),
  };
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: WIDTH, height: HEIGHT } });
  const measured = await page.evaluate(findOverflow, MAX_POINTERS);
  const values = { viewportWidth: measured.viewportWidth, scrollWidth: measured.scrollWidth };
  if (measured.scrollWidth <= measured.viewportWidth) return [{ rule: 'INF-002', state: 'pass', values }];

  const threshold = `page scroll width at most the ${measured.viewportWidth} px viewport width`;
  const evidence = measured.offenders.length
    ? measured.offenders.map((offender) => ({
      kind: 'measurement', value: `right edge at ${offender.right} px (element ${offender.width} px wide)`, threshold, selector: offender.selector, url,
    }))
    : [{ kind: 'measurement', value: `scroll width ${measured.scrollWidth} px`, threshold, selector: 'html', url }];
  return [{ rule: 'INF-002', state: 'fail', values, evidence }];
}
