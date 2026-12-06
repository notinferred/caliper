// Failed same-origin requests and uncaught script errors while the page loads.
// A failed request that another rule reports (a rendered image, DEL-006; a captions track, CON-008) is left out of DEL-004, so one defect fails one rule.
export const name = 'load-errors';
export const rules = ['DEL-004', 'DEL-005'];
export const needs = 'browser';

const MAX_POINTERS = 20;
const SETTLE_TIMEOUT_MS = 5000;

const isSameOrigin = (requestUrl, pageUrl) => {
  const request = new URL(requestUrl);
  const page = new URL(pageUrl);
  // A local file page has an opaque origin; treat every other local file as its own.
  if (page.protocol === 'file:') return request.protocol === 'file:';
  return request.origin === page.origin;
};

// The resolved URLs of rendered images (as broken-images selects them) and of captions tracks on videos that can play sound (as media-captions does).
function urlsReportedByOtherRules() {
  const images = [...document.images]
    .filter((image) => (image.getAttribute('src') || image.getAttribute('srcset')) && image.getClientRects().length > 0)
    .map((image) => image.currentSrc || image.src);
  const captionTracks = [...document.querySelectorAll('video')]
    .filter((video) => !((video.muted || video.hasAttribute('muted')) && !video.controls))
    .flatMap((video) => [...video.querySelectorAll('track')])
    .filter((track) => (track.getAttribute('kind') ?? '').toLowerCase() === 'captions' && track.getAttribute('src'))
    .map((track) => track.src);
  return { 'DEL-006': images, 'CON-008': captionTracks };
}

export async function run({ url, openPage }) {
  // The first load only gives a page to listen on; listeners must be in place before the measured navigation starts.
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const failedRequests = [];
  const scriptErrors = [];
  const onFailed = (request) => {
    const error = request.failure()?.errorText ?? 'network error';
    if (error === 'net::ERR_ABORTED') return;
    if (isSameOrigin(request.url(), url)) failedRequests.push({ url: request.url(), outcome: error });
  };
  const onResponse = (response) => {
    if (response.status() >= 400 && isSameOrigin(response.url(), url)) failedRequests.push({ url: response.url(), outcome: `HTTP ${response.status()}` });
  };
  const onPageError = (error) => scriptErrors.push({ message: String(error.message ?? error).split('\n')[0], stack: String(error.stack ?? '').split('\n').find((line) => line.trim().startsWith('at ')) ?? '' });
  page.on('requestfailed', onFailed);
  page.on('response', onResponse);
  page.on('pageerror', onPageError);
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: SETTLE_TIMEOUT_MS }).catch(() => {});
  } finally {
    page.off('requestfailed', onFailed);
    page.off('response', onResponse);
    page.off('pageerror', onPageError);
  }

  const reportedElsewhere = await page.evaluate(urlsReportedByOtherRules);
  const ruleReporting = (requestUrl) => Object.keys(reportedElsewhere).find((rule) => reportedElsewhere[rule].includes(requestUrl));
  const leftToOtherRules = failedRequests.filter((failed) => ruleReporting(failed.url)).map((failed) => ({ ...failed, reportedBy: ruleReporting(failed.url) }));
  const counted = failedRequests.filter((failed) => !ruleReporting(failed.url));
  const requestValues = { failedRequests: counted.length, ...(leftToOtherRules.length ? { reportedByOtherRules: leftToOtherRules.slice(0, MAX_POINTERS) } : {}) };

  const requestFinding = counted.length
    ? {
      rule: 'DEL-004',
      state: 'fail',
      values: requestValues,
      evidence: counted.slice(0, MAX_POINTERS).map((failed) => ({
        kind: 'measurement', value: failed.outcome, threshold: 'request succeeds', selector: 'html', url, note: `request ${failed.url}`,
      })),
    }
    : { rule: 'DEL-004', state: 'pass', values: requestValues };

  const errorFinding = scriptErrors.length
    ? {
      rule: 'DEL-005',
      state: 'fail',
      values: { uncaughtErrors: scriptErrors.length },
      evidence: scriptErrors.slice(0, MAX_POINTERS).map((error) => ({
        kind: 'measurement', value: error.message || 'uncaught error with no message', threshold: 'no uncaught error', selector: 'html', url,
        ...(error.stack ? { note: error.stack.trim() } : {}),
      })),
    }
    : { rule: 'DEL-005', state: 'pass', values: { uncaughtErrors: 0 } };

  return [requestFinding, errorFinding];
}
