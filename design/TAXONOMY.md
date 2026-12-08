# Taxonomy of Design's decisions

Version 1.0, 7 December 2026. **Status: ratified by the owner (DECISIONS.md, D90).** It answers D89's first stage: what Design decides in each of its four phases, for any interface a person operates, derived from the ratified principles (`FRAMEWORK.md`) and primary sources. Each kind of decision is meant to become exactly one skill. Mapping the existing skills and records onto it is the next stage and is not done here.

**How it was derived** (D88). The structure comes from the four principles, the borders in the root `TAXONOMY.md`, and the ISO and W3C sources below. The skills carried over from the first design, their folders and their names were not opened or used. Three skills written from principle were read afterwards as instances to check against: `task-requirements`, `user-evaluation` and the gate, `design-audit`.

**The split question** is the root taxonomy's, one level down: *which kind of decision does this term own?* A method (interviewing, prototyping, a heuristic review) is an activity and goes with the decision it informs. A quality (accessibility, consistency) runs across terms, and each term owns its own part of it. An artefact (a specification, a prototype) goes with the decision it records.

**Evidence marks**, as in the root taxonomy. **OPENED**: the text was read. **preview**: only the front matter of a paywalled standard was readable (contents, foreword, introduction, scope, definitions, sometimes the first clauses). **heading only**: a clause is known only by its title in a contents list. **SECONDARY**: another page reported it. "Library's reasoning" means no source states it.

## 1. The terms at a glance

| ID | Label | Phase | Principle served | Decides |
|---|---|---|---|---|
| DES-U1 | Context of use | Understand | Fit | Who uses it, for which goals, with what equipment, where, across what range of abilities |
| DES-S1 | Task requirements | Specify | Achievable | Which outcomes each task must reach, and under what conditions |
| DES-S2 | Design guidance to apply | Specify | Achievable and Clear | Which standards, conventions and priorities the whole design must follow |
| DES-P1 | Structure | Produce | Clear | What parts the product presents, how they are grouped, and how people find and move between them |
| DES-P2 | Interaction | Produce | Clear; makes Achievable true in the design | The exchange of actions and responses by which each task is done |
| DES-P3 | Wording | Produce | Clear | The words people act on |
| DES-P4 | Presentation and operation | Produce | Clear | How each element reaches people's senses and is worked by their bodies or assistive technology |
| DES-E1 | Evaluation with people | Evaluate | Evidenced | What people from the context could do with the design, and what was done about it |
| DES-E2 | Readiness judgement | Evaluate | All four (it judges them) | Whether the design is ready: SHIP, FIX, BLOCK or UNDECIDED |

Nine terms. Understand has one, because ISO treats the context of use as one information item; produce has four, because the sources split the design solution along lines that hold for every interface (section 4).

## 2. The terms

### DES-U1 Context of use

