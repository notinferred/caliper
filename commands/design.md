---
description: Start Design work on a request, optionally in a named phase (understand, specify, produce, evaluate)
argument-hint: "[understand|specify|produce|evaluate] <request>"
disable-model-invocation: true
---

Route this Design request to one skill and start it: $ARGUMENTS

Before the skill runs, tell the user in one line: "Design's skills were written for an earlier design and assume web pages; the gate (design-audit) follows the ratified framework but has not yet been tried in real sessions."

1. If the first word is a phase name (`understand`, `specify`, `produce`, `evaluate`), keep to that phase. Otherwise infer the phase from what the request asks for:
   - **understand**: learning how people use the product and what they say (raw research to make sense of).
   - **specify**: stating what the interface must let people do, as requirements drawn from the context of use, and the project's own principles that settle trade-offs.
   - **produce**: making a design solution (voice, a map, a flow, a layout, a component, a form, states, keyboard behaviour, tokens, interface words).
   - **evaluate**: judging whether a design or built interface works for the people who use it.
2. In that phase, pick the one skill in the table below whose "Use when" fits best, and run it with the Skill tool as `caliper:<skill>`, passing the request on.
3. Take the smallest useful path: one skill, not a sequence. Never show the table or a list of options to choose from; picking is this command's job.
4. Ask a question only when the answer decides which skill to run. If the request is not Design's (who to serve and what to build is Product's; code is Engineering's; help and guides are Writing's), say which discipline owns it and that caliper does not have it yet, instead of forcing a Design skill.
5. If no skill in the phase fits, say that this phase has no skill for it yet; do not borrow one from another phase.

If the project has no `caliper/` folder (the shared records that `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md` defines) and the chosen skill writes there, run `caliper:setup` first.

<!-- The check (npm run check) fails if this table names a skill that is not in design/<phase>/ or leaves one out. -->

| Phase | Skill | Use when |
|---|---|---|
| understand | research-synthesis | There are interview notes, tickets or survey comments about what people need to turn into findings |
| specify | task-requirements | Stating the tasks the interface must support, each with what counts as done, its conditions and recovery from mistakes |
| specify | project-principles | The team needs this project's own principles to settle recurring design trade-offs |
| produce | information-architecture | Sections, grouping, naming or navigation of the whole product |
| produce | user-flows | The steps of one task through the product, including what goes wrong |
| produce | visual-layout | How one screen is laid out and what stands out on it |
| produce | component-spec | Specifying one component's parts, variants and states |
| produce | state-design | Loading, empty, error, success and disabled states of a screen or component |
| produce | form-design | How one form behaves: fields, order, validation, errors |
| produce | keyboard-and-focus | Keyboard behaviour, tab order and focus movement |
| produce | design-tokens | A token set: colours, type, spacing and other visual values |
| produce | voice-and-tone | The interface copy needs a voice and tone guide |
| produce | ux-writing | Writing or rewriting the words people act on in the interface |
| evaluate | user-evaluation | Planning a trial of the design with people, or writing up the sessions in which people tried its tasks |
| evaluate | design-audit | Whether a design or interface is ready to ship |
