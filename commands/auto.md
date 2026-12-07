---
description: Route any request about making the product to the one discipline that owns the decision it asks for
argument-hint: "<request>"
disable-model-invocation: true
---

Route this request to one discipline: $ARGUMENTS

1. Ask the one question the library is split by: **which kind of decision does this request ask for?** Find it in the table below. The full definitions and border rules are in `${CLAUDE_PLUGIN_ROOT}/TAXONOMY.md`; read it only when the table does not settle the case.
2. Apply the border rules that decide most cases:
   - Choosing which users and problems to serve, and which needs come first, is Product; finding out how the chosen users do their tasks and what the interface must let them do is Design.
   - Words people act on (labels, prompts, error and confirmation messages) are Design; information people read to learn, look something up or solve a problem is Writing.
   - A structural decision that binds more than one part of the system, or how it connects to the outside, is Architecture; one inside a single part is Engineering.
   - A quality (security, accessibility, performance, privacy, reliability) goes to the discipline that owns the decision the request asks for, not by the quality.
   - A request that asks for two decisions goes to the one the other depends on, which hands off afterwards (a screen to build with no design goes to Design first, then Engineering).
   - An occasion with a fixed date that needs decisions from two or more disciplines goes to Moments, which only orders the work.
   - A request that asks for no decision about the product (marketing to people who are not yet users, hiring, scheduling the work) is outside the library: say so.
3. If the owner has skills (status "skeleton" or "built"), run its entry point with the request. If it is not built, say which discipline owns the request and that caliper does not have it yet; do not handle it with another discipline's skills.
4. Take the smallest useful path and never show a menu. Ask a question only when the answer decides the discipline.

<!-- The check (npm run check) fails if this table leaves out a discipline folder, names one that does not exist, or marks one "skeleton" or "built" that has no skills, or "not built" when it has some. -->

| Folder | Owns the decision | Status | Entry point |
|---|---|---|---|
| product | What to build, for whom and why | not built | none |
| design | How people experience and use it, for any interface a person operates directly | skeleton | Follow `${CLAUDE_PLUGIN_ROOT}/commands/design.md` with the request |
| architecture | How the system is divided into parts and connected | not built | none |
| engineering | How the code inside each part is written, tested and kept healthy | not built | none |
| writing | How the product is explained to the people who use it | not built | none |
| operations | How it is delivered to where it runs and kept running | not built | none |
| moments | None of its own; orders the disciplines' work for a dated occasion | not built | none |
