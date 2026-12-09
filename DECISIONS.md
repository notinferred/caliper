# Decisions

The owner's decisions about this library, each with the alternatives he did not choose. Part one holds the decisions in force. Part two keeps the first design's decisions (D1 to D26) with their status, so that no ID is lost. Questions still open are in [ROADMAP.md](ROADMAP.md), under "Waiting on the owner".

## The change of direction, 7 December 2026

The first design (6 December 2026, kept under the git tag `v0.1-web-audit`) was a library for auditing web interfaces. It split design into six "layers", wrote 101 pass-or-fail rules for them, built 28 scripts that measured web pages, a verdict script, a test harness with 64 sample cases, and seven audit skills that applied the rules.

What the owner wanted, and what went wrong:

- He expected each framework to state a few general principles with their reasons, judged by applying the reason to the case. He got rule lists and automated tests.
- He asked for Aaron's pattern: the structure of Aaron He Zhu's marketing skills library, aaron-he-zhu/aaron-marketing-skills. The lead (the agent that coordinated the work with the owner) recommended adapting it piece by piece (shared phase names, a flat skill folder, rule lists named after layers, a single router). The owner approved each recommendation on its own, and the sum no longer looked like Aaron's pattern.
- "Apply to anything" meant any interface a person operates, not any web stack.
- UI/UX design was meant as one discipline among several to come, with a taxonomy drawn first so that disciplines do not overlap later. It had been treated as the whole library.

The lesson for whoever works here next: approving recommendations one by one, without checking what they added up to, is how the first design drifted. So an agent's recommendation is not a decision, and each decision below records whether it followed a recommendation. Before acting on anything marked open or proposed, ask the owner with a question that stands on its own (what it is about, the options in plain words, what each changes, the recommendation and its reason), and before a set of related decisions is put to him, show him what they add up to. Check a whole design against what the owner asked for, not only each step against the last one.

## Part one: decisions in force

Every decision in this part was given by the owner in answer to a direct question. Each shows its date: all are 7 December 2026 except D52, which he gave on 6 December and which still stands. "Recommendation" says whether the owner chose the option the lead recommended. Where no reason was given, the entry says so.

### The library

**D27. A library of skills for making software products, on Aaron's pattern.**
caliper is a library of skills for making software products, modelled on aaron-he-zhu/aaron-marketing-skills (Apache-2.0): his pattern, none of his content. UI/UX design is one discipline in it among several to come. It is a Claude Code plugin named `caliper`, public at notinferred/caliper, under Apache-2.0. The plugin is for Claude Code only.
Not chosen: a family of several design disciplines; a library of design alone, with sibling libraries for other fields. The owner's choice; no reason recorded.
Recommendation: not recorded. Claude Code only, the licence, the name and the public repository were decided on 2026-12-06 (D9, D22, D26) and still stand.
Date: 2026-12-07.

**D28. Disciplines are split by the kind of decision they own.**
Every discipline answers one question: which kind of decision does it own? No published scheme splits the field this way (TAXONOMY.md, section 1).
Not chosen: split by the thing produced (artefact); split by the stage of the work. The owner's choice; no reason recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D29. The disciplines are Product, Design, Architecture, Engineering, Writing and Operations.**
DIS-01 Product (what to build, for whom and why), DIS-02 Design (how people experience and use it, for any interface a person operates directly), DIS-03 Architecture (how the system is divided and connected), DIS-04 Engineering (how the code inside each part is written, tested and kept healthy), DIS-05 Writing (how the product is explained to its users), DIS-06 Operations (D36). The label "Engineering" is kept although it collides with "software engineering", the whole field.
Not chosen, for the label: Code; Construction. The owner's choice; no reason recorded.
Recommendation: the first five are the owner's own; the label followed the recommendation.
Date: 2026-12-07.

**D30. Levels as in Aaron's library; Product is the strategy level.**
Product is the strategy level the others inherit from and do not re-decide; the other disciplines are the second level; a moments level coordinates a dated occasion; shared records sit underneath. Until Product exists, Design reads a product brief the owner fills in by hand.
Not chosen: all disciplines as peers; each discipline keeping its own strategy step. The owner said this "feels right" but that he was not sure, and asked for a proper taxonomy (TAXONOMY.md).
Recommendation: not recorded.
Date: 2026-12-07.

**D31. Design is built first, Product next, the rest later.**
Nothing is built for Architecture, Engineering, Writing, Operations or Moments now.
Not chosen: no alternative was recorded for the order after Design.
Recommendation: none was given for the discipline after Design.
Date: 2026-12-07.

