---
name: interface-audit
description: "Use when someone asks to check, review or audit how a page or screen looks, including text contrast, layout on small screens, zoom and text spacing, colour use, visual hierarchy, use of the design tokens, or whether its visual design is ready to ship; produces a verdict (SHIP, FIX, BLOCK or UNDECIDED) with measured and judged findings, saved under design/audits. Not for a check of keyboard use, forms and behaviour, use interaction-audit; not for a list of the values the code uses, use design-inventory."
---

The gate for the Interface layer: how a page looks at rest. It checks one target page against every Interface rule. A script measures what can be measured, such as contrast and reflow; you judge the rest, with evidence for every failure; the scripts then give one verdict from fixed rules. The result is saved, so it can be recomputed and compared later.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; the target page, rendered; the project source when a rule needs it; `exceptions.md`.
- **Writes:** `<design folder>/audits/interface-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/interface-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line and the findings.
- **Next skill:** `build-ui` to fix failures, then this gate again; `accessibility-audit` or `release-audit` before a release.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `interface-audit`, benchmark `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/INF.md`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`.
2. If the user did not name a page, ask which one. One audit covers one page; for several pages, run one audit each.
3. For every judged rule that needs a screenshot, take it at 1280 CSS pixels wide unless the rule says otherwise, adding `--full-page` when the rule asks for the full page, and look at it before deciding. The token rules (INF-012, INF-013) read the project source, so pass the project root as `--source` even when the target is a URL.
4. Report as the procedure says: the `Verdict:` and `Coverage:` lines come first, copied exactly as the script printed them. Right after them, name the most important failure in plain words (for example "the grey hint text is too faint to read"), then the details.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/INF.md`: always; the rules and how to judge each.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
