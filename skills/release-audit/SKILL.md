---
name: release-audit
description: "Use when someone asks whether a page or change is ready to ship, release, launch or go live, or wants a full pre-release check of a page; produces one verdict (SHIP, FIX, BLOCK or UNDECIDED) over every rule in every layer, Delivery rules such as load speed, layout shift, script errors, broken images and match with the spec included, saved under design/audits. Not for an accessibility check alone, use accessibility-audit."
---

The release gate: every rule in every layer, run once on one target page, ending in one verdict. It is the longest audit, so it keeps a fixed order: measure everything in one run, then judge layer by layer from Intent to Delivery, so nothing is judged twice or skipped and the context holds one layer's rules at a time. Delivery's own rules ask whether the built page loads cleanly and matches its specs.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; the target page, rendered; the project source; specs and `decisions.md`; field performance data the user supplies; `exceptions.md`.
- **Writes:** `<design folder>/audits/release-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/release-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line and the findings, grouped by layer.
- **Next skill:** `build-ui` to fix failures, then this gate again.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `release-audit`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`. The steps below say how to keep its judging step in order.
2. If the user did not name a page, ask which one. One audit covers one page. In the same message, ask whether they have field performance data for it (Chrome UX Report, PageSpeed Insights field data, or their own real-user monitoring); rule DEL-003 needs it and is n/a without it.
3. Measure once, with `--gate release-audit`, against the production build when one can be served: development builds load slower and can fail the load-speed rule for reasons users never see. Do not re-run the runner per layer.
4. Take the screenshots once, at 1280 CSS pixels and at any other width a rule names, and reuse them across layers.
5. Judge in this order: Intent, Structure, Interface, Interaction, Content, Delivery. For each layer, open only its file in `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/`, judge its judged rules in id order, add the findings to `judged.json`, and tell the user in one line that the layer is done and how many rules failed. Then go to the next.
6. Never leave a rule out to save time. A rule you cannot judge is `unknown` with the reason.
7. Run the dry run and the assembly once, over all layers, as the procedure says.
8. Report as the procedure says, with findings grouped by layer in the same order. Before them, name in plain words the one or two failures that most need fixing before release.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/`: one layer's file at a time, at step 5.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/DEL.md`: for the Delivery rules, including how to judge field data and spec match.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
