// Keyboard walk: presses Tab through the page and decides reach (ACT-001), traps (ACT-002), visible focus (ACT-003),
// focus hidden by other content (ACT-004) and changes of context on focus (ACT-005).
import { inflateSync } from 'node:zlib';

export const name = 'keyboard-walk';
export const rules = ['ACT-001', 'ACT-002', 'ACT-003', 'ACT-004', 'ACT-005'];
export const needs = 'browser';

const VIEWPORT = { width: 1280, height: 800 };
const MAX_VISIBLE_STOPS = 300;
const MARGIN = 12;
const PIXEL_DELTA = 8;
const MAX_POINTERS = 25;
const MAX_TAB_ORDER = 100;
// The runner stops a check after 60 seconds; the slow screenshot pass stops here so the result can still be reported.
const TIME_BUDGET_MS = 45000;
const FOCUS_LOG = '__caliper-keyboard-walk-focus:';
const NAVIGATE_LOG = '__caliper-keyboard-walk-navigate:';
// How long a navigation started by focus may take to replace the page or fail before the walk stops and leaves its rules unknown.
const NAVIGATION_WAIT_MS = 10000;
const UNKNOWN_ELEMENT = '(unknown element)';
const KEYS_TRIED = 'Tab, Shift+Tab, Escape then Tab';

