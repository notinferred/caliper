---
name: task-requirements
description: "Use when someone asks what the interface must let people do, wants the tasks or user requirements written down before designing, asks what counts as done for a task, or the gate found Achievable could not be decided for lack of a task record; produces caliper/design/tasks.md, each task with who does it, what counts as done, what it needs, the conditions, how a person recovers after a mistake and, where the project needs one, a measurable acceptance target, written only after the user says yes. Not for choosing which users or tasks are in scope or which come first, which belongs to the Product discipline (not built yet); not for the steps a person takes through the interface, use interaction."
---

States what the interface must let people do: the tasks it must support, each with what counts as done, what the task needs, the conditions it is done under, and what a person must still be able to reach after a mistake. This is Design's term DES-S1, Task requirements (`design/TAXONOMY.md`), and the record the principle Achievable is judged on (`design/FRAMEWORK.md`). Unless the tasks and what counts as done are written down, nobody can show that any of them is achievable. It states what must be possible, never how the interface makes it possible; that is the produce phase's work.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `caliper/design/context-of-use.md`; `caliper/design/tasks.md` if present; findings in `caliper/design/research/` that those records link to; `caliper/design/guidance.md`, whose priorities settle conflicts.
- **Writes:** `caliper/design/tasks.md`, only after the user says yes to the exact text, and then one entry appended to `caliper/decisions.md` for each conflict settled. A change to the brief or the context of use is only proposed.
- **Done when:** every key task in the brief has an entry whose fields are each stated with its basis or listed as an open question, and the user has approved; or the user has declined and nothing was written.
- **Next skill:** `interface-structure` and `interaction`, to design how each task is reached and done; `user-evaluation` to try the tasks with people; `design-audit` to judge Achievable.

## Steps

1. Read the product brief and the records named under Reads, as `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md` describes; if any is missing or unfilled, say so in the output. If the context of use is missing or unfilled, carry on with every statement marked (assumed), and say that Fit does not hold until it is filled.
2. Take the tasks, and their order, from the brief's key tasks. Do not add, drop or reorder a task: which tasks are in scope and which come first is Product's decision (D40). A task that seems missing is raised as a question for the brief, not written. If the brief is missing or names no key tasks, take the tasks the user names or the context of use lists, mark each "(not in the brief)", and list them as open questions for the brief. If `tasks.md` already exists, update its entries in place; an entry whose task is no longer in the brief is kept and listed as an open question, never removed silently.
3. For each task, draw from the context of use: who does it, naming each group when several do it, and giving a group its own line under any field where its needs differ; what counts as done, as an end state the person can tell they have reached; what it needs from the person; the conditions it must work under; and the mistakes likely in those conditions, with what the person must still be able to reach after each. Mark each statement (observed), with a link to what it was drawn from, or (assumed). Add an acceptance target only where the brief or the context of use calls for a stated level (a contract, a safety case, a service standard), as the reference describes.
4. Find conflicts between requirements: two groups needing opposite things, a condition that rules out a way of reaching done, a need that makes another task slower. Settle each with the user by the brief's order of priority and the priorities in `guidance.md`. Where those do not decide it, the question is which need comes first, which is Product's: list it as an open question for the brief, not a Design decision. Never settle a conflict by dropping a task.
5. Check each entry against `references/task-requirement.md`; fix what fails, and list what cannot be known yet as an open question with what would settle it.
6. Show the exact text, the conflicts settled and the open questions, and ask for a yes. On yes, write the file, remove the `caliper:unfilled` line, and append each conflict settled to `caliper/decisions.md`. Report the path and the open questions. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/specify/task-requirements/references/task-requirement.md`: at steps 3 and 5; what each field must say, and why.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 6, for the read-first rule, the approval rule and the `decisions.md` format.
- `${CLAUDE_PLUGIN_ROOT}/design/FRAMEWORK.md`: when unsure what Achievable asks of a task.
