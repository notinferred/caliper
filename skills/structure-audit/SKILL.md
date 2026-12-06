---
name: structure-audit
description: "Use when someone asks to check, review or audit a page's structure or a site's navigation, including the page title, headings, landmarks, skip links, reading order, whether navigation and help stay consistent across pages, or whether people can find their way; produces a verdict (SHIP, FIX, BLOCK or UNDECIDED) with measured and judged findings, saved under design/audits. Not for how the page looks, use interface-audit; not for designing or reworking the navigation, use information-architecture."
---

The gate for the Structure layer: what a page contains, how it is outlined, and how it connects to the pages around it. It checks one target page against every Structure rule. A script measures the title, headings, list and table markup, landmarks and the way past repeated content; you judge the rest, with evidence for every failure; the scripts then give one verdict from fixed rules. Three rules compare the page with others of the same site, so they need more than one page to decide.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; `<design folder>/structure/map.md` and `structure/flows/` if present; the target page, rendered; the site's home page and one other page of the same site, when the user supplies them; `exceptions.md`.
- **Writes:** `<design folder>/audits/structure-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/structure-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line and the findings.
- **Next skill:** `build-ui` to fix failures, then this gate again; `information-architecture` or `user-flows` when a failure is in the structure itself rather than the build.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `structure-audit`, benchmark `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/STR.md`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`.
2. If the user did not name a page, ask which one. Then ask for the site's home page and one other page of the same site that shares its navigation and help, at the same width. Say why: STR-010, STR-011 and STR-012 compare pages, and without them those rules stay unknown and the verdict will be UNDECIDED. Never mark them pass from one page.
3. When judging, use the headings and landmarks the runner recorded in `measured.json` (the values of STR-003 and STR-006) as the page's code outline. Use the map and flows, when present, to tell which pages are steps in a process (STR-010, STR-015) and which navigation is the main one (STR-013, STR-014); the rendered page, not the map, decides each rule.
4. For evidence on another page, give that page's own URL in selector pointers, and save its screenshots under the same screenshots folder.
5. Report as the procedure says: the `Verdict:` and `Coverage:` lines come first, copied exactly as the script printed them. Right after them, name the most important failure in plain words (for example "the menu has no landmark, and nothing lets keyboard users skip it"), then the details. If rules stayed unknown for want of other pages, say which pages would decide them.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/STR.md`: always; the rules and how to judge each.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
