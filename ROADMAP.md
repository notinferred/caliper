# Roadmap

The plan from here, written so that someone with no context can start the first item. Read "Where things stand" and "Waiting on the owner" first, then [ARCHITECTURE.md](ARCHITECTURE.md). [TAXONOMY.md](TAXONOMY.md) and [DECISIONS.md](DECISIONS.md) are consulted when a question touches them.

Two terms used throughout. **The lead** is the agent that coordinated the work with the owner; its recommendations are not decisions. **Aaron's library** is Aaron He Zhu's marketing skills library, [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills), whose pattern caliper follows.

## Where things stand

- The default branch holds the library as restructured on 7 December 2026. The first design (a web audit library with rule lists, measuring scripts and a test harness) is superseded and kept under the git tag `v0.1-web-audit` (D53). A file that exists only in the tag is read with `git show v0.1-web-audit:<path>`, for example `git show v0.1-web-audit:skills/product-context/SKILL.md`.
- The taxonomy of six disciplines is at version 0.2.1. Most of it is the owner's decision; some rules and placements are recommendations he has not read.
- Design is the only discipline with skills. Its framework of principles (FACE, in `design/FRAMEWORK.md`) and its gate (`design-audit`, the audit skill that judges a design and gives the verdict) are a proposal the owner has not ratified.
- Design's twelve other skills were moved from the first design with only the edits needed to stop them pointing at removed things. They assume web pages in places and need rework; [design/README.md](design/README.md) lists what is wrong with each. The specify phase has a folder and no skill. The evaluate phase has only the gate.
- On 7 December 2026 two checks were done: an independent review, by one reviewer checking the repository against the owner's decisions, and a cold-start test, by one reader with no context. Their findings were applied. What has never been done: a trial of the gate in a real session, and an end-to-end run on a project of the owner's.

## Waiting on the owner

### If every recommendation below is accepted

This is what you get, checked against what you asked for.

- **Aaron's pattern as he has it.** Design has four phases with their own names (understand, specify, produce, evaluate), a folder per phase, one named framework of four principles (one per phase), one gate giving SHIP, FIX, BLOCK or UNDECIDED, one entry command, and one router. Not taken from him: his points and threshold for the verdict.
- **A few principles judged by their reasons.** Fit, Achievable, Clear and Evidenced. Two of them, Fit and Evidenced, are about people but can only be judged from a record: a written description of who uses the thing and in what conditions, and a record of people trying it. With the recommended answers, a project that has neither gets FIX however good its interface is. You decided that principles are stated about people and their tasks; this is a consequence you should see before ratifying.
- **Any interface.** The principles are worded for any interface, but only one, Clear (the produce phase), has skills serving it today, and those were written for web pages. Fit has one skill, which does a different job (it turns research into findings for the product brief). Achievable has none: the specify phase is empty. Evidenced has none: the gate judges it but cannot make it true; that needs a skill for trying the design with people, which does not exist.
- **A proper taxonomy with no overlap.** Six disciplines stand with the borders as drafted, including several rules you have not read: four border rules, six clarifications, most of the order for two-part requests, and five placements of fields that are not disciplines (group 2). The sorting tests show that one AI model applies the text consistently; they cannot show that the borders are the ones you want.

### The decisions, in five groups

Each group can be decided on its own. Inside each, the points are listed with options; a recommendation is the lead's. **Suggested order: 1, 3, 4, 2, 5.** Group 1 unblocks every other Design item. Group 3 unblocks the rework of the shared records, which every skill reads and writes. Group 4 settles which skills are reworked where. Group 2 shapes mainly the router and the later disciplines, so little waits on it now. Group 5 can come at any point before Product is built.

**Group 1. The Design framework as a whole** (`design/FRAMEWORK.md`, whose closing list matches this one). Blocks: ratifying the framework, the specify skill, the rework of every skill, the skill for trying designs with people, and trials of the gate.