- **Phase and principle:** Understand; Fit.
- **Definition:** Decides what is true of the people who use the interface and their circumstances: user groups and their characteristics, the goals and tasks they come with as they do them today, the equipment and assistive technology they have, the technical, physical, social and organisational conditions, and the range of abilities among them, each marked observed or assumed with its source.
- **Scope note:** Covers people affected by use and people who use the output (a customer who receives a printed statement), the conventions people already know from their prior experience, and constraints set by the equipment (an 80-column terminal, a kiosk with no keyboard, a phone line with keypad only). It also covers how far the description must go: enough to settle the questions the design depends on. It does not decide which users and problems to serve or which needs come first (Product, B1). It does not decide what the interface must let people achieve (DES-S1). Studying people with the design in their hands is DES-E1.
- **Evidence:** ISO 9241-210:2019, 5.1 a) and 5.2: "all relevant user and stakeholder groups should be identified" and the context of use is "a major source of information for establishing requirements" (preview, OPENED). 3.2: "combination of users, goals and tasks, resources, and environment", whose environment "includes the technical, physical, social, cultural and organizational environments" (preview, OPENED). Sub-clauses 7.2.2 "Context-of-use description", 7.2.3 "Sufficient detail to support design" and 7.2.4 "Context of use specified for design" (heading only). Table 1 lists its output as a "Context of use description" with "User group profiles", "As-is scenarios", "Personas" (preview, OPENED). ISO/TR 25060:2023, 5.2 "Context of use description (ISO/IEC 25063)" (heading only, DIN contents list). Accessibility definition: "the widest range of user needs, characteristics and capabilities" (9241-210, 3.1, preview, OPENED).
- **Relations:** Broader: Design (DIS-02). Narrower: none. Related: DES-S1 (draws its tasks' conditions from it), DES-S2 (draws the conventions and abilities to plan for from it), DES-E1 (people to try the design are chosen from it; results can revise it). Reads the product brief; writes the context-of-use record.

### DES-S1 Task requirements

- **Phase and principle:** Specify; Achievable.
- **Definition:** Decides, for each task the brief puts in scope, what the interface must let people achieve: the end state that counts as done, the information and input the task needs, the conditions it must work under, and what people must still be able to reach after a likely mistake.
- **Scope note:** Covers deriving requirements from the context of use, stating the needs behind them independent of any solution, and settling conflicts between groups' requirements without dropping a task. It does not choose, add or order tasks (Product, B1); a task that seems missing goes back to the brief. It does not decide how the interface makes the outcome possible (DES-P1 to DES-P4). Rules that hold across all tasks, rather than for one task's outcome, are DES-S2.
- **Evidence:** ISO 25065:2019, Introduction and Scope: user requirements are "user-system interaction requirements (that specify the required interaction to achieve intended outcomes)" and "use-related quality requirements (expressed in terms of effectiveness, efficiency and satisfaction)"; 3.1.9, a user need is a "prerequisite identified as necessary for a user ... to achieve an intended outcome" and is "independent of any proposed solution"; 3.1.10 Note 2, "User requirements are not requirements on the users" (preview, OPENED); 6.5 "Goals and tasks to be supported" (heading only). ISO 9241-210:2019, 7.3.2 "Identifying user and other stakeholder needs", 7.3.3 "Deriving user requirements", 7.3.4 "Resolving trade-offs between user requirements" (heading only). ISO 9241-110:2020, 4.1, suitability for the user's tasks and use error robustness (preview, OPENED). Checked against the instance `task-requirements`, whose fields match this definition.
- **Relations:** Broader: Design. Related: DES-U1 (reads), DES-S2 (applies its priorities to conflicts), DES-P2 (realises each task), DES-E1 (tries these tasks against what counts as done). Reads the brief and the context-of-use record; writes the tasks record.

### DES-S2 Design guidance to apply

- **Phase and principle:** Specify; serves Achievable (accessibility guidance keeps tasks open to the whole range of abilities) and Clear (conventions make behaviour predictable). Section 7, question 2, asks whether this breaks the one-principle-per-phase pairing.
- **Definition:** Decides which guidance the whole design must follow, for every task: the standards and conformance level it meets, the platform and domain conventions it keeps, and the project's own priorities for settling trade-offs between principles.
- **Scope note:** Covers choosing guidance (for example WCAG 2.2 at level AA, a phone system's keypad conventions, a terminal's exit-code conventions) and stating which principle wins when two conflict in this context (on a small display, conformity with expectations over self-descriptiveness). It does not judge whether the design follows the guidance (DES-E2, where guidance is evidence, never the verdict). It does not state what one task must achieve (DES-S1). A legal or contractual obligation to meet a standard arrives as an input from the brief; accepting legal risk is Product's (root taxonomy, section 6, Security).
- **Evidence:** ISO 25065:2019, 6.7 "User interface design guidance to be applied" and 6.3 "Constraints on design" (heading only). ISO 9241-210:2019, Table 1 lists "Required design guidance" among the outputs of specifying user requirements (preview, OPENED). ISO 9241-110:2020, 4.1: its recommendations "help in the identification and specification of user requirements"; 4.5: "constraints can make it necessary to make 'trade-offs' between the application of principles", with the smart-watch example (preview, OPENED). ISO 9241-112:2017, 4.1: ISO standards "do not prescribe 'standardized solutions' in terms of conventions", which "are published by industry sources" (preview, OPENED). That a project must choose which conventions apply is library's reasoning from these.
- **Relations:** Broader: Design. Related: DES-U1 (reads), DES-S1 (its conflicts are settled by these priorities), DES-P1 to DES-P4 (follow it), DES-E2 (uses it as evidence). Reads the brief and the context-of-use record; needs a record of the guidance chosen (none exists).

### DES-P1 Structure

- **Phase and principle:** Produce; Clear (people can tell where they are and find what they can do).
- **Definition:** Decides what parts the interface presents across all its tasks (the objects, places and commands people deal with), how they are grouped and ordered, and how people find each one and move between them.
- **Scope note:** Examples: the sections and order of a printed form; the menu tree of a phone line; a command line's subcommands; the panels of a control desk; the areas of an app. It does not decide the sequence of exchanges inside one task (DES-P2), the words that name the parts (DES-P3), or how the grouping is made visible, audible or tangible (DES-P4). How the code or data are divided is Architecture and Engineering (B3, B5).
- **Evidence:** ISO/TR 25060 (draft 2022 preview), 3.2.3: an "interaction sequence" is exchange "to complete an intended task or to navigate through the interactive system" (preview, OPENED; draft text). ISO 9241-112:2017, 3.14: a group is a "set of information items or user interface elements ... that are semantically related and perceptually distinct" (preview, OPENED); this term owns the first half, DES-P4 the second. ISO 9241-110:2020, 5.4.2 "discovery" and the introduction's usability problem "navigational limitations during use" (heading only; introduction preview, OPENED). ISO/IEC 25066:2016, 3.17 lists "limitations in navigation" among usability defects (preview, OPENED). **Thin:** no ISO text read names this as a separate design activity; the root taxonomy lists "information architecture" under Design, and the earlier evidence report found no standard defining it. That it is a term of its own is library's reasoning.
- **Relations:** Broader: Design. Related: DES-S1 (structure must reach every task), DES-P2 (each task's path runs through the structure), DES-P3 (names the parts), DES-P4 (makes groups perceivable). Reads the context of use, tasks and guidance records; writes to the interface specification (a record that does not yet exist).

### DES-P2 Interaction

- **Phase and principle:** Produce; Clear (what they can do, what will happen, and the power to pause, change course or undo). It is also where Achievable is made true in the design: the path that completes each task.
- **Definition:** Decides, for each task, the exchange between person and system: what the person does at each point, how the system responds, the states it can be in and how each is shown to be current, what it does by default, and how a person is kept from mistakes, recovers from them, interrupts, goes back or undoes.
- **Scope note:** Covers dividing the work between person and system (what the system fills in or does for them), confirmations and warnings before an irreversible act, feedback after every action, time limits, and behaviour when nobody is there to answer (a command run from a script). It decides what each message must convey, not its words (DES-P3) or how it is perceived (DES-P4). It does not decide the overall arrangement of parts (DES-P1). Whether the code produces this behaviour is Engineering (B3).
- **Evidence:** ISO 9241-110:2020, 3.11: user-system interaction is "exchange of information between a user and an interactive system via the user interface to complete the intended task"; 4.1, the seven interaction principles, including controllability, "including the speed and sequence and individualization", and use error robustness; Table 1 categories such as "clear indication of processing status", "defaults supporting the task", "interruption by the user", "use error recovery" (preview, OPENED). ISO 9241-112:2017, 3.8: state, "status of an object ... related to the currently permitted interactions" (preview, OPENED); 6.5.3 "conciseness of actions" (heading only). ISO 9241-210:2019, 7.4.2 "Designing user tasks, user-system interaction and user interface to meet user requirements" (heading only); Table 1 lists a "User-system interaction specification" (preview, OPENED). ISO/IEC TR 25060:2010, 4.5 "User interaction specification" (heading only, DIN contents list).
- **Relations:** Broader: Design. Related: DES-S1 (each task's outcome and recovery), DES-P1, DES-P3, DES-P4, DES-E1. Reads the tasks and guidance records; writes to the interface specification.

### DES-P3 Wording

- **Phase and principle:** Produce; Clear (people understand what they can do and what will happen).
- **Definition:** Decides the words people act on, in every modality: the names of the parts and commands, the labels, prompts and options, and the error, warning and confirmation messages, worded so the people in the context understand them and used consistently throughout.
- **Scope note:** Covers spoken prompts, a command's help output and messages (B5's example), labels printed on a form or a physical control, and the vocabulary the product uses for its own objects. It does not cover information people read to learn or look things up, even inside the interface, or notices they read but do not act on (Writing, B4, D41, D47). It does not decide that a message is needed or what it must convey (DES-P2), nor its visual or audible treatment (DES-P4).
- **Evidence:** Root taxonomy B4 and D41 give the words people act on to Design (owner's decision; no source draws the split). ISO 9241-112:2017, contents: 6.4 Interpretability with 6.4.3 "ensuring unambiguous meaning" and 6.4.5 "textual coherence", 6.5.2 "conciseness of content" (heading only); its introduction lists the problem "Users do not understand information due to unknown conventions used in the information" (preview, OPENED). That interface words are a distinct craft: SFIA's content skill lists "user interface text" and ISO/IEC/IEEE 24495-1 names "UX (user experience) writers" (OPENED, as recorded in `taxonomy/sources.md`, not reopened here). **Against a separate term:** 9241-112 treats text as one part of presentation, under interpretability (section 7, question 5).
- **Relations:** Broader: Design. Related: DES-P1 (the parts it names), DES-P2 (what each message conveys), DES-P4 (how the words are perceived); borders Writing (DIS-05). Reads the context of use (the words people already use) and guidance records; writes to the interface specification.

### DES-P4 Presentation and operation

- **Phase and principle:** Produce; Clear (perceive, and act with the senses, abilities and equipment people have).
- **Definition:** Decides how each element of the interface reaches people's senses and is worked by their bodies or assistive technology: arrangement, emphasis, grouping made perceptible, and the visual, auditory or tactile attributes that make information detectable, distinguishable and readable; and the means, size, reach, force and timing by which each control is operated.
- **Scope note:** Covers layout on a screen or page, the order of speech in a voice menu or through a screen reader, colour and contrast, sound and vibration, the size and spacing of touch targets and printed answer boxes, keyboard and switch access, braille and raised marks on physical buttons, and the values recorded as design tokens (B3). It does not decide what is said (DES-P3), what happens (DES-P2) or what is grouped with what (DES-P1). The code that renders or exposes it to assistive technology is Engineering (B3). Brand identity and aesthetics as such are outside (root taxonomy, NONE; 9241-110 excludes "marketing, aesthetics and corporate identity").
- **Evidence:** ISO 9241-112:2017, Scope: principles for "the software-controlled presentation of information" across "the three main modalities (visual, auditory, tactile/haptic)", applying "to the perception and understanding of presented information" and "to outputs from interactive systems (such as printed documents, e.g. invoices)" (preview, OPENED); 6.1 Detectability, 6.2 Freedom from distraction, 6.3 Discriminability, 6.4 Interpretability, 6.5 Conciseness, 6.6 Consistency (heading only). ISO 9241-110:2020, Scope: "ISO 9241-112 provides further guidance on the presentation of information" (preview, OPENED); the source separates interaction from presentation. WCAG 2.2, Perceivable, Operable and Robust (OPENED by the earlier evidence report); WCAG2ICT applies the first three "directly as written" outside the web (OPENED, same report). ISO/IEC 25066:2016, 3.17 lists "physical characteristics of the user interface that are not suitable for the physical characteristics of the user" among usability defects (preview, OPENED). ISO/IEC TR 25060:2010, 4.6 "User interface specification" (heading only).
- **Relations:** Broader: Design. Related: DES-S2 (conformance target), DES-P1, DES-P2, DES-P3. Reads the context of use (senses, abilities, equipment) and guidance records; writes to the interface specification.

### DES-E1 Evaluation with people

- **Phase and principle:** Evaluate; Evidenced.
- **Definition:** Decides what people from the context of use could and could not do with the design: which tasks they try, who tries them and under what conditions, what happened, and what was done about each problem, or which substitute was used and what it cannot show.
- **Scope note:** Covers trials with prototypes or the product, evidence from use after release that bears on whether people can do their tasks (forms sent back, support calls about a step), sizing the trial by what is at stake, and appending outcomes as problems are fixed or accepted. Neither the authors nor an AI trying the design counts (D87). It does not give the readiness verdict (DES-E2). Studying people's work without the design is DES-U1. Checking outcomes against business goals is Product's; testing the code is Engineering's.
- **Evidence:** ISO 9241-210:2019, 5.1 c) and 5.4: "Evaluating designs with users and improving them based on their feedback", and "Feedback from users during operational use identifies long-term issues" (preview, OPENED); 7.5.4 "User-based testing", 7.5.6 "Long-term monitoring" (heading only); Table 1 outputs "Usability-test report", "Field report", "User survey report" (preview, OPENED). ISO/TR 25060:2023, 5.6.1 "Evaluation report (ISO/IEC 25066)", 5.6.3 "Field data report" (heading only). ISO/IEC 25066:2016, 3.19: a usability problem is a "situation during use resulting in poor effectiveness, efficiency or satisfaction" (preview, OPENED). Checked against the instance `user-evaluation`, which matches.
- **Relations:** Broader: Design. Related: DES-U1 and DES-S1 (reads); its results can revise DES-U1, DES-S1 and any produce term (9241-210, 5.5 Example 1: feedback "is used to update the intended context of use, to revise the requirements and to refine proposed design solutions", preview, OPENED); DES-E2 judges Evidenced from it. Reads the brief, context-of-use and tasks records; writes the evaluations record.

### DES-E2 Readiness judgement

- **Phase and principle:** Evaluate; judges all four principles and gives the verdict.
- **Definition:** Decides whether the design is ready, by an evaluator applying each FACE principle and its reason to the case and giving SHIP, FIX, BLOCK or UNDECIDED with the evidence for each judgement.
- **Scope note:** Covers expert review of any interface against the principles, using the guidance chosen in DES-S2, conformance checks and measurements as evidence only. It changes nothing and fixes nothing (the produce terms do). It cannot make Evidenced hold by its own judgement, because it is not people trying the design (DES-E1). It does not review code (Engineering) or whether the right users and features were chosen (Product).
- **Evidence:** ISO/IEC 25066:2016, 3.10: inspection-based evaluation is "based on the judgment of one or more evaluator(s) who examine or use a system to identify potential usability problems (including deviations from established criteria)" (preview, OPENED). ISO 9241-210:2019, 7.5.5 "Inspection-based evaluation" (heading only); Table 1 "Conformance test results" (preview, OPENED). The verdict and its rule are the owner's decisions (D50, D62 to D65). Checked against the instance `design-audit`, which matches.
- **Relations:** Broader: Design. Related: every other term (reads their records). Writes nothing; the report is printed (D66).

## 3. The structure

Each term depends on the records of the terms before it. ISO says the activities are iterative and "applicable (to a greater or lesser extent) at any stage" (9241-210, 5.1, preview, OPENED), so the order is one of dependency, not of time.

| Term | Depends on | Feeds |
|---|---|---|
| DES-U1 | Product brief | S1, S2, E1 |
| DES-S1 | Brief, U1, S2 (priorities for conflicts) | P1, P2, E1 |
| DES-S2 | Brief (obligations), U1 (conventions, abilities) | S1, P1 to P4, E2 |
| DES-P1 | S1, S2 | P2, P3, P4 |
| DES-P2 | S1, S2, P1 | P3, P4, E1 |
| DES-P3 | U1 (people's own words), S2, P1, P2 | P4, E1 |
| DES-P4 | U1 (senses, abilities, equipment), S2, P1, P2, P3 | E1 |
| DES-E1 | U1, S1, the design as built or prototyped | Revisions to U1, S1, P1 to P4; E2 |
| DES-E2 | Every record and the design itself | The verdict; fixes go back to the term that owns them |

Within produce, the four terms form a layered order for any one element: where it sits (P1), what happens (P2), what it says (P3), how it is perceived and worked (P4). ISO/TR 25060 kept "user interaction specification" and "user interface specification" as two items in 2010 and merged them into one in 2023 (5.5 "User-system interaction and user interface specification", heading only), so the produce terms most likely share one record.

## 4. Gap check

**FACE, part by part.**

| Principle and part | Term |
|---|---|
| Fit: people, tasks, equipment, conditions | U1 |
| Fit: full range of abilities | U1 |
| Fit: explicit, observed or assumed, sourced | U1 |
| Achievable: every task the interface exists for | S1 states it; P2 provides the path; E1 shows it |
| Achievable: completely and correctly | S1 (what counts as done) |
| Achievable: no more steps, input or information than needed | S1 (needs); P2 (steps); P3 and P4 (conciseness of content) |
| Achievable: reach the intended result after a mistake | S1 (what must remain reachable); P2 (avoidance, tolerance, recovery) |
| Clear: where they are | P1; P4 (made perceptible) |
| Clear: what they can do, what will happen | P2; P3; P4 |
| Clear: act with their senses, abilities and equipment | P4; S2 (conformance target) |
| Clear: pause, change course, undo | P2 |
| Clear: know before an irreversible act | P2 (a warning exists); P3 (its words); P4 (it is noticed) |
| Evidenced: watching people from the context try real tasks | E1 |
| Evidenced: a substitute with stated limits | E1 |
| Evidenced: fixed or recorded | E1 records; the produce terms fix |
| The verdict | E2 |

**Source requirements from `FRAMEWORK.md`'s gap check**, plus the sources read for this file.

| Source requirement | Term |
|---|---|
| 9241-110: suitability for the user's tasks | S1; P2 |
| 9241-110: self-descriptiveness | P2 (processing status); P3; P4 (presence and obviousness) |
| 9241-110: conformity with user expectations | U1 (conventions known); S2 (conventions chosen); P2 (behaviour); P1, P3, P4 (consistency of each aspect) |
| 9241-110: learnability | P1 (discovery); P2 (exploration) |
| 9241-110: controllability | P2 (interruption, flexibility); P4 (individualising presentation) |
| 9241-110: use error robustness | S1; P2 |
| 9241-110: user engagement | **Unserved, by decision** (D61) |
| 9241-11: effectiveness, efficiency | S1; P2 |
| 9241-11: satisfaction | Partly: E1 records it; not judged on its own (D61) |
| 9241-11: accessibility | U1; S2; P4 |
| 9241-11: avoidance of harm from use | S1 (mistakes); P2 (irreversible acts); E2 (blocking) |
| 9241-11: user experience | Not judged directly (9241-110, 3.9 Note 4) |
| WCAG 2.2: perceivable, robust | P4 |
| WCAG 2.2: operable | P4; P2 (timing, navigation behaviour); P1 (finding things) |
| WCAG 2.2: understandable | P3; P2 (predictable); P4 (readable) |
| 9241-112: detectability, freedom from distraction, discriminability | P4 |
| 9241-112: interpretability | P3; P4 |
| 9241-112: conciseness | P3 and P4 (content); P2 (actions) |
| 9241-112: consistency, internal and external | Each produce term for its own aspect; S2 chooses the external conventions |
| 9241-210 5.1 a) understanding; c) evaluation | U1; E1 |
| 9241-210 5.1 b) users involved throughout | Partly: U1, E1 |
| 9241-210 5.1 d) iterative | The structure (section 3), not a term |
| 9241-210 5.1 e) whole user experience | Partly: U1 |
| 9241-210 5.1 f) multidisciplinary team | **Unserved**: it concerns the team, not the design (D61) |
| 9241-210 7.3.4 trade-offs between requirements | S1 (settled); S2 (priorities used) |
| 9241-210 7.4.3 making solutions more concrete (prototypes) | An activity inside P1 to P4 |
| 9241-210 7.4.5 communicating the solution to implementers | The record the produce terms write; the hand-off is B3 |
| 9241-210 7.5.6 long-term monitoring | E1 |
| 9241-210 clause 6 and 9241-220 HCP.3.1 planning and managing human-centred design | **Unserved**: planning the work, not deciding the design (root taxonomy: project management is NONE) |
| 25065 6.3 constraints on design | U1 (equipment and technical environment); constraints set by other disciplines arrive through the brief |