**D32. Every discipline follows Aaron's pattern as he has it.**
Four phases with names of their own and a folder per phase holding that phase's skills; one named framework of a few general principles, each with its reason, feeding one audit gate; one entry command that takes a phase, plus one command that routes any request. There is no fixed number of skills per phase.
Not chosen: four skills in every phase (his rule). For the shape of a framework: one set of principles for the whole library; one principle per criterion of a standard (the owner chose this first, then replaced it). The owner's choice; no reason recorded beyond his wish to keep Aaron's pattern.
Recommendation: not recorded.
Date: 2026-12-07.

### The taxonomy

The taxonomy (TAXONOMY.md) records each of these with its evidence and worked cases.

**D33. The taxonomy covers the disciplines and their phases.**
Not chosen: the disciplines only (recommended); down to Design's skills. The owner's choice; no reason recorded.
Recommendation: not followed.
Date: 2026-12-07.

**D34. Evidence for a class: standards first, the owner's practice second.**
Not chosen: standards only; practice first. Narrowed by D86: the owner's practice is no longer gathered.
Recommendation: followed.
Date: 2026-12-07.

**D35. The taxonomy is tested by agents sorting requests; the owner checks disagreements.**
Not chosen: the owner sorts a set himself; both. The test material is in `taxonomy/sorting-test/`.
Recommendation: followed.
Date: 2026-12-07.

**D36. Operations is a sixth discipline.**
It owns how the product is delivered to where it runs and kept running. Several primary schemes treat it as distinct (TAXONOMY.md, DIS-06).
Not chosen: fold it into Engineering; leave it out.
Recommendation: followed.
Date: 2026-12-07.

**D37. The moments level is kept, for sequencing only.**
Its skills order the disciplines' work for an occasion and hand each decision to its discipline; they decide nothing.
Not chosen: drop the level; make Release a discipline.
Recommendation: followed.
Date: 2026-12-07.

**D38. A moment is an occasion with a fixed date that needs decisions from two or more disciplines.**
One discipline's work with a deadline stays in that discipline. Work after the occasion, such as a review, belongs to the discipline whose subject it reviews. The option carried three worked cases, which are therefore decided: "pull billing out of the monolith before Black Friday" is Architecture; "retire the public API on June 30: write the notice and plan the shutdown" is a moment; "write the review of last week's failed logins" is Operations.
Not chosen: only a launch or major release; anything with a fixed date.
Recommendation: followed.
Date: 2026-12-07.

**D39. Testing and quality are an activity inside each discipline, not a discipline.**
Each discipline checks its own work in its last phase and its gate.
Not chosen: a Quality discipline.
Recommendation: followed.
Date: 2026-12-07.

**D40. Users and needs are split by the decision the research informs.**
Choosing which users and problems to serve, and which needs come first, is Product. Finding out how the chosen users do their tasks and what the interface must let them do is Design. Research goes with the decision it informs.
Not chosen: Design owns all user research; Product owns all user research.
Recommendation: followed.
Date: 2026-12-07.

**D41. Interface words are split by what the words are for.**
Words people act on (labels, prompts, error and confirmation messages) are Design. Information people read to learn, look something up or solve a problem, even inside the interface, is Writing.
Not chosen: Design owns all words in the interface; Writing owns all words.
Recommendation: followed.
Date: 2026-12-07.

**D42. Design's four phases are fixed; the other disciplines' phases are provisional.**
Design's phases come from ISO 9241-210's four design activities: understand, specify, produce, evaluate. The other five disciplines' phases are fixed when each is built.
Not chosen: accept all six disciplines' phases as drafted; one shared set of phases for every discipline.
Recommendation: followed.
Date: 2026-12-07.

**D43. Architecture and Engineering are two disciplines, split by reach.**
A structural decision that binds more than one part of the system, or how it connects to the outside, is Architecture; one that stays inside a single part is Engineering.
Not chosen: one discipline; three (architecture, software design, code).
Recommendation: followed.
Date: 2026-12-07.

**D44. Security, accessibility, performance, privacy and reliability are qualities that cut across disciplines.**
A request about one goes to the discipline that owns the decision it asks for.
Not chosen: a Security discipline; cross-cutting now with a note to revisit.
Recommendation: followed.
Date: 2026-12-07.

**D45. Data is split by the decision; project management is outside the library.**
Stores and ownership: Architecture. A schema inside one part: Engineering. Product analytics: Product. Data science: outside.
Not chosen: a Data discipline later; bringing project management in.
Recommendation: followed.
Date: 2026-12-07.

**D46. A request that asks for two decisions goes first to the decision the other depends on.**
That discipline decides and then hands off: a screen to build with no design goes to Design, then Engineering; a plan's rate limits and their enforcement go to Product, then Architecture.
Not chosen: the thing asked for decides; it depends on the size of the request.
Recommendation: followed.
Date: 2026-12-07.

**D47. Messages to people who already use the product are Writing.**
Onboarding emails, change notices and maintenance warnings are Writing. Messages to win people who are not yet users are marketing, outside the library.
Not chosen: all such messages outside the library; Design.
Recommendation: followed. Whether people on a trial count as users is a recommendation the owner has not seen (ROADMAP.md).
Date: 2026-12-07.