1. *Name.* "FACE" (Fit, Achievable, Clear, Evidenced, one letter per phase) or plainly "the Design principles". Recommended: FACE; it is easy to remember and no principle's wording was bent to fit the letters.
2. *Wording of the four principles.* Accept the draft; change named sentences; or quote an established set as it stands. You prefer an established source where one exists. The one that fits best is ISO 9241-210's six principles of human-centred design (clause 5.1), but they describe the design process, not the design, and do not give one principle per phase. ISO 9241-110's seven interaction principles were offered on 7 December 2026 and you passed them over. Recommended: accept or correct the draft; each principle cites the standard it restates.
3. *What it leaves out.* ISO 9241-110's "user engagement" and ISO 9241-210's "multidisciplinary skills" are left out, and "satisfaction" is covered only in part. Leave out as drafted; add a fifth principle; record them under Evidenced. Recommended: as drafted, because whether a design motivates people can only be learnt from people, and team skills are about the process, not the design.
4. *The verdict rule.* You left open how a verdict follows from four judged principles. The proposal as a whole: each principle comes out as holds, does not hold, or cannot be decided; a principle is judged as a whole, so it fails if any part fails; the verdicts are checked in the order BLOCK (a blocking failure), then FIX (any failure), then UNDECIDED (anything not decided), then SHIP (all four hold); Aaron's points and threshold of 75 are not used, because they were never calibrated against people and a score lets one principle buy off another. One choice inside it: FIX before UNDECIDED (a known failure can be acted on now; recommended) or UNDECIDED before FIX (a verdict never looks closer to ready than the evidence supports). Options: accept; change named parts.
5. *What "blocking" adds.* You decided that a failure is blocking when a group of people cannot complete a core task at all, can be harmed, or the work rests on something false. The draft adds three things you have not seen: a way round counts only if the design itself offers it; blocking is limited to a group of people "in the stated context"; and "rests on something false" is widened to include a description of the context that the evidence contradicts. Accept each; reject each. Recommended: accept all three. The first stops a failure being excused by help outside the design; the second ties blocking to the people the design is for; the third treats a false description of users like any other false claim.
6. *The evidence rule.* Every conclusion points to evidence the reader can repeat (a file and line, an element, a screenshot, a transcript, an observation); with none, the gate says it cannot decide. You said "I really don't know". Make it a rule; keep it as guidance the gate may depart from with a reason; drop it. Recommended: a rule, because a judgement with nothing to point to cannot be checked by anyone else.
7. *No record of the context of use.* Does Fit then fail ("does not hold", fixable) or is it undecided? Recommended: fail, because Fit asks for a written understanding, so its absence is the failure itself. This is the most common real case, and with point 6 it is why a project without records gets FIX.
8. *Saving audits.* Printed only, saved when the user asks (draft); or always saved in the project. Recommended: printed, saved on request, because every saved file must be read and kept current.
9. *Sample cases for the gate.* A few written cases with known verdicts, used to see whether a change to the gate makes it worse; or none. You called the first design's automated testing "bs", and dropping sample cases entirely is a real option. Recommended: decide after the gate has been tried in real sessions (next work, item 6), which will show whether changes to it need comparing.

**Group 2. The taxonomy's recommendations you have not read, as a whole** (TAXONOMY.md marks each "recommended"). Options for the group: accept all as drafted; read the list and name the ones to change; reject and redraft. Recommended: read the list and name only what you would change, because each follows from a rule you decided, but none has been checked against your own work. Blocks: little in Design (the border rules on Design and Engineering, and on interfaces people operate against interfaces code calls, shape the Design skills' "Not for" lines); the router; the later disciplines.

