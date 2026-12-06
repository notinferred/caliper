---
name: design-tokens
description: "Use when someone asks to create, clean up or extend design tokens, a colour palette, a type scale or a spacing scale, wants hard-coded colours and sizes turned into a system, or asks for dark mode or theming foundations; produces a proposed token set built from what the code already uses, written to the project's token file only after the user says yes. Not for finding out what the code uses today, use design-inventory; not for replacing the values in code, use build-ui."
---

Proposes a token set: named values for colour, type, space and other visual properties, built from what the code already uses and from the design principles. Tokens give each value one source, so a change or a theme reaches everything that uses it. This skill proposes and writes the token file after a yes; it never rewrites the code that uses the values, because that change touches many files and belongs to `build-ui`.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder (`design/`, or the one `caliper.json` names); `<design folder>/inventory/`; the project's existing token files.
- **Writes:** only after the user says yes to the exact text: the project's token file (the existing one extended, or a new one in the format the project already uses); one entry appended to `decisions.md`. No other code.
- **Done when:** the user has approved and the token file is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `build-ui` to replace literals with the tokens; `interface-audit` to confirm.

## Steps

1. Read the three Intent files and note their versions as `shared-files.md` describes, or "no intent on file".
2. Make sure the inventory is current: if `<design folder>/inventory/inventory.json` is missing, or the user has changed styles since it was made, run `node "${CLAUDE_PLUGIN_ROOT}/scripts/inventory.mjs" --source "<project root>"`.
3. Find the existing token system (CSS custom properties, Sass or Less variables, a Tailwind theme, a design-tokens JSON file). New tokens go into that system and file. If there are two, ask which one is the source before going on; never add a third.
4. Ask which categories are in scope if the request does not say: colour, spacing, type, radius, others.
5. Build the proposal per category as `references/token-proposal.md` describes: start from values already in use, merge near-duplicates, name each token by its role, and list for each the literals it would replace with their counts.
6. Check every text and background pair, and every boundary against its surface, by computing contrast ratios as the reference shows; a pair below its required ratio is changed or listed as an open question.
7. Show the proposal: a table per category and the exact text to add to the token file. Ask for a yes. Change nothing before it.
8. On yes, write the token file and append the decision to `decisions.md`, with the Intent versions read. Report the path and the number of literals that `build-ui` can now replace, and suggest it. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/skills/design-tokens/references/token-proposal.md`: at steps 5 and 6; how to build, name and check the set.
- `${CLAUDE_PLUGIN_ROOT}/skills/design-inventory/references/reading-the-inventory.md`: at step 5, for the fields of the inventory.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