### The Design discipline

**D48. Design's phases are paired with principles, one principle per phase.** *Read by D90 as each phase answering mainly for one principle.*
As Aaron pairs his framework's dimensions with his phases: each phase's skills are answerable for making one principle true, and the gate judges all four. Before this the owner, asked which direction felt closest, chose "an established set"; he prefers principles with an established source behind them where one exists.
Not chosen: an ISO lifecycle with W3C's four accessibility principles; an ISO lifecycle with ISO 9241-110's seven principles. The owner's choice; no reason recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D49. The principles hold for any interface a person operates.**
Screens, voice, command lines, kiosks, printed forms, physical controls. They are stated about people and their tasks, and each carries its reason.
Not chosen: any software with a screen; the web, worded generally.
Recommendation: not recorded.
Date: 2026-12-07.

**D50. The gate decides by applying each principle and its reason to the case.**
It is not a list of automated tests.
Not chosen: fixed tests wherever possible; fixed tests for minimum standards with judgement above them.
Recommendation: not recorded.
Date: 2026-12-07.

**D51. The verdict words are Aaron's: SHIP, FIX, BLOCK, UNDECIDED.**
How a verdict follows from four judged principles is decided in D62.
Not chosen: no alternative recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D52. When a failure is blocking.**
A failure is blocking when a group of people cannot complete a core task at all, can be harmed, or the work rests on something false. Decided before the change of direction and still standing; `design/FRAMEWORK.md` words it for the four principles. The three conditions that wording adds were decided in D63.
Not chosen: not recorded.
Recommendation: not recorded.
Date: 2026-12-06.

### The Design framework, ratified

The owner ratified `design/FRAMEWORK.md` on 7 December 2026 by answering the nine points of ROADMAP.md's group 1 one at a time, after being shown what they add up to: a project with no written context of use and no record of people trying the design gets FIX however good its interface is. Every answer followed the lead's recommendation. The owner gave no reasons of his own; the reasons below are the ones put to him with the options.

**D59. The framework is named FACE.**
Fit, Achievable, Clear, Evidenced, one letter per phase in phase order. Reason given: easy to remember, and no principle's wording was bent to fit the letters.
Not chosen: "the Design principles", with the same four names.
Recommendation: followed.
Date: 2026-12-07.

**D60. The four principles are worded as drafted.**
The sentences in `design/FRAMEWORK.md` stand, each citing the standard it restates. No single source states these four; they are the library's wording.
Not chosen: changing named sentences; quoting ISO 9241-210's six principles as they stand, which describe the process, not the design, and give no one principle per phase.
Recommendation: followed.
Date: 2026-12-07.

**D61. User engagement and multidisciplinary skills are left out; satisfaction is covered only in part.**
Reason given: whether a design invites and motivates people can only be learnt from people, and team skills concern the process, not the design. Unneeded effort falls under Achievable; how people feel is recorded under Evidenced and not judged on its own.
Not chosen: a fifth principle; naming engagement and satisfaction explicitly under Evidenced.
Recommendation: followed.
Date: 2026-12-07.

**D62. The verdict rule.**
Each principle is judged holds, does not hold, or cannot decide, and as a whole: it does not hold if any part fails. The verdict is BLOCK if any failure is blocking, otherwise FIX if any principle does not hold, otherwise UNDECIDED if any cannot be decided, otherwise SHIP. No points, threshold or vetoes. Reason given: the principles are not interchangeable, so a score would let one buy off another, and Aaron's threshold was never calibrated against people; a known failure can be acted on now, so FIX comes before UNDECIDED.
Not chosen: UNDECIDED before FIX; changing named parts; Aaron's points with a threshold of 75.
Recommendation: followed.
Date: 2026-12-07.

**D63. Three conditions in the wording of "blocking".**
Added to D52: (a) a way round counts only if the design itself offers it to the people concerned; (b) blocking concerns a group of people in the stated context; (c) "rests on something false" includes a description of the context that the evidence contradicts. Reasons given: (a) the gate judges the design, and help outside it cannot be checked; (b) it ties blocking to the people the design is for; (c) a false description of the users misleads every later decision as much as any other false claim. Each was put to the owner on its own with its downside: (a) makes BLOCK more frequent; (b) lets a context described too narrowly turn a real exclusion into a fixable failure; (c) needs the gate to judge when evidence contradicts rather than questions.
Not chosen: rejecting any of the three.
Recommendation: followed for all three.
Date: 2026-12-07.

**D64. The evidence rule is a rule.**
Every conclusion of the gate points to evidence the reader can repeat; with none, the conclusion is "cannot decide". An absence counts once the places searched are named. Reason given: a judgement with nothing to point to cannot be checked by anyone else. Earlier the owner had said "I really don't know".
Not chosen: guidance the gate may depart from with a reason; no requirement.
Recommendation: followed.
Date: 2026-12-07.

