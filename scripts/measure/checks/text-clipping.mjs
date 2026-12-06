// Text clipping: text that was fully shown must stay fully shown, and not overlap other text, when it is zoomed to 200% or its spacing is increased.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'text-clipping';
export const rules = ['INF-004', 'INF-005'];
export const needs = 'browser';

const RESIZE_RULE = 'INF-004';
const SPACING_RULE = 'INF-005';
const BASE = { width: 1280, height: 800 };
// Zooming a 1280 by 800 window to 200% leaves a layout viewport of half the size in CSS pixels; Chromium's page zoom does exactly this.
const ZOOMED = { width: BASE.width / 2, height: BASE.height / 2 };
// The four overrides WCAG 2.2 Success Criterion 1.4.12 lists, applied as a user's style sheet would.
const SPACING_CSS = `
  *, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
  p { margin-bottom: 2em !important; }
`;
const MAX_POINTERS = 20;

// Runs in the page. 'before' records which text is fully shown; 'after' reports text that has since been clipped or overlaps other text.
function measureText(selectorFor, { phase, maxPointers, checkSpacing }) {

  const CLIPPING = ['hidden', 'clip'];
  // Visually hidden text (clip, clip-path) is meant to be unseen, so it is not measured.
  const deliberatelyHidden = (element) => {
    for (let node = element; node && node.nodeType === 1; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.clip !== 'auto' || style.clipPath !== 'none') return true;
    }
    return false;
  };

  const clipBoxes = (element) => {
    const boxes = [];
    for (let node = element; node && node.nodeType === 1; node = node.parentElement) {
      const style = getComputedStyle(node);
      const x = CLIPPING.includes(style.overflowX);
      const y = CLIPPING.includes(style.overflowY);
      if (!x && !y) continue;
      // Overflow set on the root or body applies to the viewport.
      const box = node === document.documentElement || node === document.body
        ? { left: 0, top: 0, right: document.documentElement.clientWidth, bottom: document.documentElement.clientHeight }
        : (() => {
          const outer = node.getBoundingClientRect();
          const left = outer.left + node.clientLeft;
          const top = outer.top + node.clientTop;
          return { left, top, right: left + node.clientWidth, bottom: top + node.clientHeight };
        })();
      boxes.push({ node, box, x, y });
    }
    return boxes;
  };

  const TOLERANCE = 1;
  const clippingOf = (rects, boxes) => {
    for (const rect of rects) {
      for (const { node, box, x, y } of boxes) {
        const cut = Math.max(
          x ? box.left - rect.left : 0, x ? rect.right - box.right : 0,
          y ? box.top - rect.top : 0, y ? rect.bottom - box.bottom : 0,
        );
        if (cut > TOLERANCE) return { by: node, amount: Math.round(cut) };
      }
    }
    return null;
  };

  // Fixed and sticky elements stay put while the rest scrolls under them, so their overlap with other text is not a loss.
  const pinned = (element) => {
    for (let node = element; node && node.nodeType === 1; node = node.parentElement) {
      if (['fixed', 'sticky'].includes(getComputedStyle(node).position)) return true;
    }
    return false;
  };

  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim()) continue;
    const element = node.parentElement;
    if (!element || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0);
    if (!rects.length || deliberatelyHidden(element)) continue;
    texts.push({ node, element, rects, clip: clippingOf(rects, clipBoxes(element)), pinned: pinned(element) });
  }

  const overlapsOf = (shown) => {
    const lines = shown.flatMap((text, index) => text.rects.map((rect) => ({ index, rect }))).sort((a, b) => a.rect.top - b.rect.top);
    const pairs = new Set();
    for (let i = 0; i < lines.length; i += 1) {
      for (let j = i + 1; j < lines.length && lines[j].rect.top < lines[i].rect.bottom - TOLERANCE; j += 1) {
        const a = lines[i];
        const b = lines[j];
        if (a.index === b.index || shown[a.index].pinned || shown[b.index].pinned) continue;
        const across = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
        const down = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
        if (across > TOLERANCE && down > TOLERANCE) pairs.add([a.index, b.index].sort((m, n) => m - n).join(':'));
      }
    }
    return [...pairs].map((key) => key.split(':').map(Number));
  };

  if (phase === 'before') {
    const ids = new WeakMap();
    texts.forEach((text, index) => ids.set(text.node, index));
    const shown = texts.filter((text) => !text.clip);
    const overlaps = new Set(overlapsOf(shown).map(([a, b]) => `${ids.get(shown[a].node)}:${ids.get(shown[b].node)}`));
    window.__caliperTextClipping = { ids, fullyShown: new Set(shown.map((text) => ids.get(text.node))), overlaps };
    return { texts: texts.length, fullyShown: shown.length };
  }

  const before = window.__caliperTextClipping;
  const known = texts.filter((text) => before.ids.has(text.node) && before.fullyShown.has(before.ids.get(text.node)));
  const findings = [];
  for (const text of known.filter((candidate) => candidate.clip)) {
    findings.push({ selector: selectorFor(text.element), problem: `text cut off by ${text.clip.amount} px at the edge of ${selectorFor(text.clip.by)}`, text: text.node.textContent.trim().slice(0, 60) });
  }
  const shown = known.filter((text) => !text.clip);
  for (const [a, b] of overlapsOf(shown)) {
    const ids = [before.ids.get(shown[a].node), before.ids.get(shown[b].node)].sort((m, n) => m - n).join(':');
    if (before.overlaps.has(ids)) continue;
    findings.push({ selector: selectorFor(shown[a].element), problem: `text overlaps the text of ${selectorFor(shown[b].element)}`, text: shown[a].node.textContent.trim().slice(0, 60) });
  }

  // Text whose spacing did not change, because the page overrides it (for example with an inline !important style), stays as the author set it.
  let notApplied = 0;
  if (checkSpacing) {
    const checked = new Set();
    for (const text of known) {
      if (checked.has(text.element)) continue;
      checked.add(text.element);
      const style = getComputedStyle(text.element);
      const size = parseFloat(style.fontSize);
      const px = (value) => (value === 'normal' ? 0 : parseFloat(value));
      const short = [];
      if (style.lineHeight === 'normal' || px(style.lineHeight) < 1.5 * size - 0.5) short.push(`line-height ${style.lineHeight}`);
      if (px(style.letterSpacing) < 0.12 * size - 0.05) short.push(`letter-spacing ${style.letterSpacing}`);
      if (px(style.wordSpacing) < 0.16 * size - 0.05) short.push(`word-spacing ${style.wordSpacing}`);
      if (short.length) {
        notApplied += 1;
        findings.push({ selector: selectorFor(text.element), problem: `the page keeps ${short.join(', ')} against the override`, text: text.node.textContent.trim().slice(0, 60) });
      }
    }
  }
  const bodyStyle = getComputedStyle(document.body);
  const spacingTookEffect = !checkSpacing || parseFloat(bodyStyle.letterSpacing) > 0;
  return { measured: known.length, findings: findings.slice(0, maxPointers), total: findings.length, notApplied, spacingTookEffect };
}

