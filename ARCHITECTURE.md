# Architecture

Status: approved by the owner on 2026-12-06, with one open item (the project for the end-to-end run, see section 10). Every decision and the alternatives rejected are in [DECISIONS.md](DECISIONS.md).

This library, called `caliper`, is a set of skills (instruction files an AI coding agent loads on demand) for UI/UX design work. It reuses the architecture of [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) (Apache-2.0, read at commit `41af076`) and none of its content.

## 1. What Aaron's architecture is

Read from his README, `docs/system-architecture.md`, `references/auditor-runbook.md`, `references/scoring-semantics.md`, the eight benchmark files, `protocol/`, the Narrative discipline, `commands/auto.md`, the CI workflows and `evals/`.

- **Four strata.** L1 Strategy (Narrative: the brand message every channel inherits), L2 Channels (five peer disciplines), L3 Orchestration (Launch: a time-boxed moment across channels), L4 Protocol (shared state).
- **Seven disciplines, each a four-phase loop** with its own phase names, exactly four skills per phase, 16 per discipline. CI fails if a discipline is not 4 × 4.
- **Framework → benchmark → auditor gate.** Each discipline has a named framework (TALE, ECHO, …), a benchmark file listing its items, and one auditor skill. The model assigns each item a state; a script computes the score and the verdict.
- **Verdicts.** `SHIP`, `FIX`, `BLOCK`, `UNDECIDED`. Items score pass 10, partial 5, fail 0. `SHIP` needs every applicable item observed, a weighted score of 75 or more and no failed item. One failed veto item gives `FIX` with the score capped at 59; two or more give `BLOCK`; any missing evidence gives `UNDECIDED`.
- **Registries.** Seven append-only event logs with one owner skill each. Other skills may only propose; an owner accepts with a signed capability created by a person outside the agent session.
- **Router.** `/auto` picks one skill chain at the smallest useful depth; `--deep` is opt-in.

Weaknesses found, which the improvements below answer:

- Most benchmark items are a two-to-six-word phrase with no check or evidence rule (37 of 40 in TALE).
- Evidence is any non-empty string, and confidence is self-assigned.
- The saved audit holds no per-item states, so its verdict cannot be recomputed.
- The rule for `SHIP` is stated three different ways across files.
- Scoring numbers are in reference files only, not the README.
- Several items a script could measure are judged by the model.
- Evals are one-sentence scenario summaries that state the answer; no pass rate or repeat-run result is committed.
- The fixed 16 produces filler and a layer inversion (the L1 discipline reads from an L3 skill).

## 2. Mapping to UI/UX design

Each row is kept, adapted or dropped.

