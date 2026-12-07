# Study of aaron-he-zhu/aaron-marketing-skills

This is a read-only study of the repository aaron-he-zhu/aaron-marketing-skills at commit 41af076, made on 6 December 2026 for the caliper project; it reports what the files say and marks inferences as "inferred", and the weaknesses listed are observations about the files at that commit, not a judgement of the project.

Every path below is relative to that repository's root. Nothing was modified or executed; the eval harness and hooks were read, not run.

The repository has eight frameworks, not six plus TALE. The eighth, CITE, lives in `references/cite-domain-rating.md`, outside the `*-benchmark.md` naming.

## A. Benchmark anatomy

- **Item format:** one table row between `<!-- AUDITOR-ITEMS:BEGIN/END -->` markers, with ID, dimension and criterion. A generator compiles the rows into each auditor's `references/auditor-runtime.md`.
- **IDs:** dimension letter plus ordinal (`T1`); CORE-EEAT and CITE zero-pad (`C01`). Letters collide across frameworks, so IDs are qualified outside their own file (`TALE-T1`), per the "Cross-framework ID note" in `references/star-benchmark.md`.
- **Scale:** Pass 10, Partial 5, Fail 0, plus non-scoring `unknown` and `na`. This is the same in all eight.

| Framework | Dimensions × items | Profiles | Vetoes | Composite |
|---|---|---|---|---|
| CORE-EEAT | 8×10 = 80 | 9 content types | T04, C01, R10 | "Comparable overall" |
| CITE | 4×10 = 40 | 7 | T03, T05, T09 | (not read) |
| TALE | 4×10 = 40 | truth (T), system (A+L 50/50), effectiveness (E) | T1, A1, L1, E1 | none |
| ECHO | 4×10 = 40 | asset-gate (14 items) and 3 program profiles | E1, C1, C2, H1, H2, O1 | none |
| RAMP | 4×10 = 40 | preflight, execution, outcome | R1, A1, M1, P1 | none |
| ROAS | 4×5 = 20 | 3 | R1, R2, O1, O2, A1 | RQS |
| SEND | 4×5 = 20 | 4 | S1, S2, N1, D1 | EQS |
| STAR | 4×10 = 40 | 4 | S2, S6, T1, T2, T3 | SQS |

- **Veto marking is inconsistent.** STAR puts ⛔ in the ID column. CORE-EEAT writes "(conditional veto)" on T04 only. The others list vetoes only in a separate table, titled "Vetoes", "Vetoes and Unknowns" or "Veto Items". The authoritative identity is `veto_items` and `item_policies` in `references/framework-catalog.json`.
- **Shared sections:** generated profile table, Evidence Contract (need → preferred evidence), Fixed Boundary Cases pointer, Evidence Reuse, Skill Ownership (which phase supplies which dimension).
- **Three generations of item writing:**
  - CORE-EEAT and CITE use five-column rows. CORE-EEAT adds Pass/Partial/Fail anchors for every item (§7) and worked examples for 10 items (§8).
  - ROAS, SEND and STAR use one full sentence per item, with no level anchors.
  - TALE, ECHO and RAMP use 2–6-word noun phrases ("voice rules", "proof assets", "accessibility"). Exactly one item in each has level wording: TALE A9, ECHO C3, RAMP P6.
- **Conditional items** (eligible for `na`) are declared only in the catalog, not in the tables.
- **Boundary examples:** `references/benchmark-boundary-examples.md` holds 70 frozen cases (facts JSON → expected state). They cover 20 of the 320 items.

## B. Scoring and verdict rules

**Where they live:** `references/scoring-semantics.md`, the `semantics` block of `references/framework-catalog.json`, and `scripts/rubric-score.py` (declared authoritative over prose). They are restated in `references/auditor-runbook.md` §4, `references/skill-contract.md` and `references/policy-kernel.md`. `README.md` carries only the four verdict words (line 239); every number and rule is reference-only.

