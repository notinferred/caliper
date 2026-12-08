# The evaluation record

One file per trial in `caliper/design/evaluations/`, named `<YYYY-MM-DD>-<topic>.md` after the day of the trial. It is what the principle Evidenced is judged on: whether people can use the design has been found out by watching people from its context try its real tasks, or by a substitute whose limits are stated, and what they ran into has been fixed or recorded (`design/FRAMEWORK.md`). What was observed is never rewritten; outcomes are appended as problems are dealt with.

## Format

```markdown
# Evaluation: <topic>

- **Who tried it:** <codes, such as P1 to P5>, from <group in the context of use>; or the substitute used, and what it cannot show
- **What they tried:** <tasks, by their headings in tasks.md>, on <the version, build or prototype, with a link>
- **Conditions:** <where, with what equipment, how they were watched or what was collected>
- **Stakes and size:** <what failure would cost these people, and why this many people and tasks is enough>
- **Sources:** <the notes, transcripts or logs, with where they are kept, with no personal details in the paths>

## What happened

### <task>

- P1: reached done / did not. <What they did, where they hesitated or went wrong, and what they said, word for word in quotation marks.> (<source and place, such as "notes, line 14" or "transcript, 12:40">)

## Problems

### E1: <what happened, in one line>

- Task: <task>; <how many of how many people who tried it>
- Blocking: yes, because <which condition of FRAMEWORK.md's definition> / no

## What was done about it

<!-- Appended later, one line per outcome: "E1: fixed in <link>, <date>" or "E1: accepted by <who>, <date>: <reason>". A problem with no line here is open. -->

## Open questions

- <anything inferred rather than observed, or that the trial could not show>
```

## What each part must say, and why

- **Who tried it** names people from the context of use, by group. The design is for those people; a trial with anyone else shows less, and how much less must be said.
- **What they tried** names tasks from `tasks.md`, so each result can be read against what counts as done for that task. A trial of "the app in general" cannot show that any task is achievable.
- **Stakes and size** say why the trial is enough. The framework says how much evaluation is enough depends on what is at stake for the people who use the design, so the record must state both for the gate to judge it.
- **Conditions** say how close the trial came to the context of use: a quiet room is not a loud warehouse, and a mouse is not gloves on a touch screen. A result holds only as far as its conditions match.
- **Every observation points to its source**, and what people said is quoted word for word, so anyone can check it. An observation with no source is not evidence, by the evidence rule the gate applies.
- **No personal details.** People appear by code, and names, email addresses, phone numbers and account numbers are replaced with `[name]`, `[email]` and so on, the only change allowed inside a quote. The record is kept in the project and shared with whoever reads it.
- **Problems count people**, "3 of 5", because how many ran into something matters, and a problem one person met is still a problem.
- **Blocking uses the framework's definition**, not a new scale, so that the record and the gate's verdict agree.
- **Every problem gets an outcome, fixed or accepted, in "What was done about it"**; until then it is open. Evidenced asks that what people ran into "has been fixed or recorded"; an open problem makes the principle fail.

## Substitutes and their limits

When people from the context cannot be reached, a substitute may stand in, if its limits are written in "Who tried it". Each shows something real and leaves something out:

- **Someone close to the context but not in it**, such as a colleague new to the tool: shows where a newcomer gets lost; cannot show the context's conditions or abilities.
- **Records of real use**: support tickets, forms sent back, error logs, analytics. They show what went wrong in the real context; they cannot show why, or what people did not report.
- **A trial in the real context with fewer people than the stakes call for**: shows what those people met; cannot show how widespread it is.

Not substitutes: the author trying the design, and an AI walking through it. Neither sees the design as a newcomer from the context does; at most they are expert review, which the gate already is.

## Sources

Evidenced restates ISO 9241-210:2019, 5.1 c) "the design is driven and refined by user-centred evaluation" (read in preview), and the framework also cites 5.1 d) "the process is iterative". The phase is ISO 9241-210, 7.5 "Evaluating the design", and ISO 9241-220, HCP.3.5 "User-centred evaluation"; only their headings were read, so nothing here is presented as their content. The format, the substitutes and their limits, and counting people per problem are this library's own, drawn from the principle.
