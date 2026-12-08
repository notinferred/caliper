---
name: form-design
description: "Use when someone asks to design or fix a form (sign-up, checkout, settings, search filters), asks what order fields should go in, when to validate, how to show errors, which fields need autocomplete, or says people abandon a form or get stuck on its errors; produces a form spec (fields in order, labels and instructions, autocomplete purposes, validation timing, error display and recovery, submission and confirmation) in caliper/design/forms, written after the user says yes. Not for the wording of labels and error messages, use ux-writing; not for the steps across several screens, use user-flows; not for changing the form's code, which belongs to the Engineering discipline (not built yet)."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Decides how one form behaves: which fields it asks for and in what order, how each is labelled and grouped, which autofill purpose it carries, when input is checked, how errors are shown and fixed, and what happens on submit. Most form failures (unlabelled fields, errors shown only in red, cleared input, blocked paste in password fields) are cheap to prevent in a spec and costly to find after launch.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the form's fields and their rules, from code, a design or the user; its flow in `caliper/design/flows/` if one exists.
- **Writes:** `caliper/design/forms/<form>.md`, only after the user says yes to the exact text; one entry appended to `decisions.md`. Code changes are left to the Engineering discipline (not built yet); wording to `ux-writing`.
- **Done when:** the user has approved and the spec is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `ux-writing` for labels, hints and error messages; `design-audit` to evaluate it.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. Name the form, its task and what submitting it commits the person to. List every field with why it is needed; for each field without a reason, propose removing it or making it optional.
3. Order the fields as people think of the information, group related ones, and give each group a label. Note fields already answered earlier in the same flow and how they are pre-filled or offered.
4. For each field, write its label, any instruction or format, whether it is required, its input type, and its autocomplete token from WCAG 2.2 section 7 when it asks about the person filling it in.
5. Decide when each check runs and how an error is shown, using the timing guidance in `references/form-spec.md`. Write what happens on submit: waiting state, success, failure, and what is kept.
6. If the form signs people in, write how password managers and paste work, and any second step, against the authentication checks.
7. Check the spec against the checks in the reference; fix what fails or list it as an open question.
8. Show the spec and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path and suggest `ux-writing`. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/form-design/references/form-spec.md`: at steps 3 to 7; the spec format, validation timing and the checks, with the rule each one anticipates.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
