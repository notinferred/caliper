// Whether password, username and one-time-code fields accept pasted text; n/a when the page has none.
export const name = 'credential-paste';
export const rules = ['ACT-021'];
export const needs = 'browser';

const MAX_POINTERS = 25;

// Sends the events a real paste starts with and reports which ones the page cancels. Nothing is inserted into the field.
function pasteRefusals() {
  const fields = [...document.querySelectorAll('input')].filter((input) => {
    const tokens = (input.getAttribute('autocomplete') ?? '').toLowerCase().split(/\s+/);
    const credential = input.type === 'password' || ['current-password', 'new-password', 'one-time-code', 'username'].some((token) => tokens.includes(token));
    return credential && !input.disabled && input.checkVisibility({ visibilityProperty: true });
  });
  const selectorFor = (element) => {
    if (element.id) return `#${CSS.escape(element.id)}`;
    if (element.name) return `input[name="${CSS.escape(element.name)}"]`;
    return `input:nth-of-type(${[...element.parentElement.querySelectorAll(':scope > input')].indexOf(element) + 1})`;
  };
  return {
    fields: fields.length,
    refusals: fields.map((field) => {
      field.focus();
      const data = new DataTransfer();
      data.setData('text/plain', 'pasted-by-caliper');
      const paste = field.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true, composed: true }));
      const beforeInput = field.dispatchEvent(new InputEvent('beforeinput', { inputType: 'insertFromPaste', data: 'pasted-by-caliper', bubbles: true, cancelable: true, composed: true }));
      field.blur();
      const cancelled = [!paste && 'paste', !beforeInput && 'beforeinput (insertFromPaste)'].filter(Boolean);
      return cancelled.length ? { selector: selectorFor(field), cancelled } : null;
    }).filter(Boolean),
  };
}

export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  const { fields, refusals } = await page.evaluate(pasteRefusals);
  const values = { fields, refusing: refusals.length };
  if (!fields) return [{ rule: 'ACT-021', state: 'n/a', values, reason: 'no rendered password, username or one-time-code field' }];
  if (!refusals.length) return [{ rule: 'ACT-021', state: 'pass', values }];
  return [{
    rule: 'ACT-021',
    state: 'fail',
    values,
    evidence: refusals.slice(0, MAX_POINTERS).map((refusal) => ({
      kind: 'measurement', value: `cancels ${refusal.cancelled.join(' and ')}`, threshold: 'paste is not cancelled', selector: refusal.selector, url,
    })),
  }];
}
