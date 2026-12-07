# Design skill libraries for AI coding agents: impeccable and ui-craft

A read-only survey made on 6 December 2026 for the caliper project of the two repositories (pbakaus/impeccable and educlopez/ui-craft) as they stood then, taken as ideas only with no text or code copied. The weaknesses listed are observations about the files at that date, marked "inferred" where they are inferences.

Both repositories were cloned shallowly and only read; no script from either was run. File paths below are relative to each repository's root.

## impeccable (pbakaus)

### 1. License
`LICENSE` is Apache-2.0 (`package.json` has `"license": "Apache-2.0"`, and the SKILL.md frontmatter says "Apache 2.0"). `NOTICE.md` lists third-party material:
- `skill/reference/ios.md` and `skill/reference/android.md` are distilled from ehmo's `platform-design-skills` (MIT).
- Two fonts are under OFL 1.1.
- DuckDuckGo autoconsent is MPL-2.0 in `extension/walks/consent-rules.js`.

Apache-2.0 only requires attribution if text is copied.

### 2. Structure
- It is a single skill, `skill/SKILL.src.md` (70 lines, byte cap 7,500), with 24 sub-commands: craft, shape, init, document, extract, critique, audit, polish, bolder, quieter, distill, harden, onboard, animate, colorize, typeset, layout, delight, overdrive, clarify, adapt, optimize, live and generate.
- Each command is a playbook in `skill/reference/*.md`, 5 to 496 lines. The largest are `critique-rubric.md`, `document.md`, `harden.md`, `live.md` and `critique.md`.
- Five sub-agent definitions are in `skill/agents/`.
- Packaging is multi-host. `.claude-plugin/marketplace.json` and `plugin.json` (v4.13.1) point at `./plugin`. Generated copies sit under `.cursor`, `.codex`, `.gemini`, `.kiro`, `.opencode`, `.pi`, `.hermes`, `.agents` and others, plus a VS Code extension and a browser extension.
- A Rust "engine" (`crates/`, 20+ crates) is the detector and CLI. The skill calls it through a launcher, `skill/scripts/impeccable`.
- Loading is staged. SKILL.md tells the agent to run `impeccable context` once, load one command playbook, and read `skill/reference/craft-floor.md` before any UI edit.
- `scripts/token-budget.json` caps the byte size of every LLM-facing file and each common use's pre-edit load. It is enforced at build time.
- Rules carry stable IDs such as `<!-- rule:skill-ban-gradient-text -->` (152 unique IDs in `skill/`).
- Two project files carry context: PRODUCT.md (who and why) and DESIGN.md (the visual system). The skill reads them.

### 3. Domain coverage
- Visitor modes: Persuade, Operate, Read, Experience. These change how ambitious the output should be.
- Topics: typography, colour (OKLCH), layout and spacing rhythm, motion, states, UX copy (`clarify`), accessibility, responsive, performance (`optimize`), theming, i18n and RTL, edge cases (`harden`), onboarding and empty states. It also covers native iOS and Android, a design system (`document`/`extract`), and variants chosen in the live browser.
- Named sources: Nielsen's 10 heuristics (scored), WCAG (contrast ratios, SC 2.5.8 target size), a cognitive-load model with an 8-item checklist, personas, the peak-end rule, and Apple HIG and Material through the ios/android files.
- It has little formal research or information-architecture method beyond the critique.

### 4. How rubrics become checks
This is the strongest part of the repo.
- `impeccable detect` is a compiled engine. It scans files, URLs, or a running Chromium or Electron app over CDP (`--cdp`). It reads rendered pixels for contrast, including a 6x6 grid sample of background images (`crates/core/src/checks/sampled_contrast.rs`).
- Output formats are JSON, GitHub annotations and SARIF 2.1.0. Exit 0 is clean, 2 is findings, 1 is an operational failure. Other features are `--list-rules`, `--scope`, inline ignores, `--report-unused-ignores`, `--changed`, `--fix` (dry-run by default) and a wiring before/after check.
- Rules have a severity and an advisory flag. The contract is documented in `docs/CLI-CONTRACT.md`.
- Hooks for Claude Code, Codex, Cursor, Copilot and others run the detector after each edit. Findings are split into an immediate tier and a deferred tier that runs at the Stop event (`skill/reference/hooks.md`).
- The measured/judged split is explicit. `skill/reference/audit.md` says "keep deterministic findings separate from visual judgment". `skill/reference/critique.md` says an empty result must be reported with what was scanned, "never as clean: the detector does not judge layout".
- Design judgement (specificity, hierarchy, heuristics) is left to the model. `skill/reference/typeset.md` ends with "A clean scan is a floor, not proof".
- Reporting: findings are tagged P0 to P3 with location (component, file, line), impact, WCAG reference and a recommended command. Critique findings get IDs (F1, F2...) so later runs can mark each one fixed or still open.

