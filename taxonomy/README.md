# Taxonomy material

The evidence and test material behind [`TAXONOMY.md`](../TAXONOMY.md), kept so that its sources and results can be checked.

- `evidence/`: three reports written by research agents on 7 December 2026, one per group of disciplines (`evidence-design-product.md`, `evidence-engineering-architecture.md`, `evidence-writing-schemes.md`). Each quotes the standards and schemes it read and marks what it could and could not open. They are kept as written, apart from one machine-specific path removed. [`sources.md`](sources.md) summarises their sources.
- `sources.md`: the evidence for each discipline and phase, with quotations, and what was and was not read.
- `sorting-test/`: the requests, the definitions the sorters saw and the five sorters' results for versions 0.1 and 0.2. Its README records both rounds in full, says how the test was run and how to run it again.

## Governance

IDs (DIS-01 and so on) are stable and separate from labels; labels may change. Classes are deprecated, never deleted, and keep their ID with a pointer to the successor. Each change gets a dated note with its reason and evidence, below.

| Date | Change | Reason |
|---|---|---|
| 2026-12-07 | 0.1 created | First draft from three evidence reports |
| 2026-12-07 | 0.2: owner's decisions recorded (Operations, B1, B2, B4, B8, moments, testing, qualities, data, project management, the label, phases); B0 replaced by his two rules, with a dependency order; messages to users placed in Writing; MOMENT narrowed to occasions with a fixed date; recommended clarifications for pipelines, feature flags, analytics, design tokens, technology choices and notices users read | The owner's answers to the questions 0.1 left open; the gaps the 0.1 sorting test found |
| 2026-12-07 | 0.2.1: the owner's three decided cases of a moment added to B0; a retirement named among the moment's examples; the 0.2 sorting test recorded; evidence and test material moved into `taxonomy/` | The 0.2 test placed the API retirement against the owner's decided case, because the definition named only a launch and a major release |
| 2026-12-07 | 0.3: every rule and placement left recommended in 0.2.1 decided by the owner, as drafted, except the provisional phase groupings; no wording changed | The owner answered ROADMAP.md group 2 (DECISIONS.md, D80 to D84) |
| 2026-12-07 | No change to the rules. The full sorting-test record, the sources and this change log moved out of TAXONOMY.md into `taxonomy/`, and each discipline's evidence shortened there, with the quotations kept in `sources.md` | TAXONOMY.md was too long to read |
