---
name: design-setup
description: "Use when starting with caliper in a project, or when asked to set up design files, a design folder or the measuring tools for audits; produces the design folder of shared files, pointers to design sources the project already has, and optionally the installed measuring tools. Not for writing the product brief itself, use product-context."
---

Creates the shared design folder that every other caliper skill reads and writes, once per project. It asks before creating anything, never overwrites a file, and points to design files the project already has instead of copying them, so each fact keeps one source. It can also install the browser tools the audit gates use to measure pages.

## Contract

- **Reads:** the project's top-level files and folders; `caliper.json` if present; the templates in `${CLAUDE_PLUGIN_ROOT}/templates/design/`.
- **Writes:** after the user says yes, the design folder (`design/` or the folder they choose) with only the files that are missing; `caliper.json` only when the folder is not `design/`; the measuring tools in `${CLAUDE_PLUGIN_DATA}/tools` only if the user agrees.
- **Done when:** the design folder holds all seven shared files and folders, existing design sources are listed in `product.md`, and the user knows whether the measuring tools are installed.
- **Next skill:** `product-context`, to fill in `product.md`.

## Steps

1. Take the current working folder as the project root unless the user named another. If `caliper.json` exists there, the design folder is the one it names; otherwise it is `design/`.
2. If that folder exists, look inside. If it holds caliper files (`product.md`, `principles.md`, `voice.md`, `decisions.md`, `exceptions.md`, `inventory/` or `audits/`), it is caliper's: plan to add only what is missing. If it holds anything else, it belongs to something else: ask the user for another folder name, suggesting `docs/design`, and plan to record it in `caliper.json` as `{ "designDir": "<folder>" }`.
3. Look for design sources the project already has, without opening large files: a `DESIGN.md` or style guide, token files (`tokens.json`, `*.tokens.json`, `tokens.css`, `_variables.scss`), a Tailwind config or a CSS `@theme` block, and a Storybook folder.
4. Show the plan in one short list: the folder, each file to create, each file already present (left untouched), the existing sources to point to, and `caliper.json` if needed. Ask for a yes. Change nothing before it.
5. On yes, create the missing files. The script copies only templates that are not there yet, and writes `caliper.json` when the folder is not `design/`:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup-design.mjs" --project "<project root>" --design-dir "<design folder>"`
   Then list the existing sources under "Existing design sources" in `product.md`, as links with one line each on what they hold.
6. Offer the measuring tools. Explain that the gates use them to measure pages (contrast, reflow and similar); that they download Playwright, axe-core and a headless Chromium, about 200 MB, into caliper's data folder, using `npm` and the network; and that without them measured rules stay unknown. On yes, run:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/tools-install.mjs" --tools-dir "${CLAUDE_PLUGIN_DATA}/tools"`
   and report whether it succeeded. Exit code 2 means it could not install; pass on its message.
7. Report what was created, what was left untouched, what was pointed to, and the tool status. Suggest `product-context` next. Do not commit; the user decides when.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: load when the user asks what a file is for, who may change it, or how `caliper.json` works.