| Aaron's element | Keep as is | Adapt: what changes and why | Drop: why |
|---|---|---|---|
| Four strata and their order | Strategy first, protocol underneath, one episodic cross-layer stratum | L2 holds four design layers in place of five channels. They are ordered by dependency (structure constrains interface, and so on); his channels are peers | |
| Top strategy layer (Narrative) | One canon that every other layer must read before producing work | It becomes **Intent**: product context, audience, design principles, voice. Every skill reads the Intent files first and records which version it used, as his builders record the canon version. The rule for missing Intent is in section 3 | The claims and consent tuple: it exists for legal exposure in marketing |
| Four-phase flow | Four phases; the gate sits in the last | One shared phase vocabulary across all layers, in place of seven sets of names. Phases are a facet (an independent attribute), and a cell may be empty | Phase names that must spell the framework acronym |
| Framework → benchmark → auditor gate | The chain itself; model assigns judged states, a script computes the verdict | Every benchmark rule is written out in full (section 5), since a short phrase leaves the model to guess what is checked. Anything a script can measure is decided by a script. The saved audit keeps the result of every rule, so the verdict can be recomputed | |
| Named frameworks | | Each benchmark is named after its layer and has a stable three-letter ID. A second set of brand names is one more vocabulary to learn | Four-letter acronyms and the fixed 4 dimensions × 10 items |
| Verdict vocabulary | `SHIP` / `FIX` / `BLOCK` / `UNDECIDED`; a veto fires only on a verified failure; missing evidence is never a pass or a fail | The rule that produces each verdict changes (section 6): severity decides, with no weighted score | The 10/5/0 points, the 75 threshold, the 59 cap, "one veto fixes, two block" |
| Status separate from verdict | The distinction between "the audit could not run" and "the gate said no" | Reduced to one coverage line: what was checked, what was not and why | The four status codes |
| Registries | One owner per shared file; everyone else reads or proposes | Plain files in the user's project, versioned by git (section 4). Changes to the Intent files and to `exceptions.md` are shown to the user as a proposal and written only when the user says yes, since those files set the rules every later skill follows. Inventories of tokens and components are generated from the code by a script and never hand-edited, since the code is the source of truth | Event logs, projections, signed acceptance, the seven marketing subjects |
| Memory (hot / warm / cold tiers) | | | No separate memory system in version 1: the protocol files are the durable state, and the host already keeps its own project memory |
| Router | One front door; smallest useful path; routes to one skill, never a menu | One router skill with a quick mode for small changes (section 7) | Per-layer commands, routing shards and a `--deep` mode: not needed at this size |
| Skill naming | Lowercase hyphenated names; auditors share a suffix; descriptions follow "Use when … Not for X, use Y" | Skills are named after what they produce (`user-flows`, `design-tokens`); every gate ends in `-audit`. The plugin name `caliper` is the prefix, as the host namespaces skills as `/plugin:skill` (for example `/caliper:design`). No layer prefix on names, no second slug, no bilingual fields | Role names |
| Skill count per layer | | A layer has as many skills as needed. Each skill records the reason it exists: people ask for the task, or an established standard requires it | The fixed 16, an even grid, a per-layer floor and the CI check that enforces it |
| Skill anatomy | Contract block: reads, writes, done-when, next skill | Header fields are only `name` and `description` (the only portable ones). The body aims for under about 500 words, with detail in reference files loaded only when needed, so the skill costs little context when it loads | Twelve frontmatter fields and the full anatomy |
| CI | Deterministic checks only: skill lint, catalog checks, generated-file drift, verdict-rule tests | Scripted only, no model. Runs as one local command and on GitHub Actions. Adds tests of each measuring script against sample pages. Model-run evals stay local and their results are committed | Badges, sibling-repo drift, bot rosters, release receipts, change-impact tiers |
| Evals | A case per skill; expected result hidden from the model under test | Real sample pages and files with planted defects, an answer key the gate cannot read, three runs per sample, committed pass rates (section 8) | One-line simulated scenarios |
| Capability profiles (Lite / Pro / Governed), connectors, 70-host distribution, nine README translations | | | One host (Claude Code), no external data sources, no capability tiers in version 1 (each can be added later) |
| Hooks | | Not in version 1. A hook that runs measured checks after an edit could be added later; plugin hooks fire in every session where the plugin is loaded, so it would need to be opt-in | The seven lifecycle hooks guarding memory writes |

## 3. Taxonomy

### Purpose

The taxonomy has two jobs, and every split must serve one of them:

1. Route any design request to exactly one starting skill.
2. Give every benchmark item exactly one owning gate.

### Why the starting list was changed

The starting list was a single sequence: Intent → Research → Structure → Interface → Interaction → Content → Accessibility → Delivery. That list splits on three different questions at once. Intent, Structure, Interface, Interaction and Content are parts of a design. Research is an activity. Accessibility is a quality that applies to every part. Delivery is a moment in time. A list that mixes questions puts one item in several places: a contrast failure would belong to Interface and to Accessibility, and a usability test to Research and to Structure.

So the taxonomy is faceted (decision D1): three independent attributes, each answering one question.