// Installed into the page as window.__caliperKeyboardWalk. Elements are named by selector, so they can be found
// again after the page is reloaded.
function install({ focusLog, navigateLog }) {
  const NATIVE = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, [contenteditable=""], [contenteditable="true"], audio[controls], video[controls]';
  const WIDGET_ROLES = ['button', 'link', 'checkbox', 'radio', 'switch', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'slider', 'spinbutton', 'textbox', 'searchbox', 'combobox', 'treeitem', 'gridcell', 'scrollbar'];
  const COMPOSITES = ['listbox', 'menu', 'menubar', 'tablist', 'tree', 'treegrid', 'grid', 'radiogroup', 'toolbar'];

  const segmentSelector = (element) => {
    const root = element.getRootNode();
    const unique = (selector) => root.querySelectorAll(selector).length === 1;
    if (element.id && unique(`#${CSS.escape(element.id)}`)) return `#${CSS.escape(element.id)}`;
    const steps = [];
    for (let node = element; node && node.nodeType === 1; node = node.parentElement) {
      if (node.id && unique(`#${CSS.escape(node.id)}`)) {
        steps.unshift(`#${CSS.escape(node.id)}`);
        break;
      }
      const tag = node.tagName.toLowerCase();
      if (tag === 'html') {
        steps.unshift('html');
        break;
      }
      const sameTag = [...(node.parentElement?.children ?? node.parentNode?.children ?? [])].filter((sibling) => sibling.tagName === node.tagName);
      steps.unshift(sameTag.length > 1 ? `${tag}:nth-of-type(${sameTag.indexOf(node) + 1})` : tag);
    }
    return steps.join(' > ');
  };
  // Inside open shadow roots the selector is written host >>> inner, since CSS cannot cross a shadow boundary.
  const selectorFor = (element) => {
    const parts = [];
    for (let node = element; node; node = node.getRootNode().host) parts.unshift(segmentSelector(node));
    return parts.join(' >>> ');
  };
  const find = (selector) => {
    let root = document;
    let found = null;
    for (const part of selector.split(' >>> ')) {
      found = root?.querySelector(part) ?? null;
      root = found?.shadowRoot;
    }
    return found;
  };
  const allElements = (root = document) => {
    const out = [];
    for (const element of root.querySelectorAll('*')) {
      out.push(element);
      if (element.shadowRoot) out.push(...allElements(element.shadowRoot));
    }
    return out;
  };
  const deepActive = () => {
    let active = document.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active;
  };

  const roleOf = (element) => (element.getAttribute('role') ?? '').trim().split(/\s+/)[0];
  const isDisabled = (element) => element.matches(':disabled') || element.closest('[aria-disabled="true"]') !== null || element.closest('[inert]') !== null;
  const isTiny = (box) => box.width < 4 || box.height < 4;
  const hiddenByOpacity = (element) => {
    for (let node = element; node && node.nodeType === 1; node = node.parentElement ?? node.getRootNode().host) {
      if (getComputedStyle(node).opacity === '0') return true;
    }
    return false;
  };
  // Rendered and placed somewhere on the page; a control pushed entirely off the page counts as not presented.
  const isPresented = (element) => {
    if (!element.checkVisibility({ visibilityProperty: true })) return false;
    const box = element.getBoundingClientRect();
    const right = box.right + window.scrollX;
    const bottom = box.bottom + window.scrollY;
    if (right <= 0 || bottom <= 0 || box.left + window.scrollX >= document.documentElement.scrollWidth) return false;
    // A visually hidden native control styled through its label is still the control people operate.
    if (hiddenByOpacity(element) && !(element.labels && element.labels.length)) return false;
    return true;
  };
  const compositeOf = (element) => {
    const parent = element.parentElement?.closest(COMPOSITES.map((role) => `[role="${role}"]`).join(', '));
    return parent ?? null;
  };
  const focusableInside = (element) => element.querySelector(`${NATIVE}, [tabindex]:not([tabindex="-1"])`) !== null;

  const state = { candidates: [], pointerOnly: [], navigatedFrom: null };

  // Interactive elements, in document order, with why each counts and the group whose single Tab stop reaches it.
  function collect() {
    const candidates = [];
    const pointerOnly = [];
    for (const element of allElements()) {
      if (isDisabled(element) || !isPresented(element)) continue;
      const role = roleOf(element);
      let reason = null;
      if (element.matches(NATIVE)) reason = `native ${element.tagName.toLowerCase()}`;
      else if (WIDGET_ROLES.includes(role)) reason = `role ${role}`;
      else if (element.hasAttribute('tabindex') && element.tabIndex >= 0) reason = `tabindex ${element.getAttribute('tabindex')}`;
      else if (getComputedStyle(element).cursor === 'pointer' && !focusableInside(element)
        && getComputedStyle(element.parentElement ?? document.documentElement).cursor !== 'pointer') {
        pointerOnly.push(element);
        if (element.hasAttribute('onclick')) reason = 'click handler (onclick attribute) and pointer cursor';
      }
      if (!reason) continue;
      candidates.push({ element, reason });
    }
    state.pointerOnly = pointerOnly;
    state.candidates = candidates;
    return describe();
  }
  function addPointerCandidate(index, reason) {
    const element = state.pointerOnly[index];
    if (element && !state.candidates.some((candidate) => candidate.element === element)) {
      state.candidates.push({ element, reason });
      state.candidates.sort((a, b) => (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    }
    return describe();
  }
  function describe() {
    return state.candidates.map(({ element, reason }) => {
      const composite = compositeOf(element);
      let group = null;
      if (element.matches('input[type="radio"]') && element.name) group = `radio:${element.form ? selectorFor(element.form) : ''}:${element.name}`;
      else if (composite) group = `composite:${selectorFor(composite)}`;
      return {
        selector: selectorFor(element),
        reason,
        group,
        groupHost: composite ? selectorFor(composite) : null,
        tabbable: element.tabIndex >= 0,
        href: element.matches('a[href]') ? element.href : null,
      };
    });
  }

  const regionOf = (element) => {
    let box = element.getBoundingClientRect();
    if (isTiny(box) && element.labels) {
      for (const label of element.labels) {
        const other = label.getBoundingClientRect();
        if (other.width === 0 || other.height === 0) continue;
        const left = Math.min(box.left, other.left);
        const top = Math.min(box.top, other.top);
        box = { left, top, right: Math.max(box.right, other.right), bottom: Math.max(box.bottom, other.bottom) };
      }
    }
    return { left: box.left, top: box.top, right: box.right, bottom: box.bottom };
  };
  const ownedBy = (element, node) => node === element || element.contains(node) || node.contains(element)
    || [...(element.labels ?? [])].some((label) => label === node || label.contains(node));
  const deepPoint = (x, y) => {
    let hit = document.elementFromPoint(x, y);
    while (hit?.shadowRoot) {
      const inner = hit.shadowRoot.elementFromPoint(x, y);
      if (!inner || inner === hit) break;
      hit = inner;
    }
    return hit;
  };
  // Whether the covering element, or an ancestor it shares no box with the focused one, paints over it.
  const paints = (cover, focused) => {
    for (let node = cover; node && node.nodeType === 1 && !node.contains(focused); node = node.parentElement) {
      const style = getComputedStyle(node);
      if (['IMG', 'VIDEO', 'CANVAS', 'IFRAME', 'svg', 'PICTURE', 'OBJECT', 'EMBED'].includes(node.tagName)) return true;
      if (style.backgroundImage !== 'none') return true;
      const alpha = style.backgroundColor.match(/rgba?\(([^)]+)\)/)?.[1].split(/[ ,/]+/).filter(Boolean)[3];
      if (style.backgroundColor !== 'transparent' && (alpha === undefined || Number(alpha) > 0)) return true;
    }
    return false;
  };
  function coverage(element) {
    const box = regionOf(element);
    const points = [];
    for (let row = 0; row < 5; row += 1) {
      for (let column = 0; column < 5; column += 1) {
        points.push([box.left + 1 + ((box.right - box.left - 2) * column) / 4, box.top + 1 + ((box.bottom - box.top - 2) * row) / 4]);
      }
    }
    const inside = points.filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight);
    if (!inside.length) return { inViewport: false, hidden: false, cover: null };
    let cover = null;
    for (const [x, y] of inside) {
      const hit = deepPoint(x, y);
      if (!hit || ownedBy(element, hit) || !paints(hit, element)) return { inViewport: true, hidden: false, cover: null };
      cover ??= hit;
    }
    return { inViewport: true, hidden: true, cover: selectorFor(cover) };
  }

  const modalCount = () => allElements().filter((element) => (element.matches('dialog:modal'))
    || (element.getAttribute('aria-modal') === 'true' && element.checkVisibility())).length;

  // The focused element after a key press, read after the next animation frame so focus handlers have run.
  async function settle() {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const active = deepActive();
    const onBody = !active || active === document.body || active === document.documentElement;
    const modal = onBody ? null : active.closest('dialog, [aria-modal="true"]');
    const result = {
      selector: onBody ? null : selectorFor(active),
      onBody,
      navigatedFrom: state.navigatedFrom,
      modals: modalCount(),
      frame: active?.tagName === 'IFRAME',
      modal: modal && (modal.matches('dialog:modal') || modal.getAttribute('aria-modal') === 'true') ? selectorFor(modal) : null,
      modalHasControls: modal ? modal.querySelector('button, a[href], input[type="button"], input[type="submit"], [role="button"]') !== null : false,
    };
    if (!onBody) Object.assign(result, coverage(active));
    return result;
  }
  function focusBySelector(selector) {
    const element = find(selector);
    if (!element) return false;
    element.focus();
    return deepActive() === element;
  }
  // Leaves nothing focused, with the browser's next Tab stop set to the element after the predecessor, and the element in view.
  function unfocus(selector, predecessor) {
    const element = find(selector);
    if (!element) return null;
    element.focus();
    if (deepActive() !== element) return { inert: true };
    if (predecessor) find(predecessor)?.focus();
    deepActive()?.blur();
    element.scrollIntoView({ block: 'center', inline: 'center' });
    return { region: regionOf(element), scroll: [scrollX, scrollY] };
  }
  function refocus(selector) {
    const element = find(selector);
    if (!element) return null;
    if (deepActive() !== element) element.focus();
    return { region: regionOf(element), scroll: [scrollX, scrollY], focused: deepActive() === element };
  }

  document.addEventListener('focus', () => {
    const active = deepActive();
    if (active && active !== document.body) console.debug(`${focusLog}${selectorFor(active)}`);
  }, true);
  // Recorded the moment a navigation to another document starts, so it does not matter how soon the browser acts on it.
  navigation.addEventListener('navigate', (event) => {
    if (event.destination.sameDocument || event.downloadRequest !== null) return;
    const active = deepActive();
    const selector = active && active !== document.body ? selectorFor(active) : '(no focused element)';
    state.navigatedFrom ??= selector;
    console.debug(`${navigateLog}${selector}`);
  });
  // Smooth scrolling would leave the scroll that focus causes unfinished when focus is measured.
  const instantScrolling = new CSSStyleSheet();
  instantScrolling.replaceSync('* { scroll-behavior: auto !important; }');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, instantScrolling];

  const pointerElement = (index) => state.pointerOnly[index] ?? null;
  window.__caliperKeyboardWalk = { collect, addPointerCandidate, pointerElement, settle, focusBySelector, unfocus, refocus };
}

