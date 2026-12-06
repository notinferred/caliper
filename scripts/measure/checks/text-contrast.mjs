// Text contrast, decided by axe-core's color-contrast rule; text axe cannot decide over an image or gradient is decided from rendered pixels where that is certain.
import { inflateSync } from 'node:zlib';

export const name = 'text-contrast';
export const rules = ['INF-001'];
export const needs = 'browser';

const MAX_POINTERS = 25;

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// Decodes an 8-bit, non-interlaced RGB or RGBA PNG, the format Chromium's screenshots use, into rows of pixels.
export function decodePng(buffer) {
  let offset = 8;
  let width = 0;
  let height = 0;
  let channels = 0;
  const data = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const body = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      const [depth, colourType, , , interlace] = body.subarray(8, 13);
      channels = { 2: 3, 6: 4 }[colourType];
      if (depth !== 8 || !channels || interlace) throw new Error('unsupported PNG format');
    } else if (type === 'IDAT') data.push(body);
    offset += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x += 1) {
      const left = x >= channels ? pixels[y * stride + x - channels] : 0;
      const up = y > 0 ? pixels[(y - 1) * stride + x] : 0;
      const upLeft = y > 0 && x >= channels ? pixels[(y - 1) * stride + x - channels] : 0;
      let predictor = 0;
      if (filter === 1) predictor = left;
      else if (filter === 2) predictor = up;
      else if (filter === 3) predictor = Math.floor((left + up) / 2);
      else if (filter === 4) {
        const estimate = left + up - upLeft;
        const [a, b, c] = [Math.abs(estimate - left), Math.abs(estimate - up), Math.abs(estimate - upLeft)];
        predictor = a <= b && a <= c ? left : b <= c ? up : upLeft;
      }
      pixels[y * stride + x] = (line[x] + predictor) & 0xff;
    }
  }
  return { width, height, pixel: (x, y) => [...pixels.subarray(y * stride + x * channels, y * stride + x * channels + 3)] };
}

const luminance = ([r, g, b]) => {
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
const contrast = (one, two) => {
  const [light, dark] = [luminance(one), luminance(two)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

// Runs in the page: the solid text colour and the line boxes of an element's own text, then hides that text so the background can be photographed.
function prepareSample(selector) {
  const element = document.querySelector(selector);
  if (!element) return { why: 'element not found again' };
  const style = getComputedStyle(element);
  for (let node = element; node; node = node.parentElement) {
    if (parseFloat(getComputedStyle(node).opacity) < 1) return { why: 'the text or a parent is partly transparent' };
  }
  const colour = style.color.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/);
  if (!colour || (colour[4] !== undefined && Number(colour[4]) < 1)) return { why: 'the text colour is not a solid sRGB colour' };
  if (style.textShadow !== 'none' || parseFloat(style.webkitTextStrokeWidth) > 0 || style.webkitTextFillColor !== style.color) {
    return { why: 'the text has a shadow, outline or fill of its own' };
  }
  const rects = [];
  for (const node of element.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width >= 1 && rect.height >= 1) rects.push({ x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height });
    }
  }
  if (!rects.length) return { why: 'no text of its own to sample' };
  const size = parseFloat(style.fontSize);
  // WCAG's large scale is 18 point, or 14 point bold; one point is 4/3 CSS pixels.
  const large = size >= 24 || (size >= 56 / 3 && Number(style.fontWeight) >= 700);
  const saved = ['color', '-webkit-text-fill-color'].map((property) => [property, element.style.getPropertyValue(property), element.style.getPropertyPriority(property)]);
  element.style.setProperty('color', 'transparent', 'important');
  element.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
  return { rgb: colour.slice(1, 4).map(Number), rects, large, saved };
}

