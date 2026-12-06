---
name: design
description: "Use when someone makes any design or UI/UX request without naming a caliper skill, such as help with a screen, make this button clearer, fix this form, is this page any good, or where do I start; produces a hand-off to exactly one caliper skill, or for a small change to existing UI a quick edit with the checks on what changed. Not for a request that already names a skill, use that skill."
---

The front door. It reads a design request, picks the one skill that should start it, by layer (which part of the design) and phase (what is being done to it), and hands off. Small changes to existing UI skip the full path: they go straight to `build-ui` in quick mode. The router never shows a list of skills to choose from, since picking is its job, and it asks a question only when it cannot route without the answer.

## Contract

- **Reads:** the request; the routing table; whether the design folder and the Intent files exist (`caliper.json`'s `designDir`, otherwise `design/`), noting their versions or "no intent on file" for the next skill.
- **Writes:** nothing itself; the skill it hands to writes.
- **Done when:** one skill has been started with the request, or the user has been told plainly that no skill covers it.
- **Next skill:** the one chosen.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/skills/design/references/routing.md`.
2. Decide whether the request is a small change. It is small only when all of these hold: it changes something that already exists in the code; it points at one component, one piece of copy or one style property (a colour, a size, a gap); it adds no screen, component, field, step or token; and the edit stays inside that one component's files and styles. Changing the value of a shared token is not small, since it changes every place the token is used. If any condition fails, it is a larger request.
3. Small change: quick mode. Hand off to `build-ui` as in step 6, with the request and these limits: make the one change, reuse existing tokens, run only the measured checks on what changed, report them as scoped to the change. Start no gate. Quick mode never reports `SHIP` or any verdict for a layer, because it did not check the layer; say which gate would.
4. Larger request: pick the phase, then the layer, then the one row of the routing table that matches both. Take the smallest useful path: the one skill that starts the work, not a chain. If the design folder does not exist and the chosen skill writes to it, start `design-setup` first and say why.
5. Ask the user only when two rows remain and the answer decides between them. Ask one short question in plain words about their goal (for example "Do you want this decided and written down, or built now?"), never a list of skill names.
6. Hand off: say in one line which skill you are starting and why, then invoke that skill with the Skill tool, passing the request, and follow it. Do not do its work from the router: only the invoked skill loads its own steps and references. Route only to skills in the table.
7. If no row fits, say plainly that caliper has no skill for it, as the table's last section says.

## References

- `${CLAUDE_PLUGIN_ROOT}/skills/design/references/routing.md`: always, at step 1.