| Facet | Question it asks | Positions |
|---|---|---|
| Layer | Which part of the design is being decided? | Intent · Structure · Interface · Interaction · Content · Delivery |
| Phase | What is being done to it? | Discover · Define · Apply · Verify |
| Quality | Which cross-cutting quality does this item protect? | accessibility · performance · none |

Skills are placed by layer and phase. Benchmark items carry all three. Two consequences differ from the starting list:

- **Research is the Discover phase, not a layer.** Research skills exist; they sit in the layer whose decisions they inform.
- **Accessibility is a quality, not a layer.** Each accessibility item has one owning layer (contrast belongs to Interface, keyboard access to Interaction, alternative text to Content, headings to Structure). The `accessibility-audit` skill still exists, because people ask for it by that name: it runs every accessibility-tagged item across the layers and returns one verdict. Each accessibility rule is owned by exactly one layer's benchmark, so no rule is counted twice. Treating accessibility as a late layer would also invite fixing it last.

### Levels and layers

The four levels are kept from Aaron's architecture. L1 Strategy holds Intent. L2 Design holds Structure, Interface, Interaction and Content, in that order, since each constrains the next (structure constrains interface, and so on). L3 Release holds Delivery. L4 Protocol holds the shared files and the router.


| ID | Layer | Stratum | Decides | Does not cover |
|---|---|---|---|---|
| INT | Intent | L1 Strategy | Who it is for, what they need to do, the principles and voice that settle trade-offs | Marketing positioning, business strategy |
| STR | Structure | L2 Design | What exists, how it is grouped, named and connected; the paths through it | Visual layout of a screen |
| INF | Interface | L2 Design | How it looks at rest: layout, type, colour, spacing, tokens, component form | Behaviour over time |
| ACT | Interaction | L2 Design | How it responds: states, feedback, forms, keyboard and focus, motion | Wording of messages |
| CON | Content | L2 Design | What it says: labels, messages, instructions, terminology | Long-form marketing copy |
| DEL | Delivery | L3 Release | Whether the built product matches the design and is fit to ship | Deployment, hosting |
| — | Protocol | L4 Protocol | Shared files, the router | |

**Intent rule.** Every skill reads the Intent files (`product.md`, `principles.md`, `voice.md`) first and records which version it used. If they are missing the skill still works, marks its output "no intent on file", and the gates report that. Reason: refusing to work until Intent exists blocks quick tasks, while reading Intent as optional with no flag leaves nothing to show that a screen was designed without knowing the audience.

### Phases

| Phase | Meaning | Typical output |
|---|---|---|
| Discover | Learn what exists and what is needed | Findings with their evidence, an inventory |
| Define | Decide and write it down | A file in the protocol layer, or a spec |
| Apply | Change the real product to match | Edited code or design files |
| Verify | Measure and judge against the benchmark | An audit with a verdict |

### Skills

Each skill needs a trigger, an input, an output, and a reason it earns a place (people ask for it, or an established standard requires it). All of v1 is built in one build.

