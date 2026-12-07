# Survey of three design-skill libraries: plugin87, borghei (design-auditor) and Owl-Listener

This is a read-only survey made on 6 December 2026 for the caliper project of three repositories as they stood then, taken as ideas only, with no text or code copied. The weaknesses listed are observations about the files at that date, marked "inferred" where they are inferences.

The three repositories are plugin87/ux-ui-agent-skills, borghei/Claude-Skills (the design-auditor skill only) and Owl-Listener/designer-skills. Each was cloned shallowly and read; nothing inside them was run except counting and parsing files. All file paths below are relative to each repository's root.

---

## 1. plugin87/ux-ui-agent-skills (v3.1.1)

**License.** MIT (`LICENSE`, "Copyright (c) 2026 Thientan Soparat"). There is no NOTICE file. The only requirement is to keep the copyright notice in copies.
- The 2,144 "design systems" in `design-systems/library/*/DESIGN.md` are descriptions of third-party brands' sites, such as 12Go, Accenture and AKQA. Their own provenance is not covered by the MIT file (inferred). I did not find a statement about where they came from.

**Structure.**
- It is packaged three ways: as a Claude Code plugin (`.claude-plugin/`, with hooks and an MCP server in `mcp/`), as an npm CLI (`bin/cli.js`), and as copyable skill folders.
- It has 26 skills in `.claude/skills/*/SKILL.md`, per `stats.json`.
- Skills are short routers, mostly 36-50 lines. The biggest are `data-dashboard` (178 lines), `design-doctrine` (171), `design-screen` (167) and `grill-me` (135). The average is about 4.5 KB.
- The real content is in plain reference files: `tokens/*.json` (14 files), `components/*.md` (11), `accessibility/*.md` (6), `taste/*.md` (3), `workflows/*.md` (9) and `frameworks/` (20). `.claude/rules/` holds 7 more rule files.
- `CLAUDE.md` (320 lines) holds a request-to-skill router table.
- A skill's anatomy is frontmatter, a "Requirements" block, a "Step 0: is the kit here?" check, then numbered steps that load reference files by relative path.
- If the kit is missing, the skills drop into a "guidance-only mode" that forbids stating any measured number.

**Domain coverage.**
- It covers tokens (DTCG), 52 components, accessibility, UX writing, motion, taste and aesthetics, Figma sync, token builds, performance and governance.
- It has no research, information architecture or flows (only a `prototype` skill).
- Sources named:
  - WCAG 2.2 A/AA/AAA, POUR, and APG-style ARIA patterns.
  - Nielsen's 10 heuristics (`workflows/design-review.md`).
  - A crosswalk to Material 3, Apple HIG, Fluent, Carbon, shadcn and Radix (`design-systems/crosswalk.md`).
- It names no Laws of UX (no Fitts or Hick matches found).
- Review findings carry a W3C "Understanding SC" URL as their source.

**How rubrics become checks.** This repo has the strongest deterministic layer of the three.
- `scripts/` holds about 52 gates, 34 of them needing a browser (Playwright, axe) and 18 working on files only.
- Examples:
  - `verify_states` (real computed contrast in default, hover and focus states)
  - `verify_keyboard`
  - `verify_target_size`
  - `verify_overflow` and `verify_responsive` (280 to 951px, plus 1.25x font scale)
  - `verify_reduced_motion`
  - `verify_rtl` and `verify_thai`
  - `verify_interactive` (a control that declares `aria-sort` or `aria-pressed` must change when clicked)
  - `lint_hardcodes`, `lint_intent` and `slop_tells`
- `scripts/gate.mjs` wraps any gate and writes a receipt: gate name, file, SHA-256 of the file at measurement time, exit code and printed numbers.
- A receipt expires when the file changes.
- A gate with no browser normally prints SKIPPED and exits 0. The rule is to set `DS_REQUIRE_BROWSER=1` (the receipt wrapper always sets it), which turns that into a failure.
- Judgement is left to a `design-critic` agent (`.claude/agents/design-critic.md`). It is adversarial, runs in a forked context that never sees the maker's reasoning, and must render the work at 1280 and 390 px in light and dark and click every control.
- Its rule 3 is that every finding must name evidence: file and line, a number from a named script, or a specific screenshot observation.

