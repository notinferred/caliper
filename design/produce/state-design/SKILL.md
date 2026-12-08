---
name: state-design
description: "Use when someone asks what a screen or component should show while loading, when empty, when something fails or after it succeeds, says a screen only handles the happy path, shows a blank area or a spinner that never ends, or asks when a control should be disabled; produces a state spec for one screen or component (loading, empty, error, success, partial and disabled states, what triggers each, and how the person recovers) in caliper/design/states, written after the user says yes. Not for how a component looks in each state at rest, use component-spec; not for the wording of messages, use ux-writing."
---

**Not reworked yet:** this skill was carried over from caliper's first design and still assumes web pages in places; `design/README.md` lists what is wrong with it.

Decides every state a screen or component can be in besides the happy path, what puts it there and what the person can do next. A screen designed only for its data shows a blank area when there is none, a spinner that never ends when the network fails, and loses what was typed when a save is refused; deciding the states before building is cheaper than finding them in production.

## Contract

- **Reads:** the product brief (`caliper/product/brief.md`), first; `principles.md` and `voice.md` in `caliper/design/`; the screen's or component's code, design or description; its flow in `caliper/design/flows/` and its component spec in `caliper/design/components/` if they exist.
- **Writes:** `caliper/design/states/<screen-or-component>.md`, only after the user says yes to the exact text; one entry appended to `decisions.md`. Code changes are left to the Engineering discipline (not built yet); message wording to `ux-writing`.
- **Done when:** the user has approved and the spec is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `ux-writing` for the messages; `design-audit` to evaluate it.

## Steps

1. Read the product brief and the records named under Reads, as `shared-files.md` describes; if any is missing or unfilled, say so in the output.
2. Name the screen or component and the task it serves. List every operation it waits on: data it loads, actions that send something, uploads, background work. If there are none, say so; only the disabled state may apply.
3. For each operation, write the trigger and the visible result of each state in `references/state-spec.md`: waiting, success, empty, partial and failure, and which do not apply and why.
4. For each failure, write how the person recovers: what stays on screen, what they entered that is kept, and the retry or next step offered.
5. List every control that can be disabled, the condition that disables it, and how the person learns what to do to enable it.
6. Mark each state whose message must reach screen reader users without moving focus (results counts, saved, errors after an action) and where its container lives.
7. Check the spec against the checks in the reference; fix what fails or list it as an open question.
8. Show the spec and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path and suggest `ux-writing`. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/design/produce/state-design/references/state-spec.md`: at steps 3 to 7; the spec format and the checks, with the rule each one anticipates.
- `${CLAUDE_PLUGIN_ROOT}/protocol/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
