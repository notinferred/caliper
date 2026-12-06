// Largest Contentful Paint and Cumulative Layout Shift in a lab load, read with PerformanceObserver in the page.
export const name = 'load-vitals';
export const rules = ['DEL-001', 'DEL-002'];
export const needs = 'browser';

const VIEWPORT = { width: 1280, height: 800 };
const MEASURED_LOADS = 3;
// A load is observed until no entry has arrived for QUIET_MS, for at most CAP_MS; caliper's choice, not a web.dev figure.
const QUIET_MS = 1000;
const CAP_MS = 5000;
const LCP_LIMIT_SECONDS = 2.5;
const CLS_LIMIT = 0.1;

// Runs in the page after the load event; buffered observers also return entries from before they were created.
async function observeLoad({ quietMs, capMs }) {
  const selectorFor = (element) => {
    if (!element || element.nodeType !== 1) return null;
    const steps = [];
    for (let node = element; node && node.nodeType === 1 && node !== document.documentElement; node = node.parentElement) {
      if (node.id && document.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
        steps.unshift(`#${CSS.escape(node.id)}`);
        break;
      }
      const sameTag = [...(node.parentElement?.children ?? [])].filter((sibling) => sibling.tagName === node.tagName);
      const tag = node.tagName.toLowerCase();
      steps.unshift(sameTag.length > 1 ? `${tag}:nth-of-type(${sameTag.indexOf(node) + 1})` : tag);
    }
    return steps.join(' > ') || 'html';
  };

  let lastEntryAt = performance.now();
  const paints = [];
  const shifts = [];
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) paints.push({ time: entry.startTime, selector: selectorFor(entry.element) });
    lastEntryAt = performance.now();
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.hadRecentInput) continue;
      const largest = [...(entry.sources ?? [])].sort((a, b) => (b.currentRect.width * b.currentRect.height) - (a.currentRect.width * a.currentRect.height))[0];
      shifts.push({ time: entry.startTime, value: entry.value, selector: selectorFor(largest?.node) });
    }
    lastEntryAt = performance.now();
  }).observe({ type: 'layout-shift', buffered: true });

  const startedAt = performance.now();
  while (performance.now() - lastEntryAt < quietMs && performance.now() - startedAt < capMs) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  // CLS is the largest session window: shifts less than 1 second apart, the window at most 5 seconds long (web.dev).
  let worst = { value: 0, selector: null };
  let session = null;
  for (const shift of shifts.sort((a, b) => a.time - b.time)) {
    const continues = session && shift.time - session.last < 1000 && shift.time - session.first < 5000;
    if (!continues) session = { first: shift.time, last: shift.time, value: 0, top: shift };
    session.last = shift.time;
    session.value += shift.value;
    if (shift.value > session.top.value) session.top = shift;
    if (session.value > worst.value) worst = { value: session.value, selector: session.top.selector };
  }
  const lcp = paints.at(-1) ?? null;
  return { visible: document.visibilityState === 'visible', lcp, cls: worst };
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

export async function run({ url, openPage }) {
  // The first load is a warm-up: it lets a development server build the page, and is not measured.
  const page = await openPage({ viewport: VIEWPORT });
  // Routing every request turns off Playwright's HTTP cache, so each load fetches what a first visit fetches.
  const passThrough = (route) => route.continue();
  await page.route('**/*', passThrough);
  const loads = [];
  try {
    for (let index = 0; index < MEASURED_LOADS; index += 1) {
      await page.goto(url, { waitUntil: 'load', timeout: 30000 });
      loads.push(await page.evaluate(observeLoad, { quietMs: QUIET_MS, capMs: CAP_MS }));
    }
  } finally {
    await page.unroute('**/*', passThrough);
  }

  const conditions = `headless Chromium, ${VIEWPORT.width}x${VIEWPORT.height}, no throttling, cache off, median of ${MEASURED_LOADS} loads`;
  if (loads.some((load) => !load.visible)) {
    const reason = 'the page was not visible while loading, so the browser does not report these metrics';
    return rules.map((rule) => ({ rule, state: 'unknown', values: {}, reason }));
  }
  return [lcpFinding(loads, url, conditions), clsFinding(loads, url, conditions)];
}

function lcpFinding(loads, url, conditions) {
  const seconds = loads.map((load) => (load.lcp ? Math.round(load.lcp.time) / 1000 : null));
  if (seconds.some((value) => value === null)) {
    return { rule: 'DEL-001', state: 'unknown', values: { loadsSeconds: seconds, conditions }, reason: 'the browser reported no Largest Contentful Paint in at least one load (the page may show no text or image)' };
  }
  const value = median(seconds);
  const values = { medianSeconds: value, loadsSeconds: seconds, conditions };
  if (value <= LCP_LIMIT_SECONDS) return { rule: 'DEL-001', state: 'pass', values };
  const medianLoad = loads[seconds.indexOf(value)];
  return {
    rule: 'DEL-001',
    state: 'fail',
    values,
    evidence: [{
      kind: 'measurement', value: `${value} s`, threshold: `at most ${LCP_LIMIT_SECONDS} s`, selector: medianLoad.lcp.selector ?? 'html', url,
      note: `loads ${seconds.join(' s, ')} s; ${conditions}`,
    }],
  };
}

function clsFinding(loads, url, conditions) {
  const scores = loads.map((load) => Math.round(load.cls.value * 1000) / 1000);
  const value = median(scores);
  const values = { median: value, loads: scores, conditions };
  if (value <= CLS_LIMIT) return { rule: 'DEL-002', state: 'pass', values };
  const medianLoad = loads[scores.indexOf(value)];
  return {
    rule: 'DEL-002',
    state: 'fail',
    values,
    evidence: [{
      kind: 'measurement', value: String(value), threshold: `at most ${CLS_LIMIT}`, selector: medianLoad.cls.selector ?? 'html', url,
      note: `loads ${scores.join(', ')}; the selector is the element that moved most in the worst window; ${conditions}`,
    }],
  };
}