// Minimal PNG reader for Chromium screenshots: 8-bit RGB or RGBA, not interlaced.
export function decodePng(buffer) {
  let offset = 8;
  let width = 0;
  let height = 0;
  let channels = 4;
  const data = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('latin1', offset + 4, offset + 8);
    const body = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      if (body[8] !== 8 || body[12] !== 0 || ![2, 6].includes(body[9])) throw new Error('unsupported PNG format');
      channels = body[9] === 6 ? 4 : 3;
    } else if (type === 'IDAT') data.push(body);
    offset += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  for (let row = 0; row < height; row += 1) {
    const filter = raw[row * (stride + 1)];
    const line = raw.subarray(row * (stride + 1) + 1, (row + 1) * (stride + 1));
    for (let index = 0; index < stride; index += 1) {
      const left = index >= channels ? pixels[row * stride + index - channels] : 0;
      const up = row > 0 ? pixels[(row - 1) * stride + index] : 0;
      const upLeft = row > 0 && index >= channels ? pixels[(row - 1) * stride + index - channels] : 0;
      let value = line[index];
      if (filter === 1) value += left;
      else if (filter === 2) value += up;
      else if (filter === 3) value += (left + up) >> 1;
      else if (filter === 4) {
        const estimate = left + up - upLeft;
        const [toLeft, toUp, toUpLeft] = [Math.abs(estimate - left), Math.abs(estimate - up), Math.abs(estimate - upLeft)];
        value += toLeft <= toUp && toLeft <= toUpLeft ? left : toUp <= toUpLeft ? up : upLeft;
      }
      pixels[row * stride + index] = value & 0xff;
    }
  }
  return { width, height, channels, pixels };
}

