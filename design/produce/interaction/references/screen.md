# Interaction: screens

Load with `interaction.md` when the interface has screens, web or app.

- **A step is a screen, or a change within one** such as a dialog opening.
- **Where the person continues after an event is usually where keyboard focus goes**, and it is part of what happens, so it is decided here. Common defaults, each with its reason:
  - a dialog that opens takes focus inside it, and returns it to what opened it when it closes, so the person is not dropped at the top of the page (WAI-ARIA Authoring Practices, Dialog (Modal) pattern);
  - a menu or popup that closes returns focus to the control that opened it (the pattern for that widget);
  - after a submit with errors, focus goes to a summary of the errors at the top, each linked to its field (GOV.UK Design System, error summary);
  - after a deletion, the next item, or the list's heading if none remain; after a new step loads, its heading (this library's conventions; no standard states them);
  - content that updates in place leaves focus where it is, and the change is announced (how it is announced is `presentation-and-operation`'s).
- **Nothing moves the person on merely because they arrived somewhere.** WCAG 2.2 3.2.1 On Focus states this for the web.

Sources: WCAG 2.2 success criterion 3.2.1, opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (title, level and opening sentence). WAI-ARIA Authoring Practices (https://www.w3.org/WAI/ARIA/apg/patterns/) and GOV.UK Design System error summary (https://design-system.service.gov.uk/components/error-summary/): not reopened; carried over from the skill this one replaced.
