# Shared files

The files every caliper skill reads and writes in the user's project. They are plain Markdown and JSON in a visible folder, meant to be read and edited by people, and git is their history.

## Where they live

The design folder is `design/` at the project root. If the project already uses `design/` for something else, `design-setup` asks for another folder and records it in `caliper.json` at the project root:

```json
{ "designDir": "docs/product-design" }
```

`caliper.json` holds only this one field. Every skill and script looks for it first and falls back to `design/`. The path is relative to the project root and must stay inside the project.

## The files

| File | Holds | Written by | Approval needed |
|---|---|---|---|
| `product.md` | The product, its audience, key tasks, platforms and constraints | `product-context` | Yes |
| `principles.md` | Design principles, in the order they win conflicts | `design-principles` | Yes |
| `voice.md` | Voice, tone and word list | `voice-and-tone` | Yes |
| `decisions.md` | Dated design decisions, with reason and alternatives | Any skill, by appending | No; append only |
| `exceptions.md` | Rules the owner accepts as failing, with reason and expiry | Proposed by a gate | Yes |
| `research/` | Findings files, `<YYYY-MM-DD>-<topic>.md`, each finding tied to verbatim quotes | `research-synthesis` | Yes; never overwritten, a later synthesis adds a new file |
| `structure/map.md` | The site or app map and navigation model | `information-architecture` | Yes |
| `structure/flows/` | One flow per task, `<task>.md` | `user-flows` | Yes |
| `interface/layouts/` | One layout spec per screen, `<screen>.md` | `visual-layout` | Yes |
| `interface/components/` | One component spec per component, `<component>.md` | `component-spec` | Yes |
| `interaction/states/` | One state spec per screen or component | `state-design` | Yes |
| `interaction/forms/` | One form spec per form, `<form>.md` | `form-design` | Yes |
| `interaction/keyboard/` | One keyboard and focus spec per component or flow | `keyboard-and-focus` | Yes |
| `inventory/` | Tokens and components found in the code | `scripts/inventory.mjs` only | No; never hand-edited |
| `audits/<gate>/` | Saved audits, one JSON and one Markdown report each, plus screenshots | Gates only, through `scripts/audit.mjs` | No; never hand-edited |

The files under `structure/`, `interface/` and `interaction/` are the specs on file: what was decided for a page, a flow or a component before it was built. `release-audit` checks the built page against every spec on file for it (rule DEL-008), and `build-ui` reads them before changing the code they cover. Findings in `research/` are evidence for `product.md`, not specs.

If the project already keeps this information elsewhere, such as a `DESIGN.md` or a tokens file, the shared file points to it ("Colours and spacing: see `src/styles/tokens.css`") and does not copy it, so there is one source.

## Approval rule

Changes to `product.md`, `principles.md`, `voice.md` and `exceptions.md` are shown to the user as a proposal, and written only after the user says yes. Show the change as the exact text to add or replace. These files set the rules every later skill follows, so a silent change would change all later work.

The findings in `research/` and the specs under `structure/`, `interface/` and `interaction/` follow the same rule: the owner skill shows the exact text and writes it only after the user says yes. Later skills and gates treat them as decided, so they should hold only what the user has agreed to.

`decisions.md` is append-only: add a new entry at the end, never edit or delete an earlier one. The inventory and audits are produced by scripts, so the code and the checks stay their source.

## Intent rule

Every skill reads the three Intent files (`product.md`, `principles.md`, `voice.md`) before it produces anything, and records which version it read. A version is the file's git blob hash (what `git hash-object <file>` prints) and the date it last changed; gates record this through `scripts/audit.mjs`, and other skills write it in their output, for example "Intent read: product.md 3f2a9c1 (2026-11-30)".

If the files are missing the skill still works, marks its output "no intent on file", and gates report that in the coverage line. Refusing to work without Intent would block quick tasks; reading it as optional without saying so would hide that a design was made without knowing the audience.

A file created by `design-setup` from a template starts with the line `<!-- caliper:unfilled -->`. Until the skill that owns it removes that line while filling it in, it counts as missing.

## exceptions.md format

One Markdown table with exactly these five columns, in this order. Text outside the table is ignored, so the file can explain itself.

```markdown
| Rule | Scope | Reason | Approved by | Expires |
|---|---|---|---|---|
| INF-002 | http://localhost:3000/map | The map view needs two-dimensional scrolling | Head of product | 2027-03-31 |
```

- **Rule**: one rule id. Veto rules cannot be excepted; such a row is rejected and reported.
- **Scope**: the audit target it covers, as the audit records it: a URL, or a path relative to the project root. `*` matches any run of characters, so `http://localhost:3000/admin/*` covers every admin page and `*` alone covers every target.
- **Reason**: why the failure is accepted for now.
- **Approved by**: the person who said yes.
- **Expires**: a date written `YYYY-MM-DD`. From the day after, the exception no longer applies.

A `|` inside a cell is written `\|`.

## decisions.md format

Newest at the end. Each entry:

```markdown
## 2026-12-06: Use one accent colour for every primary action

- Decided by: Head of product, proposed by design-tokens
- Reason: Two accent colours made it unclear which button mattered most.
- Alternatives rejected: a second accent for destructive actions (red is used instead).
- Intent read: product.md 3f2a9c1 (2026-11-30), principles.md 8b04d2e (2026-11-30), voice.md missing
```
