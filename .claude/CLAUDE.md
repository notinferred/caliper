# caliper

caliper is a Claude Code plugin: skills for making software products, organised by discipline on the pattern of Aaron He Zhu's marketing skills library, aaron-he-zhu/aaron-marketing-skills. Only Design exists, as a skeleton whose framework the owner has ratified.

The first design, a web audit library, is superseded and kept under the git tag `v0.1-web-audit`.

## Read first

1. `ROADMAP.md`: "Where things stand" and "Waiting on the owner".
2. `ARCHITECTURE.md`: how the library is built and what is decided, proposed or not built.

Consult when a question touches them: `TAXONOMY.md` (which discipline owns which decision) and `DECISIONS.md` (the owner's decisions).

## The rules that matter most

- **The owner decides; agents propose.** A recommendation is not a decision until he gives it.
- **Ask before acting on anything marked open or proposed.** A question stands on its own: what it is about, the options in plain words, what each changes, and the recommendation with its reason. Before a set of related decisions, show what they add up to; the first design drifted because recommendations were approved one by one and nobody checked the sum.
- **Do not reintroduce rule lists, measuring scripts or test harnesses** unless the owner asks; judgement by principle replaced them.
- **Build from principles; trial at the end.** Structure follows from principles and the natural relationships between concepts. Existing work is fitted into a structure derived first, and never shapes it: derive and approve the structure, then map what exists onto it (keep, merge, split, retire). Trying it on real projects comes once it is built, to refine it; results gathered earlier would steer it towards the cases tried.

## Checking the repository

```
npm run check                      # layout check and its unit tests
claude plugin validate . --strict  # the plugin manifest
```

Both must pass before a pull request. The validator's warnings that there is no icon and no install line are expected.