## 5. Overlap check

| Pair | Test that separates them |
|---|---|
| U1 / S1 | Does it describe how things are, or state what the interface must let people achieve? Description is U1; a commitment is S1. |
| U1 / E1 | Do people have the design (a prototype or the product) in their hands? Yes: E1. No: U1. |
| S1 / S2 | Is it tied to one task's outcome? S1. Does it bind the whole design whatever the task? S2. |
| S1 / P2 | Does it say what must be possible, or how? What: S1. How: P2. |
| S2 / E2 | Choosing the guidance is S2; judging the design against it is E2. |
| P1 / P2 | Does it hold across tasks (what exists, where, how to get there) or for one task's sequence? Across: P1. One task: P2. |
| P1 / P3 | Changing only the words, with nothing moved, regrouped or added, is P3. |
| P2 / P3 | Whether a message appears, when, and what it must convey: P2. The words that convey it: P3. |
| P3 / P4 | Would the change survive a move to another modality (the same words spoken instead of shown)? Then it is P3. If it is about being seen, heard, felt or reached, P4. |
| P1 / P4 | 9241-112's group is "semantically related and perceptually distinct": what belongs together is P1; making that visible, audible or tactile is P4. |
| E1 / E2 | Are people from the context (or a stated substitute) doing the tasks? E1. Is an evaluator judging? E2. |
| S1 / Product | Choosing, adding or ordering tasks is Product (B1). Stating what each chosen task needs is S1. |
| P1 to P4 / Engineering | What people perceive and do is Design; how the code produces it is Engineering (B3). |
| P3 / Writing | Words people act on are P3; information they read to learn or look up is Writing (B4). |

