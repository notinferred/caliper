---
name: user-flows
description: "Use when someone asks to map out a user flow, task flow or user journey through screens, plan the steps of a signup, checkout or onboarding, or asks what happens when something goes wrong partway through a task; produces a proposed flow per task in design/structure/flows, with entry points, steps, decision points, error paths, exits and an end, written only after the user says yes. Not for how the whole site is grouped and named, use information-architecture; not for the fields of one form, use form-design."
---

Lays out one task as the path a person takes through the product: where they start, each step, every decision and what happens when something goes wrong, how they get back or out, and where it ends. Drawing the unhappy paths before building is what keeps a screen from having no way back, a dead end after an error, or a step that asks people to remember an earlier one.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder (`design/`, or the one `caliper.json` names); `<design folder>/structure/map.md` if present; existing flows in `<design folder>/structure/flows/`; the task the user names and any screens that already exist.
- **Writes:** `<design folder>/structure/flows/<task>.md`, one per task, only after the user says yes to the exact text; one entry appended to `decisions.md`. A change to `map.md` or `product.md` is only proposed.
- **Done when:** the user has approved and each flow is written with every check in the reference passing or listed as an open question; or the user has declined and nothing was written.
- **Next skill:** `state-design` or `form-design` for the screens in the flow; `build-ui` to build it; `structure-audit` once pages exist.

## Steps

1. Read the three Intent files and note their versions as `shared-files.md` describes, or "no intent on file". Read the map if there is one.
2. Name the task as a person would say it, from `product.md`'s key tasks where possible, with who does it and the end state that means it is done. One flow per task; if the request covers several tasks, list them and ask which to do first.
3. List the entry points: every place a person starts the task from (pages in the map, a link in a message, a search result) and what they must already have or know.
4. Write the steps in order, each one screen or system action: what the person sees, what they do, and what they need from earlier steps, shown again rather than remembered.
5. At each decision point, write every branch and where it leads. At each step, write what can go wrong that the product can detect, what the person is told, and the way to recover.
6. For each step, write the way back and the way out, and what happens to what was entered. Write the end: what the person sees and where they can go next.
7. Write the flow in the format in `references/flow-format.md` and check it against the checks there; fix what fails.
8. Show the flow and the open questions. Ask for a yes. On yes, write the file and append the decision to `decisions.md`. Report the path. Do not commit.

## References

- `${CLAUDE_PLUGIN_ROOT}/skills/user-flows/references/flow-format.md`: at step 7; the file format and the checks, with the reason for each.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: at steps 1 and 8, for versions, the approval rule and the `decisions.md` format.
