# Component spec

One file per component at `<design folder>/interface/components/<component>.md`, named after the component in lowercase words joined by hyphens.

## Format

```markdown
# <Component name>

- Purpose: <what it is for, in one sentence>
- Built on: <native element, or the WAI-ARIA Authoring Practices pattern and its link>
- Accessible name from: <its visible text, its label, or another source>
- Code today: <file(s) and line, and copies to merge>
- Intent read: product.md <hash> (<date>), principles.md …, voice.md … (or "no intent on file")

## Anatomy

| Part | Required | Holds |
|---|---|---|

## Variants

| Variant | Purpose | Differs from the default by |
|---|---|---|

## States

| State | Looks like | Tokens |
|---|---|---|

## Values

| Property | Token |
|---|---|

## Open questions
```

The WAI-ARIA Authoring Practices Guide lists patterns for widgets that have no native element (tabs, disclosure, dialog and others), each with its keyboard behaviour and roles: https://www.w3.org/WAI/ARIA/apg/patterns/. Use a native element where one exists, because it brings its keyboard behaviour and meaning with it; keyboard and focus details belong to `keyboard-and-focus`.

## Checks

Each check anticipates a rule the gates apply to the built component.

| Check | Why |
|---|---|
| Only one variant is styled as the primary action, and it is used once per group of actions | INF-014 |
| Every colour, size, gap and radius is a token, or is listed as an open question | INF-012 and INF-013 |
| Text in every variant and state reaches 4.5:1 against its fill (3:1 for large text); compute it, as `design-tokens` shows | INF-001 (WCAG 1.4.3) |
| A field's border or fill, a control identified only by an icon, and every state indicator (checked, selected, on) reach 3:1 against what is next to them | INF-009 and INF-010 (WCAG 1.4.11) |
| No state is shown by colour alone: error, selected and current states also change text, an icon, a weight, a border or a shape | INF-008 (WCAG 1.4.1) |
| No part that holds text has a fixed height, or a fixed width with hidden overflow, unless the full text can be revealed | INF-004 and INF-005 (WCAG 1.4.4, 1.4.12) |
| Labels are real text, not images; icons that are the only label have an accessible name | INF-011 (WCAG 1.4.5); the Content layer's rules on names |
| The focus state is visible and differs from hover | The Interaction layer's focus rules |
