# Decisions

Decisions that are expensive to reverse, each with the alternatives rejected. Every decision below was approved by the owner on 2026-12-06. One item is still open, at the end.

## D1. The taxonomy is faceted: layer × phase × quality

Status: approved by owner · 2026-12-06

Skills are placed by layer (which part of the design) and phase (what is done to it). Benchmark items also carry a quality tag (accessibility, performance). Reason: the taxonomy must route a request to one skill and give each benchmark item one owning gate, and a single list that mixes parts, activities and qualities puts one item in several places. This follows from D2, D3 and D4.

Rejected:
- **One ordered list of eight layers** (Intent → Research → Structure → Interface → Interaction → Content → Accessibility → Delivery). It splits on three questions at once, so contrast would belong to Interface and to Accessibility.
- **Aaron's grid as is** (discipline × four phases × four skills). It is also two facets, but every cell must hold exactly four skills, which produced filler in his library.

## D2. Research is the Discover phase, not a layer

Status: approved by owner · 2026-12-06

Research skills sit in the layer whose decisions they inform. Reason: research is an activity, and Aaron's pattern already makes it the first phase of every discipline.

Rejected: a Research layer. Its skills would each also belong to another layer (a tree test to Structure, interview synthesis to Intent).

## D3. Accessibility is a quality with its own cross-layer gate, not a layer

Status: approved by owner · 2026-12-06

Each accessibility rule is owned by exactly one layer's benchmark and tagged. `accessibility-audit` runs all tagged rules and returns one verdict. Reason: accessibility criteria apply to every layer, and a late accessibility layer invites fixing it last.

Rejected:
- **An Accessibility layer with its own benchmark.** Every item would duplicate, or be taken from, a design layer's benchmark.
- **No accessibility skill, items only.** People ask for an accessibility audit by name.

## D4. One shared phase vocabulary; empty cells allowed; no fixed skill count

Status: approved by owner · 2026-12-06

Phases are Discover, Define, Apply, Verify for every layer. A layer has as many skills as are needed, and each skill records the reason it exists: people ask for the task, or an established standard requires it. Reason: a fixed count forces skills with no use case.