| ID | Skill | Phase | Trigger | Input | Output | v1 |
|---|---|---|---|---|---|---|
| INT-1 | `research-synthesis` | Discover | Raw interview notes, tickets or session notes need turning into findings | The raw material | Findings, each tied to its source quotes | yes |
| INT-2 | `product-context` | Define | No product context file, or it is stale | Answers, existing docs, findings | `product.md` | yes |
| INT-3 | `design-principles` | Define | Trade-offs keep being settled ad hoc | `product.md` | `principles.md`, with the order in which principles win conflicts | yes |
| INT-4 | `voice-and-tone` | Define | Copy sounds inconsistent | `product.md`, sample copy | `voice.md` with do and don't examples | yes |
| INT-5 | `intent-audit` | Verify | Before design work starts on a new product or feature | The three files | Verdict | yes |
| INT-6 | `research-plan` | Discover | A study needs planning | A question to answer | Interview guide or test plan | later |
| STR-1 | `information-architecture` | Define | Sections, navigation or naming need designing or reworking | Content list, `product.md` | Site or app map, navigation model | yes |
| STR-2 | `user-flows` | Define | A task spans several screens | The task, the map | Flow with entry, steps, decisions and error paths | yes |
| STR-3 | `structure-audit` | Verify | Navigation or a flow needs checking | Map, flows, or the running product | Verdict | yes |
| STR-4 | `findability-test` | Discover | The structure needs testing with people | The map | Card-sort or tree-test plan and analysis | later |
| INF-1 | `design-inventory` | Discover | Before changing visual design in existing code | The codebase | Token and component inventory, generated by script | yes |
| INF-2 | `design-tokens` | Define | Colours, type, spacing need a system | Inventory, `principles.md` | Token set | yes |
| INF-3 | `visual-layout` | Define | A screen needs hierarchy, grid and spacing decided | Outline of the screen, tokens | Layout spec or the edited screen | yes |
| INF-4 | `component-spec` | Define | A component is new or inconsistent | The component, inventory | Anatomy, variants, states, semantics | yes |
| INF-5 | `interface-audit` | Verify | A screen's visual design needs checking | Rendered page and source | Verdict | yes |
| ACT-1 | `state-design` | Define | A screen handles only the happy path | The screen or component | Loading, empty, error, success, disabled states | yes |
| ACT-2 | `form-design` | Define | A form is being designed or has drop-off | Fields and rules | Field order, validation timing, error recovery | yes |
| ACT-3 | `keyboard-and-focus` | Define | Anything interactive beyond links and buttons | The component or flow | Tab order, focus movement, key bindings | yes |
| ACT-4 | `interaction-audit` | Verify | Behaviour needs checking | Running page | Verdict | yes |
| ACT-5 | `motion-design` | Define | Animation is being added | The interaction | Purpose, duration, reduced-motion behaviour | later |
| CON-1 | `ux-writing` | Define | Labels, errors, empty states or confirmations need writing | The screen, `voice.md` | The copy, in place | yes |
| CON-2 | `content-audit` | Verify | Interface copy needs checking | Rendered page or source strings | Verdict | yes |
| CON-3 | `terminology` | Define | The same thing has several names | Source strings | Glossary with preferred terms | later |
| DEL-1 | `build-ui` | Apply | Implementing or changing UI in code | The request, protocol files | Code that follows them, with measured checks run | yes |
| DEL-2 | `accessibility-audit` | Verify | "Is this accessible?", or before release | Running page and source | Verdict on WCAG 2.2 AA items across layers | yes |
| DEL-3 | `release-audit` | Verify | Before shipping | Running page and source | One verdict from all gates plus Delivery items | yes |
| DEL-4 | `handoff-spec` | Define | Design must be passed to someone else to build | Protocol files, specs | One buildable document | later |
| PRO-1 | `design-setup` | — | First use in a project | The project | Protocol folder; pointers to existing design files | yes |
| PRO-2 | `design` (router) | — | Any design request with no skill named | The request | Hands off to one skill | yes |

24 skills and 7 gates in v1, 5 skills later. Empty cells are deliberate: Intent has no Apply phase, and most Apply work is one skill (`build-ui`), since building a screen touches Interface, Interaction and Content together.

### Gates