1. *Four border rules.* What people see, hear and do is Design and how code produces it is Engineering (this rests on no source; it is the taxonomy's own reasoning); interfaces people operate are Design and interfaces code calls are Architecture; what is sold is Product and how the software is divided is Architecture; building is Engineering, releasing and running is Operations, and release content is Product.
2. *Six clarifications.* Technology choices whose reach is not stated; design token values to Design and their code to Engineering; notices people read but do not act on to Writing; build pipelines to Engineering and release pipelines to Operations; feature flags by the decision asked; what to measure to Product and recording it in code to Engineering.
3. *The order for two-part requests.* You decided Product first and Design before Engineering. Recommended for the rest: Architecture before Engineering, Engineering before Operations, Writing last, Design before Architecture as a tie-break; and the moment rule (a dated occasion needing two or more disciplines) applied before this order.
4. *People on a trial count as users*, so emails to them are Writing even when they push an upgrade; the alternative is that only people who have bought the product count, which makes those emails marketing.
5. *Each shared record has one owning discipline*, so the records level holds no decisions of its own.
6. *Five placements of fields that are not disciplines.* Maintenance is a phase inside Engineering, Writing and Operations; requirements engineering is an activity, each requirement going with the decision it records; configuration management is split between Engineering and Operations; security is split by decision (boundaries Architecture, code Engineering, production access Operations, accepted risk and privacy Product); economics and pricing are Product.
7. *The moments level has no phases*: it orders the phases of the disciplines it calls on. Your rule of four phases is for disciplines, and a moment is not one.

**Group 3. The shared records folder and the library's name.** Blocks: the shared-records rework (next work, item 2), every skill's Reads and Writes lines, and the README's install line.

1. *The folder in a user's project where records are kept.* Today `design/` (D15, in force, under review). It collides with the plugin's own `design/` folder and will hold other disciplines' records. Keep `design/`; one folder `caliper/` with a subfolder per discipline; one folder per discipline at the project root. Recommended: `caliper/` with subfolders; it collides with nothing and gives each discipline one place.
2. *The name `caliper`.* It was chosen when the library measured things. Keep it or rename. Recommended: decide before the README gets an install line, because renaming after people install breaks their commands. The lead has no view on the name itself.

**Group 4. Where moved skills belong, and what was left out.** Blocks: the rework of the skills concerned.

1. *`research-synthesis`* turns research into findings for the product brief, which is Product's. Keep it in understand and rework it to describe the context of use; move it to Product when Product is built; one skill per discipline. Recommended: keep and rework, because research goes with the decision it informs and understand needs a skill that produces the context of use.
2. *`design-principles`* writes a project's own design principles. Produce (now); specify; Product. Recommended: specify, because later skills read the principles as constraints. Its name also collides with the framework's principles.
3. *`voice-and-tone`* writes a voice guide. Keep in Design; move to Writing when Writing is built; split. Recommended: keep for now, because only Design exists.
4. *Two skills left out on the lead's reading.* `product-context` (it decided who the users are: Product) and `build-ui` (it implemented interfaces in code: Engineering) were not on your list of things to remove, and your decision on moving skills covers Design skills only. The lead left them in the tag only. Confirm (each is read from the tag when its discipline is built); or bring them back unreworked now, which needs a place outside Design's phase folders and a change to the check.
5. *`design-inventory`*, which listed the tokens and components a codebase uses, was dropped with its script. Drop it; rebuild it in understand as a skill that reads the existing interface by judgement; fold it into `design-tokens` and `component-spec`. Recommended: fold it in, since those two already search the code.
6. *A one-line note at the top of each moved skill* saying it has not been reworked. Add it; leave the skills exactly as moved. Recommended: add it, so that someone running a skill knows it assumes web pages; it changes no instruction.

**Group 5. Your own practice.** You were asked which borders blur in your work and did not answer; the taxonomy puts your practice second to standards (D34), and it has not been gathered. Name the borders; send five to ten real requests from your recent work for the router to place, and correct the placements; leave it until Product is built. Recommended: real requests, because placements are easier to judge than to describe. Blocks: confidence that the taxonomy fits real work, especially the border between Product and Design.

## Next: finish Design

In order. Each item needs the owner where it says so.

1. **Ratify the framework.** Settle group 1 and record each answer as a decision. Read first: `design/FRAMEWORK.md`, `design/evaluate/design-audit/SKILL.md` and its `references/worked-example.md`. Done when: FRAMEWORK.md no longer says "proposal", DECISIONS.md has an entry per answer with the alternatives not chosen, and the gate matches.
2. **Rework the shared records.** Rename the folder (group 3); replace the "Intent rule" and "Intent files" in `protocol/references/shared-files.md` and the templates with the product brief read first; rename the `structure/`, `interface/` and `interaction/` folders, which are the first design's layer names; state each record's owning discipline. Three mismatches to resolve here: the gate reads context-of-use, task and evaluation records that no file defines and setup does not create; the worked example cites a "Context of use" section of the product brief that the template lacks, and by D40 the context of use is Design's, not the brief's; and `protocol/templates/product.md` is web-specific ("Web, iOS, Android", "WCAG 2.2 AA"). Done when: setup creates the new folder, the gate and the records agree, `npm run check` passes, and no file says "Intent". Needs the owner: group 3.
3. **Settle the moved skills' placements** (group 4); move folders and update `commands/design.md` and the manifest. Needs the owner.
4. **Fill the specify phase.** At least one skill in `design/specify/` that states what the interface must let people do. By ISO 9241-210 clause 7.3 (known from its contents only), it starts from the context of use, derives requirements, settles conflicts between them, and checks the result. It takes the chosen users and the order of their needs from the product brief and does not re-decide them (D40). Its output is what Achievable judges: the tasks the interface must support, each with what counts as success and its conditions. Done when: the skill exists, `./design/specify/` is in the manifest, `commands/design.md` lists it, the check passes, and it has been tried once on a real case. Needs the owner: item 1; the skill's name.
5. **A skill for trying the design with people.** A second evaluate skill that plans and records a trial with people from the context of use, or a stated substitute with its limits. This is what makes Evidenced true; the gate only judges whether it is. Done when: the skill exists and is listed, and it has been used once. Needs the owner: item 1.
6. **Try the gate in real sessions.** Run `/caliper:design evaluate` on two or three kinds of interface (for example a web screen, a command-line tool, a printed or voice interface) in fresh sessions, and keep a short dated record of what it concluded, where it was wrong and what the owner thought. Change the gate where the runs show it wrong. Needs the owner: item 1; which interfaces; his reading.
7. **Rework the moved skills.** Make each hold for any interface a person operates, name the principle its phase answers for, and drop the first design's vocabulary. The problems with each are listed in [design/README.md](design/README.md). Done when: each skill's checks are reasons applied to the case rather than pass-or-fail thresholds, and it has been tried once on an interface that is not a web page. Needs the owner: item 1; for `visual-layout` and `keyboard-and-focus`, whether a screen-only skill is acceptable.
8. **Sample cases for the gate**, only if the owner wants them (group 1, point 9). No pass rates in the README and no automated harness.
9. **An end-to-end run on a project the owner names**: setup, the product brief, one pass through the four phases, and the gate. Run a fresh independent review and cold-start test first. Done when: the run is recorded and its problems are on this roadmap. Needs the owner: the project and the budget.

## Then: Product

Before building any new discipline, read `studies/aaron-marketing-skills-study.md`: it records how each part of Aaron's library is built (phases, skill files, benchmarks, auditors, shared records, checks), which is the pattern every discipline here follows.

**What it is.** DIS-01: what to build, for whom and why; the strategy level the others inherit from (D30).

**Why it is next.** The owner chose it (D31). Design already depends on it: until it exists, the owner fills the product brief by hand, and the border between Product and Design is decided but rests on no source.

**What exists.** The product brief template, `protocol/templates/product.md`. In the tag, `skills/product-context/SKILL.md`, which wrote the brief from answers and research; a starting point to read, not to restore (group 4). Sources: the ISPMA Software Product Management syllabus and glossary were read in their relevant text; ISO/IEC/IEEE 29148 (requirements engineering) in preview only (just its contents, scope and terms were readable); SWEBOK's requirements area in part. Details: `taxonomy/evidence/evidence-design-product.md`.

**To research before its phases are fixed.** Its four phases are provisional; no source states four phases of product work. Research what its principles should rest on, where ISPMA's and 29148's processes divide the work, and how the Product and Design border works with Design's specify phase. Agree with the owner what the research delivers before it starts.

**Done when.** Product has fixed phases, a ratified framework, a gate, an entry command, a row marked built in `commands/auto.md`, and writes the product brief that Design reads.

## Later

Nothing is built for these now (D31). Each has a folder with a README and provisional phases in TAXONOMY.md.

- **Architecture** (DIS-03): how the system is divided and connected. Nothing for it exists in the tag.
- **Engineering** (DIS-04): the code inside each part. The tag holds `skills/build-ui/SKILL.md`, which implemented interface designs in code, left out of the main line on the lead's reading (group 4), and 28 web-measuring scripts, removed at the owner's decision (D53).
- **Writing** (DIS-05): how the product is explained to its users. Nothing for it exists in the tag. `voice-and-tone` may move here (group 4).
- **Operations** (DIS-06): delivery and running. Nothing for it exists in the tag.
- **Moments**: the level whose skills order several disciplines' work for one dated occasion and decide nothing (D37, D38). The tag's `release-audit` judged a release against all rules, so it is not a model. Build it only when at least two disciplines exist.

## Housekeeping

- **README**: add an install line and a real description once Design is ratified and the install has been tried; settle the name (group 3) first.
- **Plugin icon**: `claude plugin validate` warns that there is none; the warning is expected. It wants a square PNG (512 to 2048 pixels a side, under 2 MB) at `.claude-plugin/icon.png`. Settle the name before submitting the plugin, since the icon is fixed on first submission.
- **`evals/results/`**: a local folder of the first design's results, ignored by git. Safe to delete; then remove its line from `.gitignore`.
- **`tests/check.test.mjs`** uses `caliper:intent-audit` as its example of a skill that does not exist; replace the name when the file is next touched.

## How to work here

- **Read first**, every session: "Where things stand" and "Waiting on the owner" above, then ARCHITECTURE.md. Consult TAXONOMY.md and DECISIONS.md when a question touches them.
- **Ask the owner before acting on anything marked open or proposed.** Write each question so that it stands on its own: what it is about, the options in plain words, what each changes and leaves alone, and the recommendation with its reason. Before a set of related decisions is put to him, show him what they add up to, as the section above does. The first design drifted because recommendations were approved one by one and nobody checked the sum against what he asked for.
- **An agent's recommendation is not a decision.** Record a decision only when the owner gives it, with the alternatives he did not choose and whether it followed a recommendation.
- **Do not rebuild the first design.** No rule lists, measuring scripts or test harnesses unless the owner asks. The tag is for reading, not restoring.
- **Commits** are made by the organisation's bot, and the default branch changes only through a pull request that the bot opens and merges once the check passes (D56).
- **Before any pull request**, run `npm run check` and `claude plugin validate . --strict`; both must pass (the warning about a missing icon is expected).
- **Set a budget** (time and cost) with the owner before any task of more than a few minutes, and report actual against it at the end.
