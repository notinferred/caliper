# Shared files

The files every caliper skill reads and writes in the user's project. They are plain Markdown and JSON in a visible folder, meant to be read and edited by people, and git is their history.

## Where they live

The design folder is `design/` at the project root. If the project already uses `design/` for something else, `setup` asks for another folder and records it in `caliper.json` at the project root:

```json
{ "designDir": "docs/product-design" }
```

`caliper.json` is caliper's settings file in a user's project, and it holds only this one field. Every skill and script looks for it first and falls back to `design/`. The path is relative to the project root and must stay inside the project.

## The files

| File | Holds | Written by | Approval needed |
|---|---|---|---|
| `product.md` | The product, its audience, key tasks, platforms and constraints | The owner, by hand, until caliper has a Product discipline | Yes |
| `principles.md` | Design principles, in the order they win conflicts | `design-principles` | Yes |
| `voice.md` | Voice, tone and word list | `voice-and-tone` | Yes |
| `decisions.md` | Dated design decisions, with reason and alternatives | Any skill, by appending | No; append only |
| `research/` | Findings files, `<YYYY-MM-DD>-<topic>.md`, each finding tied to verbatim quotes | `research-synthesis` | Yes; never overwritten, a later synthesis adds a new file |
| `structure/map.md` | The site or app map and navigation model | `information-architecture` | Yes |
| `structure/flows/` | One flow per task, `<task>.md` | `user-flows` | Yes |
| `interface/layouts/` | One layout spec per screen, `<screen>.md` | `visual-layout` | Yes |
| `interface/components/` | One component spec per component, `<component>.md` | `component-spec` | Yes |
| `interaction/states/` | One state spec per screen or component | `state-design` | Yes |
| `interaction/forms/` | One form spec per form, `<form>.md` | `form-design` | Yes |
| `interaction/keyboard/` | One keyboard and focus spec per component or flow | `keyboard-and-focus` | Yes |

The files under `structure/`, `interface/` and `interaction/` are the specs on file: what was decided for a page, a flow or a component before it was built. Findings in `research/` are evidence for `product.md`, not specs.

If the project already keeps this information elsewhere, such as a `DESIGN.md` or a tokens file, the shared file points to it ("Colours and spacing: see `src/styles/tokens.css`") and does not copy it, so there is one source.

## Approval rule

Changes to `product.md`, `principles.md` and `voice.md` are shown to the user as a proposal, and written only after the user says yes. Show the change as the exact text to add or replace. These files set the rules every later skill follows, so a silent change would change all later work.

The findings in `research/` and the specs under `structure/`, `interface/` and `interaction/` follow the same rule: the owner skill shows the exact text and writes it only after the user says yes. Later skills treat them as decided, so they should hold only what the user has agreed to.

`decisions.md` is append-only: add a new entry at the end, never edit or delete an earlier one.

## Intent rule

Every skill reads the three Intent files (`product.md`, `principles.md`, `voice.md`) before it produces anything, and records which version it read. A version is the file's git blob hash (what `git hash-object <file>` prints) and the date it last changed; skills write it in their output, for example "Intent read: product.md 3f2a9c1 (2026-11-30)".

If the files are missing the skill still works and marks its output "no intent on file". Refusing to work without Intent would block quick tasks; reading it as optional without saying so would hide that a design was made without knowing the audience.

A file created by `setup` from a template starts with the line `<!-- caliper:unfilled -->`. Until the skill that owns it removes that line while filling it in, it counts as missing.

## decisions.md format

Newest at the end. Each entry:

```markdown
## 2026-12-06: Use one accent colour for every primary action

- Decided by: Head of product, proposed by design-tokens
- Reason: Two accent colours made it unclear which button mattered most.
- Alternatives rejected: a second accent for destructive actions (red is used instead).
- Intent read: product.md 3f2a9c1 (2026-11-30), principles.md 8b04d2e (2026-11-30), voice.md missing
```