const settle = (page) => page.evaluate(() => document.fonts.ready.then(() => new Promise((resolve) => {
  requestAnimationFrame(() => requestAnimationFrame(resolve));
})));

function resultFor(rule, measured, { url, threshold }) {
  const values = { textNodesMeasured: measured.measured, problems: measured.total };
  if (!measured.total) return { rule, state: 'pass', values };
  const evidence = measured.findings.map((finding) => ({
    kind: 'measurement', value: finding.problem, threshold, selector: finding.selector, url, note: `text: "${finding.text}"`,
  }));
  return { rule, state: 'fail', values, evidence };
}

export async function run({ url, openPage, rules: wanted }) {
  const ids = new Set((wanted ?? rules.map((id) => ({ id }))).map((rule) => rule.id));
  const results = [];

  if (ids.has(RESIZE_RULE)) {
    const page = await openPage({ viewport: BASE });
    await settle(page);
    await evaluateWithSelector(page, measureText, { phase: 'before', maxPointers: MAX_POINTERS });
    await page.setViewportSize(ZOOMED);
    await settle(page);
    const measured = await evaluateWithSelector(page, measureText, { phase: 'after', maxPointers: MAX_POINTERS });
    results.push(resultFor(RESIZE_RULE, measured, {
      url, threshold: `text fully shown at ${BASE.width} by ${BASE.height} is not cut off and does not overlap other text at 200% zoom (${ZOOMED.width} by ${ZOOMED.height} CSS px)`,
    }));
  }

  if (ids.has(SPACING_RULE)) {
    const page = await openPage({ viewport: BASE });
    await settle(page);
    await evaluateWithSelector(page, measureText, { phase: 'before', maxPointers: MAX_POINTERS });
    await page.addStyleTag({ content: SPACING_CSS });
    await settle(page);
    const measured = await evaluateWithSelector(page, measureText, { phase: 'after', maxPointers: MAX_POINTERS, checkSpacing: true });
    if (!measured.spacingTookEffect) {
      results.push({ rule: SPACING_RULE, state: 'unknown', values: { textNodesMeasured: measured.measured }, reason: 'the spacing overrides could not be applied to the page (its Content Security Policy may block injected styles)' });
    } else {
      results.push(resultFor(SPACING_RULE, measured, {
        url, threshold: 'with line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em, text fully shown before is not cut off, does not overlap other text, and takes the new spacing',
      }));
    }
  }
  return results;
}