**D65. With no record of the context of use, Fit does not hold.**
It is a fixable failure, not "cannot decide". Reason given: Fit asks for a written understanding, so its absence is the failure itself, not a gap in evidence. Most projects today will get FIX for this reason.
Not chosen: "cannot decide".
Recommendation: followed.
Date: 2026-12-07.

**D66. Audits are printed, and saved in the project only when the user asks.**
Reason given: every saved file must be read and kept current.
Not chosen: always saving audits in the project.
Recommendation: followed.
Date: 2026-12-07.

**D67. Whether the gate gets sample cases is decided after it has been tried in real sessions.**
The real trials will show whether changes to the gate need comparing against cases with known verdicts. Until then there are none. The trials are in the Refine stage, after the disciplines are built (D79).
Not chosen: no sample cases at all; building them now.
Recommendation: followed.
Date: 2026-12-07.

### The shared records, reworked

The owner answered ROADMAP.md group 3 and the four questions on the layout that followed, on 7 December 2026, after being shown the whole folder tree they add up to. Every answer that was a decision followed the lead's recommendation; the reasons below are the ones put to him with the options.

**D68. A project's records live in one folder, `caliper/`, with a subfolder per discipline.**
Replaces D15. Reason given: `caliper/` collides with nothing, including the plugin's own `design/` folder, and gives each discipline one place.
Not chosen: keeping `design/`; one folder per discipline at the project root, which is likely to clash with folders a project already has.
Recommendation: followed.
Date: 2026-12-07.

**D69. Design's records sit flat in `caliper/design/`, each folder named for what it holds.** *Superseded by D91.*
`map.md`, `flows/`, `layouts/`, `components/`, `states/`, `forms/`, `keyboard/`, beside `research/`, `principles.md`, `voice.md` and the records of D70. The first design's layer folders, `structure/`, `interface/` and `interaction/`, are gone. Reason given: a record does not move when its skill changes phase, and two placements are still open.
Not chosen: one folder per phase (`understand/`, `specify/`, `produce/`, `evaluate/`).
Recommendation: followed.
Date: 2026-12-07.

**D70. Three Design records for the gate's principles, defined now and filled by hand until their skills exist.**
`context-of-use.md` (Fit), `tasks.md` (Achievable) and `evaluations/` (Evidenced), each with a template that setup creates. The product brief loses its "Platforms" section to the context of use, because the context of use is Design's (D40), and its web-only examples are replaced. Reason given: the gate and the records agree from now on.
Not chosen: only the context of use now; describing the three without templates.
Recommendation: followed.
Date: 2026-12-07.

**D71. No settings file: the records are always in `caliper/`.**
`caliper.json` is dropped. If `caliper/` already holds something else, setup says so and stops. Reason given: one folder name everywhere makes every skill simpler and removes a file and a lookup step.
Not chosen: keeping `caliper.json` to name another folder.
Recommendation: followed.
Date: 2026-12-07.

**D72. Every skill reads the product brief first, and records no version.**
Then the records its Reads line names. If one is missing or unfilled, the skill says so in its output and carries on. Replaces the first design's Intent rule (D13): no git hash or date is written into outputs or decisions. Reason given: git already shows which version of the brief existed when a record was written.
Not chosen: keeping the hash and date line.
Recommendation: followed.
Date: 2026-12-07.

### Where the moved skills belong

The owner answered ROADMAP.md group 4 on 7 December 2026, after being shown what the recommendations add up to, including that moving `design-principles` to specify gives that phase a skill without serving Achievable. He followed the recommendation on every point except the second, where he chose an option the lead offered after the earlier review's recommendation: move it and rename it.

**D73. `research-synthesis` stays in understand, to be reworked to write the context of use.** *Superseded by D91.*
Reason given: research goes with the decision it informs, and understand needs a skill that writes `caliper/design/context-of-use.md`.
Not chosen: moving it to Product when Product is built; one research skill per discipline.
Recommendation: followed.
Date: 2026-12-07.