## 6. What this does not establish

- **The structure is not stated by any source.** ISO supplies the four activities, the outputs of each (9241-210, Table 1) and the information items (25060, 25065, 25066), but no source divides the design solution into these four produce terms. The split of interaction from presentation follows 9241-110 and 9241-112; P1 and P3 as terms of their own rest on the library's reasoning, B4, and thin evidence.
- **Most ISO text was read in preview only.** The bodies of 9241-210 clause 7, 9241-110 clause 5, 9241-112 clause 6, 25065 clauses 5 and 6, 25066 clauses 4 and 5, and all of 25060 (beyond its contents lists and the 2022 draft's definitions) are known by heading only. WCAG 2.2 and WCAG2ICT were read by the earlier evidence report and not reopened here.
- **Standards' status was not checked.** A search result reported that 9241-112:2017 and 25066:2016 may have been withdrawn or revised (SECONDARY); the editions cited are the ones read.
- **Hardware is not covered by the sources read.** 9241-112 "does not include guidance on the hardware-controlled physical characteristics", and WCAG2ICT "does not comment on hardware aspects". P4 claims the physical operation of controls on the library's reasoning (D49), with 25066's defect category as its only support.
- **Aesthetic choices without effect on use** fall in P4 by topic but are not judged by any principle; whether Design or NONE owns them is the root taxonomy's open edge between DIS-02's "visual presentation" and NONE's "brand identity".
- **Not tested.** No sorting test has been run on these terms, and nothing has been tried on a real project (D79).

## 7. Decided

The owner ratified this taxonomy on 7 December 2026 (DECISIONS.md, D90), answering each question the draft left open and following the recommendation on every one:

1. Understand has one term, U1, covering both describing the context and the context the design is made for. Not chosen: two terms.
2. Design guidance to apply is a term in specify, S2, as ISO places it, serving Achievable and Clear; D48 is read as each phase answering mainly for one principle. Not chosen: guidance inside each produce term; no term.
3. Measurable acceptance targets are an optional part of S1, stated only where the brief or the context demands a level. Not chosen: a term of its own; left out.
4. Structure is a term of its own, P1. Not chosen: folded into Interaction.
5. Wording is a term of its own, P3. Not chosen: inside Presentation and operation.
6. Presentation and operation is one term, P4. Not chosen: two terms, as WCAG splits Perceivable and Operable.
7. The readiness judgement, the gate, is a term inside evaluate, E2. Not chosen: a level outside the phases.

## Sources read for this file

Previews opened on 7 December 2026, with the clauses each reached: ISO 9241-112:2017 (contents, introduction, scope, clause 3, 4.1 to 4.2); ISO 9241-210:2019 (contents with clause 7's sub-clauses, introduction, clauses 1 to 4 with Table 1, 5.1 to 5.6 in part); ISO 9241-110:2020 (contents with clause 5's sub-clauses, introduction, clauses 1 to 4); ISO 25065:2019 (contents, introduction, scope, 3.1.1 to 3.1.10); ISO/IEC 25066:2016 (contents, introduction, scope, 3.1 to 3.20); ISO/DTR 25060:2022 draft (introduction, scope, 3.1 to 3.2.8). Contents lists only, from DIN: ISO/TR 25060:2023 and ISO/IEC TR 25060:2010. All previews from standards.iteh.ai except the DIN lists. Earlier reading relied on: `taxonomy/evidence/evidence-design-product.md` (WCAG 2.2, WCAG2ICT, 9241-11 and 9241-220 contents) and `taxonomy/sources.md`.