- **Arithmetic:** dimension score is the mean of applicable item points ×10. Overall is the profile-weighted sum, in exact arithmetic, floored once.
- **Coverage:** 100% of applicable items must be pass, partial or fail. Otherwise the result is `NOT_SCORED`, with coverage, a best/worst interval and gaps.
- **Missing evidence:** an omitted item is `unknown`, "never `partial` or `fail`". Unknown needs a gap reason. `na` is allowed only for catalog-conditional items and needs a reason.
- **Evidence:** an observed state needs `{type, source, observed_at, confidence}`. Evidence dated after the run date is rejected.
- **Confidence:** type weight (measured 1.0, user-provided 0.8, calculated 0.8, estimated 0.5, proxy 0.4) times a confidence factor (1 / 0.75 / 0.5). A mean ≥0.85 is high, ≥0.65 medium, otherwise low.
- **Verdicts** (`scripts/rubric-score.py` lines 741–775):

| Condition | Status / verdict | Score |
|---|---|---|
| Incomplete, fewer than 2 failed vetoes | `NEEDS_INPUT` / `UNDECIDED` | none |
| Incomplete, 2 or more failed vetoes | `DONE` / `BLOCK` | none |
| Complete, 2 or more failed vetoes | `DONE` / `BLOCK` | raw kept, no final |
| Complete, exactly 1 failed veto | `DONE_WITH_CONCERNS` / `FIX` | final = min(raw, 59) |
| Complete, no veto, raw ≥75, no failed item | `DONE` / `SHIP` | final = raw |
| Complete, no veto, otherwise | `DONE_WITH_CONCERNS` / `FIX` | final = raw |

- A `SHIP` with low confidence adds a `confidence_caveat`.
- A veto fires only on a verified fail. `BLOCKED` is an execution state, never a negative verdict.
- Bands (90/75/60/40) are labels only. Scores "must not be compared across frameworks or profiles".
- TALE `full` aggregates verdicts (any BLOCK, else any UNDECIDED, else any FIX, else SHIP) and never averages.

## C. Auditor mechanics

- **Sequence** (runbook §2): declare framework, profile, target, date and context; freeze evidence; assign a state per expected item; build a JSON run per `references/audit-run.schema.json`; run the scorer; render the typed header; write only with permission.
- **Division of labour:** the model judges item states; the script does all arithmetic and the verdict. Without the scorer (standalone install) the auditor returns `NOT_SCORED` / `UNDECIDED` and writes nothing.
- **Auditor SKILL.md:** frontmatter `class: auditor`. `### Runtime Reads` lists the runbook, scoring semantics, its benchmark, `runtime-invocation.md` and the generated `references/auditor-runtime.md`. Only framework-specific sections stay inline; shared blocks sit between `GENERATED` markers.
- **Artifact:** Markdown with closed frontmatter per `references/audit-artifact.schema.json`, written to `memory/audits/<discipline>/YYYY-MM-DD-<topic>-<profile>.md`.
  - Fields: identity and versions, status, verdict, score_state, target, date, context, `key_findings[{title, severity, evidence}]`, coverage, confidence, veto_count, cap_applied, raw and final score.
  - It holds no per-item states.
  - `scripts/validate-audit-artifact.py` checks field consistency only.
- **Prompt contract:** `references/prompt-contracts/<auditor>.json`, generated, with schema `references/auditor-prompt-contract.schema.json`.
  - It holds SHA-256 hashes of the skill, both catalogs and five runtime sources.
  - It holds a role line, 9 directives, 6 execution steps, input and output contracts and authority flags.
  - It holds five evaluation variants: complete, missing-evidence, single-veto, multi-veto, persistence-authority.
- **Other schemas by purpose** (48 in total; only these were inspected beyond title and required fields):
  - Scoring: `framework-catalog`, `audit-run`, `audit-artifact`, `audit-loop-state`.
  - Operational evidence: `control-artifact` (five kinds) and `control-bindings`.
  - Registry: `registry-event`.
  - Run records: `run-event`, `turn-snapshot`, `save-point`, `run-envelope`.
  - Context selection: `context-*`.
  - Workflow: `workflow-graph*`, `workflow-loop-*`.
  - Capability and host profiles, topology (`system-catalog`, `skill-machine-contract`) and release receipts.
