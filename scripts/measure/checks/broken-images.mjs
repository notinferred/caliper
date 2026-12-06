// Broken images: rendered img elements whose image the browser could not get or decode.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'broken-images';
export const rules = ['DEL-006'];
export const needs = 'browser';

const MAX_POINTERS = 25;
const SETTLE_TIMEOUT_MS = 5000;

// Scrolls through the page one screen at a time so lazy images are requested, then returns to the top.
async function scrollThrough() {
  const step = window.innerHeight;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 50)));
  }
  window.scrollTo(0, 0);
}

async function inspectImages(selectorFor, { maxPointers, waitMs }) {
  const images = [...document.images].filter((image) => (image.getAttribute('src') || image.getAttribute('srcset')) && image.getClientRects().length > 0);
  const startedAt = performance.now();
  while (images.some((image) => !image.complete) && performance.now() - startedAt < waitMs) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const broken = [];
  const pending = [];
  for (const image of images) {
    if (!image.complete) {
      pending.push(selectorFor(image));
      continue;
    }
    if (image.naturalWidth > 0) continue;
    // An SVG with no intrinsic size also has naturalWidth 0, but decodes; a broken image does not.
    const decodes = await image.decode().then(() => true, () => false);
    if (!decodes) broken.push({ selector: selectorFor(image), source: image.currentSrc || image.getAttribute('src') || '' });
  }
  return { checked: images.length, broken: broken.slice(0, maxPointers), brokenCount: broken.length, pending };
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.evaluate(scrollThrough);
  await page.waitForLoadState('networkidle', { timeout: SETTLE_TIMEOUT_MS }).catch(() => {});
  const result = await evaluateWithSelector(page, inspectImages, { maxPointers: MAX_POINTERS, waitMs: SETTLE_TIMEOUT_MS });
  const values = { imagesChecked: result.checked, broken: result.brokenCount, stillLoading: result.pending.length };

  if (result.brokenCount) {
    return [{
      rule: 'DEL-006',
      state: 'fail',
      values,
      evidence: result.broken.map((image) => ({
        kind: 'measurement', value: 'broken', threshold: 'image loads and decodes', selector: image.selector, url, note: `image ${image.source}`,
      })),
    }];
  }
  if (result.pending.length) {
    return [{ rule: 'DEL-006', state: 'unknown', values: { ...values, pending: result.pending.slice(0, MAX_POINTERS) }, reason: `${result.pending.length} image(s) were still loading after ${SETTLE_TIMEOUT_MS / 1000} seconds` }];
  }
  return [{ rule: 'DEL-006', state: 'pass', values }];
}
