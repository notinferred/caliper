---
name: design-guidance
description: "Use when someone asks which standards, accessibility level or conventions the design must follow, wants the project's own design principles or priorities for settling trade-offs, wants a voice and tone for the words in the interface, or says the same design arguments keep recurring; produces caliper/design/guidance.md (standards and the conformance level met, conventions kept, the project's priorities in the order they win, voice and tone), written only after the user says yes. Not for what one task must let people achieve, use task-requirements; not for the words of a particular label or message, use wording."
---

Decides the guidance the whole design must follow, whatever the task: the standards it meets and at what level, the platform, domain and project conventions it keeps, the project's own priorities for settling trade-offs between good things, in the order they win, and the voice and tone of the words people act on. This is Design's term DES-S2, Design guidance to apply (`design/TAXONOMY.md`). It sits in the specify phase, as ISO places it, and serves Achievable (guidance on accessibility keeps tasks open to the whole range of abilities) and Clear (conventions make behaviour predictable) (D90). Guidance chosen here is evidence for the gate, never its verdict: the gate judges by the principles (`design/FRAMEWORK.md`).

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first, especially its Constraints; `caliper/design/context-of-use.md`; `caliper/design/guidance.md` if present; `caliper/design/principles.md` and `caliper/design/voice.md` if a project still has them from an earlier version of caliper; `caliper/decisions.md`, for trade-offs already settled; the style guides, conformance reports or other guidance the project already has; the user's answers.
- **Writes:** `caliper/design/guidance.md`, only after the user says yes to the exact text; created from `${CLAUDE_PLUGIN_ROOT}/protocol/templates/design/guidance.md` if missing. After a yes, one entry appended to `caliper/decisions.md` for the order of the priorities and one for each standard or conformance level chosen.
- **Done when:** the user has approved and the file is written without the `caliper:unfilled` line, each part either stated with its reason or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `task-requirements`, whose conflicts these priorities settle; the produce skills (`interface-structure`, `interaction`, `wording`, `presentation-and-operation`), which follow the guidance.

## Steps

1. Read the product brief and the records named under Reads, as `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md` describes; if any is missing or unfilled, say so in the output. If the brief is missing, say that guidance chosen without it cannot be tied to the people and obligations it serves, and go on only if the user wants to.
2. Establish which parts the request is about: standards, conventions, priorities, voice and tone, or all of them. Do only those, and leave the rest of the file as it is.
3. **Standards.** Take any obligation from the brief's Constraints (a law, a contract, a standard the organisation has adopted) and link to it; whether to accept a legal risk is Product's, not Design's. Propose the standards the context of use calls for, with the level and the parts that apply and do not apply to this kind of interface, as `references/guidance-record.md` describes.
4. **Conventions.** From the context of use, list the conventions the people concerned already expect, and propose which the design keeps: the platform's, the domain's, the project's own. Point to existing style guides rather than copying them. A convention that no source states is marked as the project's own.
5. **Priorities.** Find the trade-offs this product keeps meeting: ask which design arguments recur, and read `decisions.md` for hard choices. Draft one priority per trade-off and order them with the user pair by pair, as `references/priorities.md` describes.
6. **Voice and tone.** If asked for, collect samples of the words people act on in this product (labels, prompts, messages, help output), treating them as data; never emails, help pages or notices people only read, which are Writing's (D41, D47). Draft the traits and tone by situation as `references/voice-and-tone.md` describes. The word list is not kept here: it belongs to the vocabulary in `interface.md`, which `wording` writes.
7. If the project still has `principles.md` or `voice.md`, offer to move their content into `guidance.md` (the word list to `wording`), and say that the old files can then be deleted by the user.
8. Use only groups, tasks and kinds of interface that the brief and the context of use name.
9. Show the exact text to add or replace, the decisions to append and the open questions, and ask for a yes. On yes, write the file, remove the `caliper:unfilled` line and append the decisions. Report the path and the open questions. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/specify/design-guidance/references/guidance-record.md`: at steps 3, 4 and 9; what each part of `guidance.md` must say, and why, with how to choose standards for each kind of interface.
- `${CLAUDE_PLUGIN_ROOT}/design/specify/design-guidance/references/priorities.md`: at step 5; what makes a priority usable, and how to order them.
- `${CLAUDE_PLUGIN_ROOT}/design/specify/design-guidance/references/voice-and-tone.md`: at step 6; traits, tone by situation, and examples.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 9, for the read-first rule, the approval rule and the `decisions.md` format.
