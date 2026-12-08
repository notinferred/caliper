# Shared records

The records every caliper skill reads and writes in the user's project. They are plain Markdown in one visible folder, `caliper/` at the project root, meant to be read and edited by people, and git is their history. Each discipline has a subfolder, and each record has one owning discipline. `setup` creates the folder from the templates in `protocol/templates/`.

## The records

| Record | Owner | Holds | Written by today | Approval needed |
|---|---|---|---|---|
| `decisions.md` | Each entry by the discipline that made the decision | Dated decisions, with reason and alternatives | Any skill, by appending | No; append only |
| `product/brief.md` | Product | The product brief: what the product is, which groups it is for and which of their needs come first, key tasks, constraints | The owner, by hand, until caliper has a Product discipline | Yes |
| `design/context-of-use.md` | Design | Users, tasks, equipment, environment and range of abilities, each marked observed or assumed. The principle Fit is judged on it | The owner, by hand, until a Design skill writes it | Yes |
| `design/tasks.md` | Design | The tasks the interface must support, each with what counts as success and its conditions. The principle Achievable is judged on it | The owner, by hand, until the specify phase has a skill | Yes |
| `design/evaluations/` | Design | One file per trial with people, `<YYYY-MM-DD>-<topic>.md`. The principle Evidenced is judged on them | The owner, by hand, until a Design skill writes them | Yes; never rewritten, a later trial adds a new file |
| `design/research/` | Design (placement open) | Findings files, `<YYYY-MM-DD>-<topic>.md`, each finding tied to verbatim quotes | `research-synthesis` | Yes; never overwritten, a later synthesis adds a new file |
| `design/principles.md` | Design (placement open) | The project's design principles, in the order they win conflicts | `design-principles` | Yes |
| `design/voice.md` | Design (placement open) | Voice, tone and word list | `voice-and-tone` | Yes |
| `design/map.md` | Design | The map of the product's sections and its navigation | `information-architecture` | Yes |
| `design/flows/` | Design | One flow per task, `<task>.md` | `user-flows` | Yes |
| `design/layouts/` | Design | One layout spec per screen, `<screen>.md` | `visual-layout` | Yes |
| `design/components/` | Design | One component spec per component, `<component>.md` | `component-spec` | Yes |
| `design/states/` | Design | One state spec per screen or component | `state-design` | Yes |
| `design/forms/` | Design | One form spec per form, `<form>.md` | `form-design` | Yes |
| `design/keyboard/` | Design | One keyboard and focus spec per component or flow | `keyboard-and-focus` | Yes |

`setup` creates the files with templates. The spec folders (`map.md` to `keyboard/`) are created by the skill that first writes to them. Placements marked open are questions for the owner (ROADMAP.md, group 4).

If the project already keeps this information elsewhere, such as a `DESIGN.md` or a tokens file, the record points to it ("Colours and spacing: see `src/styles/tokens.css`") and does not copy it, so there is one source.

## Read first

Every skill reads the product brief before it produces anything, and then the records its Reads line names. A skill does not re-decide what a record it reads has decided: the brief's choice of users and priorities holds for Design, and Design's context of use holds for its later phases.

If the brief or a named record is missing, the skill still works and says in its output which ones it worked without. Refusing to work without them would block quick tasks; working without them silently would hide that a design was made without knowing who it is for.

A file created by `setup` from a template starts with the line `<!-- caliper:unfilled -->`. Until whoever fills it in removes that line, it counts as missing.

## Approval rule

A change to any record except `decisions.md` is shown to the user as the exact text to add or replace, and written only after the user says yes. Later work treats the records as decided, so they should hold only what the user has agreed to. A silent change to the brief, the principles or the voice would change all later work.

`decisions.md` is append-only: add a new entry at the end, never edit or delete an earlier one.

## decisions.md format

Newest at the end. Each entry:

```markdown
## 2026-12-06: Use one accent colour for every primary action

- Discipline: Design
- Decided by: Head of product, proposed by design-tokens
- Reason: Two accent colours made it unclear which button mattered most.
- Alternatives rejected: a second accent for destructive actions (red is used instead).
```