export function changedPixels(before, after) {
  const a = decodePng(before);
  const b = decodePng(after);
  if (a.width !== b.width || a.height !== b.height || a.channels !== b.channels) return a.width * a.height;
  let changed = 0;
  for (let index = 0; index < a.pixels.length; index += a.channels) {
    for (let channel = 0; channel < a.channels; channel += 1) {
      if (Math.abs(a.pixels[index + channel] - b.pixels[index + channel]) >= PIXEL_DELTA) {
        changed += 1;
        break;
      }
    }
  }
  return changed;
}

const clipFor = (region) => {
  const left = Math.max(0, Math.floor(region.left - MARGIN));
  const top = Math.max(0, Math.floor(region.top - MARGIN));
  const right = Math.min(VIEWPORT.width, Math.ceil(region.right + MARGIN));
  const bottom = Math.min(VIEWPORT.height, Math.ceil(region.bottom + MARGIN));
  return right - left > 0 && bottom - top > 0 ? { x: left, y: top, width: right - left, height: bottom - top } : null;
};
const inViewport = (region) => region.right > 0 && region.bottom > 0 && region.left < VIEWPORT.width && region.top < VIEWPORT.height;
const sameClip = (a, b) => a && b && ['x', 'y', 'width', 'height'].every((key) => a[key] === b[key]);
const shoot = (page, clip) => page.screenshot({ clip, animations: 'disabled', caret: 'hide', type: 'png' });

// Listens, from before each action, for what focus may set off: navigation of the page, new windows, and focus changes.
async function watch(page) {
  const events = { lastFocus: null, navigatedFrom: null };
  let navigationEnds = 0;
  let windowsOpened = 0;
  const waiting = new Set();
  const onConsole = (message) => {
    const text = message.text();
    if (text.startsWith(FOCUS_LOG)) events.lastFocus = text.slice(FOCUS_LOG.length);
    else if (text.startsWith(NAVIGATE_LOG)) events.navigatedFrom ??= text.slice(NAVIGATE_LOG.length);
  };
  const onNavigationEnd = () => {
    navigationEnds += 1;
    for (const wake of waiting) wake();
  };
  const onFrameNavigated = (frame) => {
    if (frame === page.mainFrame()) onNavigationEnd();
  };
  const onRequestFailed = (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) onNavigationEnd();
  };
  const onPopup = (popup) => popup.close().catch(() => {});
  // Chromium reports a new window while the page that opens it is still blocked in window.open or the link activation.
  const session = await page.context().newCDPSession(page);
  const onWindowOpen = () => {
    windowsOpened += 1;
  };
  session.on('Page.windowOpen', onWindowOpen);
  await session.send('Page.enable');
  page.on('console', onConsole);
  page.on('framenavigated', onFrameNavigated);
  page.on('requestfailed', onRequestFailed);
  page.on('popup', onPopup);
  return {
    events,
    mark: () => ({ navigationEnds, windowsOpened }),
    windowOpenedSince: (mark) => windowsOpened > mark.windowsOpened,
    // Resolves true once a navigation of the page has committed or failed since the mark, or false after `milliseconds`.
    navigationEndedSince(mark, milliseconds) {
      if (navigationEnds > mark.navigationEnds) return Promise.resolve(true);
      return new Promise((resolve) => {
        const finish = (ended) => {
          clearTimeout(timer);
          waiting.delete(wake);
          resolve(ended);
        };
        const wake = () => finish(true);
        const timer = setTimeout(() => finish(false), milliseconds);
        waiting.add(wake);
      });
    },
    reset() {
      events.lastFocus = null;
      events.navigatedFrom = null;
    },
    async detach() {
      page.off('console', onConsole);
      page.off('framenavigated', onFrameNavigated);
      page.off('requestfailed', onRequestFailed);
      page.off('popup', onPopup);
      session.off('Page.windowOpen', onWindowOpen);
      await session.detach().catch(() => {});
    },
  };
}

