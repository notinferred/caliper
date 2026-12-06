// Orientation: the page must show the same content in portrait and landscape.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'orientation';
export const rules = ['INF-006'];
export const needs = 'browser';

// The width stays the same, so width-based layout rules give the same layout and only the orientation changes.
const PORTRAIT = { width: 600, height: 960 };
const LANDSCAPE = { width: 600, height: 400 };
const MAX_POINTERS = 20;

// Runs in the page: the text that is rendered and not covered by another element, and any quarter-turn rotation near the root.
function snapshot(selectorFor) {

  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  // Text is covered when a fixed element filling the whole viewport sits over it: no scrolling can bring it into view.
  const fillsViewport = (node) => {
    const box = node.getBoundingClientRect();
    return getComputedStyle(node).position === 'fixed' && box.left <= 0 && box.top <= 0 && box.right >= viewportWidth && box.bottom >= viewportHeight;
  };
  const covered = (element, rect) => {
    const x = (Math.max(rect.left, 0) + Math.min(rect.right, viewportWidth)) / 2;
    const y = (Math.max(rect.top, 0) + Math.min(rect.bottom, viewportHeight)) / 2;
    if (x <= 0 || y <= 0 || x >= viewportWidth || y >= viewportHeight) return false;
    const top = document.elementFromPoint(x, y);
    if (!top || element.contains(top) || top.contains(element)) return false;
    for (let node = top; node && node !== document.body; node = node.parentElement) {
      if (fillsViewport(node)) return true;
    }
    return false;
  };

  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.replace(/\s+/g, ' ').trim();
    const element = node.parentElement;
    if (!text || !element || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0);
    if (!rects.length) continue;
    texts.push({ text, selector: selectorFor(element), covered: covered(element, rects[0]) });
  }

  const rotated = [];
  for (const element of [document.documentElement, document.body, ...document.body.children]) {
    const transform = getComputedStyle(element).transform;
    if (!transform || transform === 'none') continue;
    const matrix = new DOMMatrixReadOnly(transform);
    const degrees = Math.round((Math.atan2(matrix.b, matrix.a) * 180) / Math.PI);
    if (Math.abs(Math.abs(degrees) - 90) <= 1) rotated.push({ selector: selectorFor(element) || 'html', degrees });
  }
  return { texts, rotated };
}

// Text shown and uncovered in `from` that is missing or covered in `to`, counted per distinct text.
function lostText(from, to) {
  const available = new Map();
  for (const entry of to.texts.filter((text) => !text.covered)) available.set(entry.text, (available.get(entry.text) ?? 0) + 1);
  const lost = [];
  for (const entry of from.texts.filter((text) => !text.covered)) {
    const left = available.get(entry.text) ?? 0;
    if (left > 0) available.set(entry.text, left - 1);
    else lost.push(entry);
  }
  return lost;
}

export async function run({ url, openPage }) {
  const portrait = await evaluateWithSelector(await openPage({ viewport: PORTRAIT }), snapshot);
  const landscape = await evaluateWithSelector(await openPage({ viewport: LANDSCAPE }), snapshot);

  const threshold = 'the same text shown and uncovered in portrait (600 by 960 CSS px) and landscape (600 by 400), and no quarter-turn rotation of the page';
  const problems = [
    ...lostText(portrait, landscape).map((entry) => ({ selector: entry.selector, value: `in landscape, this text is hidden or covered: "${entry.text.slice(0, 60)}"` })),
    ...lostText(landscape, portrait).map((entry) => ({ selector: entry.selector, value: `in portrait, this text is hidden or covered: "${entry.text.slice(0, 60)}"` })),
    ...portrait.rotated.map((entry) => ({ selector: entry.selector, value: `rotated ${entry.degrees} degrees in portrait` })),
    ...landscape.rotated.map((entry) => ({ selector: entry.selector, value: `rotated ${entry.degrees} degrees in landscape` })),
  ];
  const values = { portraitTexts: portrait.texts.length, landscapeTexts: landscape.texts.length, problems: problems.length };
  if (!problems.length) return [{ rule: 'INF-006', state: 'pass', values }];
  const evidence = problems.slice(0, MAX_POINTERS).map((problem) => ({ kind: 'measurement', value: problem.value, threshold, selector: problem.selector, url }));
  return [{ rule: 'INF-006', state: 'fail', values, evidence }];
}