**D74. `design-principles` moves to specify and is renamed `project-principles`.** *Superseded by D91.*
Its record keeps the name `principles.md`. Reason given: later skills read the principles as constraints, and the new name says they are the project's, not the library's framework (FACE). The phase still has no skill that writes the tasks Achievable is judged on.
Not chosen: specify under the old name (the earlier review's recommendation); staying in produce, renamed; moving to Product later. Names not chosen: `trade-off-rules`, `design-priorities`.
Recommendation: not followed in full; the earlier review recommended specify without a rename.
Date: 2026-12-07.

**D75. `voice-and-tone` stays in Design until Writing is built.** *Superseded by D91.*
The question is reopened then. Reason given: only Design exists, and `ux-writing` reads its word list.
Not chosen: deciding now that it moves to Writing; deciding now to split it.
Recommendation: followed.
Date: 2026-12-07.

**D76. `product-context` and `build-ui` stay in the tag only.**
Each is read from `v0.1-web-audit` as a starting point when Product or Engineering is built. This confirms the lead's reading in D54.
Not chosen: bringing both back unreworked now; bringing back `product-context` alone.
Recommendation: followed.
Date: 2026-12-07.

**D77. `design-inventory` is folded into `design-tokens` and `component-spec`.** *Superseded by D91.*
Each takes an inventory step, listing what the code already uses, as part of its rework. No separate skill. Reason given: both already search the code.
Not chosen: rebuilding it in understand as a skill that reads the existing interface; dropping it.
Recommendation: followed.
Date: 2026-12-07.

**D78. Each moved skill carries a one-line "Not reworked yet" note until it is reworked.**
Reason given: someone who runs a skill directly, or has it load on its own, learns that it assumes web pages; the note changes no instruction.
Not chosen: leaving the skills exactly as moved.
Recommendation: followed.
Date: 2026-12-07.

### The taxonomy's remaining rules

The owner answered ROADMAP.md group 2 on 7 December 2026, in four rounds, after being shown what the rules add up to: every one applies the split question, and only B3 rests on no source. He followed the recommendation on every point; where he asked for a recommendation first, each point was put to him again with its downside. TAXONOMY.md moved to version 0.3; no rule's wording changed. The reasons below are the ones put to him with the options.

**D80. Four border rules: B3, B5, B6 and B7.**
B3: what people see, hear and do is Design; how the code produces it is Engineering (the taxonomy's own reason; no source draws it). B5: interfaces people operate are Design; interfaces code calls are Architecture for the contract and Engineering for the implementation (ISO 9241's interactive system). B6: what is sold is Product; how the software is divided is Architecture (ISPMA). B7: building and testing is Engineering; releasing, deploying and running is Operations; release content is Product (12207, ISPMA).
Not chosen: Engineering owning the interface once it is code; APIs for developers as Design; release content to Operations.
Recommendation: followed.
Date: 2026-12-07.

**D81. Clarifications to the borders.**
A technology choice whose reach is unstated goes to Architecture if other parts would follow it, to Engineering if one part's code uses it, and to Architecture when that cannot be told. Design token values are Design, their code Engineering. A notice people read but do not act on is Writing, even inside the interface; the words on its controls are Design. People on a trial are users, so messages to them are Writing. Pipelines, feature flags and analytics go by the decision each carries out (B7 and the data scope note). Reason given: each applies an existing border to a case it left unclear, and sends a tool to the decision it carries out.
Not chosen: Engineering for an unclear technology choice; tokens wholly Design; only paying customers counting as users.
Recommendation: followed.
Date: 2026-12-07.

**D82. The order between disciplines and the structure of the levels.**
The dependency order is Product, Design, Architecture, Engineering, Operations, Writing, with Design before Architecture as a tie-break that a request showing the opposite dependency overrides. The moment rule (B0 b) is applied before the order (B0 a). The moments level has no phases of its own. Each shared record has one owning discipline; the decisions log is owned entry by entry. Reasons given: each step of the order follows what the later discipline works within; a dated occasion would otherwise lose its date in hand-offs; phases organise a kind of decision and a moment owns none; a record with two owners has no one to settle it.
Not chosen: Architecture before Design; the order before the moment rule; four phases for moments; shared ownership of some records.
Recommendation: followed.
Date: 2026-12-07.

**D83. Fields that are not disciplines.**
Maintenance is a phase inside Engineering, Writing and Operations. Requirements engineering is an activity; each requirement goes with the decision it records. Configuration management is split: version control and builds to Engineering, release packaging and deployment to Operations. Security is split by decision: boundaries Architecture, code Engineering, production access Operations, accepted risk and privacy Product. Reason given: each is the same kind of decision as one a discipline already owns. Downside put to the owner: SWEBOK and 12207 treat maintenance and requirements as areas of their own.
Not chosen: maintenance or requirements as disciplines; configuration management wholly in Operations.
Recommendation: followed.
Date: 2026-12-07.

**D84. Pricing is Product; process, people and skills, agreements and sales are outside.**
Economics and pricing are part of what to build, for whom and why. Software process, people and skills, contracts and agreements, and sales make no decision about the product, and join marketing, project management and data science outside the library. A commitment to customers inside a contract, such as an uptime promise, still goes to the discipline that owns it (B8).
Not chosen: pricing outside the library; how the team works inside it.
Recommendation: followed.
Date: 2026-12-07.

### Design's specify skill and the owner's practice

**D85. Design's skill for the tasks the interface must support is named `task-requirements`.**
It writes `caliper/design/tasks.md`, the record Achievable is judged on. Its fields follow Achievable's parts, and it adds one the template lacked, "Needs", because "no more steps, input or information than the task needs" can only be judged against a stated need.
Not chosen: `user-requirements` (ISO 9241-210's term, which could be read as Product's); `tasks`.
Recommendation: none given; the owner chose from three names.
Date: 2026-12-07.

**D86. The owner's practice is not gathered as evidence for the taxonomy.**
Asked which borders blur in his work, the owner answered that it should not matter: the taxonomy is followed as decided. This narrows D34: the taxonomy rests on standards and the owner's decisions, and his practice is no longer a second source. Running the router on real requests belongs to the Refine stage (D79).
Not chosen: naming the borders that blur as input now (the lead's recommendation); moving the whole question to the Refine stage.
Recommendation: not followed.
Date: 2026-12-07.

**D87. Design's skill for trying the design with people is named `user-evaluation`.**
It plans trials and writes `caliper/design/evaluations/`, the record Evidenced is judged on. What a trial observed is never rewritten; outcomes are appended as problems are fixed or accepted, because Evidenced asks that what people ran into "has been fixed or recorded", which happens after the trial. Neither the author nor an AI trying the design counts as a substitute for people.
Not chosen: `usability-test`; `people-trial`.
Recommendation: followed.
Date: 2026-12-07.

**D88. Existing work is fitted into a structure derived first, and never shapes it.**
Added to the core rule of D79 in `.claude/CLAUDE.md`. The structure is derived from principles and approved first; then what exists is mapped onto it (keep, merge, split, retire). Reason: the skills carried over from the first design (D54) were treated as given, and group 4 (D73 to D77) and the record folders (D69) decided where each existing piece goes before anyone derived what Design's phases should contain, so web-era divisions survived into a library meant for any interface.
Not chosen: the same sentence as a separate bullet.
Recommendation: followed.
Date: 2026-12-07.

**D89. Design's structure is derived for all four phases, then everything existing is mapped onto it.**
First a taxonomy of what Design decides in each phase, for any interface a person operates, from primary sources; then a map of every existing skill and record folder onto it, put to the owner as one set; then the rework. D69 and D73 to D77 are reopened and re-decided against the map. One agent does the work in order, with the lead checking each stage.
Not chosen: the produce phase only; reworking the moved skills one by one.
Recommendation: followed.
Date: 2026-12-07.

**D90. Design's taxonomy of decisions is ratified (`design/TAXONOMY.md`, version 1.0).**
Nine kinds of decision, each to become one skill: U1 Context of use; S1 Task requirements, with measurable acceptance targets as an optional part; S2 Design guidance to apply; P1 Structure; P2 Interaction; P3 Wording; P4 Presentation and operation; E1 Evaluation with people; E2 Readiness judgement (the gate). Derived from the principles and primary sources without opening the skills carried over from the first design (D88). S2 sits in specify, as ISO 25065 and 9241-210 place it, and serves Clear as well as Achievable, so D48 is read as each phase answering mainly for one principle. The owner was shown what the answers add up to and followed the recommendation on all seven questions; the alternatives not chosen are in the taxonomy's section 7.
Recommendation: followed.
Date: 2026-12-07.

**D91. Everything existing is mapped onto Design's taxonomy: nine skills, six records.**
Skills: `context-of-use` (U1, from `research-synthesis`), `task-requirements` (S1, kept, with optional acceptance targets), `design-guidance` (S2, from `project-principles` and the voice and tone of `voice-and-tone`), `interface-structure` (P1, from `information-architecture`), `interaction` (P2, from `user-flows`, `state-design` and the behaviour of forms and focus), `wording` (P3, from `ux-writing` and the word list), `presentation-and-operation` (P4, from `visual-layout`, `component-spec`, token values and keyboard access), `user-evaluation` (E1, kept), `design-audit` (E2, kept). Twelve old names retire; a form or a keyboard is a kind of element, not a kind of decision, so `form-design` and `keyboard-and-focus` are split. Records in `caliper/design/`: `context-of-use.md`, `research/` (the evidence it links to), `tasks.md`, `guidance.md`, one `interface.md` (product-wide sections, then one per task), `evaluations/`; `principles.md`, `voice.md` and the per-skill folders go. Design writes only to `caliper/`, never to the project's code (B3): choosing HTML elements and editing strings or token files are Engineering's, and sample copy from emails is Writing's. References are written per kind of interface (screen, voice, command line, print), with physical controls stated as resting on no source read. Setup files each existing design source in the Design record that owns it, and the brief loses its "Existing design sources" section. The owner was shown what the answers add up to and followed the recommendation on all seven questions.
Not chosen: other names; voice and tone wholly in Wording, or handed to Writing; letting Wording edit strings in code; one specification file per task or per term; findings only inline; one general reference per skill; existing sources listed in the brief.
Recommendation: followed.
Date: 2026-12-07.

**D92. Product's framework is ratified (`product/FRAMEWORK.md`, version 1.0).**
Four principles, each phase answering mainly for one: Grounded (understand), Worthwhile (define), Coherent (plan), Measured (measure, which holds the gate). The phases replace the provisional ones (understand the market, define the product, plan delivery, measure and steer): "market" dropped because not every product is sold, "delivery" because it invites scheduling and staffing (outside the library) and deploying (Operations). Worthwhile says "provide and sustain", so non-commercial products can pass. The gate keeps Design's verdict order and evidence rule (D62 to D65); BLOCK covers nothing whole for the main group, harm or a breached obligation, and a direction resting on something false; with no written statement of whom the product is for, Grounded does not hold (FIX); before release, Measured is judged on stated measures; SHIP means the direction is sound enough for the other disciplines to build on, not that a release may go out. Product states which qualities matter and the level expected (TAXONOMY.md, DIS-01). Business architecture and make-or-buy decisions go to Architecture when it is built, with Product supplying business rules and reasons as constraints. The framework's name is left open. Derived from the ISPMA syllabus and glossary, the preview of ISO/IEC/IEEE 29148, and three peer-reviewed studies the owner chose to have read before ratifying. The owner was shown what the answers add up to; the alternatives not chosen are in the framework's section 9.
Recommendation: followed.
Date: 2026-12-08.

### How the library is built

**D79. Build from principles; trial at the end.**
While the library is built, its structure follows from principles and the natural relationships between concepts. Trying it on real projects comes once the disciplines are built, in a final Refine stage, to refine it. Reason given by the owner: results gathered earlier would steer it towards the cases tried, which is not right when building with AI; a model built on principles should work either way. The roadmap's trial items and its "tried once" conditions moved to the Refine stage.
Not chosen: trying the Design gate on the owner's interfaces before building more (the lead's recommendation).
Recommendation: not followed.
Date: 2026-12-07.

### What happened to the first design

**D53. The first design is tagged and removed from the main line.**
The state before the change is kept under the git tag `v0.1-web-audit`. Everything that belongs to the old design was removed: the six rule catalogs and generated files, the measuring scripts with their fixtures and tests, the audit and verdict scripts, the test harness and its sample cases, and the seven rule-based audit skills.
Not chosen: tag it and keep the measuring scripts as optional tools (recommended); leave it in place, marked superseded. The owner's choice; no reason recorded beyond his rejection of automated testing as the method.
Recommendation: not followed.
Date: 2026-12-07.

**D54. Design skills that still belong to Design are moved into its phase folders as they are.**
They are listed in `design/README.md` as needing rework. Nothing is rewritten now. They were moved with only the edits needed to stop them pointing at removed things (paths, "Next skill" lines, mentions of removed skills).
*The lead's reading, not a decision:* `product-context` (it decided who the users are, which is Product's) and `build-ui` (it implemented interfaces in code, which is Engineering's) were not on the owner's list of things to remove, and this decision covers Design skills only. The lead left both out of the main line; they remain in the tag. `design-inventory` was also left out, because the script it relied on was removed (D53). All three were decided in D76 and D77.
Not chosen: no alternative recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D55. Build the corrected core and Design's skeleton now.**
The corrected core, the roadmap, and the minimum that makes the Design discipline exist in the new shape; the rest is listed so that a new session with no memory can continue from the repository alone.
Not chosen: the core only; Design fully rebuilt.
Recommendation: followed.
Date: 2026-12-07.

### Working rules

**D56. Commits by the organisation's bot; the default branch changes only by pull request.**
Commits are authored by the organisation's GitHub App bot, as already configured in the repository. The default branch changes only through a pull request opened and merged by the bot once its check passes. Git configuration is not changed, and commit messages carry no attribution lines. This replaces the direct pushes allowed in D26.
Not chosen: not recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D57. Plain prose with reasons; sources named.**
Plain, direct prose with reasons; a term explained the first time; British spelling; no marketing tone; no invented statistics; general principles over case-by-case rules. Anything presented as coming from a standard names a real source, and the library's own choices are said to be its own.
Not chosen: not recorded.
Recommendation: not recorded.
Date: 2026-12-07.

**D58. Documentation holds the truth when work stops.**
What exists, what is decided, what is proposed and what is open, so that a new session can continue from the repository alone.
Not chosen: not recorded.
Recommendation: not recorded.
Date: 2026-12-07.

### Open, not decided

Listed in ROADMAP.md, "Waiting on the owner", in one group (the owner's practice was settled in D86; the taxonomy's rules were decided in D80 to D84; the Design framework was decided in D59 to D67, with sample cases waiting on trials in the Refine stage, D67 and D79; the shared records folder in D68; where the moved skills belong in D73 to D78):

3. **The library's name.** On 7 December 2026 the owner called it "irrelevant now": deferred, to be settled before the README gets an install line or the plugin is submitted.

## Part two: the first design's decisions (D1 to D26)

**Who needs this part:** only someone tracing an old decision ID or reading the tag. Everything in force is restated in part one; skip this otherwise.

All approved by the owner on 2026-12-06. The full text is in `DECISIONS.md` at the tag `v0.1-web-audit` (`git show v0.1-web-audit:DECISIONS.md`).

| ID | Title | What it said | Status |
|---|---|---|---|
| D1 | The taxonomy is faceted: layer × phase × quality | Skills placed by design layer and phase; rules also tagged by quality | Superseded by D28 and D32 |
| D2 | Research is the Discover phase, not a layer | Research skills sit in the layer whose decisions they inform | Superseded by D40 (research goes with the decision it informs) and D42 |
| D3 | Accessibility is a quality with its own cross-layer gate, not a layer | Each accessibility rule owned by one layer; one gate ran them all | Superseded by D44 and D53 (the gate was removed) |
| D4 | One shared phase vocabulary; empty cells allowed; no fixed skill count | Discover, Define, Apply, Verify for every layer | Shared phases superseded by D32 and D42; no fixed skill count still in force, restated in D32 |
| D5 | Verdicts come from item severity, with no weighted score | BLOCK on a veto failure, then UNDECIDED, FIX, SHIP | Superseded by D50, D51 and D62 |
| D6 | One catalog per layer is the source of benchmark items, and every rule is written out in full | Rule catalogs with generated files | Superseded by D32, D50 and D53 |
| D7 | Measured and judged are separate, and every finding needs evidence | Scripts decided measurable rules; findings needed evidence pointers | Superseded by D50 and D53; the evidence part survives as D64 |
| D8 | The protocol layer is plain files in the project, versioned by git | One owner per file; files that set rules changed only after a yes | In force: plain files, git history, owner approval. Script-generated inventories and exceptions superseded by D53 |
| D9 | Claude Code plugin, flat skills folder | One host; skills in `skills/<name>/` | Host in force (D27); flat folder superseded by D32 |
| D10 | Benchmarks are named after their layer | Three-letter IDs such as INF | Superseded by D32 and D48 |
| D11 | Gates are proven with real samples and a hidden answer key | Model-run evaluations with pass rates | Superseded by D50 and D53 |
| D12 | The four levels are kept | Strategy, design layers, release, protocol | Superseded by D30 |
| D13 | The Intent rule: read first, record the version, work without it | Every skill read the Intent files first | Superseded by D30 and D72 |
| D14 | A report is one verdict plus one coverage line | One line on what was checked and what was not | Superseded by D51 and D62 |
| D15 | The project folder is `design/` at the top level | Visible folder; another can be named in `caliper.json` | Superseded by D68 and D71 |
| D16 | No separate memory system | The shared files are the durable state | In force |
| D17 | One router skill with a quick mode | `/caliper:design` as the only router | Superseded by D32 |
| D18 | Skills are named after what they produce | Names such as `user-flows`; gates end in `-audit` | In force; not revisited |
| D19 | Skill files: a contract block, a fixed description pattern, two header fields | `name` and `description` only; a contract block | In force; not revisited |
| D20 | Automated checks are scripted only | No model; local command and GitHub Actions | In force for the layout check; the rule and measuring tests went with D53 |
| D21 | Exceptions: only major and minor rules, with a reason and an expiry date | Accepted failures with expiry | Superseded by D53 (no rules to except) |
| D22 | Name and licence | `caliper`; Apache-2.0; notinferred/caliper | In force (D27); whether the name still fits is an open question |
| D23 | Extras left out of version 1 | No other hosts, hooks or capability tiers | In force: Claude Code only reaffirmed in D27; the rest not revisited |
| D24 | Build all of version 1 in one build | 24 skills and 7 gates together | Superseded by D55 |
| D25 | Measuring tools are installed inside the library folder | A browser driver and accessibility engine, local | Superseded by D53 |
| D26 | Version control | Bot-authored commits; direct pushes allowed; public repository | Bot authorship and public repository in force; direct pushes superseded by D56 |

## Licences of the sources studied

Ideas only were taken; no text or code.

| Repository | Licence | Note |
|---|---|---|
| aaron-he-zhu/aaron-marketing-skills | Apache-2.0, no NOTICE file | Source of the architecture pattern; credited in the README and NOTICE |
| pbakaus/impeccable | Apache-2.0, with `NOTICE.md` | |
| educlopez/ui-craft | MIT | |
| plugin87/ux-ui-agent-skills | MIT | Its library of third-party brand descriptions has no stated provenance |
| borghei/Claude-Skills | MIT with Commons Clause | Not an open-source licence; no text or code may be reused |
| Owl-Listener/designer-skills | MIT | |