| Gate | Benchmark | Main sources of items |
|---|---|---|
| `intent-audit` | INT | ISO 9241-210:2019 (users, tasks and context of use); caliper conventions for principles, voice and traceability to research |
| `structure-audit` | STR | WCAG 2.2 (page titled, info and relationships, bypass blocks, meaningful sequence, multiple ways, consistent navigation, consistent help); axe-core and WAI-ARIA Authoring Practices best practice (heading outline, landmarks); Nielsen heuristic 2; caliper conventions (navigation shown, a way back and out of a task) |
| `interface-audit` | INF | WCAG 2.2 (contrast, reflow, resize text, text spacing, orientation, use of colour, non-text contrast, images of text); GOV.UK Design System (primary action); caliper conventions (visual hierarchy, grouping by proximity, use of the project's tokens) |
| `interaction-audit` | ACT | WCAG 2.2 (keyboard, focus, target size, pointer and motion input, name, role and value, input purpose, errors, authentication, timing, movement, audio and flashing, status messages); Nielsen heuristics 1, 3, 5, 9 |
| `content-audit` | CON | WCAG 2.2 (text alternatives, link and button names, link purpose, language, captions and media alternatives, headings and labels, error suggestion); Nielsen heuristics 2, 4, 9; the project's `voice.md` |
| `accessibility-audit` | View: every item tagged accessibility | WCAG 2.2 A and AA, plus three best-practice rules (axe-core, WAI-ARIA Authoring Practices) that are minor and never block |
| `release-audit` | DEL plus all of the above | web.dev Core Web Vitals; Chrome Lighthouse best practices; W3C ACT rule b4f0c3 (zoom); caliper conventions (failed requests, broken images, build matches the specs on file) |

## 4. Protocol layer

Files in the user's project, in a `design/` folder at the top level. The files are meant to be read and edited by people, so the folder is visible and not hidden. Git is the history. If a project already uses a `design` folder for something else, `design-setup` asks for another location and records it.

| File | Holds | Written by | Read by |
|---|---|---|---|
| `product.md` | Product, audience, key tasks, platforms, constraints | `product-context` | All |
| `principles.md` | Design principles and their conflict order | `design-principles` | All |
| `voice.md` | Voice, tone, word list | `voice-and-tone` | Content skills, `build-ui` |
| `inventory/` | Tokens and components found in the code | The inventory script only | Interface skills, `build-ui`, gates |
| `decisions.md` | Dated design decisions with reason and alternatives | Any skill, by appending | All |
| `exceptions.md` | Benchmark items the owner has accepted as failing, with reason and expiry (section 6) | Proposed by a gate; written only when the user says yes | Gates |
| `research/` | Findings, each tied to verbatim quotes | `research-synthesis`, when the user says yes | `product-context`, `information-architecture`, `intent-audit` |
| `structure/` | `map.md` (site or app map) and `flows/` (one flow per task) | `information-architecture`, `user-flows`, when the user says yes | Later Define skills, `build-ui`, `structure-audit`, `release-audit` |
| `interface/` | `layouts/` (screen layouts) and `components/` (component specs) | `visual-layout`, `component-spec`, when the user says yes | Interaction skills, `build-ui`, `release-audit` |
| `interaction/` | `states/`, `forms/` and `keyboard/` specs | `state-design`, `form-design`, `keyboard-and-focus`, when the user says yes | `build-ui`, `interaction-audit`, `release-audit` |
| `audits/` | Saved audits with every item state | Gates only | `release-audit`, later runs |

**Approval rule.** Changes to `product.md`, `principles.md`, `voice.md` and `exceptions.md` are shown to the user as a proposal and written only when the user says yes. Reason: these files set the rules every later skill follows, so a silent change would change all later work. `decisions.md` is append-only and any skill may append. Only gates write to `audits/`, so an audit always comes from a check and not from an edit. Findings and specs (`research/`, `structure/`, `interface/`, `interaction/`) are also written only when the user says yes, since later skills treat them as decided; the specs are what `release-audit` checks the built page against (rule DEL-008).

If a project already keeps this information elsewhere (a `DESIGN.md`, a tokens file), the protocol file points to it and does not copy it.

## 5. Benchmark items

One catalog per layer is the single source; the readable benchmark file and the README tables are generated from it. "Item" and "rule" mean the same thing here.

| Field | Content |
|---|---|
| ID | Layer prefix and three-digit number (`INF-012`). Never reused; retired items are marked, not deleted |
| Statement | One plain sentence that is true when the item passes |
| Method | `measured` (a script decides) or `judged` (the model decides) |
| Check | The script and threshold, or the steps to judge it |
| Evidence | What a finding must point to: file and line, selector, measured value, or screenshot region |
| Severity | `veto`, `major` or `minor` |
| Quality | `accessibility`, `performance` or none |
| Source | The standard and clause, with its URL |
| Not applicable when | The only condition under which the item may be `n/a` (field `not_applicable_when`); left out when the item always applies |

No item states a number that its source does not state.

## 6. Verdict rule

Each applicable item ends in one of four states: `pass`, `fail`, `unknown` (no evidence, or the check could not run), `n/a`. There is no partial state and no weighted score.

| Verdict | Rule, checked in this order |
|---|---|
| `BLOCK` | At least one veto item is a verified `fail` |
| `UNDECIDED` | No veto fails, but at least one veto or major item is `unknown` |
| `FIX` | Every veto and major item is observed; at least one major item fails |
| `SHIP` | Every veto and major item is observed and passes. Minor failures are listed |

A measuring script that cannot run (no browser, page unreachable) exits with its own code and its items are `unknown`, never `pass`. A judged finding with no evidence pointer is rejected by the validator and the item stays `unknown`. Every finding is labelled `measured` or `judged`. The pass rate is reported for trend only and never feeds the verdict. A report is one verdict plus one coverage line saying what was checked, what was not, and why.

### Exceptions

Only major and minor rules can be excepted. Each exception carries a reason and an expiry date. A veto rule cannot be excepted, since a veto marks something that must not ship. An excepted rule is still reported but does not count toward the verdict. An exception past its expiry date no longer applies, so accepted failures cannot sit unnoticed. Exceptions are stored in `exceptions.md` under the approval rule in section 4.

Why no score: Aaron's `SHIP` already requires zero failed items, so his 75 threshold acts only through partial states, and his own text calls the scores advisory until a reliability study that has not been run. Of the five design repositories surveyed, four compute a score and none reports calibrating it against people.

## 7. Router and quick mode

`/caliper:design <request>` is the one router skill. It routes to one skill by layer and phase. If the request names a small change to existing UI (one component, one string, one style), quick mode applies: make the change through `build-ui`, run only the measured checks on what changed, and report those results scoped to the change. Quick mode never returns `SHIP` for a layer, since it did not check the layer.

## 8. Proving the gates

- **Automated checks** use scripts only, no model. They run as one local command and on GitHub Actions. They cover: skill file format; every benchmark rule has all its fields and a source; generated files match the catalog; the verdict rule gives the right answer on fixed cases; each measuring script gives the right exit code on sample pages (0 pass, 1 findings, 2 could not run).
- **Gates** are tested with `claude plugin eval`. Each gate gets real sample pages and files, some known-good and some with planted defects. The expected verdict is stored where the gate cannot read it. Each sample runs three times, each in a fresh session with only the plugin loaded. The fix-and-rerun rounds use Sonnet, and one confirming pass uses Opus, to keep cost down while checking the result on the stronger model.
- **Routing** has a separate test: realistic requests, including near-misses, must reach the right skill; agreement and unplaced requests are measured. There are no trigger tests per skill, as they would roughly double the test sessions.
- Reported per gate: pass rate, and how often repeated runs of the same fixture agree.

## 9. Packaging

A Claude Code plugin. Skills live flat at `skills/<name>/SKILL.md`, since the plugin docs do not document deeper nesting; layer and phase are recorded in the catalog. Measuring scripts are Node with Playwright (a browser driver) and axe-core (an accessibility rule engine), called with the plugin root path. Both are installed inside the library folder, with the browser in a cache folder inside it, and both are ignored by git. Nothing is installed globally. The licence is Apache-2.0. The repository is a local git repository with commits at milestones, marked as made by the agent. The router is a skill, since commands have been merged into skills. The portable frontmatter fields are `name` and `description` only.

Measured checks need something a browser can render, or source files. For native mobile or desktop UI the gates fall back to judged items from screenshots, and measured items stay `unknown`.

## 10. Open

The project for the end-to-end run is not chosen. The owner will name it when the build is done.

Everything else is decided: see [DECISIONS.md](DECISIONS.md).