**Gating and verdicts.**
- `scripts/accuracy_report.mjs` gives an all-or-nothing `N/N` line.
- The Stop hook (`hooks/stop-require-measurement.mjs`) blocks finishing if an HTML page was edited without a live passing receipt. It deliberately lets the turn end when a Stop hook is already active, and it downgrades to "say it's unmeasured" when there is no browser.
- `workflows/design-review.md` also has a 1-10 rubric. Six weighted dimensions (20/20/20/20/10/10) feed a formula, and findings are rated Critical, Major, Minor or Enhancement.
- Evals:
  - `evals/` runs cold-start briefs through 15 gates. `evals/RESULTS.md` logs blind-subagent runs with provenance.
  - `evals/critic-answer-key.json` holds planted defects invisible to every gate. A meta-test checks that the gates really miss them.
  - `plugin-evals/` checks skill routing: trigger cases plus near-miss cases that must not trigger.
  - `tests/` holds 26 meta tests and unit tests, and CI runs them.

**Ideas worth borrowing.**
1. Hash-stamped measurement receipts, so a number only counts while the file is unchanged.
2. A Stop hook that blocks claiming done without receipts.
3. "SKIPPED is not a pass": missing tooling fails loudly.
4. A critic in a forked context with a mandatory evidence rule.
5. Planted-defect fixtures with a hidden answer key, which test the critic and not only the gates.
6. Routing evals with near-miss cases.
7. Interactive-truth checks (does the control actually change state).
8. A decision order (needs, accessibility, consistency, aesthetics, developer experience) with taste explicitly lowest.

**Weaknesses.**
- It is large and tightly coupled: skills are routers that need the whole kit, and the guidance-only fallback is thin.
- It is web and HTML only. The gates run on rendered pages, so React source is covered only through `scripts/render_framework_source.mjs`.
- Taste is judged only by the model plus heuristic scripts (`slop_tells`, `taste_audit`).
- Eval evidence is mostly the author's own runs (several "contaminated", i.e. run in-session).
- It relies on the "2,144 systems" and "52 gates" headline counts, which are marketing-style.
- Its ban on emoji and dashes is a house style, not a design principle.

---

## 2. borghei/Claude-Skills, design-auditor only (`engineering/design-auditor/`)

**License.** The `LICENSE` heading is "Commons Clause License Condition v1.0 + MIT" (Licensor: Amin Borghei).
- The Commons Clause forbids "Sell"ing the software, including a hosted or consulting product whose value derives substantially from it.
- The notice must be carried in copies.
- This is not an open-source license under the OSI definition (inferred). The skill's frontmatter says `license: MIT + Commons Clause`.
- There is no NOTICE file.
- Because we are only taking ideas and no text, the practical risk is low, but we cannot reuse any code or wording.

**Structure.**
- The repo has 420 `SKILL.md` files across many business domains (`engineering/` has 105 entries). It is packaged with registries (`skills.json`, `.claude-plugin/marketplace.json`) and Codex, Gemini and Cursor shims, such as `.codex/skills/design-auditor` (a symlink).
- design-auditor is one skill. Its `SKILL.md` is 203 lines.
- It has 4 reference docs, 4 JSON data files and 10 Python scripts of 224-334 lines each. They are stdlib-only and offline.
- `assets/` has paired sample inputs: flawed and "sound" pages that should pass, plus `malformed_*` files that should exit 2.
- Its anatomy is: frontmatter (name, description, version, tags, tool list); When to Use (with "Not for" lines); Clarify First; a 6-step Workflow; Quick Start with real command output; Exit Codes; Tools table; Anti-Patterns in a "Mistake / Why it happens / Instead" form; Files; Scope and Limitations.
- Neighbouring skills sit in other folders: `engineering/interface-refinement` (the fixer), `engineering/a11y-audit`, and `product-team/design-direction`, `product-team/ui-design-system` and `product-team/ux-writing`. I did not study these.

