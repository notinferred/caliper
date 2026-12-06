---
name: interaction-audit
description: "Use when someone asks to check, review or audit how a page behaves, including whether it works with a keyboard, whether focus is visible, whether forms are labelled and report errors properly, whether buttons are big enough to tap, or whether its loading, error and empty states are handled before it ships; produces a verdict (SHIP, FIX, BLOCK or UNDECIDED) with measured and judged findings, saved under design/audits. Not for how a page looks at rest, use interface-audit; not for a full accessibility check across every layer, use accessibility-audit."
---

The gate for the Interaction layer: how a page responds. It checks one target page against every Interaction rule. A script walks the page with the keyboard and measures reach, traps, visible focus, hidden focus, changes of context on focus, target size, names and ARIA, autocomplete values and paste in sign-in fields; you judge the rest from the source and screenshots, with evidence for every failure; the scripts then give one verdict from fixed rules.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; the target page, rendered; the project source, which most judged Interaction rules need; the flows and specs under the design folder when a rule asks for them; `exceptions.md`.
- **Writes:** `<design folder>/audits/interaction-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/interaction-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line and the findings.
- **Next skill:** `build-ui` to fix failures, then this gate again; `accessibility-audit` or `release-audit` before a release.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `interaction-audit`, benchmark `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/ACT.md`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`.
2. If the user did not name a page, ask which one. One audit covers one page; for several pages, run one audit each. Pass `--source` so rules about code can be judged.
3. Before judging, read the measured findings in `measured.json`. ACT-007 uses the tab order in the values of ACT-001; do not rerun the walk yourself.
4. Most judged rules apply only when the page has the feature they cover (time limits, audio, gestures, sign-in, status messages). Decide applicability from the source first; record `n/a` with the reason only under the rule's stated condition, and `unknown` when the source needed is not available.
5. Judged rules about behaviour are decided by reading the code that handles events, as each rule's steps say. Do not click, submit or type into the page: on a live site that can change real data.
6. Report as the procedure says: the `Verdict:` and `Coverage:` lines come first, copied exactly as the script printed them. Right after them, name the most important failure in plain words (for example "the delete button cannot be reached with the keyboard"), then the details.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/ACT.md`: always; the rules and how to judge each.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
