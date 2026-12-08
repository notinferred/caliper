---
name: keyboard-and-focus
description: "Use when someone asks how a menu, dialog, tab set, combobox, carousel or other custom widget should work from the keyboard, where focus should go when something opens, closes, is deleted or submitted, what the tab order should be, whether to add keyboard shortcuts, or says keyboard users get stuck or lose their place; produces a keyboard and focus spec (tab order, where focus moves on each event, key bindings per widget with their WAI-ARIA Authoring Practices pattern, and visible focus) in caliper/design/keyboard, written after the user says yes. Not for checking a built page, use design-audit; not for a component's look and parts, use component-spec."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Decides how a component or flow works without a mouse: the order Tab follows, where focus goes when content opens, closes, changes or disappears, which keys do what inside each widget, and how focus is seen. Keyboard users, screen reader users and many switch and voice users depend on these decisions; leaving them to the build produces traps, lost focus and controls only a mouse can reach.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the component's or flow's code, design or description; its component spec and flow in `caliper/design/` if they exist.
- **Writes:** `caliper/design/keyboard/<component-or-flow>.md`, only after the user says yes to the exact text; one entry appended to `decisions.md`. Code changes are left to the Engineering discipline (not built yet).
- **Done when:** the user has approved and the spec is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `design-audit` to evaluate it.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. List every interactive part. For each, prefer a native HTML element (link, button, input, select, details, dialog) whose keyboard behaviour the browser provides; write why wherever a custom widget is needed instead.
3. For each custom widget, name its pattern in the WAI-ARIA Authoring Practices Guide (https://www.w3.org/WAI/ARIA/apg/patterns/) and link to it; record the keys it uses and any departure, with the reason. Do not copy the pattern's text into the spec.
4. Write the tab order: the Tab stops in sequence, which groups take one stop and move inside with arrow keys, and anything deliberately left out of the order with the reason.
5. For each event (open, close, submit, delete, error, content loaded, step changed), write where focus goes and why, using `references/keyboard-spec.md`.
6. List every keyboard shortcut. A shortcut on a single printable key needs a way to turn it off or remap it, or works only while its control has focus.
7. Write how focus is shown on each element, and confirm that nothing sticky or fixed covers a focused element.
8. Check the spec against the checks in the reference; fix what fails or list it as an open question.
9. Show the spec and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path; building it belongs to the Engineering discipline (not built yet). Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/keyboard-and-focus/references/keyboard-spec.md`: at steps 4 to 8; the spec format, where focus goes on common events, and the checks, with the rule each one anticipates.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 9, for versions, the approval rule and the `decisions.md` format.
