# Shared records

The records every caliper skill reads and writes in the user's project. They are plain Markdown in one visible folder, `caliper/` at the project root, meant to be read and edited by people, and git is their history. Each discipline has a subfolder, and each record has one owning discipline. `setup` creates the folder from the templates in `protocol/templates/`.

## The records

| Record | Owner | Holds | Written by today | Approval needed |
|---|---|---|---|---|
| `decisions.md` | Each entry by the discipline that made the decision | Dated decisions, with reason and alternatives | Any skill, by appending | No; append only |
| `product/brief.md` | Product | The product brief: what the product is, which groups it is for and which of their needs come first, key tasks, constraints | The owner, by hand, until caliper has a Product discipline | Yes |
| `design/context-of-use.md` | Design | Users, their tasks as done today, equipment, environment and range of abilities, each marked observed or assumed, with the sources it rests on. The principle Fit is judged on it | `context-of-use` | Yes |
| `design/research/` | Design | Findings files, `<YYYY-MM-DD>-<topic>.md`, each finding tied to verbatim quotes; the evidence the context of use links to | `context-of-use` | Yes; never overwritten, a later synthesis adds a new file |
| `design/tasks.md` | Design | The tasks the interface must support, each with what counts as done, what it needs, its conditions, recovery after a mistake and, where needed, an acceptance target. The principle Achievable is judged on it | `task-requirements` | Yes |
| `design/guidance.md` | Design | The standards and conformance level the design meets, the conventions it keeps, the project's priorities in the order they win, and voice and tone | `design-guidance` | Yes |
| `design/interface.md` | Design | The design solution: product-wide Structure, Vocabulary, Values and Elements, then one section per task with its interaction, words, and presentation and operation. The principle Clear is judged against it | `interface-structure`, `interaction`, `wording`, `presentation-and-operation`, each its own parts | Yes |
| `design/evaluations/` | Design | One file per trial with people, `<YYYY-MM-DD>-<topic>.md`. The principle Evidenced is judged on them | `user-evaluation` | Yes; what was observed is never rewritten, outcomes are appended, and a later trial adds a new file |

**Order and ownership of `design/interface.md`.** The four produce skills follow the taxonomy's dependency order, structure, interaction, wording, then presentation and operation (`design/TAXONOMY.md`, section 3), but any may run first. Whichever skill first writes for a task creates its `## Task:` section with the task's name as `tasks.md` gives it, in `tasks.md`'s order, and each skill writes only its own sections and sub-sections, so no skill overwrites another's decisions.

`setup` creates the files with templates.

If the project already keeps this information elsewhere, such as a style guide or a tokens file, the record that owns it points to it under its "Existing sources" or "Sources" section ("Colours and spacing: see `src/styles/tokens.css`") and does not copy it, so there is one source. Design skills write only to `caliper/`; applying their decisions to the project's code, token files or string files is Engineering's.

## Read first

Every skill reads the product brief before it produces anything, and then the records its Reads line names. A skill does not re-decide what a record it reads has decided: the brief's choice of users and priorities holds for Design, and Design's context of use holds for its later phases.

If the brief or a named record is missing, the skill still works and says in its output which ones it worked without. Refusing to work without them would block quick tasks; working without them silently would hide that a design was made without knowing who it is for.

A file created by `setup` from a template starts with the line `<!-- caliper:unfilled -->`. Until whoever fills it in removes that line, it counts as missing.

## Approval rule

A change to any record except `decisions.md` is shown to the user as the exact text to add or replace, and written only after the user says yes. Later work treats the records as decided, so they should hold only what the user has agreed to. A silent change to the brief, the guidance or the interface specification would change all later work.

`decisions.md` is append-only: add a new entry at the end, never edit or delete an earlier one.

## decisions.md format

Newest at the end. Each entry:

```markdown
## 2026-12-06: Use one accent colour for every primary action

- Discipline: Design
- Decided by: Head of product, proposed by presentation-and-operation
- Reason: Two accent colours made it unclear which button mattered most.
- Alternatives rejected: a second accent for destructive actions (red is used instead).
```