**Domain coverage.**
- The 12 categories in `engineering/design-auditor/references/scoring-model.json` are hierarchy, typography, color, spacing and layout, interaction states, navigation and IA, responsive, accessibility, motion, microcopy, AI slop and performance.
- Sources named: WCAG 2.2 (a POUR checklist with the 2.2 additions marked), Nielsen's 10 heuristics, Gestalt principles, and APCA mentioned as a caveat.
- It has no research, flows or handoff.

**How rubrics become checks.** The scripts do three things.
- Contrast ratios for color pairs, with the closest passing color suggested and `ui` size at 3:1. `scripts/color_contrast_checker.py` uses the WCAG 2.x formula.
- Token compliance of CSS against a token file, expressed as a percentage. It covers colors, spacing, font sizes, radii, shadows, z-index and transitions.
- A regex-based slop detector over HTML and CSS: stock gradients, a 3-column icon grid, hero templates, pricing tables, buzzword density, and heavy use of large radii or shadows.

Everything else is model judgement. `scripts/design_scorer.py` only aggregates the 12 category scores and findings that the agent types in. The skill says this plainly and tells the agent to say which parts were measured and which judged. It is explicit that every other WCAG criterion is a by-hand check.

**Gating and verdicts.**
- Exit codes are 0 (clean), 1 (findings) and 2 (unusable input). Flags such as `--level`, `--min-compliance` and `--threshold` set the gates.
- The scorer produces three independent letter grades: Design (A+ to F), AI Slop and Accessibility.
- The design score is a weighted sum. The 12 weights add to 0.95 and a 0.05 coherence weight makes up the rest.
- The slop grade is a count of findings at or above a confidence threshold: 0 gives A, up to 2 B, up to 5 C, up to 8 D, more F. The confidence values come from the patterns, and I could not verify their calibration.
- `assets/contract.json` lists runs with declared exit codes. `scripts/skill_contract_check.py` at the repo root verifies them and also catches orphan scripts and unused arguments.
- I did not find the checker wired into the CI workflows I grepped (inferred: not enforced there).
- There are no usability or quality evals beyond the contract runs.

**Ideas worth borrowing.**
1. Separate grades per concern instead of one blended score.
2. Be explicit about which half was measured and which was judged. The Anti-Patterns section says that a clean slop scan does not mean the design is good.
3. Paired flawed and sound fixtures plus malformed inputs, checked by exit-code contracts.
4. A three-code exit convention, with 2 meaning "unusable input" so it is never mistaken for a pass.
5. A "closest passing color" suggestion, so a failure comes with the fix.
6. Token compliance as a percentage with a threshold gate.
7. "Clarify first": ask only the two or three inputs that matter.
8. "Not for X, use Y" lines for routing between skills.

**Weaknesses.**
- The Design grade is mostly self-reported by the model. The weights (0.10, 0.08, and so on) are arbitrary, with no stated basis.
- The slop detector is regex-only, tuned to marketing landing pages. It reads no JSX, and its confidence values are unvalidated.
- The reference docs carry unsourced percentages ("automated testing catches about 30%, manual about 50%, assistive technology about 20%" in `references/accessibility_checklist.md`).
- There is no rendering and no browser, and states or keyboard behaviour are never measured.
- The `[PROVEN]` and `[RECOMMENDED]` tags are asserted rather than evidenced.
- The repo's volume (420 skills) suggests a lot of generated padding elsewhere (inferred, not read).

---

## 3. Owl-Listener/designer-skills (v2.0.0 marketplace, 1.0.1 changelog)

**License.** MIT (`LICENSE`, "Copyright (c) 2026 MC Dean"). There is no NOTICE file. The `.claude-plugin/marketplace.json` description says four other collections "are pulled in from their own repos", and those are not part of this clone.

**Structure.**
- The repo ships 9 Claude Code plugins, one per folder. Each has a `.claude-plugin/plugin.json`, `skills/<name>/SKILL.md` and `commands/*.md`. There are also Gemini CLI extensions under `.gemini/`.
- It has 111 skills and 34 commands by directory count. `INDEX.md` says 111 skills, and `CHANGELOG.md`'s "97 skills, 30 commands" is out of date.
- Skills by plugin:
  - design-research (14), design-systems (11), ux-strategy (12), ui-design (19), interaction-design (22), prototyping-testing (10), design-ops (9), designer-toolkit (7), visual-critique (7).