// Elements whose own click, pointer or mouse listener makes them act as controls; reading listeners needs Chromium's DevTools protocol.
async function pointerListenerCandidates(page) {
  let session;
  try {
    session = await page.context().newCDPSession(page);
    const reasons = [];
    for (let index = 0; ; index += 1) {
      const { result } = await session.send('Runtime.evaluate', { expression: `window.__caliperKeyboardWalk.pointerElement(${index})` });
      if (!result.objectId) break;
      const { listeners } = await session.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
      const types = [...new Set(listeners.map((listener) => listener.type).filter((type) => ['click', 'mousedown', 'pointerdown', 'mouseup', 'pointerup'].includes(type)))];
      if (types.length) reasons.push({ index, reason: `${types.join(' and ')} handler and pointer cursor` });
    }
    return { reasons, problem: null };
  } catch (error) {
    return { reasons: [], problem: `event listeners could not be read (${error.message.split('\n')[0]}); only onclick attributes were seen` };
  } finally {
    await session?.detach().catch(() => {});
  }
}

const call = (page, method, ...args) => page.evaluate(([name, values]) => window.__caliperKeyboardWalk[name](...values), [method, args]);

async function load(page, openPage, watcher) {
  await openPage({ viewport: VIEWPORT });
  await page.evaluate(install, { focusLog: FOCUS_LOG, navigateLog: NAVIGATE_LOG });
  watcher.reset();
}