Rejected:
- **Per-layer phase names and a fixed count per phase** (Aaron's 4 × 4, enforced by CI). It produces filler.
- **An even grid** of skills across layers and phases. Some cells have no honest skill.
- **A per-layer floor** on skill count. It forces the same filler in small layers.

## D5. Verdicts come from item severity, with no weighted score

Status: approved by owner · 2026-12-06

States are pass, fail, unknown, n/a. Checked in this order: `BLOCK` on any verified veto failure; `UNDECIDED` when a veto or major item is unknown; `FIX` on any major failure; `SHIP` otherwise. The pass rate is shown for trend only. Reason: a verdict from severity can be explained in one sentence, and a score cannot be validated.

Rejected:
- **Aaron's rule** (10/5/0 points, weighted mean, `SHIP` at 75 with no failed item, one veto caps at 59, two block). The threshold acts only through partial states, the weights are unvalidated, and counting vetoes lets one blocking failure pass as `FIX`.
- **Severity rule plus a displayed score band.** A number beside the verdict invites reading it as the result.

Consequence: a partial state does not exist, so an item must be written so that pass or fail is decidable.

## D6. One catalog per layer is the source of benchmark items, and every rule is written out in full

Status: approved by owner · 2026-12-06

Each item has ID, statement, method, check, evidence, severity, quality, source, applicability. Every rule is written out in full, not as a short phrase, so the model is not left to guess what is checked. The saved audit keeps the result of every rule, so the verdict can be recomputed. The benchmark reference file and README tables are generated from the catalog. IDs are never reused.

Rejected:
- **Prose benchmark files with a separate machine catalog** (Aaron's layout); his two disagree on dimension names.
- **Aaron's gate chain as is**: short phrases, the model deciding everything, and summary-only audits that cannot be recomputed.

## D7. Measured and judged are separate, and every finding needs evidence

Status: approved by owner · 2026-12-06

Anything a script can measure is decided by a script, which exits 0 (pass), 1 (findings) or 2 (could not run). The model decides the rest. A finding must point to a file and line, a selector, a measured value or a screenshot region; a validator rejects one that does not. A check that could not run leaves its items unknown. Reason: a script gives the same answer every run, a model may not.

Rejected: model-assigned states for measurable items; evidence as free text.

## D8. The protocol layer is plain files in the project, versioned by git

Status: approved by owner · 2026-12-06

One owner skill per file. Inventories of tokens and components are generated from the code by a script and never hand-edited. Changes to the three Intent files (`product.md`, `principles.md`, `voice.md`) and to `exceptions.md` are shown to the user as a proposal and written only when the user says yes, since those files set the rules every later skill follows. `decisions.md` is append-only and any skill may append. Only gates write to `audits/`.

Rejected:
- **Append-only event logs with signed owner acceptance** (Aaron's registries). That weight exists for legal exposure around claims and consent, which design decisions do not carry.
- **Skills writing Intent files directly without asking.** A silent change would change all later work.

## D9. Claude Code plugin, flat skills folder

Status: approved by owner · 2026-12-06

The host is a Claude Code plugin only. `skills/<name>/SKILL.md`, with layer and phase in the catalog. Portable frontmatter only (`name`, `description`), so skills stay valid under the open Agent Skills spec.

Rejected: nested `layer/phase/skill` folders (Aaron's layout); deeper nesting under `skills/` is not documented for plugins.

## D10. Benchmarks are named after their layer

Status: approved by owner · 2026-12-06

Each benchmark has a three-letter ID (INT, STR, INF, ACT, CON, DEL) and its rules are numbered in that style (`INF-001`). Reason: one vocabulary to learn.

Rejected:
- **Acronym brand names.** In Aaron's library the acronym fixed the number of dimensions and the phase names.
- **Layer names now, brand names later.** It adds a second vocabulary for no gain.

## D11. Gates are proven with real samples and a hidden answer key

Status: approved by owner · 2026-12-06

`claude plugin eval`. For each gate: real sample pages and files, some known-good and some with planted defects. The expected verdict is stored where the gate cannot read it. Each sample runs three times, each in a fresh session; pass rate and run-to-run agreement are committed. A separate routing test checks that realistic requests reach the right skill. The fix-and-rerun rounds use Sonnet; one confirming pass uses Opus.

Rejected:
- **One-line scenario cases** (Aaron's evals); they state the answer in the input.
- **Trigger tests for every skill.** They roughly double the test sessions.
- **Sonnet only.** Nothing confirms the result on the stronger model.
- **Confirming on Fable.** It is the model the owner's own sessions use, so it is the most representative, but the confirming pass could exceed the approved budget.

## D12. The four levels are kept

Status: approved by owner · 2026-12-06

L1 Strategy holds Intent. L2 Design holds Structure, Interface, Interaction and Content, in that dependency order (each constrains the next). L3 Release holds Delivery. L4 Protocol holds the shared files and the router. Reason: the levels order the work by what depends on what, and Aaron's four map onto design without change.

Rejected: none considered; the structure was kept from Aaron's architecture.

## D13. The Intent rule: read first, record the version, work without it

Status: approved by owner · 2026-12-06

Every skill reads the Intent files first and records which version it used. If they are missing the skill still works, marks its output "no intent on file", and the gates report that. Reason: the flag shows when a screen was designed without knowing the audience, and quick work is not blocked.

Rejected:
- **Refuse to work until Intent exists.** It blocks quick work.
- **Intent as optional reading with no flag.** Nothing shows that a screen was designed without knowing the audience.

## D14. A report is one verdict plus one coverage line

Status: approved by owner · 2026-12-06

The coverage line says what was checked, what was not, and why. Reason: it keeps the difference between "the audit could not run" and "the gate said no" without a second set of codes.

Rejected: Aaron's separate status codes. They add a vocabulary that one line of text replaces.

## D15. The project folder is `design/` at the top level

Status: approved by owner · 2026-12-06

If a project already uses a `design` folder for something else, the setup skill asks for another location and records it. Reason: the files are meant to be read and edited by people, so they are visible.

Rejected:
- **A hidden `.caliper/` folder.** People are meant to read and edit these files.
- **`docs/design/`.** It is deeper and not every project has a `docs` folder.

## D16. No separate memory system

Status: approved by owner · 2026-12-06

The shared files are the durable state, and the host keeps its own project memory. Reason: a second store would hold the same facts twice and drift.

Rejected:
- **One short summary file.** It duplicates the shared files and goes stale.
- **Aaron's three tiers** (hot, warm, cold). The weight is not justified at this size.

## D17. One router skill with a quick mode

Status: approved by owner · 2026-12-06

`/caliper:design` is the only router. Quick mode handles a small change to existing UI by building it and running only the measured checks on what changed. Reason: one front door is easy to learn, and quick mode keeps small changes cheap.

Rejected:
- **A deep mode.** Not needed at this size.
- **Per-layer commands.** They give people a menu to choose from, where one router decides.

## D18. Skills are named after what they produce

Status: approved by owner · 2026-12-06

Examples: `user-flows`, `design-tokens`. Every gate ends in `-audit`. Reason: people ask for the thing, not for a role.

Rejected:
- **Role names** (Aaron's). A role does not say what comes out.
- **A layer prefix on every name.** The host already adds the plugin prefix, and a second prefix makes commands long.

## D19. Skill files: a contract block, a fixed description pattern, two header fields

Status: approved by owner · 2026-12-06

Aaron's contract block (reads, writes, done when, next skill) and his description pattern ("Use when the user asks to X; produces Y. Not for Z, use other-skill.") are kept. Header fields are only `name` and `description`. The body aims for under about 500 words, with detail in reference files loaded only when needed. Reason: the description decides when a skill loads, and a short body costs little context.

Rejected: Aaron's full anatomy (twelve header fields and more sections); most fields are not portable and add reading cost.

## D20. Automated checks are scripted only

Status: approved by owner · 2026-12-06

No model is used. They run as one local command and on GitHub Actions. They check: skill file format; every benchmark rule has all its fields and a source; generated files match the catalog; the verdict rule gives the right answer on fixed cases; each measuring script gives the right exit code on sample pages. Reason: a scripted check is cheap, repeatable and runs before a model eval is spent.

Rejected: a local command only. Nothing would stop a broken change reaching the repository.

## D21. Exceptions: only major and minor rules, with a reason and an expiry date

Status: approved by owner · 2026-12-06

A veto rule cannot be excepted. An excepted rule is still reported but does not count toward the verdict. An exception past its expiry date no longer applies. Exceptions are written under the approval rule in D8. Reason: a veto marks something that must not ship, and an expiry date stops an accepted failure from being forgotten.

Rejected:
- **Excepting any rule, including vetoes.** It lets a blocking failure ship.
- **No exceptions at all.** A team with a known, accepted minor failure could never reach `SHIP`.

## D22. Name and licence

Status: approved by owner · 2026-12-06

The library and plugin are called `caliper`. Commands are `/caliper:<skill>`; the router is `/caliper:design`. The licence is Apache-2.0. The GitHub repository is notinferred/caliper, so the repository and the plugin share one name. Reason for the licence: it is the licence of the architecture source, so a file derived from that source would need only a notice of changes, and it includes a patent grant.

Rejected:
- **The names `plumb` and `gauge`.** The owner chose `caliper`; no reason was recorded.
- **MIT.** A file derived from the Apache-2.0 source would have to stay under Apache-2.0 inside an MIT repository. The repository was first created with GitHub's default MIT licence file, which this decision replaced.

## D23. Extras left out of version 1

Status: approved by owner · 2026-12-06

Not in version 1: other hosts, hooks and capability tiers. Each can be added later. Reason: each adds code and tests that nothing yet needs.

Rejected: building any of the three now.

## D24. Build all of version 1 in one build

Status: approved by owner · 2026-12-06

24 skills and 7 gates are built together, not one layer first. Approved budget: about 600 minutes and about 400 US dollars in API-equivalent cost. The owner chose this; no reason was recorded.

Rejected:
- **One layer end to end first** (Interface, with the accessibility audit, setup, router and `build-ui`), then a review before the other layers. This was the recommendation, since it would prove the scripts, the test method and the install before five more benchmarks follow the same pattern. Consequence of rejecting it: if the pattern changes after the first gate is tested, more work is redone.
- **Shared parts only, then stop.** Nothing could be run end to end at the end of it.

## D25. Measuring tools are installed inside the library folder

Status: approved by owner · 2026-12-06

Playwright and axe-core are installed inside the library folder, with the browser in a cache folder inside it, both ignored by git. Nothing is installed globally. Reason: removing the folder removes the tools, and nothing else on the computer changes.

Rejected:
- **The browser in Playwright's shared per-user cache.** It saves disk space but lives outside the library folder.
- **No install.** The measured checks could then never be run against a real page, so the gates could not be proven.

## D26. Version control

Status: approved by owner · 2026-12-06

A git repository with commits at milestones, authored by the organisation's GitHub App bot (`notinferred[bot]`) and pushed as that app. The owner allowed direct pushes, force pushes included, and chose a public repository from the start. Reason: history shows what the agent did apart from what the owner did, and a single stage of a long build can be reviewed or rolled back.

Rejected:
- **One commit at the end.** No way to roll back one stage during the build.
- **No git until the owner has reviewed.** No history of the build at all.

## Open

- The project for the end-to-end run. The owner will name it when the build is done.

## Licences of the sources studied

Ideas only were taken; no text or code.

| Repository | Licence | Note |
|---|---|---|
| aaron-he-zhu/aaron-marketing-skills | Apache-2.0, no NOTICE file | Source of the architecture pattern; credited in the README |
| pbakaus/impeccable | Apache-2.0, with `NOTICE.md` | |
| educlopez/ui-craft | MIT | |
| plugin87/ux-ui-agent-skills | MIT | Its library of third-party brand descriptions has no stated provenance |
| borghei/Claude-Skills | MIT with Commons Clause | Not an open-source licence; no text or code may be reused |
| Owl-Listener/designer-skills | MIT | |