- Skills run from 22 to 120 lines, with a median around 42.
- Anatomy, from `SKILL_TEMPLATE.md`:
  - Frontmatter with `name` and a `description` under 400 characters that contains a "Use when ..." sentence and a boundary line ("For X, use `other-skill`").
  - An H1, then "You are an expert in...", then "What You Do", then the core concept, then Best Practices, plus common failures in some skills.
- Commands are workflow chains such as `/visual-critique:critique-screen` (`visual-critique/commands/critique-screen.md`), which runs seven critique skills and merges them into a P1-P3 fix list.
- `INDEX.md` routes by situation ("A screen is wrong and I can't say why") and has a "Frequently confused" section.

**Domain coverage.**
- It is the broadest on UX: research (personas, JTBD, card sorts, diary studies, surveys), strategy, IA, service blueprints, flows, wireframes, tokens, components, theming, motion, localization, loading and error states, forms, onboarding, handoff and design ops.
- Named sources:
  - Nielsen's heuristics, WCAG (referenced in 9 skills), Apple HIG and Material touch sizes, Gestalt laws and Laws of UX (one skill each for Fitts, Hick, Miller, Jakob, Tesler, Doherty, Zeigarnik, peak-end, serial-position, von Restorff and aesthetic-usability).
- These are cited in the text by name, with no links.

**How rubrics become checks.**
- There is nothing deterministic for design checking: no scripts, no contrast calculation and no browser.
- `scripts/` contains only repo hygiene checkers, `lint-frontmatter.py` and `check-contribution-safety.py` among them.
- Everything is model judgement. The critique skills (for example `visual-critique/skills/critique-color/SKILL.md`) ask for the "actual measured ratio" and give a three-step output (Observation, Problem, Fix) with a `pass / minor issue / major issue` rating per dimension. Nothing enforces or computes the ratio.
- `prototyping-testing/skills/heuristic-evaluation/SKILL.md` uses Nielsen's 0-4 severity scale. `critique-screen` uses P1-P3, and there is no scoring formula.
- No file:line or selector evidence is required.

**Gating and verdicts.**
- There are no verdicts, thresholds or evals.
- The only tests are CI lint checks on frontmatter (`.github/workflows/lint.yml`). They check that `name` matches the directory, kebab-case, a "Use when" sentence, no cross-plugin references, and that skills load across runtimes. The linter parses with PyYAML specifically because a hand-rolled parser let a bug ship (issue #27).

**Ideas worth borrowing.**
1. Description discipline: what it produces, "Use when", and "For X, use Y" to separate neighbouring skills, enforced by a linter.
2. A situation-first index and a "frequently confused" table.
3. Critique split into narrow single-dimension skills that a command composes and de-duplicates into one prioritised list.
4. The "What it does not cover" subsections (the Fitts's Law skill: motor time only, not decision time).
5. Output format of Observation, Problem, Fix, plus a per-dimension rating.
6. Manifest and contribution checks for packaging (marketplace consistency, runtime-load checks).
7. A contribution-safety check against promotion and unsafe instructions.
8. A one-command entry (`start-here`) that asks what you are working on and routes.

**Weaknesses.**
- The skills are thin: most are lists of principles an expert model already knows. Many "Laws of UX" skills read as padding (inferred).
- Nothing is measured or evidenced, and there is no gating.
- The skill that tells the model to "flag every failing pair with its measured ratio" gives it no way to measure.
- Some figures are unsourced ("German +20-35%", "reduce saturation 10-20%").
- Its counts drift: `CHANGELOG.md` says 97 skills and 30 commands, while `INDEX.md` and the directories show 111 and 34.
- Trigger quality is checked only by the description linter, with no routing evals.

---

## Cross-repository takeaway (inferred)

- plugin87 has the evidence machinery: receipts, hooks, browser gates, critic evals.
- borghei has a good measured-versus-judged separation and a small contract-test idea, with a weaker evidence base.
- Owl has the best topic breadth and routing and description hygiene, and no verification at all.
- A new library could combine Owl's coverage and routing hygiene with plugin87's evidence rule, and keep borghei's honesty about which part of a grade was measured.
