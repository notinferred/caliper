---
name: visual-layout
description: "Use when someone asks how to lay out a screen or page, what should stand out on it, how to arrange or space its sections, or says a screen feels cluttered, unbalanced or unclear about what to do first; produces a layout spec for one screen (order of importance, groups, grid at narrow and wide widths, spacing in tokens) in caliper/design/layouts, written after the user says yes. Not for the sections and navigation of the whole product, use information-architecture; not for one component's parts and states, use component-spec."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Decides how one screen looks at rest: what matters most and how that shows, which items belong together, how the screen divides at narrow and wide widths, and the spacing between everything, in the project's tokens. A written layout lets the screen be built and checked against stated intentions instead of taste, and settles hierarchy before code makes it expensive to change.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the token file; the screen's outline, wireframe or existing code; its flow in `caliper/design/flows/` if one exists.
- **Writes:** `caliper/design/layouts/<screen>.md`, only after the user says yes to the exact text; one entry appended to `decisions.md`. Code changes are left to the Engineering discipline (not built yet).
- **Done when:** the user has approved and the spec is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `design-audit` to evaluate it.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. Name the screen, who uses it and the one task it exists for, from the product brief or its flow. If neither says, ask one question: what must a person be able to do here?
3. List every item the screen shows. Rank them by importance to that task; the main heading and the primary action come first. Each group of actions has exactly one primary action.
4. Group related items: each label with its field, each card's content, each heading with its section. Write which items form each group.
5. Read the spacing, type and colour tokens from the token file. Express every size and gap as a token; if a needed value has none, list it as an open question for `design-tokens` rather than inventing one.
6. Lay out the screen at 320 CSS pixels wide and at the widest width the product supports: the order of regions, the columns, and what moves or wraps between the two. Use the same content at both widths and in both orientations.
7. Write the spec in the format in `references/layout-spec.md` and check it against the checks there; fix what fails.
8. Show the spec and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path; building it belongs to the Engineering discipline (not built yet). Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/visual-layout/references/layout-spec.md`: at step 7; the spec format and the checks, with the rule each one anticipates.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
