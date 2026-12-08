---
name: design-tokens
description: "Use when someone asks to create, clean up or extend design tokens, a colour palette, a type scale or a spacing scale, wants hard-coded colours and sizes turned into a system, or asks for dark mode or theming foundations; produces a proposed token set built from what the code already uses, written to the project's token file only after the user says yes. Not for replacing the values in code, which belongs to the Engineering discipline (not built yet)."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Proposes a token set: named values for colour, type, space and other visual properties, built from what the code already uses and from the design principles. Tokens give each value one source, so a change or a theme reaches everything that uses it. This skill proposes and writes the token file after a yes; it never rewrites the code that uses the values, because that change touches many files and belongs to the Engineering discipline (not built yet).

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the project's existing token files and style files.
- **Writes:** only after the user says yes to the exact text: the project's token file (the existing one extended, or a new one in the format the project already uses); one entry appended to `decisions.md`. No other code.
- **Done when:** the user has approved and the token file is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `design-audit` to evaluate the result; replacing literals with the tokens belongs to the Engineering discipline (not built yet).

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. Find the values already in use: search the project's style files for colour, spacing, type and radius literals, each with file and line.
3. Find the existing token system (CSS custom properties, Sass or Less variables, a Tailwind theme, a design-tokens JSON file). New tokens go into that system and file. If there are two, ask which one is the source before going on; never add a third.
4. Ask which categories are in scope if the request does not say: colour, spacing, type, radius, others.
5. Build the proposal per category as `references/token-proposal.md` describes: start from values already in use, merge near-duplicates, name each token by its role, and list for each the literals it would replace with their counts.
6. Check every text and background pair, and every boundary against its surface, by computing contrast ratios as the reference shows; a pair below its required ratio is changed or listed as an open question.
7. Show the proposal: a table per category and the exact text to add to the token file. Ask for a yes. Change nothing before it.
8. On yes, write the token file and append the decision to `decisions.md`. Report the path and the number of literals the tokens can now replace. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/design-tokens/references/token-proposal.md`: at steps 5 and 6; how to build, name and check the set.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
