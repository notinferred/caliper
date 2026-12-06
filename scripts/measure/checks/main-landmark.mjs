// Main landmark: one rendered main landmark, or several that each carry a different label.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'main-landmark';
export const rules = ['STR-006'];
export const needs = 'browser';

const MAX_LISTED_LANDMARKS = 100;

function findLandmarks(selectorFor, maxLandmarks) {
  const isRendered = (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
  const labelOf = (element) => {
    const labelledBy = element.getAttribute('aria-labelledby');
    if (labelledBy) {
      const text = labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
      if (text) return text.replace(/\s+/g, ' ');
    }
    return (element.getAttribute('aria-label') ?? '').trim();
  };
  // Header and footer are landmarks only when they are not inside an article, aside, main, nav or section.
  const sectioning = 'article, aside, main, nav, section, [role="article"], [role="complementary"], [role="main"], [role="navigation"], [role="region"]';
  const implicitRole = (element) => {
    const tag = element.tagName.toLowerCase();
    if (tag === 'main') return 'main';
    if (tag === 'nav') return 'navigation';
    if (tag === 'aside') return 'complementary';
    if (tag === 'header') return element.parentElement?.closest(sectioning) ? null : 'banner';
    if (tag === 'footer') return element.parentElement?.closest(sectioning) ? null : 'contentinfo';
    if (tag === 'section' && labelOf(element)) return 'region';
    if (tag === 'form' && labelOf(element)) return 'form';
    if (tag === 'search') return 'search';
    return null;
  };
  const landmarkRoles = ['banner', 'complementary', 'contentinfo', 'form', 'main', 'navigation', 'region', 'search'];
  const landmarks = [];
  for (const element of document.body.querySelectorAll('*')) {
    const role = element.getAttribute('role')?.trim().split(/\s+/)[0] || implicitRole(element);
    if (!landmarkRoles.includes(role) || !isRendered(element)) continue;
    landmarks.push({ role, label: labelOf(element), selector: selectorFor(element) });
  }
  return landmarks.slice(0, maxLandmarks);
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const landmarks = await evaluateWithSelector(page, findLandmarks, MAX_LISTED_LANDMARKS);
  const mains = landmarks.filter((landmark) => landmark.role === 'main');
  const values = { mainLandmarks: mains.length, landmarks };

  const labels = mains.map((main) => main.label.toLowerCase());
  const distinctlyLabelled = labels.every((label) => label) && new Set(labels).size === labels.length;
  if (mains.length === 1 || (mains.length > 1 && distinctlyLabelled)) return [{ rule: 'STR-006', state: 'pass', values }];

  const threshold = 'one main landmark, or several each with a different label';
  const evidence = mains.length === 0
    ? [{ kind: 'measurement', value: 'no main landmark', threshold, selector: 'html', url }]
    : mains.map((main) => ({ kind: 'measurement', value: `${mains.length} main landmarks, this one labelled "${main.label}"`, threshold, selector: main.selector, url }));
  return [{ rule: 'STR-006', state: 'fail', values, evidence }];
}
