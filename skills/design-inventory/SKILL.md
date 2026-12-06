---
name: design-inventory
description: "Use when someone asks what colours, font sizes, spacing values or components the code already uses, wants an audit of hard-coded values or design drift before changing the visual design, or asks whether the code follows its design tokens; produces the generated inventory in design/inventory and a short summary of what the code actually uses. Not for deciding what the tokens should be, use design-tokens; not for a verdict on whether a page uses the tokens, use interface-audit."
---

Finds out what the code actually uses for its visual design: the tokens (named values for colour, type, space and so on) it defines, the literal values written around them, and its component files. A script scans the source, so the inventory reflects the code and not anyone's memory of it; you summarise it so that later decisions start from what exists.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder (`design/`, or the one `caliper.json` names); the project source.
- **Writes:** `<design folder>/inventory/inventory.json` and `README.md`, only through the inventory script, and never by hand. No approval is needed: the files are generated from the code. Nothing else.
- **Done when:** the inventory is written and the user has the summary, including what the scan cannot see.
- **Next skill:** `design-tokens` when values need a system; `component-spec` when a component is inconsistent.

## Steps

1. Take the current working folder as the project root unless the user named another. Read the three Intent files and note their versions as `shared-files.md` describes, or "no intent on file".
2. Run the script. Exit 0 means written; exit 2 means it could not run, and its message says why:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/inventory.mjs" --source "<project root>"`
3. Read the generated `README.md`, then the parts of `inventory.json` you need for the summary, as `references/reading-the-inventory.md` describes.
4. Write the summary, in this order: where the tokens are defined and in which format; how many colour and spacing literals sit outside them, and the most used; literals that repeat a token's exact value (the clearest drift, each with file and line); values that differ only slightly from each other or from a token; the component files and any that look like copies of each other.
5. Say what the scan cannot see: values set in JavaScript or TypeScript files, values computed at run time, and styles from third-party packages.
6. Report the summary with the path of the inventory and the Intent versions read. Suggest the next skill. Do not edit code or the inventory; the inventory changes only when the script runs again.

## References

- `${CLAUDE_PLUGIN_ROOT}/skills/design-inventory/references/reading-the-inventory.md`: at steps 3 and 4; the fields of `inventory.json` and how to find drift in them.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: at step 1, for versions and the design folder.
