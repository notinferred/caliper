---
name: design-principles
description: "Use when someone asks for design principles, wants to stop the same design arguments recurring, or asks how to decide between two good options for this product; produces a proposed principles.md in which each principle names what it wins over and an example, listed in the order they win conflicts, written only after the user says yes. Not for the product brief or audience, use product-context."
---

Writes `principles.md`: a short, ordered list of principles that settle the trade-offs this product keeps meeting. Each one names the value it is chosen over and shows a decision it settles here, and the order says which wins when two conflict, so a later skill or person can apply them and reach the same choice. It is a proposal: the user approves the exact text before it is written.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder (`design/`, or the one `caliper.json` names); `decisions.md`, for trade-offs already settled; the user's answers.
- **Writes:** `<design folder>/principles.md`, only after the user says yes to the exact text; created from `${CLAUDE_PLUGIN_ROOT}/templates/design/principles.md` if missing.
- **Done when:** the user has approved and the file is written without the `caliper:unfilled` line, or the user has declined and nothing was written.
- **Next skill:** `voice-and-tone`; `intent-audit` to check the Intent files together.

## Steps

1. Read the three Intent files and note their versions as `shared-files.md` describes. If `product.md` is missing or unfilled, say that principles written without it cannot name the audience or tasks they serve, and offer `product-context` first; go on only if the user wants to.
2. Find the real trade-offs: ask the user which design arguments recur, and read `decisions.md` for choices that were hard. Each trade-off is two things the team values that cannot both win, such as density and calm, or speed and reversibility.
3. Draft one principle per trade-off, as `references/writing-principles.md` describes: one sentence naming what wins and what it is chosen over, then an example decision in this product. Drop any principle that names no competing value a team could reasonably want; it settles nothing.
4. Order them with the user: for each pair that could conflict, ask which wins. Number the list in that order and keep the template's sentence saying that an earlier principle wins. If one wins only in a named situation, say so in that principle.
5. Use only groups, tasks and platforms that `product.md` names. Check the draft against INT-002, INT-008, INT-009 and INT-011 in `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/INT.md` and fix what fails.
6. Show the proposal as the exact text to add or replace, and ask for a yes.
7. On yes, write the file and remove the `caliper:unfilled` line. Append the ordering to `decisions.md` in its format. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/skills/design-principles/references/writing-principles.md`: at step 3; what makes a principle usable, with weak and strong examples.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: at steps 1, 6 and 7, for versions, the approval rule and the `decisions.md` format.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/INT.md`: at step 5.
