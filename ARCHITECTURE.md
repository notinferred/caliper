# Architecture

How the library is built, for a reader with no context. Decisions and the alternatives not chosen are in [DECISIONS.md](DECISIONS.md); what to do next is in [ROADMAP.md](ROADMAP.md); what each discipline owns is in [TAXONOMY.md](TAXONOMY.md).

Status marks used here: **decided** (the owner decided it), **proposed** (written by an agent, not ratified by the owner), **open** (no decision yet), **not built**.

## 1. What the library is

caliper is a library of skills for making software products: instruction files that an AI coding agent (Claude Code) loads when a task needs them. It is packaged as a Claude Code plugin, public at notinferred/caliper, under Apache-2.0. **Decided** (D27).

It follows the pattern of Aaron He Zhu's marketing skills library, [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) (Apache-2.0; studied at commit `41af076`): his structure, none of his content. Section 8 maps his elements to this library.

The state before 7 December 2026 was a different design (a web interface audit library with rule lists and measuring scripts). It is kept under the git tag `v0.1-web-audit` and is superseded. DECISIONS.md explains why.

## 2. Levels and disciplines

The library is split by one question: **which kind of decision does this discipline own?** **Decided** (D28). The disciplines, levels, border rules and terms are defined in TAXONOMY.md; this page does not repeat them.

| Level | What sits there | Status |
|---|---|---|
| Strategy | Product (DIS-01): the decisions every other discipline inherits and does not re-decide | Decided; not built |
| Disciplines | Design (DIS-02), Architecture (DIS-03), Engineering (DIS-04), Writing (DIS-05), Operations (DIS-06) | Decided; only Design exists, as a skeleton |
| Moments | Orders the disciplines' work for one dated occasion that needs two or more of them; decides nothing | Decided; not built |
| Shared records | Plain files in the user's project; each record has one owner | Decided (D82) |

Design is built first and Product next; the others are later (**decided**, D31). Until Product exists, Design reads a product brief that the owner fills in by hand (**decided**, D30).

Each discipline has a folder at the top of the repository (`product/`, `design/`, `architecture/`, `engineering/`, `writing/`, `operations/`, `moments/`) with a `README.md`. Only `design/` holds skills.

## 3. The pattern every discipline follows

**Decided** (D32), as Aaron has it:

- **Four phases with names of their own**, and a folder per phase holding that phase's skills. There is no fixed number of skills per phase. (ISO 9241-210 calls Design's phases iterative, so work can enter at any phase and go back; that is the standard's statement, not a decision of the owner's.)
- **One named framework** of a few general principles, each with its reason. Each phase is answerable for making one principle true (D48).
- **One gate**: an audit skill in the last phase that judges the work by applying each principle and its reason to the case in front of it. It is not a list of automated tests (D50). Measurements may be evidence; they are never the verdict. Its verdict words are SHIP, FIX, BLOCK and UNDECIDED (D51).
- **One entry command** per discipline, which takes an optional phase and picks one skill.
- **One router** for the whole library, which decides which discipline owns a request and hands it to that discipline's entry command.

Testing and quality are not a discipline: each discipline checks its own work in its last phase and its gate (D39).

## 4. Design today

Design's four phases are fixed, from the four design activities of ISO 9241-210 (clauses 7.2 to 7.5): understand, specify, produce, evaluate (**decided**, D42).

| Part | Where | Status |
|---|---|---|
| What Design decides, its phases, its skills | `design/README.md` | Written |
| The kinds of decision Design makes, one skill each | `design/TAXONOMY.md` | **Decided** (D90); existing skills being mapped onto it (D89) |
| Framework: FACE (Fit, Achievable, Clear, Evidenced), one principle per phase, with the verdict and evidence rules | `design/FRAMEWORK.md` | **Decided** (D59 to D67) |
| Understand phase | `design/understand/`: `research-synthesis` | Moved from the first design with only the edits needed to stop it pointing at removed things; needs rework, to write the context of use (D73) |
| Specify phase | `design/specify/`: `task-requirements`, `project-principles` | `task-requirements` written new (D85); `project-principles` moved from produce and renamed (D74), needs rework |
| Produce phase | `design/produce/`: ten skills | Moved in the same way; need rework |
| Evaluate phase | `design/evaluate/`: `user-evaluation`, and `design-audit`, the gate | Both written new; the gate follows the framework and was tried only by hand on two invented cases |
| Entry command | `commands/design.md` (`/caliper:design [phase] <request>`) | Written |

Each phase answers for one principle: understand for Fit, specify for Achievable, produce for Clear, evaluate for Evidenced. Specify's `task-requirements` serves Achievable, and produce's skills serve Clear, written for web pages; understand's skill does a different job, and evaluate's `user-evaluation` serves Evidenced, while its gate judges all four.

The moved skills still assume web pages in places: HTML elements, CSS pixels, WCAG thresholds as checks, and folder names from the first design. `design/README.md` lists each skill and what is wrong with it. Nothing has been run end to end on a real project.

## 5. The router

`commands/auto.md` (`/caliper:auto <request>`) asks the split question, applies the main border rules from TAXONOMY.md, and runs the owning discipline's entry command. If the owner is not built, it says which discipline owns the request and that caliper does not have it yet; it never handles the request with another discipline's skills. Both commands are marked `disable-model-invocation: true`, so only a person runs them and they do not compete with the skills for automatic loading.

## 6. Shared records

The records live in the user's project, in one visible folder, `caliper/`, with a subfolder per discipline (**decided**, D68 to D72). The files are plain Markdown, git is their history, and changes to them are shown to the user and written only after a yes (D8, still in force). There is no separate memory system (D16) and no settings file (D71). Every skill reads the product brief first, then the records it names, and says which ones it worked without (D72).

