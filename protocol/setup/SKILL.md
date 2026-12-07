---
name: setup
description: "Use when starting with caliper in a project, or when asked to set up design files or a design folder; produces the design folder of shared files and pointers to design sources the project already has. Not for writing the product brief itself, which the owner fills in by hand until the Product discipline exists; not for writing design principles, use design-principles."
---

Creates the shared design folder that every other caliper skill reads and writes, once per project. It asks before creating anything, never overwrites a file, and points to design files the project already has instead of copying them, so each fact keeps one source.

## Contract

- **Reads:** the project's top-level files and folders; `caliper.json` if present; the templates in `${CLAUDE_PLUGIN_ROOT}/protocol/templates/`.
- **Writes:** after the user says yes, the design folder (`design/` or the folder they choose) with only the files that are missing; `caliper.json` only when the folder is not `design/`.
- **Done when:** the design folder holds every shared file and folder that `shared-files.md` lists, and existing design sources are listed in `product.md`.
- **Next skill:** none; the owner fills in `product.md` by hand.

## Steps

1. Take the current working folder as the project root unless the user named another. If `caliper.json` exists there, the design folder is the one it names; otherwise it is `design/`.
2. If that folder exists, look inside. If it holds caliper files (any file or folder that `shared-files.md` lists), it is caliper's: plan to add only what is missing. If it holds anything else, it belongs to something else: ask the user for another folder name, suggesting `docs/design`, and plan to record it in `caliper.json` as `{ "designDir": "<folder>" }`.
3. Look for design sources the project already has, without opening large files: a `DESIGN.md` or style guide, token files (`tokens.json`, `*.tokens.json`, `tokens.css`, `_variables.scss`), a Tailwind config or a CSS `@theme` block, and a Storybook folder.
4. Show the plan in one short list: the folder, each file to create, each file already present (left untouched), the existing sources to point to, and `caliper.json` if needed. Ask for a yes. Change nothing before it.
5. On yes, create the missing files yourself. For each file under `${CLAUDE_PLUGIN_ROOT}/protocol/templates/`, sub-folders included, look at the same relative path inside the design folder: if nothing is there, copy the template to it; if a file is there, leave it exactly as it is. When the design folder is not `design/` and the project has no `caliper.json`, write one at the project root holding `{ "designDir": "<folder>" }`. Then list the existing sources under "Existing design sources" in `product.md`, as links with one line each on what they hold.
6. Report what was created, what was left untouched and what was pointed to. Say that the owner fills in `product.md` by hand next. Do not commit; the user decides when.

## References

- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at step 2, for the list of shared files; and when the user asks what one is for or how `caliper.json` works.
