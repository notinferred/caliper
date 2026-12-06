# Writing principles

A design principle earns its place only if it settles a choice between two things the team values. A principle everyone already agrees with ("be simple", "make it usable") settles nothing, because no option is ever designed to be complicated or unusable.

## Shape of one principle

```markdown
1. <What wins>, even when / over / rather than <what it is chosen over>. Example: <a screen, task or group from product.md> and the choice the principle settles there.
```

- **What it is chosen over** must be something good: speed, flexibility, density, brand expression, discoverability. "Over confusion" is not a trade-off.
- **The example** names something from `product.md` (a screen, a key task, a user group) and the decision made, so a reader can see how it applies.
- Keep each to two or three sentences. Principles are read before every design decision; long ones are skimmed.

Weak: "1. Clarity. We value clear design."
Strong: "1. Money is never ambiguous, even when that costs space. Example: the invoice list shows the full amount and due date on phones, and drops the client's logo to make room."

## Order

The list order decides conflicts: an earlier principle wins over a later one. Ask the user pair by pair ("If showing the full amount means dropping the logo, which wins?"), since the order is a product decision, not yours. A principle that wins only in a named situation says so ("On the payment screen, this wins over principle 1").

## How many

As many as there are recurring trade-offs, and no more; there is no target count. If two principles never pull against anything, merge or drop them.

## Source

Maria Rosala, "Crafting Product-Specific Design Principles to Support Better Decision Making", Nielsen Norman Group, 2020 (https://www.nngroup.com/articles/design-principles/): principles are specific to the product; it helps to call out a value explicitly over another regularly conflicting value; and where two both matter, say in which contexts each is more important. The numbered order and the example line are caliper's conventions, checked by INT-008 and INT-009.
