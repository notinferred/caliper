# Keyboard and focus spec

The format for `<design folder>/interaction/keyboard/<component-or-flow>.md`, defaults for where focus goes, and the checks a spec must pass. Each check names the Interaction rule (`references/benchmarks/ACT.md`) it anticipates.

## Format

```markdown
# <Component or flow>: keyboard and focus

Intent read: product.md <hash> (<date>), principles.md <hash> (<date>), voice.md missing

## Parts

| Part | Element or pattern | Pattern link (custom widgets only) | Departures and why |
|---|---|---|---|

## Tab order

1. … (one stop per line; a group that moves inside with arrow keys is one line)

Left out of the order: <element, reason>.

## Focus on events

| Event | Focus goes to | Why |
|---|---|---|

## Keys

| Where | Key | Does |
|---|---|---|

## Shortcuts

| Shortcut | Does | Turn off, remap, or active only on focus |
|---|---|---|

## Visible focus

<How focus is drawn on each kind of element; anything sticky or fixed that could cover it and how that is prevented.>

## Open questions
```

## Where focus goes

Defaults; write a different choice with its reason.

| Event | Default | Source |
|---|---|---|
| A modal dialog opens | An element inside it, usually the first focusable one; Tab and Shift+Tab stay inside; Escape closes it | WAI-ARIA Authoring Practices, Dialog (Modal) pattern: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ |
| A dialog closes | The element that opened it; if that is gone, the next logical place in the task | Same pattern |
| A menu, listbox or popup closes | The button or field that opened it | The pattern for that widget in the Authoring Practices |
| An item in a list is deleted | The next item, or the previous one if it was the last, or the list's heading if the list is now empty | caliper convention: no standard states this; the aim is that focus never falls back to the top of the page |
| A form is submitted with errors | The error summary at the top of the form | GOV.UK Design System, error summary: https://design-system.service.gov.uk/components/error-summary/ |
| A step of a multi-step flow loads | The new step's heading | caliper convention: no standard states this |
| Content loads or updates in place | Focus stays where it is; the change is announced through a status region | WCAG 2.2, 3.2.1 On Focus and 4.1.3 Status Messages |

Moving focus is itself a change of context (WCAG's definition), so focus moves only in answer to something the person did, never on its own or merely because an element received focus.

## Checks

| Check | Why | Rule |
|---|---|---|
| Every part that a pointer can operate is reachable by Tab, or is a member of a group reachable by Tab | People who cannot use a mouse cannot reach it otherwise | ACT-001 |
| Every function has a keyboard route: Enter and Space on button-like parts, the pattern's keys inside composite widgets, or another control that does the same; dragging and gestures have a single-click alternative | Reaching a control is not enough if it then needs a mouse | ACT-006, ACT-010 |
| From every part, Tab, Shift+Tab or Escape moves focus on; a modal dialog can be closed from the keyboard | A trap leaves keyboard users unable to go anywhere | ACT-002 |
| The tab order follows the reading order and the order of the task | Jumping around makes people miss fields or act out of order | ACT-007 |
| Every Tab stop has a visible focus indicator, and no sticky header, footer or banner can cover a focused element entirely | People who cannot see where focus is cannot use the keyboard at all | ACT-003, ACT-004 |
| Receiving focus never opens a page, window or dialog | Moving through the page must not trigger actions | ACT-005 |
| Content shown on hover or focus can be dismissed with Escape, can be hovered, and stays until dismissed | Tooltips and menus that vanish or cannot be closed block the content beneath | ACT-023 |
| Every single-printable-key shortcut can be turned off or remapped, or works only while its control has focus | Speech input users trigger such shortcuts by accident | ACT-008 |
| No positive tabindex values | They override document order and make the order hard to keep right; the Authoring Practices strongly discourage values greater than 0 | ACT-007 |