// Pass 1: press Tab until focus comes back to the first stop, noting traps, hidden focus and changes of context.
async function walk(page, openPage, watcher) {
  const notes = [];
  const reached = new Map();
  const order = [];
  const traps = [];
  const hidden = [];
  const contextChanges = [];
  let resumed = 0;
  let undecidedTrap = null;
  let stopped = null;

  let candidates = await call(page, 'collect');
  const extra = await pointerListenerCandidates(page);
  if (extra.problem) notes.push(extra.problem);
  for (const { index, reason } of extra.reasons) candidates = await call(page, 'addPointerCandidate', index, reason);
  const firstCandidates = candidates;

  const record = (stop, how) => {
    if (reached.has(stop.selector)) return;
    reached.set(stop.selector, how);
    order.push(stop.selector);
    if (stop.hidden) hidden.push({ selector: stop.selector, cover: stop.cover });
  };
  // Runs an action that moves focus and returns where focus went. When the action opened another page, the change is
  // recorded, the target is loaded again once that navigation has replaced the page or failed, and the result is { changedFrom }.
  // Returns null when the walk cannot go on (stopped says why).
  const act = async (action) => {
    const mark = watcher.mark();
    await action();
    const state = await call(page, 'settle').catch(() => null);
    if (watcher.windowOpenedSince(mark)) {
      contextChanges.push({ selector: state && !state.onBody ? state.selector : watcher.events.lastFocus ?? UNKNOWN_ELEMENT, what: 'opened a new window' });
    }
    // Without a state the page's document was replaced before it could be read.
    let navigatedFrom = state?.navigatedFrom ?? null;
    if (!state || navigatedFrom) {
      const ended = await watcher.navigationEndedSince(mark, NAVIGATION_WAIT_MS);
      navigatedFrom ??= watcher.events.navigatedFrom ?? (ended ? watcher.events.lastFocus ?? UNKNOWN_ELEMENT : null);
      if (!ended) {
        const seconds = NAVIGATION_WAIT_MS / 1000;
        if (navigatedFrom) contextChanges.push({ selector: navigatedFrom, what: 'opened another page' });
        stopped = navigatedFrom
          ? `focusing ${navigatedFrom} started a navigation that neither replaced the page nor failed within ${seconds} seconds`
          : `the page stopped answering after a key press, and no navigation replaced it or failed within ${seconds} seconds`;
        return null;
      }
    }
    if (!navigatedFrom) return state;
    contextChanges.push({ selector: navigatedFrom, what: 'opened another page' });
    await load(page, openPage, watcher);
    candidates = await call(page, 'collect');
    return { changedFrom: navigatedFrom };
  };
  const pressTab = () => act(() => page.keyboard.press('Tab'));
  // Focus the first tabbable candidate after `after` (in document order) that the walk has not reached.
  const resumeAfter = async (after) => {
    const start = candidates.findIndex((candidate) => candidate.selector === after);
    for (const candidate of candidates.slice(start + 1)) {
      if (!candidate.tabbable || reached.has(candidate.selector)) continue;
      const state = await act(() => call(page, 'focusBySelector', candidate.selector));
      if (!state) return null;
      if (state.changedFrom) {
        record({ selector: state.changedFrom }, 'resume');
        continue;
      }
      if (state.selector === candidate.selector) {
        resumed += 1;
        return state;
      }
    }
    return null;
  };
  // Tries Shift+Tab, then Escape followed by Tab; returns the new focus if it left the given elements, else { stuck: true }.
  const tryToLeave = async (selectors) => {
    const left = (state) => !state || state.changedFrom || state.onBody || !selectors.includes(state.selector);
    let state = await act(() => page.keyboard.press('Shift+Tab'));
    if (left(state)) return state;
    state = await act(async () => {
      await page.keyboard.press('Escape');
      await page.keyboard.press('Tab');
    });
    return left(state) ? state : { stuck: true };
  };

  let current = await call(page, 'settle');
  if (!current.onBody) record(current, 'tab');
  let previous = current;
  let emptyPasses = 0;
  // Length of the tab order when focus last passed the end of the document: meeting a stop from before it closes a full cycle.
  let lastWrapAt = -1;
  let modalHeld = null;
  const maxSteps = Math.min(800, candidates.length * 3 + 50);
  const resumeFrom = async (selector) => {
    const next = await resumeAfter(selector);
    if (next) {
      record(next, 'resume');
      previous = next;
    }
    return next;
  };
  const resumeAfterChange = (changedFrom) => {
    record({ selector: changedFrom }, 'tab');
    return resumeFrom(changedFrom);
  };

  for (let step = 0; step < maxSteps; step += 1) {
    let next = await pressTab();
    if (!next) break;
    if (next.changedFrom) {
      if (!(await resumeAfterChange(next.changedFrom))) break;
      continue;
    }
    if (next.onBody) {
      if (!order.length && ++emptyPasses >= 2) break;
      lastWrapAt = order.length;
      previous = next;
      continue;
    }
    if (next.modals > (previous.modals ?? 0)) contextChanges.push({ selector: next.selector, what: 'opened a modal dialog' });

    if (!previous.onBody && next.selector === previous.selector) {
      // Tab did not move focus. Inside a frame, focus moves through the frame's own document, which this walk does not follow.
      if (next.frame) {
        for (let tries = 0; tries < 50 && next?.selector === previous.selector; tries += 1) next = await pressTab();
        if (!next) break;
        if (next.changedFrom) {
          if (!(await resumeAfterChange(next.changedFrom))) break;
          continue;
        }
        if (next.selector === previous.selector) {
          undecidedTrap = `focus stayed inside the frame ${previous.selector} for 50 Tab presses`;
          if (!(await resumeFrom(previous.selector))) break;
          continue;
        }
      } else {
        const escaped = await tryToLeave([previous.selector]);
        if (!escaped) break;
        if (escaped.stuck) traps.push({ selectors: [previous.selector], keys: KEYS_TRIED });
        if (!(await resumeFrom(previous.selector))) break;
        continue;
      }
    }

    if (reached.has(next.selector)) {
      const at = order.indexOf(next.selector);
      if (at < lastWrapAt) break;
      // Focus is circling through part of the page without reaching its end.
      const loop = order.slice(at);
      const escaped = await tryToLeave(loop);
      if (!escaped) break;
      if (escaped.changedFrom) {
        if (!(await resumeFrom(loop.at(-1)))) break;
        continue;
      }
      if (!escaped.stuck) {
        if (escaped.onBody) lastWrapAt = order.length;
        else record(escaped, 'tab');
        previous = escaped;
        continue;
      }
      if (next.modal && next.modalHasControls) modalHeld = next.modal;
      else traps.push({ selectors: loop, keys: KEYS_TRIED });
      if (!(await resumeFrom(loop.at(-1)))) break;
      continue;
    }
    record(next, 'tab');
    previous = next;
  }

  return { candidates: firstCandidates, reached, order, traps, hidden, contextChanges, resumed, notes, undecidedTrap, modalHeld, stopped };
}