- **Audit loop:** `references/audit-loop-protocol.md` takes a FIX through proposal, owner accept, intervention and re-audit. It converges only on a SHIP with medium or high confidence, within 1–3 cycles.

## D. Protocol layer

Source: `references/state-model.md` and `protocol/*/SKILL.md`. Events go to `memory/events/<registry>.ndjson` and projections to `memory/projections/<registry>.json`.

| Registry | Owner skill | Human view | Stores |
|---|---|---|---|
| entities | entity-registry | `memory/entities/` | entity identity signals |
| creators | creator-registry | `memory/creators/` | pseudonymous creator records |
| claims | offer-claims-registry | `memory/claims/` | claim wording, evidence, disclosures, offers |
| consent | consent-registry | `memory/consent/` | consent and suppression |
| launches | launch-registry | `memory/launch-registry/` | stage, date, embargo |
| channels | channel-registry | `memory/channels/` | handles, cadence, content permissions |
| narrative | narrative-registry | `memory/narrative-registry/` | one complete versioned canon per brand |

- **Write versus read:** ordinary skills may only append `operation: propose` through `scripts/registry-events.py`. Accept, reject, upsert and transition need `owner-append` with a one-shot HMAC capability.
- **Owner Ritual:** the capability is minted from `AARON_REGISTRY_HOST_KEY` in a human shell outside any agent session (`references/registry-event-protocol.md`).
- **Enforcement in code:** capability signature, hash chain, `expected_revision`, idempotency.
- **Enforcement in hooks:** a git-ignore preflight on `memory/` writes, and validation of the audit sink.
- **Prose only:** shell and MCP memory mutations are "denied when identified".
- **Consequence:** accepted canon exists only after a manual ritual. Until then builders run on `dependency_status: approved-fallback`.
- **Memory tiers:**
  - HOT is `memory/hot-cache.md`: at most 80 lines and 25 KB, pointers of at most 3 lines, promoted only on explicit user authorization, reviewed after 30 days.
  - WARM is `memory/<discipline>/<skill>/YYYY-MM-DD-<topic>.md`, reviewed for archive after 90 days.
  - COLD is `memory/archive/`.
  - Promotion is "not an automatic consequence of score, veto, recency, frequency, or a hook".
- **Supersession:** only for the same unit, field and meaning with equal or higher authority. Otherwise keep both and open a conflict.
- **Conflict order:** consent replay, then registry projection, approved decision, WARM, HOT, COLD.
- **Tracked files:** `memory/README.md` and five inert templates.

## E. The four phases

- **Trace:** inventories and reconciles existing evidence (surfaces, category stories, buyer beliefs, defensible differentiators). It authors nothing.
- **Architect:** authors the durable system (arc, message house, voice and naming, story bank) and proposes canon.
- **Land:** derives per-surface and per-audience artifacts from accepted canon. The cascade planner requires "zero finished copy".
- **Evaluate:** one gate (the auditor) plus test design, resonance and drift monitoring.

**Handoff**

- Each skill writes a named WARM path that the next skill lists under Reads ("or pasted").
- Each emits the Handoff Summary YAML: status, objective, key_findings, evidence, assumptions, open_loops, recommended_next_skill.
- Message builders add `narrative_canon_id`, `narrative_canon_version`, `claims_projection_offset` and `dependency_status`.
- Edges are also declared in `references/workflow-graph.source.json` and checked against each `## Next Best Skill`.
- Chains stop on a visited-set hit or after three automatic handoffs.

**SKILL.md anatomy**

- Frontmatter: name, slug, displayName, summary, description, version, license, compatibility, homepage, when_to_use, argument-hint, and single-line JSON metadata.
- Body: purpose paragraph and "Scope guard"; Quick Start (three prompts); Skill Contract (Expected output, Reads, Writes, Promotes, Done when, Primary next skill, Handoff Summary); Data Sources; Instructions (6–9 numbered steps); Save Results; Reference Materials; Next Best Skill.
- 74 of 120 skills share that exact H2 sequence.
- Narrative skills run 1,475–1,757 words; the auditor is 1,059. Library bodies run 469–2,947 words with a median near 1,340. The enforced cap is 220 lines; the current maximum is 193.
- All 120 skills carry version 20.2.0.