// Decides text over an image or gradient only when every background pixel behind the text gives the same answer.
async function sampleBehindText(page, selector) {
  const prepared = await page.evaluate(prepareSample, selector);
  if (prepared.why) return { state: 'unknown', why: prepared.why };
  const left = Math.floor(Math.min(...prepared.rects.map((rect) => rect.x)));
  const top = Math.floor(Math.min(...prepared.rects.map((rect) => rect.y)));
  const right = Math.ceil(Math.max(...prepared.rects.map((rect) => rect.x + rect.width)));
  const bottom = Math.ceil(Math.max(...prepared.rects.map((rect) => rect.y + rect.height)));
  let image;
  try {
    image = decodePng(await page.screenshot({ clip: { x: left, y: top, width: right - left, height: bottom - top }, fullPage: true, animations: 'disabled', caret: 'hide' }));
  } finally {
    await page.evaluate(({ target, saved }) => {
      const element = document.querySelector(target);
      for (const [property, value, priority] of saved) {
        if (value) element?.style.setProperty(property, value, priority);
        else element?.style.removeProperty(property);
      }
    }, { target: selector, saved: prepared.saved });
  }
  let lowest = Infinity;
  let highest = 0;
  for (const rect of prepared.rects) {
    for (let y = Math.floor(rect.y) - top; y < Math.min(Math.ceil(rect.y + rect.height) - top, image.height); y += 1) {
      for (let x = Math.floor(rect.x) - left; x < Math.min(Math.ceil(rect.x + rect.width) - left, image.width); x += 1) {
        const ratio = contrast(prepared.rgb, image.pixel(x, y));
        lowest = Math.min(lowest, ratio);
        highest = Math.max(highest, ratio);
      }
    }
  }
  const required = prepared.large ? 3 : 4.5;
  const measured = { lowest: Math.round(lowest * 100) / 100, highest: Math.round(highest * 100) / 100, required, textColour: `rgb(${prepared.rgb.join(', ')})` };
  if (lowest >= required) return { state: 'pass', ...measured };
  if (highest < required) return { state: 'fail', ...measured };
  return { state: 'unknown', why: `the background behind the text ranges from ${measured.lowest}:1 to ${measured.highest}:1 against the required ${required}:1`, ...measured };
}

const SAMPLED_REASONS = new Set(['bgImage', 'bgGradient']);

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'rule', values: ['color-contrast'] },
    resultTypes: ['violations', 'incomplete'],
  }));
  const failing = result.violations.flatMap((violation) => violation.nodes);
  const evidence = failing.slice(0, MAX_POINTERS).map((node) => {
    const data = node.any[0]?.data ?? {};
    return {
      kind: 'measurement',
      value: `${data.contrastRatio}:1`,
      threshold: data.expectedContrastRatio,
      selector: selectorOf(node),
      url,
      note: `text ${data.fgColor} on ${data.bgColor}, ${data.fontSize} ${data.fontWeight}`,
    };
  });

  // axe marks text it cannot decide (text over images or gradients, overlapping layers) as incomplete.
  const undecided = [];
  const sampled = [];
  for (const node of result.incomplete.flatMap((entry) => entry.nodes)) {
    const why = node.any[0]?.data?.messageKey ?? node.any[0]?.message ?? 'not given';
    const selector = selectorOf(node);
    const sample = SAMPLED_REASONS.has(why) && node.target.length === 1 ? await sampleBehindText(page, selector) : null;
    if (sample) sampled.push({ selector, ...sample });
    if (sample?.state === 'fail' && evidence.length < MAX_POINTERS) {
      evidence.push({
        kind: 'measurement', value: `${sample.highest}:1 at best`, threshold: `${sample.required}:1`, selector, url,
        note: `text ${sample.textColour} over a ${why === 'bgImage' ? 'background image' : 'gradient'}; every background pixel behind the text is below the threshold`,
      });
    }
    if (!sample || sample.state === 'unknown') undecided.push({ selector, why: sample?.why ?? why });
  }

  const ratios = failing.map((node) => node.any[0]?.data?.contrastRatio).filter((ratio) => typeof ratio === 'number');
  const values = {
    failingElements: failing.length + sampled.filter((sample) => sample.state === 'fail').length,
    undecidedElements: undecided.length,
    decidedFromPixels: sampled.filter((sample) => sample.state !== 'unknown').length,
    lowestRatio: ratios.length ? Math.min(...ratios) : null,
  };
  if (evidence.length) return [{ rule: 'INF-001', state: 'fail', values, evidence }];
  if (undecided.length) {
    values.undecided = undecided.slice(0, MAX_POINTERS);
    return [{ rule: 'INF-001', state: 'unknown', values, reason: `contrast could not be decided for ${undecided.length} text element(s), such as text over a varied image or gradient` }];
  }
  return [{ rule: 'INF-001', state: 'pass', values }];
}