### 5. Gating and evals
- Scores:
  - `audit` gives five dimensions scored 0 to 4, totalling /20, with bands (18-20 Excellent down to 0-5 Critical).
  - `critique` gives Nielsen's 10 heuristics scored 0 to 4, totalling /40. Not-applicable heuristics renormalise the total, and the report must print the applicable maximum.
  - Audit also gives an Implementation Integrity pass/fail verdict, and snapshots are saved so later runs can show a trend.
- Critique runs an isolated design review (A) and detector evidence (B) as two separate sub-agents. If it falls back to one context, the report must open with a "DEGRADED" banner.
- Tests:
  - `tests/oracle/` holds golden-file behaviour tests for every CLI verb.
  - `crates/detect/tests/` are Rust tests with fixtures.
  - `tests/skill-behavior/` runs LLM-backed scenarios on several models.
  - `tests/skill-behavior/activation.eval.mjs` measures whether the skill's description makes a model load it (recall, with a floor of zero false positives).
  - CI also covers releases and token budgets.

### 6. Ideas worth borrowing
1. Keep detector findings separate from the model's judgement, and run the detector's output isolated from the judging agent until the judgement is done, so it cannot anchor it.
2. "Not clean, just unscanned": always report what was scanned.
3. Visitor modes that change which rules apply.
4. A short "floor" file (checks plus category defaults) that is always loaded before editing. The brief wins over the floor, and a few items are bans.
5. A byte budget on skill files.
6. Stable rule IDs, with a tiered per-edit versus end-of-session hook.
7. Persisting findings with IDs so re-runs can mark each as fixed or still open.
8. A skill-activation eval that measures false positives.

### Weaknesses
- It is very large (about 5,200 files, 24 commands) and tied to a Rust engine and launcher. That is heavy to imitate (inferred).
- Heuristic scores of 0 to 4 are model-assigned, with no calibration against humans stated in the files I read. The lines "most real interfaces score 20-32 out of 40" and "5 is genuinely excellent" are assertions.
- Several bans are taste, not evidence. Examples are no eyebrows, no side stripes and no hero metrics, although "category defaults, not bans" softens them.
- The command list overlaps (bolder, quieter, delight, overdrive) (inferred).
- I did not find invented statistics, but I did not read all 5,566 lines of the reference files.

## ui-craft (educlopez)

### 1. License
`LICENSE` is MIT, "Copyright (c) 2026 Eduardo Calvo". There is no NOTICE file. Attribution only applies if copying.

### 2. Structure
- There are four skills:
  - `skills/ui-craft/SKILL.md` is 393 lines and is the main one.
  - There are three style presets: dense-dashboard, editorial and minimal (97 to 113 lines each).
- There are 34 reference files in `skills/ui-craft/references/` (about 8,400 lines in total), 25 slash commands in `commands/`, and two read-only agents in `agents/`: `design-reviewer` and `a11y-auditor`.
- Packaging: a Claude Code plugin (`.claude-plugin`), Codex, Cursor (`rules/*.mdc`), Gemini and OpenCode builds. There is also an MCP server (`mcp/`), an npm detector (`ui-craft-detect`) and a Go installer CLI (`cli/`). `distribution-manifest.json` and `scripts/check-*` verify that the pieces agree.
- SKILL.md anatomy:
  - Quick Start "Top 12" rules.
  - Knobs: CRAFT_LEVEL, MOTION_INTENSITY, VISUAL_DENSITY and DESIGN_VARIANCE, each 1 to 10. They are fallback defaults used only when the user does not specify.
  - A Routing table that maps intent to a reference file, plus a `route_task` MCP tool.
  - A required discovery phase before coding.
  - A "Ladder": 0 Ask, 1 Direct, 2 Persist, 3 Enforce.
- References are loaded on demand through that routing table.

### 3. Domain coverage
- Topics: layout, typography, colour, tokens, motion, sound, forms, components, dashboards, dataviz, AI chat, accessibility, responsive, copy, state design, modern CSS, themes, three outcome recipes (auth, dashboard, landing), personas, and a brief and spec workflow.
- Named sources: Nielsen's 10 plus "6 Design Laws" in `skills/ui-craft/references/heuristics.md`, Hick's and Fitts's laws, WCAG 2.1 AA, APCA, Apple HIG (the most mentioned), and Material.
- Information architecture and user research get little coverage.

