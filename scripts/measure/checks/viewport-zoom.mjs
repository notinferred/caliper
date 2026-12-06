// Viewport zoom: no viewport meta element disables zoom or caps it below 200%, as in W3C ACT rule b4f0c3.
export const name = 'viewport-zoom';
export const rules = ['DEL-007'];
export const needs = 'browser';

const MIN_MAXIMUM_SCALE = 2;

function readViewportMeta() {
  const metas = [...document.querySelectorAll('meta[name]')].filter((meta) => meta.getAttribute('name').trim().toLowerCase() === 'viewport');
  return metas.map((meta) => {
    const siblings = [...meta.parentElement.children].filter((element) => element.tagName === 'META');
    return { content: meta.getAttribute('content') ?? '', selector: `${meta.parentElement.tagName.toLowerCase()} > meta:nth-of-type(${siblings.indexOf(meta) + 1})` };
  });
}

// Parses "width=device-width, maximum-scale=1" into lowercase key-value pairs; browsers accept commas or semicolons.
export function viewportProperties(content) {
  const properties = {};
  for (const part of content.split(/[,;]/)) {
    const [key, value] = part.split('=').map((text) => text?.trim().toLowerCase());
    if (key) properties[key] = value ?? '';
  }
  return properties;
}

// A value's leading number, as C's strtod reads it, or null; the viewport meta parsing algorithm reads numbers this way.
function leadingNumber(value) {
  const match = value.match(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i);
  return match ? Number(match[0]) : null;
}

// ACT rule b4f0c3 judges the translated values: user-scalable "no", "0", any number between -1 and 1, or an unknown word means "fixed".
export function userScalableIsFixed(value) {
  const number = leadingNumber(value);
  if (number !== null) return number > -1 && number < 1;
  return !['yes', 'device-width', 'device-height'].includes(value);
}

// maximum-scale as browsers translate it: "yes" is 1, device-width and device-height 10, "no" and unknown words 0.1; negative numbers are dropped (null).
export function translatedMaximumScale(value) {
  const number = leadingNumber(value);
  if (number !== null) return number < 0 ? null : Math.min(Math.max(number, 0.1), 10);
  if (value === 'yes') return 1;
  if (value === 'device-width' || value === 'device-height') return 10;
  return 0.1;
}

export function zoomProblems(content) {
  const properties = viewportProperties(content);
  const problems = [];
  if ('user-scalable' in properties && userScalableIsFixed(properties['user-scalable'])) {
    problems.push({ property: 'user-scalable', value: properties['user-scalable'], threshold: 'yes, or a number of at least 1 or at most -1' });
  }
  const maximumScale = 'maximum-scale' in properties ? translatedMaximumScale(properties['maximum-scale']) : null;
  if (maximumScale !== null && maximumScale < MIN_MAXIMUM_SCALE) {
    problems.push({ property: 'maximum-scale', value: properties['maximum-scale'], threshold: `at least ${MIN_MAXIMUM_SCALE}` });
  }
  return problems;
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const metas = await page.evaluate(readViewportMeta);
  const evidence = metas.flatMap((meta) => zoomProblems(meta.content).map((problem) => ({
    kind: 'measurement', value: `${problem.property}=${problem.value}`, threshold: `${problem.property} ${problem.threshold}`, selector: meta.selector, url,
  })));
  const values = { viewportMetaElements: metas.length, contents: metas.map((meta) => meta.content) };
  if (evidence.length) return [{ rule: 'DEL-007', state: 'fail', values, evidence }];
  return [{ rule: 'DEL-007', state: 'pass', values }];
}
