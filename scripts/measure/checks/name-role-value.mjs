// Names, roles and ARIA validity of form fields and controls, decided by axe-core, plus group labels for radio buttons.
export const name = 'name-role-value';
export const rules = ['ACT-013', 'ACT-014'];
export const needs = 'browser';

const MAX_POINTERS = 25;
const FIELD_RULES = ['label', 'select-name', 'aria-input-field-name', 'aria-toggle-field-name'];
// Link and button names (link-name, button-name, input-button-name) are left to CON-003 and CON-004 in control-names, so one defect fails one rule.
const CONTROL_RULES = [
  'summary-name', 'aria-command-name', 'aria-tooltip-name',
  'aria-roles', 'aria-deprecated-role', 'aria-allowed-attr', 'aria-prohibited-attr', 'aria-conditional-attr',
  'aria-required-attr', 'aria-valid-attr', 'aria-valid-attr-value', 'aria-required-children', 'aria-required-parent',
  'aria-hidden-focus', 'nested-interactive', 'duplicate-id-aria',
];

const selectorOf = (node) => node.target.flat(Infinity).join(' ');

// Radio buttons that share a name (two or more, rendered) and have no group label from a fieldset legend or a named group.
function unlabelledRadioGroups() {
  const textOf = (ids) => ids.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
  const groups = new Map();
  for (const radio of document.querySelectorAll('input[type="radio"][name]')) {
    if (!radio.checkVisibility() && !(radio.labels?.length && [...radio.labels].some((label) => label.checkVisibility()))) continue;
    const key = `${radio.form ? [...document.forms].indexOf(radio.form) : -1}:${radio.name}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(radio);
  }
  const named = (radio) => {
    const fieldset = radio.closest('fieldset');
    if (fieldset?.querySelector(':scope > legend')?.textContent.trim()) return true;
    const group = radio.closest('[role="radiogroup"], [role="group"]');
    if (!group) return false;
    return Boolean(group.getAttribute('aria-label')?.trim() || textOf(group.getAttribute('aria-labelledby') ?? ''));
  };
  const selectorFor = (element) => (element.id ? `#${CSS.escape(element.id)}` : `input[type="radio"][name="${CSS.escape(element.name)}"]`);
  return [...groups.values()].filter((radios) => radios.length > 1 && !radios.every(named)).map((radios) => ({ selector: selectorFor(radios[0]), name: radios[0].name, size: radios.length }));
}

export async function run({ url, openPage, axeSource }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate((ruleIds) => window.axe.run(document, {
    runOnly: { type: 'rule', values: ruleIds },
    resultTypes: ['violations', 'incomplete'],
  }), [...FIELD_RULES, ...CONTROL_RULES]);
  const radioGroups = await page.evaluate(unlabelledRadioGroups);

  const decide = (ruleId, ruleIds, extraFailures = []) => {
    const failing = result.violations.filter((entry) => ruleIds.includes(entry.id))
      .flatMap((entry) => entry.nodes.map((node) => ({ selector: selectorOf(node), axeRule: entry.id, summary: node.failureSummary?.split('\n')[1]?.trim() })));
    const undecided = result.incomplete.filter((entry) => ruleIds.includes(entry.id))
      .flatMap((entry) => entry.nodes.map((node) => ({ selector: selectorOf(node), axeRule: entry.id })));
    const failures = [...failing, ...extraFailures];
    const values = { failing: failures.length, needsReview: undecided.length, byRule: Object.fromEntries(ruleIds.map((id) => [id, failing.filter((entry) => entry.axeRule === id).length]).filter(([, count]) => count)) };
    if (failures.length) {
      return {
        rule: ruleId,
        state: 'fail',
        values,
        evidence: failures.slice(0, MAX_POINTERS).map((entry) => ({
          kind: 'measurement', value: entry.value ?? `fails axe rule ${entry.axeRule}`, threshold: entry.threshold ?? `no violation of axe rule ${entry.axeRule}`,
          selector: entry.selector, url, ...(entry.summary ? { note: entry.summary } : {}),
        })),
      };
    }
    if (undecided.length) {
      values.undecided = undecided.slice(0, MAX_POINTERS);
      return { rule: ruleId, state: 'unknown', values, reason: `axe-core could not decide ${undecided.length} element(s) and marked them for review` };
    }
    return { rule: ruleId, state: 'pass', values };
  };

  const groupFailures = radioGroups.map((group) => ({
    selector: group.selector,
    value: `${group.size} radio buttons named "${group.name}" with no group label`,
    threshold: 'a fieldset with a legend, or a named radiogroup or group',
  }));
  return [decide('ACT-013', FIELD_RULES, groupFailures), decide('ACT-014', CONTROL_RULES)];
}