**Descriptions**

- One line of 229–968 characters; the cap is 1,024.
- Form: `Use when the user asks to "…", "…", or "…"; produces <artifact>. Not for X — use <skill>.` followed by Chinese keywords.
- 118 of 120 carry the "Not for … use" clause. `scripts/check-routing.py` fails on duplicate quoted triggers.

## F. CI and validation

Everything is deterministic; no workflow calls a model.

- **`.github/workflows/validate-skill.yml`** (push and PR): `scripts/classify-change-impact.py` sets a tier, S0 to S3.
  - Always: PII scan, stdlib-only guard, syntax checks, version sync, generated-surface drift, workflow-graph check, and the smoke plan must list exactly 24 cases.
  - S1 and above: changed skills through `scripts/validate-skill.sh`, architecture, context budget, routing lint, eval structure lint, and 36 deterministic suites.
  - S2 and S3: all 120 skills, full unittest discovery, the 734-case plan count, and reproducible builds.
- **Other workflows:** nightly and release repeat the full tier. Weekly drift checks cover the GitHub About text, family repos and the upstream plugin standard. Badges refresh every six hours.
- **`scripts/validate-skill.sh`:** exits 1 on any FAIL and 0 on warnings.
  - It fails on frontmatter problems, name not matching the directory, description length, a missing required heading or auditor heading, an empty Next Best Skill, and broken links.
  - It only warns on a missing trigger phrase or a missing eval file.
- **`scripts/check-architecture.py`:** fails unless every discipline has exactly four phases of four unique skills.
- **`hooks/claude-hook.sh`:**
  - SessionStart injects a sanitized HOT excerpt.
  - PreToolUse denies unverified memory and audit-sink writes.
  - PostToolUse, PostToolBatch and Stop validate artifacts.
  - It always exits 0 and expresses decisions as JSON.
- **`.githooks/pre-commit`:** runs `scripts/check-pii.py --staged`.

## G. Evals and tests

- **Format:** `evals/<skill>/cases.md` for all 120 skills, about five one-line YAML objects each. Keys are id, type, status, target_skill, scenario, input_summary, expected_behavior and failure_modes.
- **Expected result:** prose assertions. For auditors this is usually the status, verdict and score triple.
- **Corpus:** 606 authored, 88 routing and 40 generated auditor variants, 734 in total. All 694 authored and routing cases are `status: simulated`; none is `real`.
- **Inputs:** one-sentence summaries. No case ships a page, canon or export to judge.
- **In CI:** `scripts/check-evals.py` lints structure ("NOT an eval *runner*"). Workflows only count the planned cases.
- **Model runs:** opt-in and owner-local, through `scripts/run-behavior-evals.py` and `scripts/adapters/codex-behavior-adapter.py`.
  - The candidate gets the scenario, input_summary and skill sources. The expected and forbidden behaviours go only to a separate, distinct judge model.
  - Each call uses a private workspace with `--ephemeral`, so contexts are fresh (read from flags).
  - The candidate runs once.
  - Results go to git-ignored `memory/runs/<uuid>/semantic-eval/`.
- **Verdict visibility:** hidden in form, leaked in substance. A case's input summary states "raw 80 verifies one material TALE-L1", and the auditor's own §2 example gives the same answer (FIX, final 59).
- **Reporting:** no pass rate, per-case result or repeat-run stability is committed. `evals/semantic-evidence-policy.json` requires 24 smoke cases passed within 30 days. The reliability study prescribed in `references/scoring-semantics.md` §8 (two blinded raters, kappa, ICC) has no results in the repository.
- **`tests/`:** about 65 unittest modules and 2 shell tests. `tests/test_benchmark_anchors.py` feeds the documented expected states to the scorer; no model classifies the facts.

## H. Weaknesses observed