### 4. How rubrics become checks
- `scripts/detect.mjs` is a zero-dependency Node script. It has 43 rules (`scripts/detect/rules.mjs`), mostly regex or line-based, such as `transition-all`, `purple-cyan-gradient`, `no-focus-visible`, `a11y/icon-only-button-no-label`, `forms/placeholder-as-label`, `state/missing-empty-or-error`, and dark-pattern, copy and type rules.
  - Each rule has a severity (critical, major or warn), a one-line fix and, for some, an auto-fix.
  - Exit 0 means clean or warnings only, 1 means errors, 2 means an argument error. Output can be JSON or SARIF, with GitHub Actions and git-hook installers and diff-scoped review comments.
  - A URL mode optionally uses puppeteer or plain fetch.
- A separate `evals/quality/` score runs from 0 to 100:
  - It starts at 100 and subtracts 8 per critical, 4 per major and 1 per warning for anti-slop, 2 per token finding, and 8 or 4 per critical or major accessibility finding from five static checks (`evals/quality/a11y-static.mjs`).
  - Grades are A at 90 or above down to F below 60.
- Not deterministic: contrast (APCA) is only listed as a rule the `a11y-auditor` agent should apply (`agents/a11y-auditor.md`). I found no contrast calculation or axe in the scripts. Hierarchy, "squint test" and the finish-bar criteria (`skills/ui-craft/references/finish-bar.md`) are model judgement or manual procedure.
- Reporting: tables of Critical, Major or Warning with `file:line`. `skills/ui-craft/references/review.md` has an Evidence Gate. A finding must cite a rule, trace file:line to the rendered pixels, and give exactly one fix. A falsification pass tries to disprove each finding. The report also lists "Left alone" items (deliberate non-changes) and a verdict.

### 5. Gating and evals
- `/finalize` (`commands/finalize.md`) needs `.ui-craft/brief.md` or it stops. It runs the detector, a token check and the 10-pass finish bar, then gives a READY, NOT READY or BLOCKED verdict. "Done" means zero Critical and zero Major findings in every pass. Minor findings must be written down and accepted.
- Evals:
  - `evals/quality/baselines.json` holds expected score ranges per fixture. Slop fixtures score 0 to 78 and designer fixtures score 90 to 100.
  - `evals/build/*` has six build scenarios, with recorded transcripts and an `EVAL.mjs` scorer. It checks, for example, that a "Craft Read" line was emitted before any code.
  - The scoring and MCP tools have unit tests.
  - Description-trigger query sets run through the skill-creator optimiser.

### 6. Ideas worth borrowing
1. An Evidence Gate with a falsification pass and a "Left alone / Passed" section, so omissions are visible.
2. A required brief that records principles and the order in which they win conflicts, so findings can be overridden by cited principle.
3. Surface-specific acceptance lists (dashboard, landing, auth), with machine-readable data.
4. A mechanical score with published baselines per fixture.
5. Style presets as small separate skills.
6. A stated process of a fixed pass order, where later passes would invalidate earlier ones.
7. Writing the numeric threshold, a "how to verify" step and a "when it doesn't apply" note for each pass.
8. A pre-code "Craft Read" line that a test can check for.

### Weaknesses
- Heavy reliance on regex checks. Because they only match patterns in source, they can neither see the rendered result nor verify real contrast.
- Several numeric claims are given without a source in the files I read:
  - 3 to 5 accent placements per viewport, attributed to Hick's Law.
  - 2% luminance and 4% dark-mode deltas.
  - "Exit ~75% of entrance duration".
  - "≤3 font weights".
- Some rules are taste stated as fact: "NEVER default to blue", "uppercase = template", and uneven radii.
- The 0 to 100 score is an invented weighting; I found no validation against users (inferred from the absence in the files read). The 1 to 5 heuristic score has no calibration stated.
- Agents say "do not restate" the rules, and the actual thresholds sit in the references, so agent behaviour depends on the model reading them (inferred).
- Version and mirror sprawl (a `scripts/check-mirror-copies.mjs` script exists to control it) increases maintenance (inferred).

## Comparison for our design
- impeccable is stronger on measurement. It has a compiled, rendered-page detector with a documented exit-code contract and an explicit "scanned versus clean" rule.
- ui-craft is stronger on review discipline. It has an Evidence Gate, a brief-gated verdict, and fixture-calibrated scoring.
- Neither separates "measured" from "judged" in the score itself:
  - impeccable keeps them as separate assessments.
  - ui-craft folds regex findings into one number.
- Neither makes the model's judgement findings carry an evidence field of the same kind as detector findings.
