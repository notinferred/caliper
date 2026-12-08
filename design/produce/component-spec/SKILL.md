---
name: component-spec
description: "Use when someone asks to specify, document or standardise a UI component such as a button, card, modal, tab set or input, says several versions of a component have drifted apart, or wants a component designed before it is built; produces a spec of the component's parts, variants, states, semantics and token values in caliper/design/components, written after the user says yes. Not for the layout of a whole screen, use visual-layout; not for how its states behave over time, use state-design."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Specifies one component: its parts, the variants it needs and why, how each state looks, which element or pattern gives it its meaning to assistive technology, and the token behind every value. One spec ends drift between copies of a component and lets it be built once and checked against stated intentions.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the token file; the component's code and the places it is used.
- **Writes:** `caliper/design/components/<component>.md`, only after the user says yes to the exact text; one entry appended to `decisions.md`. Code changes are left to the Engineering discipline (not built yet).
- **Done when:** the user has approved and the spec is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `state-design` or `keyboard-and-focus` when its behaviour needs designing.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. Find the component: its file, any copies with similar names, and where each is used (search the source for its name). If none exists, ask what it is for and where it will be used.
3. List how it is used today: the variants and options found, and the differences between copies, each with file and line.
4. Write the anatomy: each named part, whether it is required, and what it holds.
5. Keep only the variants that current uses or a stated need require, each with the purpose that separates it from the others. Merge variants that differ only in a value; list each merge.
6. Describe how each state looks at rest: default, hover, focus, pressed, selected, disabled, loading, error, as they apply. How states change over time belongs to `state-design`.
7. Name the native HTML element it is built on; if no native element fits, the WAI-ARIA Authoring Practices pattern it follows, and where its accessible name comes from.
8. Write the spec in the format in `references/component-spec-format.md` and check it against the checks there; fix what fails.
9. Show the spec and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path; building it belongs to the Engineering discipline (not built yet). Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/component-spec/references/component-spec-format.md`: at step 8; the format and the checks, with the rule each one anticipates.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 9, for versions, the approval rule and the `decisions.md` format.
