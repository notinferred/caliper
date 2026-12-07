# Owner's decisions, 7 December 2026

This is the running record the lead (the agent that coordinated the work with the owner) kept on 7 December 2026 and that the agents who restructured the library worked from. It is kept as it was written. `DECISIONS.md` at the repository root is the maintained record; where the two differ, `DECISIONS.md` is right.

These are the owner's own decisions, given in answer to direct questions. They replace the design recorded in ARCHITECTURE.md and DECISIONS.md (decisions D1 to D26), which described a web UI audit library that the owner has said is not what he wanted. Treat each line as decided. Where something is marked OPEN, it is not decided.

## What went wrong before (so it is not repeated)

- The library was built as six design "layers", 101 web-specific pass-or-fail rules, 28 measuring scripts and a test harness. The owner expected each benchmark to state a few general principles with their reasons, judged by applying the reason to the case; he called the automated testing "bs".
- The lead adapted Aaron's pattern away piece by piece (shared phase names, flat skill folder, rule lists named after layers, a single router). The owner approved each recommendation separately and the sum no longer looked like Aaron's pattern, which is what he had asked for.
- The owner's "apply to anything" meant any interface, not any web stack.
- UI/UX design was treated as the whole library. The owner meant it as one discipline among several to come, with a proper taxonomy drawn first so nothing overlaps later.

## The library

1. It is a library of skills for making software products, modelled on aaron-he-zhu/aaron-marketing-skills (Apache-2.0): his pattern, none of his content. It is a Claude Code plugin named `caliper`, public at notinferred/caliper, Apache-2.0.
2. It has several disciplines, split by ONE question: which kind of decision does this discipline own?
3. Disciplines (IDs from TAXONOMY.md): DIS-01 Product (what to build, for whom and why), DIS-02 Design (how people experience and use it, for any interface a person operates directly), DIS-03 Architecture (how the system is divided and connected), DIS-04 Engineering (how the code inside each part is written, tested and kept healthy; the label "Engineering" is kept), DIS-05 Writing (how the product is explained to its users), DIS-06 Operations (how it is delivered and kept running; added on the evidence).
4. Levels, as in Aaron's library: Product is the strategy level the others inherit from; the other disciplines are the second level; a "moments" level coordinates a dated occasion; shared records sit underneath. Until the Product discipline exists, Design reads a product brief the owner fills in by hand.
5. Design is built first. Product is expected next. The others are later; nothing is built for them now.
6. Each discipline follows Aaron's pattern as he has it: four phases with names of their own and a folder per phase holding that phase's skills; one named framework of a few general principles that feeds one audit gate; one entry command that takes a phase, plus one command that routes any request. There is no fixed number of skills per phase.

## Taxonomy decisions (answers to the questions in TAXONOMY.md)

