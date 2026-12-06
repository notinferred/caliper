// The fixed vocabularies shared by catalogs, findings and audits.

export const LAYERS = {
  INT: 'Intent',
  STR: 'Structure',
  INF: 'Interface',
  ACT: 'Interaction',
  CON: 'Content',
  DEL: 'Delivery',
};

// Protocol skills (setup, router) sit outside the six design layers and own no rules.
export const SKILL_LAYERS = { ...LAYERS, PRO: 'Protocol' };

export const PHASES = ['Discover', 'Define', 'Apply', 'Verify'];
export const METHODS = ['measured', 'judged'];
export const SEVERITIES = ['veto', 'major', 'minor'];
export const QUALITIES = ['accessibility', 'performance'];
export const STATES = ['pass', 'fail', 'unknown', 'n/a'];
export const VERDICTS = ['SHIP', 'FIX', 'BLOCK', 'UNDECIDED'];
export const POINTER_KINDS = ['file', 'selector', 'measurement', 'screenshot'];
export const INTENT_FILES = ['product.md', 'principles.md', 'voice.md'];

export const EXIT = { OK: 0, FAILURES: 1, COULD_NOT_RUN: 2 };

export const RULE_ID = /^(INT|STR|INF|ACT|CON|DEL)-\d{3}$/;
export const SKILL_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(text) {
  if (typeof text !== 'string' || !ISO_DATE.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}