`/caliper:setup` (`protocol/setup/`) creates the folder from `protocol/templates/`; `protocol/references/shared-files.md` describes each record.

| Record | Owning discipline | Written by today |
|---|---|---|
| `product/brief.md` (the product brief) | Product | The owner, by hand |
| `design/context-of-use.md`, `design/tasks.md`, `design/evaluations/` (what Fit, Achievable and Evidenced are judged on) | Design | `task-requirements` for `tasks.md`; `user-evaluation` for `evaluations/`; the context of use by the owner, by hand, until `research-synthesis` is reworked (D73) |
| `design/principles.md`, `design/voice.md` | Design (voice reopened when Writing is built, D75) | `project-principles`, `voice-and-tone` |
| `design/research/` | Design | `research-synthesis` |
| `design/map.md`, `flows/`, `layouts/`, `components/`, `states/`, `forms/`, `keyboard/` | Design | The produce skills |
| `decisions.md` | Each entry by the discipline that made the decision | Any skill, appending |

Each record has one owning discipline (D82).

## 7. Packaging and checks

The manifest, `.claude-plugin/plugin.json`, lists every folder that holds skills under its `skills` key: today `./design/understand/`, `./design/specify/`, `./design/produce/`, `./design/evaluate/` and `./protocol/`. Claude Code loads `<skill>/SKILL.md` from each listed folder. A phase folder with no skill is not listed, because a listed folder with no skill would point the manifest at nothing; the check enforces that the list matches the folders that hold skills.

The skills, commands and documents are all Markdown. The only code in the repository is that check: `scripts/check.mjs`, its tests in `tests/check.test.mjs`, and a `package.json` that exists so `npm run check` works. It is JavaScript because Claude Code already needs Node, so nothing has to be installed. It judges nothing about anyone's design: it catches slips in the repository's own wiring, such as a skill whose name does not match its folder or a command that lists a skill that is gone. Aaron's library has the same kind of check, in shell and Python.

`npm run check` (`scripts/check.mjs`, tested by `tests/check.test.mjs`) reads files only: no model, no network, no dependencies. It checks skill frontmatter and description pattern, that every skill sits in a Design phase folder or in `protocol/`, that every file a skill or command points to exists, that the two command tables match the skills and discipline folders (a discipline with skills is marked "skeleton" or "built", one without is "not built"), that every discipline folder has a README, and that the manifest lists exactly the folders that hold skills. CONTRIBUTING.md has the full list. GitHub Actions runs the same command on every pull request. `claude plugin validate . --strict` checks the manifest; run it before a pull request.

The `taxonomy/` folder holds the evidence reports and the sorting test behind TAXONOMY.md. The `studies/` folder holds what was read before the library was designed: the study of Aaron's library, surveys of five design-skill libraries, notes on the plugin formats, and the lead's record of the owner's decisions on 7 December 2026.

## 8. Mapping to Aaron's library

| His element | Kept as he has it | Adapted, and why | Dropped, and why |
|---|---|---|---|
| Four strata: strategy, channels, orchestration (Launch), protocol | Strategy level, a row of disciplines, a level for occasions, shared records underneath (D30) | Disciplines are split by kind of decision, not by channel (D28). The occasion level only orders work and decides nothing (D37, D38) | |
| Strategy discipline (Narrative) that every channel inherits | Product is the level the others inherit from (D30) | Not built yet; a hand-filled brief stands in | His claims and consent records: they serve legal exposure in marketing |
| Seven disciplines, each with its own four phase names and a folder per phase | Four phases with their own names, a folder per phase (D32) | Design's phase names come from ISO 9241-210 (D42); the other disciplines' phases are provisional until built | |
| Exactly four skills per phase, enforced by CI | | | No fixed count (D32): a fixed count produces filler skills |
| Named framework (TALE, ECHO, …) paired with the phases | One named framework per discipline, one principle per phase (D48) | A few general principles, each with its reason, holding for any interface (D49); Design's is FACE (D59) | |
| Benchmark of short items, scored per item | | | Replaced by principles applied with their reasons (D32, D50): the owner wanted judgement, not item lists |
| One auditor gate per discipline | One gate in the last phase (D32) | Judges by applying principle and reason to the case (D50) | |
| Verdicts SHIP, FIX, BLOCK, UNDECIDED | The four words (D51) | A verdict follows from four judgements by order, BLOCK, FIX, UNDECIDED, SHIP (D62) | Points, the 75 threshold and veto counting: not calibrated against people (D62) |
| Entry command per discipline; `/auto` router | Both (D32): `/caliper:design`, `/caliper:auto` | The router decides by the taxonomy's split question | |
| Registries: append-only logs, one owner skill each, signed acceptance | One owner per record | Plain files, owner approves changes that set rules (D8) | Event logs and signatures: the weight serves marketing's legal exposure |
| Memory tiers | | | No separate memory (D16): the records are the durable state |
| Skill anatomy and description pattern | Contract block (reads, writes, done when, next skill); "Use when … Not for …" | Frontmatter limited to `name` and `description` (D19) | His other frontmatter fields |
| CI | Scripted checks only | A layout check, no verdict or rule tests | Badges, release receipts and the like |
| Evals | | | Removed from the main line with the first design (D53); whether the gate gets a small set of sample cases is decided in the Refine stage, after real trials (D67, D79) |
| Capability tiers, connectors, many hosts, translations, hooks | | | Claude Code only (D27); the rest not needed (D23) |