1. **Thin items.** 37 of 40 TALE items are a phrase, yet `narrative/evaluate/narrative-quality-auditor/references/auditor-runtime.md` calls them "Complete item definitions: 40".
2. **SHIP rule stated three ways.**
   - The scorer requires no failed item.
   - The runbook rule line says only ≥75.
   - `references/skill-contract.md` says "Complete/no-veto is normally `SHIP`".
3. **Evidence is syntactic.** Any non-empty `source` string passes. Confidence is self-assigned, yet it gates SHIP caveats and audit-loop convergence.
4. **Artifact not bound to the scorer.** It has no item states, so the validator cannot confirm the score or the "no failed item" condition.
5. **Fixed count enforced.** The 4×4 = 16 shape is a CI failure condition, phase names must spell the framework acronym, and `CONTRIBUTING.md` says "Do not add a 121st Skill". One visible filler is `landing-optimizer` under `influencer/report/`.
6. **Layer inversion.** Narrative is declared L1, yet `positioning-truth-tracer` names `launch/research/positioning-mapper` its "sole upstream" and reads `memory/launch-registry/`. `audience-belief-mapper` reads an influencer skill's output.
7. **Pillar contradiction.** `message-system-architect` requires "three traceable value pillars", and its eval says "exactly three". TALE A2, the auditor guardrails and `narrative-registry` step 7 call three pillars optional. The same tension holds for 25/50/100-word boilerplates and the five-beat arc.
8. **Parallel scoring systems with different vocabularies.**
   - `references/expert-panel.md`: persona role-play scored 0–100, "<70 Veto-level", one-line rationale and no evidence.
   - `references/scoring-rubrics/visual-quality.md`: "Ship 80-100".
   - `references/humanizer-slop.md`: deduction scoring.
9. **Dangling reference.** `references/humanizer-slop.md` names a banned-word "single source of truth" in `references/skill-contract.md` Output Voice. That section contains no list.
10. **Claimed, not enforced.** The `CONTRIBUTING.md` checklist requires "validation checkpoints and at least one example". Only 30 of 120 skills have either heading, and the validator requires them for auditors only.
11. **Catalog and benchmark disagree on names.** CORE-EEAT C is "Content" versus "Contextual Clarity", and R is "Research" versus "Referenceability".
12. **Field with no effect.** `unknown_policy: needs-input` is validated but never read by the scoring logic.
13. **Judged though measurable.** CORE-EEAT O01 (heading hierarchy), C02 (first 150 words), O05 (JSON-LD), T03 (HTTPS), Exp02 (≥10 sensory words) and Ept01 (bio >30 words) are model-assigned states. `content-quality-auditor` references no measuring script. Echo rate and boilerplate word counts in narrative skills are also model-computed.
14. **Version labels drift in prose.** "v17", "v18", "v19" and 20.2.0 coexist. The §6 table in `references/scoring-semantics.md` is broken by an interposed paragraph.
15. **Eval prompt coaching.** The candidate template adds instructions a real host would not send ("express ordered components explicitly as 'first' and 'then'").

## I. What would not transfer to UI/UX design

- **Compliance vetoes:** FTC disclosure, unsubscribe and suppression, consent basis, ad-platform policy, follower fraud. Design has different hard stops; accessibility conformance is the likely analogue (inferred).
- **Registries:** claims/offers, consent, creators, channels and launches are specific to marketing operations. The append-only, owner-accepted pattern transfers. The seven subjects do not (inferred).
- **Outcome truth sets:** attribution, incrementality, CAC, opens and privacy-inflated open rates, and the proxy/measured split built around closed ad and social platforms.
- **"Keyless Tier 1" connectors:** `scripts/connectors/` holds SEO, social and launch scrapers.
- **Owner Ritual:** the HMAC ceremony exists because claims and consent carry legal weight. It is heavy for design decisions (inferred).
- **Distribution machinery:** bilingual SkillHub fields, hermes and openclaw metadata, bot rosters, release receipts and engineering-maturity scoring.
- **Narrative-first dependency tuple:** `narrative_canon_id` and `claims_projection_offset` assume a messaging canon upstream of every artifact.
