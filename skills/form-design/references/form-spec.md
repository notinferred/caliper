# Form spec

The format for `<design folder>/interaction/forms/<form>.md`, the default for when input is checked, and the checks a spec must pass. Each check names the Interaction rule (`references/benchmarks/ACT.md`) it anticipates.

## Format

```markdown
# <Form>: behaviour

Intent read: product.md <hash> (<date>), principles.md <hash> (<date>), voice.md missing
Task: <what submitting does, and what it commits the person to>

## Fields

| Order | Field | Why needed | Label and instruction | Required | Input type | Autocomplete | Group |
|---|---|---|---|---|---|---|---|

Already given earlier in the flow: <field: how it is pre-filled or offered>.

## Checking input

| Check | Runs when | Error shown where | Text describes |
|---|---|---|---|

## Submit

Waiting: … Success: … Failure: <what is shown, what is kept, the retry>.
Review or undo (if it commits money, a legal agreement, or changes or deletes stored data): …

## Sign-in (only if the form authenticates)

Password managers: … Paste: … Second step: … Alternative to any test of memory or transcription: …

## Open questions
```

## When to check input

The default is to check when the person submits, not while they type and not when they leave a field. Checking on leaving a field interrupts people who move back and forth, and checking while typing reports errors before they have finished, which the GOV.UK Design System's validation pattern (https://design-system.service.gov.uk/patterns/validation/) warns causes problems, especially for people who type slowly. On submit, show a summary of the errors at the top of the form with a link to each field, move keyboard focus to that summary, and show each error next to its field too (GOV.UK error summary, https://design-system.service.gov.uk/components/error-summary/). Depart from this default only for a reason written in the spec, such as a character count shown while typing, or research showing that earlier checking helps.

These are design guidance from a public-sector design system, not WCAG requirements; WCAG requires only that detected errors are identified and described in text (3.3.1).

## Checks

| Check | Why | Rule |
|---|---|---|
| Every field has a visible label or instruction that stays while typing; a placeholder is never the only label | A label that vanishes once typing starts makes people forget what the field asks | ACT-015 |
| Every label is tied to its field in code (label element, or aria-labelledby), and each set of radio buttons or related check boxes has a group label (fieldset and legend) | Screen readers read the field's name from that tie, not from text that merely sits nearby | ACT-013 |
| Every field about the person filling in the form has the autocomplete token for its purpose, from WCAG 2.2 section 7, and no token is invented | Browsers and assistive tools fill and label such fields only when the token is right | ACT-016, ACT-017 |
| Every check has an error that names the field and says in text what is wrong; colour or an icon is never the only sign | People who cannot see the colour, or use a screen reader, otherwise cannot find the error | ACT-018 |
| After a failed submit, everything the person entered is still there | Clearing the form makes people retype everything, and some give up | ACT-031 |
| Changing a field's value never submits the form, moves focus or opens a page, unless text before the field says it will | Unexpected changes disorient keyboard and screen reader users | ACT-024 |
| A form that commits money, a legal agreement, or changes or deletes stored data offers review before the final step, a check with a chance to correct, or a way to reverse it | A mistake there is costly and may not be undoable | ACT-019 |
| Information already given in the same flow is pre-filled or offered, unless re-entry is needed for security | Asking again adds effort and errors | ACT-020 |
| Password, username and one-time-code fields allow paste and password managers; no sign-in step requires remembering or transcribing without an alternative | Blocking paste locks out people who rely on a password manager | ACT-021, ACT-022 |
| Submitting shows that it is in progress, and the submit control cannot send twice | People who see nothing happen submit again | ACT-030 |
| Status after submit (saved, errors found) reaches screen reader users: either focus moves to it, or it is written into a status or alert region | Otherwise screen reader users do not learn the outcome | ACT-025 |
| Every control, including the submit button, is at least 24 by 24 CSS pixels or spaced as WCAG 2.5.8 allows | Small, crowded targets are hard to hit | ACT-009 |
