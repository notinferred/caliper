---
name: setup
description: "Use when starting with caliper in a project, or when asked to set up caliper's records or the caliper folder; produces the caliper/ folder of shared records and pointers to design sources the project already has. Not for writing the product brief itself, which the owner fills in by hand until the Product discipline exists; not for writing the project's design principles, use project-principles."
---

Creates `caliper/`, the folder of shared records that every other caliper skill reads and writes, once per project. It asks before creating anything, never overwrites a file, and points to design files the project already has instead of copying them, so each fact keeps one source.

## Contract

- **Reads:** the project's top-level files and folders; the templates in `${CLAUDE_PLUGIN_ROOT}/protocol/templates/`.
- **Writes:** after the user says yes, the files under `caliper/` that are missing.
- **Done when:** `caliper/` holds every file that has a template, and existing design sources are listed in `caliper/product/brief.md`.
- **Next skill:** none; the owner fills in the brief, and the context of use, by hand.

## Steps

1. Take the current working folder as the project root unless the user named another.
2. If `caliper/` exists there, look inside. If it holds caliper's records (any file or folder that `shared-files.md` lists), plan to add only what is missing. If it holds anything else, it belongs to something else: say so and stop, because caliper keeps its records only in `caliper/`.
3. Look for design sources the project already has, without opening large files: a `DESIGN.md` or style guide, token files (`tokens.json`, `*.tokens.json`, `tokens.css`, `_variables.scss`), a Tailwind config or a CSS `@theme` block, and a Storybook folder.
4. Show the plan in one short list: each file to create, each file already present (left untouched), and the existing sources to point to. Ask for a yes. Change nothing before it.
5. On yes, create the missing files yourself. For each file under `${CLAUDE_PLUGIN_ROOT}/protocol/templates/`, sub-folders included, look at the same relative path inside `caliper/`: if nothing is there, copy the template to it; if a file is there, leave it exactly as it is. Then list the existing sources under "Existing design sources" in the brief, as links with one line each on what they hold.
6. Report what was created, what was left untouched and what was pointed to. Say that the owner fills in the brief and the context of use by hand next. Do not commit; the user decides when.

## References

- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at step 2, for the list of shared records; and when the user asks what one is for.
