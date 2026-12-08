---
name: ux-writing
description: "Use when interface copy needs writing or rewriting, such as button labels, form labels, link text, error messages, empty states, confirmation dialogs, success messages, helper text or alt text, or when someone says the wording on a screen is confusing, inconsistent or off-voice; produces the new copy written in place in the screen's source, with a before-and-after list. Not for checking whether existing copy passes, use design-audit."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Writes or rewrites the words on one screen, in the files where they live, so the copy follows the project's `voice.md`, uses one term for each thing, and tells people what they need to act. It exists because interface copy is usually written last and piecemeal, and the result is vague buttons, blaming errors and empty screens that do not say what to do.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the screen's source and any translation files that hold its strings; the code that validates its inputs.
- **Writes:** the screen's strings, in place. Never `voice.md` directly: a new word-list entry is proposed and written only after the user says yes. May append a terminology decision to `decisions.md`.
- **Done when:** every string the user asked about is written in place, and the user has the before-and-after list, any records it worked without, and any open questions.
- **Next skill:** `design-audit` to check the screen.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output. If `voice.md` is missing, say so and write plain, neutral copy.
2. Find where the screen's strings live: in components, templates, or a translation file. If they are in a translation file, change only the source language and list the keys that now need translating; never write a translation yourself.
3. List each string to write with its kind: heading, label, button, link, instruction, helper text, error, empty state, confirmation, success, alt text.
4. Load `${CLAUDE_PLUGIN_ROOT}/design/produce/ux-writing/references/message-patterns.md` and follow the pattern for each kind you are writing.
5. Collect the facts a message needs before writing it: the validation rule behind an error (read the code), what an action changes, what a destructive action cannot undo. If a fact is not in the code, the brief or the Design records, ask; never invent a limit, a time or a consequence.
6. Write the copy. Use `voice.md`'s word list and one term for each thing on the screen. Where a control has an `aria-label`, make sure it contains the visible text.
7. Edit the strings in place. Change only copy; if a fix needs markup (a missing label element, a missing alt attribute), make the smallest change and list it.
8. Report: any records it worked without; a table of each string with its location, before and after; translation keys to update; facts you asked about; any proposed word-list entry for `voice.md`, shown as exact text and written only on a yes. Suggest `design-audit` next.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/ux-writing/references/message-patterns.md`: at step 4, for the kinds of string being written.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: for the read-first rule, the approval rule for `voice.md`, and the `decisions.md` format.
