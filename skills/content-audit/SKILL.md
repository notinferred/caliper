---
name: content-audit
description: "Use when someone asks to check, review or audit the content or words on a page or screen, including images and their alt text, link text, button labels, error messages, the page language, captions, or whether the copy follows voice.md and is ready to ship; produces a verdict (SHIP, FIX, BLOCK or UNDECIDED) with measured and judged findings, saved under design/audits. Not for writing or rewriting the copy, use ux-writing; not for whether errors appear and are announced, use interaction-audit."
---

The gate for the Content layer: what the interface says. It checks one target page against every Content rule: text alternatives, link and button names, language, captions and media alternatives, instructions, headings and labels, error messages, terminology and the project's own voice. A script measures what can be measured and lists candidates for the rules you judge; you judge the rest, with evidence for every failure; the scripts then give one verdict from fixed rules.

## Contract

- **Reads:** `product.md`, `principles.md` and `voice.md` in the design folder, if present; the target page, rendered; the project source where its messages are written; `exceptions.md`.
- **Writes:** `<design folder>/audits/content-audit/<date>-<slug>.json` and `.md`, and screenshots under `<design folder>/audits/content-audit/screenshots/`. Nothing else; an exception is only proposed.
- **Done when:** the audit is saved and the user has the verdict line, the coverage line and the findings.
- **Next skill:** `ux-writing` to fix failing copy (or `build-ui` for missing names and markup), then this gate again.

## Steps

1. Read `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md` and follow it, with gate `content-audit`, benchmark `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/CON.md`, PLUGIN = `${CLAUDE_PLUGIN_ROOT}` and DATA = `${CLAUDE_PLUGIN_DATA}`.
2. If the user did not name a page, ask which one. One audit covers one page.
3. Before judging, read `<work>/measured.json`. Several judged rules start from lists the runner recorded in a measured rule's `values`: images and their text alternatives (CON-001, for CON-002), generic and inconsistent links (CON-003, for CON-005 and CON-015), lang attributes (CON-006, for CON-007), and the page's video, audio and frames (CON-008, for CON-009 to CON-011). Use those lists as the rules' steps say, and look beyond them only where a step tells you to.
4. The generic-link list is English only. On a page in another language, read the links yourself as CON-005 says.
5. For error messages (CON-016, CON-017), look in the source as well as the rendered page, since most messages appear only after an action. Point to the file and line.
6. CON-020 applies only when `voice.md` exists and is filled in; otherwise mark it `n/a` with that reason.
7. If CON-008 is `unknown` because a video has no captions track, say in the report that a person must confirm whether it has captions in the picture or no sound; do not judge it yourself.
8. Report as the procedure says: the `Verdict:` and `Coverage:` lines come first, copied exactly as the script printed them. Right after them, name the most important failure in plain words (for example "the search button has no name, so a screen reader announces only 'button'"), then the details.

## References

- `${CLAUDE_PLUGIN_ROOT}/references/audit-procedure.md`: always; the steps above depend on it.
- `${CLAUDE_PLUGIN_ROOT}/references/benchmarks/CON.md`: always; the rules and how to judge each.
- `${CLAUDE_PLUGIN_ROOT}/references/evidence.md`: when writing judged findings.
- `${CLAUDE_PLUGIN_ROOT}/references/verdict-rule.md`: when the user asks how the verdict was reached.
- `${CLAUDE_PLUGIN_ROOT}/references/shared-files.md`: when the user wants to accept a failure as an exception.