// Pass 2: for each stop, compare the area around it unfocused and after Tab has focused it.
async function compareFocus(page, openPage, watcher, order, skip, deadline) {
  await load(page, openPage, watcher);
  const results = [];
  let unmeasured = 0;
  const stops = order.filter((selector) => !skip.has(selector));
  for (let index = 0; index < stops.length; index += 1) {
    const selector = stops[index];
    if (index >= MAX_VISIBLE_STOPS || Date.now() > deadline) {
      unmeasured = stops.length - index;
      break;
    }
    try {
      results.push({ selector, ...(await compareOne(page, selector, order[order.indexOf(selector) - 1], skip)) });
    } catch (error) {
      results.push({ selector, state: 'unknown', why: error.message.split('\n')[0] });
      await load(page, openPage, watcher);
    }
  }
  return { results, unmeasured };
}

async function compareOne(page, selector, predecessor, skip) {
  // Tab from the element before it, so the browser shows focus as it does for keyboard users. An element whose focus
  // changes context is never focused, so the first stop, and any stop after such an element, is focused directly after a key press.
  const fromPredecessor = predecessor && !skip.has(predecessor);
  let before = await call(page, 'unfocus', selector, fromPredecessor ? predecessor : null);
  if (before?.inert) {
    // A dialog open on load can make the rest of the page inert; Escape closes most such dialogs.
    await page.keyboard.press('Escape');
    before = await call(page, 'unfocus', selector, fromPredecessor ? predecessor : null);
  }
  if (!before || before.inert) return { state: 'unknown', why: before ? 'it cannot be focused' : 'element not found after reload' };
  const beforeClip = inViewport(before.region) ? clipFor(before.region) : null;
  const beforeShot = beforeClip ? await shoot(page, beforeClip) : null;
  await page.keyboard.press(fromPredecessor ? 'Tab' : 'Shift');
  const after = await call(page, 'refocus', selector);
  if (!after?.focused) return { state: 'unknown', why: 'could not focus it again' };
  if (!inViewport(after.region)) return { state: 'fail', changed: 0, why: 'outside the viewport while focused' };
  if (!beforeShot) return { state: 'pass', why: 'appears when focused' };
  if (after.scroll.join() !== before.scroll.join()) return { state: 'unknown', why: 'the page scrolled when it was focused' };
  const afterClip = clipFor(after.region);
  if (!sameClip(beforeClip, afterClip)) return { state: 'pass', why: 'moves when focused' };
  const changed = changedPixels(beforeShot, await shoot(page, afterClip));
  return { state: changed > 0 ? 'pass' : 'fail', changed };
}

const pointer = (url, selector, value, threshold, note) => ({ kind: 'measurement', value, threshold, selector, url, ...(note ? { note } : {}) });

