# Writing priorities

A priority earns its place only if it settles a choice between two things the team values. One everyone already agrees with ("be simple", "make it usable") settles nothing, because no option is ever designed to be complicated or unusable.

## Shape of one priority

```markdown
1. <What wins>, even when / over / rather than <what it is chosen over>. Example: <a task, group or part of the product from the brief> and the choice the priority settles there.
```

## What each priority must say, and why

- **What it is chosen over must be something good**: speed, flexibility, density, brand expression, discoverability. "Over confusion" is not a trade-off, so it settles nothing.
- **The example names something from the brief or the context of use** (a task, a group, a part of the product) and the decision made, so a reader can see how it applies. A priority without an example is read differently by everyone.
- **Two or three sentences at most.** Priorities are read before design decisions, and long ones are skimmed.

Weak: "1. Clarity. We value clear design."
Strong: "1. Money is never ambiguous, even when that costs space. Example: the invoice list shows the full amount and due date on phones, and drops the client's logo to make room."
Strong, for a command-line tool: "2. Safe defaults over fewer keystrokes. Example: `prune` lists what it would delete and asks, unless `--yes` is given."

## Order, and why

The list order decides conflicts: an earlier priority wins over a later one. Ask the user pair by pair ("If showing the full amount means dropping the logo, which wins?"), since the order is the project's decision, not the agent's. A priority that wins only in a named situation says so ("On the payment step, this wins over priority 1"). ISO 9241-110 notes that which principle gets priority "varies with the specific field of application, user groups and the interaction technique chosen", which is why the order is the project's own and is written down.

## How many

As many as there are recurring trade-offs, and no more; there is no target count. If two priorities never pull against anything, merge or drop them.

## Sources

Maria Rosala, "Crafting Product-Specific Design Principles to Support Better Decision Making", Nielsen Norman Group, 2020 (https://www.nngroup.com/articles/design-principles/): principles are specific to the product, call out a value over another that regularly conflicts with it, and say in which contexts each is more important (cited by the skill this one replaced; not reopened for this file). ISO 9241-110:2020, 4.5, quoted above (preview, OPENED). The numbered order and the example line are this library's conventions.
