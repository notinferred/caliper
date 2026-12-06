// Field boundary contrast: a form field the page styles must stand out from its background by at least 3:1 in some part of its boundary or fill.
import { evaluateWithSelector } from '../page-selector.mjs';
export const name = 'field-boundary-contrast';
export const rules = ['INF-009'];
export const needs = 'browser';

const REQUIRED_RATIO = 3;
const MAX_POINTERS = 25;

// Runs in the page. Returns, for each styled field, the best contrast its border, outline, shadow ring or fill reaches against the background behind it.
function measureFields(selectorFor) {
  const FIELDS = 'input:not([type=hidden]):not([type=button]):not([type=submit]):not([type=reset]):not([type=image]):not([type=range]):not([type=color]):not([type=file]), textarea, select';
  const BOUNDARY_PROPERTIES = ['appearance', 'background-color', 'background-image', 'box-shadow', 'outline-style', 'outline-width', 'outline-color',
    ...['top', 'right', 'bottom', 'left'].flatMap((side) => [`border-${side}-style`, `border-${side}-width`, `border-${side}-color`])];


  // Any CSS colour, read back through a canvas as sRGB red, green, blue (0 to 255) and alpha (0 to 1).
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (colour) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = '#000';
    canvas.fillStyle = colour;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
    return a === 0 ? { r: 0, g: 0, b: 0, a: 0 } : { r, g, b, a: a / 255 };
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1,
  });
  const luminance = ({ r, g, b }) => {
    const channel = (value) => {
      const c = value / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  const ratio = (one, two) => {
    const [light, dark] = [luminance(one), luminance(two)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };

  // The colour behind an element: its ancestors' backgrounds composited down to the first opaque one, over white. Null under an image or gradient.
  const backgroundBehind = (element) => {
    const layers = [];
    for (let node = element.parentElement; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return null;
      const colour = rgba(style.backgroundColor);
      if (colour.a > 0) layers.push(colour);
      if (colour.a === 1) break;
    }
    return layers.reduceRight((below, layer) => over(layer, below), { r: 255, g: 255, b: 255, a: 1 });
  };

  const shadowRings = (boxShadow) => {
    if (boxShadow === 'none') return [];
    const shadows = boxShadow.split(/,(?![^(]*\))/);
    return shadows.map((shadow) => {
      const colour = shadow.match(/(?:rgba?|hsla?|color|oklch|oklab|lab|lch|hwb)\([^)]*\)|#[0-9a-f]{3,8}/i)?.[0];
      const lengths = shadow.replace(colour ?? '', '').match(/-?[\d.]+px/g)?.map(parseFloat) ?? [];
      return { colour, spread: lengths[3] ?? 0 };
    }).filter((ring) => ring.colour && ring.spread >= 1);
  };

  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
  document.body.append(frame);
  const blank = frame.contentDocument;
  const drawnByBrowser = (field) => {
    const plain = blank.createElement(field.tagName);
    if (field.tagName === 'INPUT') plain.type = field.type;
    blank.body.append(plain);
    const mine = getComputedStyle(field);
    const theirs = blank.defaultView.getComputedStyle(plain);
    // A checkbox or radio button left in its native appearance is painted by the browser, which ignores the page's border and background.
    const native = field.tagName === 'INPUT' && ['checkbox', 'radio'].includes(field.type) && mine.appearance !== 'none';
    const compared = native ? BOUNDARY_PROPERTIES.filter((property) => !/^(border-|background-)/.test(property)) : BOUNDARY_PROPERTIES;
    // An outline or border colour follows the text colour by default, and is not drawn while its line style is none.
    const undrawn = (property) => property.endsWith('-color') && [mine, theirs].every((style) => style.getPropertyValue(property.replace(/-color$/, '-style')) === 'none');
    const same = compared.every((property) => undrawn(property) || mine.getPropertyValue(property) === theirs.getPropertyValue(property));
    plain.remove();
    return same;
  };

  const results = [];
  for (const field of document.querySelectorAll(FIELDS)) {
    if (field.disabled || !field.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const box = field.getBoundingClientRect();
    if (box.width < 1 || box.height < 1 || drawnByBrowser(field)) continue;
    const selector = selectorFor(field);
    const behind = backgroundBehind(field);
    if (!behind) {
      results.push({ selector, state: 'unknown', why: 'over a background image or gradient' });
      continue;
    }
    const style = getComputedStyle(field);
    const parts = [];
    for (const side of ['top', 'right', 'bottom', 'left']) {
      const width = parseFloat(style.getPropertyValue(`border-${side}-width`));
      const lineStyle = style.getPropertyValue(`border-${side}-style`);
      if (width >= 1 && !['none', 'hidden'].includes(lineStyle)) parts.push({ part: `${side} border`, colour: style.getPropertyValue(`border-${side}-color`) });
    }
    if (parseFloat(style.outlineWidth) >= 1 && style.outlineStyle !== 'none') parts.push({ part: 'outline', colour: style.outlineColor });
    for (const ring of shadowRings(style.boxShadow)) parts.push({ part: 'shadow ring', colour: ring.colour });
    const fillKnown = style.backgroundImage === 'none';
    if (fillKnown) parts.push({ part: 'fill', colour: style.backgroundColor });

    const measured = parts.map(({ part, colour }) => ({ part, colour, ratio: ratio(over(rgba(colour), behind), behind) }));
    const best = measured.sort((a, b) => b.ratio - a.ratio)[0];
    const behindText = `rgb(${Math.round(behind.r)}, ${Math.round(behind.g)}, ${Math.round(behind.b)})`;
    if (best && best.ratio >= 3) results.push({ selector, state: 'pass', ratio: best.ratio, part: best.part });
    else if (!fillKnown) results.push({ selector, state: 'unknown', why: 'its fill is an image or gradient' });
    else results.push({ selector, state: 'fail', ratio: best?.ratio ?? 1, part: best?.part ?? 'none', colour: best?.colour, behind: behindText });
  }
  frame.remove();
  return results;
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const fields = await evaluateWithSelector(page, measureFields);
  const failing = fields.filter((field) => field.state === 'fail');
  const undecided = fields.filter((field) => field.state === 'unknown');
  const values = { fieldsMeasured: fields.length, failing: failing.length, undecided: undecided.length };

  if (failing.length) {
    const evidence = failing.slice(0, MAX_POINTERS).map((field) => ({
      kind: 'measurement',
      value: `${field.ratio.toFixed(2)}:1 (best part: ${field.part})`,
      threshold: `${REQUIRED_RATIO}:1`,
      selector: field.selector,
      url,
      note: `${field.part} ${field.colour ?? ''} against ${field.behind}`.trim(),
    }));
    return [{ rule: 'INF-009', state: 'fail', values, evidence }];
  }
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS);
    return [{ rule: 'INF-009', state: 'unknown', values, reason: `the background of ${undecided.length} field(s) could not be determined, such as a field over an image or gradient` }];
  }
  if (!fields.length) return [{ rule: 'INF-009', state: 'n/a', values, reason: 'the page has no visible, enabled form field styled by the page' }];
  return [{ rule: 'INF-009', state: 'pass', values }];
}