export async function run({ url, openPage }) {
  const deadline = Date.now() + TIME_BUDGET_MS;
  const page = await openPage({ viewport: VIEWPORT });
  const watcher = await watch(page);
  let walked;
  let focus = { results: [], unmeasured: 0 };
  try {
    await load(page, openPage, watcher);
    walked = await walk(page, openPage, watcher);
    const skip = new Set(walked.contextChanges.map((change) => change.selector));
    if (!walked.stopped) focus = await compareFocus(page, openPage, watcher, walked.order, skip, deadline);
  } finally {
    await watcher.detach();
  }
  const { candidates, reached, order, traps, hidden, contextChanges, resumed, notes, undecidedTrap, modalHeld, stopped } = walked;
  // A walk that stopped early has not seen the whole page: what it found still fails, but nothing it did not find passes.
  const stoppedReason = stopped ? `the keyboard walk stopped early: ${stopped}` : null;
  const unlessStopped = (finding) => (stopped && finding.state === 'pass' ? { rule: finding.rule, state: 'unknown', values: finding.values, reason: stoppedReason } : finding);

  // ACT-001: reach.
  const reachedGroups = new Set(candidates.filter((candidate) => reached.has(candidate.selector) && candidate.group).map((candidate) => candidate.group));
  const reachedHosts = new Set(candidates.filter((candidate) => candidate.groupHost && reached.has(candidate.groupHost)).map((candidate) => candidate.group));
  const reachedHrefs = new Set(candidates.filter((candidate) => reached.has(candidate.selector) && candidate.href).map((candidate) => candidate.href));
  const unreached = candidates.filter((candidate) => !reached.has(candidate.selector)
    && !(candidate.group && (reachedGroups.has(candidate.group) || reachedHosts.has(candidate.group)))
    && !(candidate.href && reachedHrefs.has(candidate.href)));
  const reachValues = {
    interactiveElements: candidates.length,
    tabStops: order.length,
    unreached: unreached.length,
    resumedAfterStuckFocus: resumed,
    tabOrder: order.slice(0, MAX_TAB_ORDER),
    ...(order.length > MAX_TAB_ORDER ? { tabOrderTruncated: order.length - MAX_TAB_ORDER } : {}),
    ...(notes.length ? { notes } : {}),
  };
  let reach;
  if (stopped) {
    reach = { rule: 'ACT-001', state: 'unknown', values: reachValues, reason: stoppedReason };
  } else if (unreached.length && modalHeld) {
    reach = { rule: 'ACT-001', state: 'unknown', values: reachValues, reason: `the modal dialog ${modalHeld} holds focus and Escape does not close it; the page behind it was not walked, since the check does not press the dialog's buttons` };
  } else reach = unreached.length
    ? { rule: 'ACT-001', state: 'fail', values: reachValues, evidence: unreached.slice(0, MAX_POINTERS).map((candidate) => pointer(url, candidate.selector, 'not reached by Tab', 'reachable by pressing Tab', `interactive because: ${candidate.reason}`)) }
    : { rule: 'ACT-001', state: 'pass', values: reachValues };

  // ACT-002: traps.
  const trapValues = { traps: traps.length };
  let trap;
  if (traps.length) {
    trap = { rule: 'ACT-002', state: 'fail', values: trapValues, evidence: traps.flatMap((found) => found.selectors.slice(0, 5).map((selector) => pointer(url, selector, 'focus cannot leave', 'Tab, Shift+Tab or Escape moves focus away', `keys tried: ${found.keys}`))).slice(0, MAX_POINTERS) };
  } else if (undecidedTrap) {
    trap = { rule: 'ACT-002', state: 'unknown', values: trapValues, reason: undecidedTrap };
  } else trap = { rule: 'ACT-002', state: 'pass', values: trapValues };

  // ACT-003: visible focus.
  const failing = focus.results.filter((result) => result.state === 'fail');
  const undecided = focus.results.filter((result) => result.state === 'unknown');
  const visibleValues = { measured: focus.results.length - undecided.length, withoutVisibleChange: failing.length, undecided: undecided.length, unmeasured: focus.unmeasured };
  let visible;
  if (stopped) {
    visible = { rule: 'ACT-003', state: 'unknown', values: visibleValues, reason: stoppedReason };
  } else if (failing.length) {
    visible = { rule: 'ACT-003', state: 'fail', values: visibleValues, evidence: failing.slice(0, MAX_POINTERS).map((result) => pointer(url, result.selector, result.why ?? `${result.changed} pixels changed when focused`, `at least one pixel within ${MARGIN} px changes by ${PIXEL_DELTA} or more levels`)) };
  } else if (undecided.length || focus.unmeasured) {
    visible = { rule: 'ACT-003', state: 'unknown', values: visibleValues, reason: focus.unmeasured ? `${focus.unmeasured} tab stop(s) were not measured within the time or count limit` : `${undecided.length} tab stop(s) could not be compared: ${undecided.slice(0, 3).map((result) => `${result.selector} (${result.why})`).join(', ')}` };
  } else visible = { rule: 'ACT-003', state: 'pass', values: visibleValues };

  // ACT-004: focus hidden by other content.
  const obscured = hidden.length
    ? { rule: 'ACT-004', state: 'fail', values: { hidden: hidden.length }, evidence: hidden.slice(0, MAX_POINTERS).map((found) => pointer(url, found.selector, 'entirely covered when focused', 'at least part of the focused element visible', `covered by ${found.cover}`)) }
    : { rule: 'ACT-004', state: 'pass', values: { hidden: 0 } };

  // ACT-005: change of context on focus.
  const onFocus = contextChanges.length
    ? { rule: 'ACT-005', state: 'fail', values: { changes: contextChanges.length }, evidence: contextChanges.slice(0, MAX_POINTERS).map((change) => pointer(url, change.selector, change.what, 'receiving focus changes no context')) }
    : { rule: 'ACT-005', state: 'pass', values: { changes: 0 } };

  return [reach, trap, visible, obscured, onFocus].map(unlessStopped);
}