7. Operations is a sixth discipline.
8. Users and needs: choosing which users and problems to serve, and which needs come first, is Product; finding out how the chosen users do their tasks and what the interface must let them do is Design; research goes with the decision it informs.
9. Interface words: words people act on (labels, prompts, error and confirmation messages) are Design; information people read to learn, look something up or solve a problem, even inside the interface, is Writing.
10. Architecture and Engineering are two disciplines, split by reach: a structural decision that binds more than one part of the system, or how it connects to the outside, is Architecture; one that stays inside a single part is Engineering.
11. The moments level is kept, for sequencing only: its skills order the disciplines' work for an occasion and hand each decision to its discipline; they decide nothing.
12. A moment is an occasion with a fixed date that needs decisions from two or more disciplines. One discipline's work with a deadline stays in that discipline. Work after the occasion (a review) belongs to the discipline whose subject it reviews.
13. Testing and quality: an activity inside each discipline (its last phase and its gate), not a discipline.
14. Security, accessibility, performance, privacy and reliability are qualities that cut across disciplines: a request about one goes to the discipline that owns the decision it asks for.
15. Data is split by the decision (stores and ownership: Architecture; a schema inside one part: Engineering; product analytics: Product; data science: outside). Project management is outside the library.
16. Phases: Design's four are fixed now, from ISO 9241-210's four design activities: understand, specify, produce, evaluate. The other five disciplines' phases are provisional until each is built.
17. A request that asks for two decisions is placed with the decision the other depends on, which then hands off (a screen to build with no design goes to Design first, then Engineering; a plan's rate limits and their enforcement go to Product first, then Architecture).
18. Messages to people who already use the product (onboarding emails, change notices, a maintenance warning) are Writing; messages to win people who are not yet users are marketing and outside the library.
19. OPEN: the owner was asked which borders blur in his own practice and did not answer. His practice has not been gathered.

## The Design discipline

20. Its lifecycle is four phases paired with four principles, one principle per phase, as Aaron pairs TALE's dimensions with its phases: each phase's skills are answerable for making one principle true, and the gate judges all four.
21. The principles are general: they must hold for any interface at all (screens, voice, command line, kiosks, printed forms, physical controls), stated about people and their tasks. Each principle carries its reason.
22. The gate decides by applying the principle and its reason to the case in front of it. It is not a list of automated tests.
23. OPEN, for the owner to ratify: the wording of the framework's name and its four principles. A draft is to be made and marked as a proposal. The owner prefers principles with an established source behind them where one exists.
24. From the original brief the lead recommended keeping: findings must point to evidence (a file and line, an element, a screenshot, an observation), and with no evidence the gate says it cannot decide. The owner said "I really don't know" and has not ratified this; it is kept as a recommendation.
25. Verdict words are Aaron's: SHIP, FIX, BLOCK, UNDECIDED. How a verdict follows from four judged principles is OPEN, to be proposed.

## What happens to what was built

26. The state before this change is preserved under the git tag `v0.1-web-audit`. On the main line, everything that belongs to the old design is removed: the six rule catalogs and generated benchmark files, the measuring scripts and their fixtures and tests, the audit and verdict scripts, the test harness and its sample cases, and the seven rule-based audit skills.
27. Existing design skills that still belong to Design are moved into Design's phase folders as they are and listed in the roadmap as needing rework. Nothing is rewritten now.
28. The owner cannot build everything now. Build the corrected core, the roadmap, and the minimum that makes the Design discipline exist in the new shape; leave the rest listed, in a state where a new session with no memory of this conversation can continue from the repository alone.

## Working rules

29. Commits are authored by the organisation's bot (already configured in the repository). The default branch changes only through a pull request opened and merged by the bot once its check passes. Do not change git configuration and add no attribution lines to commit messages.
30. Plain, direct prose with reasons; explain a term the first time; British spelling; no marketing tone; no invented statistics. General principles over case-by-case rules. Name a real source for anything presented as coming from a standard, and say plainly when something is the library's own choice.
31. Documentation must hold the truth when work stops: what exists, what is decided, what is proposed, what is open.

## Alternatives the owner was offered and did not choose (for the decision record)

Each line: the question, what the owner chose, and the options he passed over. "Recommended" marks an option the lead recommended; the owner chose the recommended option in most cases, and he later said that approving recommendations one by one is how the first design drifted from what he wanted, so record plainly which decisions followed a recommendation.

- What UI/UX design is: one discipline among future ones. Not chosen: a family of several design disciplines; a library of its own with sibling libraries.
- What separates the disciplines: the kind of decision. Not chosen: the thing produced (artifact); the stage of the work.
- How Product relates to the others: it is the strategy level. Not chosen: all areas are peers; each area keeps its own strategy step. The owner added that this "feels right" but that he was not sure, and asked for a proper taxonomy.
- Which of Aaron's features to keep as he has them: phase directories with their own names; a named framework with a few dimensions; an entry command per discipline. Not chosen: four skills in every phase.
- Shape of a benchmark: a few principles per layer, each with its reason. Not chosen: one set of principles for the whole library; one principle per criterion of a standard (the owner chose this first, then replaced it).
- What decides whether a principle holds: the reason, applied to the case. Not chosen: fixed tests wherever possible; fixed tests for floors with judgement above.
- How widely principles must hold: any interface at all. Not chosen: any software with a screen; the web, worded generally.
- Design's lifecycle and framework: phases paired with principles, as Aaron pairs them. Not chosen: an ISO lifecycle with W3C's four principles; an ISO lifecycle with ISO 9241-110's seven principles. (Before this, asked which direction felt closest, he had picked "an established set".)
- What the taxonomy covers: the disciplines and their phases. Not chosen: the disciplines only (recommended); down to Design's skills.
- What counts as evidence for a class: standards first, the owner's practice second (recommended). Not chosen: standards only; practice first.
- How the taxonomy is tested: agents sort, the owner checks disagreements (recommended). Not chosen: the owner sorts a set himself; both.
- Operations: a sixth discipline (recommended). Not chosen: fold into Engineering; leave out.
- Users and needs: split by the decision informed (recommended). Not chosen: Design owns all user research; Product owns all user research.
- Interface words: split by what the words are for (recommended). Not chosen: Design owns all words in the interface; Writing owns all words.
- Architecture and Engineering: two disciplines split by reach (recommended). Not chosen: one discipline; three (architecture, software design, code).
- Moments level: kept for sequencing only (recommended). Not chosen: drop it; make Release a discipline.
- Testing and quality: each discipline checks its own work (recommended). Not chosen: a Quality discipline.
- Security: a quality that cuts across (recommended). Not chosen: a Security discipline; cross-cutting now with a note to revisit.
- Data and project management: as the draft placed them (recommended). Not chosen: a Data discipline later; bringing project management in.
- Phases: Design's fixed now, the rest provisional (recommended). Not chosen: accept all six as drafted; one shared set for every discipline.
- Label for DIS-04: Engineering (recommended). Not chosen: Code; Construction.
- Two-part requests: the decision the other depends on goes first (recommended). Not chosen: the thing asked for decides; it depends on size.
- Messages to users: Writing, if they are already users (recommended). Not chosen: outside the library; Design.
- What a moment is: a date plus two or more disciplines (recommended). Not chosen: only a launch or major release; anything with a fixed date. The option he chose carried three worked cases, which are therefore his decided cases: "pull billing out of the monolith before Black Friday" is Architecture (one discipline with a deadline); "retire the public API on June 30: write the notice and plan the shutdown" is a MOMENT (Writing and Operations, one date); "write the review of last week's failed logins" is Operations (after the occasion).
- Next discipline after Design: Product (no recommendation was given).
- How much to build now: the corrected core plus Design's skeleton (recommended). Not chosen: core only; Design fully rebuilt.
- What happens to the old material: tag it and remove all of it from the main line. Not chosen: tag it and keep the measuring scripts as optional tools (recommended); leave it in place marked superseded.
- Earlier, before the change of direction, and still standing: the plugin is for Claude Code only; licence Apache-2.0; name `caliper`; repository notinferred/caliper, public; commits by the organisation's bot; a failure is blocking when a group of people cannot complete a core task at all, can be harmed, or the work rests on something false.

## Results of the two sorting tests (for the record in TAXONOMY.md)

- Version 0.1: 44 requests (26 plain, 18 border), five sorters (Claude Sonnet, each alone, definitions only). All five agreed on 42; Fleiss' kappa 0.97 overall, 1.00 plain, 0.93 border. Of 220 placements, 128 high confidence, 86 medium, 6 low.
- Version 0.2, same requests, five new sorters: all five agreed on 42; kappa 0.97 overall, 1.00 plain, 0.93 border. Confidence 133 high, 80 medium, 7 low. Four majority placements changed: "build the settings screen, no mockups" from Engineering 3 to 2 to Design 5 of 5; onboarding emails for trial users from NONE 5 of 5 to Writing 5 of 5; "add tracking events and say which steps are worth tracking" from Engineering 5 of 5 to Product 5 of 5; "retire the API on June 30: notice and shutdown timeline" from MOMENT 4 of 5 to Operations 4 of 5. The last one goes against the owner's decided case: the sorters doubted that a retirement is an "occasion", since the definition's only examples are a launch and a major release. The two requests the 0.2 sorters split on: that retirement (Operations 4, MOMENT 1) and "make the editor's shortcuts remappable because they clash with screen readers" (Engineering 3, Design 2). Places the 0.2 text still failed to decide, as sorters reported: whether a request with no design given is one request or two; token names as against token values; a request that mixes adding a flag, a percentage rollout and a cleanup date; who sets a user-facing performance target; whether a schema migration run in production is Engineering or Operations; who owns a review whose subject is an incident; whether a message to existing users that pushes an action is marketing; whether a marketing site is the product.
- The test files and the three evidence reports were afterwards copied into the repository, under `taxonomy/sorting-test/` and `taxonomy/evidence/`.
