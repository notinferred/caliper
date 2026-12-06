---
name: accessibility-audit
description: "Use when someone asks whether a page is accessible, wants a WCAG or accessibility check, audit or review of a page, or asks if it works for screen reader, keyboard or low-vision users; produces one verdict (SHIP, FIX, BLOCK or UNDECIDED) over every accessibility rule in every layer, with measured and judged findings and the WCAG criteria left untested, saved under design/audits. Not for a check of everything before shipping, performance included, use release-audit; not for keyboard behaviour or contrast alone, use interaction-audit or interface-audit."
---

The cross-layer accessibility gate. Each accessibility rule belongs to one layer (contrast to Interface, keyboard to Interaction, alternative text to Content, headings to Structure); this gate runs every rule tagged accessibility, wherever it lives, on one target page and returns one verdict. Those are WCAG 2.2 A and AA rules plus a few best-practice rules (STR-003, STR-006, STR-007), which are minor and never block. A script measures what it can; you judge the rest with evidence; the scripts give the verdict. It says plainly what such an audit does not establish, because "accessible" is easily heard as a promise it cannot make.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; the target page, rendered; the project source when a rule needs it; `exceptions.md`.
- **Writes:** `<design folder>/audits/accessibility-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/accessibility-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line, the findings and the statement of what the audit does not establish.
- **Next skill:** `build-ui` to fix failures, then this gate again; `release-audit` before shipping.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `accessibility-audit`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`.
2. If the user did not name a page, ask which one. One audit covers one page; for several pages, or each step of a process such as checkout, run one audit each.
3. At the judging step, open the benchmark files in `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/` one layer at a time, in the order Intent, Structure, Interface, Interaction, Content, Delivery, and judge only rules whose quality is `accessibility`. Finish one layer's rules before opening the next.
4. Find the WCAG 2.2 A and AA criteria no rule tests: `node "${CLAUDE_PLUGIN_ROOT}/scripts/wcag-coverage.mjs" --allow-missing`.
5. Report as the procedure says. Name the failure that shuts most people out first, in plain words (for example "the menu cannot be opened without a mouse"). Then add, in your own words, every point in `${CLAUDE_PLUGIN_ROOT}/skills/accessibility-audit/references/what-it-establishes.md`, with the criteria from step 4 and the rules left unknown.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/`: always, one layer at a time; the rules and how to judge each.
- `${CLAUDE_PLUGIN_ROOT}/skills/accessibility-audit/references/what-it-establishes.md`: at step 5, always.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
