---
description: Start Design work on a request, optionally in a named phase (understand, specify, produce, evaluate)
argument-hint: "[understand|specify|produce|evaluate] <request>"
disable-model-invocation: true
---

Route this Design request to one skill and start it: $ARGUMENTS

Before the skill runs, tell the user in one line: "Design's skills follow the ratified framework and taxonomy but have not yet been tried in real sessions."

1. If the first word is a phase name (`understand`, `specify`, `produce`, `evaluate`), keep to that phase. Otherwise infer the phase from what the request asks for:
   - **understand**: who uses the product and under what conditions, or raw research to make sense of.
   - **specify**: what the interface must let people do in each task, or the standards, conventions, priorities and voice the whole design follows.
   - **produce**: making the design: the structure of the whole, what happens in a task, the words people act on, or how it is seen, heard and operated.
   - **evaluate**: trying the design with people, or judging whether it is ready.
2. In that phase, pick the one skill in the table below whose "Use when" fits best, and run it with the Skill tool as `caliper:<skill>`, passing the request on.
3. Take the smallest useful path: one skill, not a sequence. Never show the table or a list of options to choose from; picking is this command's job.
4. Ask a question only when the answer decides which skill to run. If the request is not Design's (who to serve and what to build is Product's; code is Engineering's; help and guides are Writing's), say which discipline owns it and that caliper does not have it yet, instead of forcing a Design skill.
5. If no skill in the phase fits, say that this phase has no skill for it yet; do not borrow one from another phase.

If the project has no `caliper/` folder (the shared records that `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md` defines) and the chosen skill writes there, run `caliper:setup` first.

<!-- The check (npm run check) fails if this table names a skill that is not in design/<phase>/ or leaves one out. -->

| Phase | Skill | Use when |
|---|---|---|
| understand | context-of-use | Writing down who uses the product, their tasks, equipment, conditions and range of abilities, or turning interview notes, tickets or survey comments into findings |
| specify | task-requirements | Stating the tasks the interface must support, each with what counts as done, its conditions and recovery from mistakes |
| specify | design-guidance | Choosing the standards and conformance level, the conventions, the project's priorities for trade-offs, or the voice and tone |
| produce | interface-structure | Grouping, ordering and reaching the parts of the whole product: navigation, menus, a command tree, a phone menu, a form's sections |
| produce | interaction | The steps of one task: what the person does, how the system responds, states, errors, recovery, confirmation and undo |
| produce | wording | Writing or rewriting the words people act on: names, labels, prompts, messages, help output |
| produce | presentation-and-operation | How something is arranged, emphasised, seen, heard or felt, its values such as colours and spacing, and how it is operated by keyboard, touch, voice or buttons |
| evaluate | user-evaluation | Planning a trial of the design with people, or writing up the sessions in which people tried its tasks |
| evaluate | design-audit | Whether a design or interface is ready to ship |
