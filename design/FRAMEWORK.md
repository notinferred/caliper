# FACE: the Design framework

**Status: proposal, not ratified.** Decided by the owner (7 December 2026): Design has four fixed phases taken from ISO 9241-210's four design activities (understand, specify, produce, evaluate); each phase is paired with one principle that its skills are answerable for; the principles hold for any interface a person operates and are stated about people and their tasks; the gate (the audit skill `design-audit`, which gives the verdict) judges by applying each principle and its reason to the case, never by a list of tests; the verdict words are SHIP, FIX, BLOCK and UNDECIDED. **Proposed here, for the owner to ratify:** the name, the name and wording of each principle, the verdict rule, and the evidence rule.

A principle is applied to the case in front of you, and its reason decides how. Measurements and checklists may be evidence for a judgement; they are never the judgement.

Evidence marks: **OPENED** means the text was read; **preview** means only a paywalled standard's front matter was readable, so a clause known only by its heading is cited by heading; **SECONDARY** means another page reported it.

## The name (proposed)

**FACE**: Fit, Achievable, Clear, Evidenced, one letter per phase in phase order. An interface is the face a product shows to the people who use it. **Plain alternative:** "the Design principles", with the same four names. I recommend FACE: it is easy to remember and none of the four sentences below was changed to fit it. One weakness: the single word "Clear" names only half of the third principle, which also covers control. Its long name is "Clear and in control".

## The four principles

### 1. Fit (understand)

**Principle.** The design rests on an explicit understanding of the people who use it, the tasks they come to do, the equipment they have and the conditions they work in, across the full range of abilities among them.

**Reason.** A design made for imagined people fails the real ones: someone wearing gloves, someone in a loud room, someone who cannot see the display, someone interrupted halfway through. If the understanding is not written down, nobody can check the design against it, and every later judgement turns into taste.

**Answerable phase and output.** Understand. It produces a description of the context of use (users, tasks, equipment, environment, range of abilities) that says which parts were observed and which were assumed, and where each came from. It needs to be detailed enough to settle the questions the design depends on, and a few lines can be enough. For example, a tool that may run unattended must say so, because a prompt that waits for an answer would hang it.

**Rests on.** ISO 9241-210:2019, 5.1 a) "the design is based upon an explicit understanding of users, tasks and environments" (preview, OPENED). Context of use is the "combination of users, goals and tasks, resources, and environment" (9241-210, 3.2, citing 9241-11; OPENED). Accessibility covers people "with the widest range of user needs, characteristics and capabilities" (9241-210, 3.1; OPENED). Clause 7.2 "Understanding and specifying the context of use" (heading only). *Relation:* restates 5.1 a), and makes the range of abilities part of it.

**Across interfaces.** Screen: an app for warehouse pickers records that they wear gloves and glance at the screen while walking. Command line: a deployment tool records whether it runs from scripts with nobody watching or is typed by hand, and whether output may go to a screen reader. Physical or printed: a ticket machine records that people use it in the rain, in a hurry, some of them in wheelchairs.

**Does not cover.** Whether these are the right people and problems to serve, or which needs come first: Product decides that (TAXONOMY.md, border B1).

### 2. Achievable (specify)

**Principle.** People in that context can complete every task the interface exists for, completely and correctly, with no more steps, input or information than the task needs, and can still reach the result they intended after a mistake.

**Reason.** Completing the task is why the person is there. A missing step, a dead end or a mistake that loses their work means the interface has failed, however good each screen, prompt or field looks. Unless the tasks and what counts as done are written down, nobody can show that any of them is achievable.

**Answerable phase and output.** Specify. It produces the tasks the interface must support, each with what counts as success and the conditions it is done under, drawn from the context of use.

**Rests on.** ISO 9241-110:2020, 4.1 "Suitability for the user's tasks" and "Use error robustness" (preview, OPENED; definitions in clause 5 not read). ISO 9241-11:2018 usability: effectiveness, "accuracy and completeness with which users achieve specified goals", and efficiency, "resources used in relation to the results achieved" (quoted through 9241-210, 3.3 and 3.4; OPENED). 9241-210, 7.3 "Specifying the user requirements" (heading only). *Relation:* combines task suitability, error robustness, effectiveness and efficiency into one test: can the stated task be done?

**Across interfaces.** Screen: a refund can be finished without phoning support. Voice: a caller can change a booking without being sent back to the start of the menu. Printed form: someone can fill in every field the office needs, and correct a wrong entry without starting a new form.

**Does not cover.** Which tasks are in scope or come first (Product). Whether the code carries out the task correctly behind the interface (Engineering, border B3).

### 3. Clear (produce)

**Principle.** At every point a person can perceive and understand where they are, what they can do and what will happen, and can act, pause, change course or undo with the senses, abilities and equipment they have. Where an action cannot be undone, such as a payment or a sent message, they know that before they act.

**Reason.** People act on what they can perceive and understand. If they cannot tell what an action will do, they guess, hesitate or give up; if they cannot reach a control with their own body or assistive technology, the task is closed to them however well it was specified. Being able to stop or undo is what makes it safe to try.

**Answerable phase and output.** Produce. It produces the design solution itself: flows, states, layout, presentation, and the words people act on.

**Rests on.** ISO 9241-110:2020, 4.1 "Self-descriptiveness", "Conformity with user expectations" (behaviour "predictable based on the context of use and commonly accepted conventions"), "Learnability" and "Controllability" (preview, OPENED). WCAG 2.2: Perceivable, Operable, Understandable and Robust (OPENED). WCAG2ICT says the first three principles apply "directly as written" outside the web, and reads Robust as working with "assistive technologies and accessibility features of software" (W3C Group Note, informative, OPENED). 9241-210, 7.4 "Producing design solutions" (heading only). *Relation:* combines four 9241-110 principles with WCAG's four into one test, stated for any interface.

**Across interfaces.** Screen: after "Save" the person can tell it saved, and they can leave a wizard without losing what they entered. Command line: `--help` shows what the command will do, a destructive command says what it will change before it changes it, and the output reads in order through a screen reader. Physical: a lift's buttons can be found by touch, and they respond when pressed.

**Does not cover.** Explanatory help, guides and reference, even inside the interface (Writing, border B4); the words people act on are covered. How the code produces the interface, including its speed (Engineering). Visual style, brand and aesthetics as such: ISO 9241-110 excludes "marketing, aesthetics and corporate identity" (OPENED).

### 4. Evidenced (evaluate)

**Principle.** Whether people can actually use the design has been found out by watching people from its context try its real tasks, or by a substitute whose limits are stated, and what they ran into has been fixed or recorded.

**Reason.** The people who made a design cannot see it as a newcomer does, so a design that only its authors have tried is untested. A claim that people can use it, made without that evidence, misleads everyone who relies on it. How much evaluation is enough depends on what is at stake for the people who use it.

**Answerable phase and output.** Evaluate. It produces a record of who tried what, under which conditions, what happened, and what was done about it.

**Rests on.** ISO 9241-210:2019, 5.1 c) "the design is driven and refined by user-centred evaluation" and d) "the process is iterative" (preview, OPENED); 7.5 "Evaluating the design" (heading only). *Relation:* restates 5.1 c), and adds that a substitute for evaluation must state its limits.

**Across interfaces.** Screen: five people from the target group try to book an appointment on the prototype. Command line: a new team member installs the tool from its help text alone while the author watches, and the session is kept. Printed: the counter staff's log of forms sent back is read, and the form changed because of it.

**Does not cover.** Testing the code (Engineering). Checking outcomes against business goals (Product). The audit gate itself is an expert review, not an evaluation with people: it cannot make this principle hold by its own judgement.

## Gap check against the sources

| Source requirement | Where it lands |
|---|---|
| 9241-110: suitability for the user's tasks; use error robustness | Achievable |
| 9241-110: self-descriptiveness, conformity with user expectations, learnability, controllability | Clear |
| 9241-110: user engagement ("inviting and motivating") | **Left out** as a principle. The gate can judge whether a task can be done, but whether a design invites and motivates can only be learnt from people. Where the context shows that use is voluntary and people drop out, this shows up under Achievable and Evidenced. |
| 9241-11: effectiveness, efficiency | Achievable |
| 9241-11: satisfaction | Partly: unneeded effort under Achievable. The emotional response can only be observed in people; it is recorded under Evidenced and is not judged on its own. |
| 9241-11: accessibility (an "other outcome of use") | Fit (range of abilities) and Clear (senses, abilities, equipment) |
| 9241-11: avoidance of harm from use | Through severity: harm caused by a failure of any principle makes the verdict BLOCK. A design that leads people into an outcome they did not intend fails Achievable ("correctly") and Clear ("what will happen"). |
| 9241-11: user experience | Not judged directly: it is an outcome of use, and 9241-110 Note 4 says design "can only manage those aspects of user experience that result from designed aspects" (OPENED) |
| WCAG 2.2: perceivable, operable, understandable, robust | Clear |
| 9241-210 5.1 a), c), d) | Fit, Evidenced |
| 9241-210 5.1 b) "users are involved throughout" | Partly: Fit (observed, not assumed) and Evidenced. Involvement at every stage is not required; it is a process requirement, and the gate judges the design. |
| 9241-210 5.1 e) "the whole user experience"; f) "multidisciplinary skills" | e) partly through Fit's whole context of use. f) **left out**: it concerns the team, not the design. |

Not checked: ISO 9241-112 (presentation of information). Only its contents headings turned up, through a search result (detectability, discriminability, interpretability); its text was not read. These appear to fall under Clear.

## The verdict (proposed)

The gate concludes for each principle: **holds**, **does not hold**, or **cannot decide** (no evidence either way). A "does not hold" is **blocking** when, because of it, a group of people in the stated context cannot complete a core task at all, or can be harmed (injury, loss of money, data or work, exposure of private information), or the work rests on something false (a claimed evaluation that did not happen, a context description that the evidence contradicts). Any other "does not hold" is fixable. A way round counts only if the design itself offers it to the people concerned.

A principle is judged as a whole. It does not hold if any part of it fails. It holds only when every part that matters in this context has been judged and holds. Otherwise it cannot be decided. A single defect can fail two principles, for example a silent destructive command fails both Achievable and Clear. It is reported under both, and this changes nothing, because the verdict does not count failures.

1. **BLOCK** if any principle fails in a blocking way.
2. Otherwise **FIX** if any principle does not hold. The principles that could not be decided are listed with it.
3. Otherwise **UNDECIDED** if any principle cannot be decided.
4. Otherwise **SHIP**: all four hold.

**Reason.** The principles are not interchangeable, so one failure is not offset by three passes. A known failure can be acted on now, so it outranks a gap in evidence. Only a blocking failure stops release, which keeps BLOCK rare and meaningful. **Alternatives considered:** UNDECIDED before FIX, so that a verdict never looks closer to ready than the evidence supports (safer, but it hides work that could start now); and the points with a threshold of 75 and vetoes used by Aaron He Zhu's marketing skills library (aaron-he-zhu/aaron-marketing-skills), whose pattern caliper follows, rejected because the scores are not calibrated against people and a weighted score lets one principle buy off another.

**Evidence rule (recommended, not ratified).** Every conclusion points to evidence the reader can repeat: a file and line, an element, a screenshot, a recording or transcript, or a stated observation. With no evidence, the conclusion is "cannot decide"; the gate does not guess. An absence can be evidence once the places searched are named. For example, "no context of use in the brief, the README or the design folder" supports "Fit does not hold".

## What this framework does not establish

The principles are this library's wording, drawn from the sources above; no source states these four. They have not been checked against people: no study shows that designs judged SHIP are used more successfully than those judged FIX. Most of the ISO text behind them was read only in preview, so clause 5 of 9241-110 and clause 7 of 9241-210 are cited by heading. The phases are paired with principles in order, but ISO calls its activities iterative and "applicable… at any stage", so a principle can be worked on, and judged, at any point.

## Questions for the owner

The same points as group 1 of "Waiting on the owner" in [ROADMAP.md](../ROADMAP.md), where each has its options and the recommendation of the lead (the agent that coordinated the work with the owner).

1. The name: FACE, or "the Design principles".
2. The wording of the four principles: accept, change named sentences, or quote an established set as it stands.
3. What the framework leaves out: user engagement, multidisciplinary skills, and part of satisfaction.
4. The verdict rule as a whole: three outcomes per principle, each principle judged as a whole, the order BLOCK, FIX, UNDECIDED, SHIP (with FIX before or after UNDECIDED as a choice inside it), and no points or threshold.
5. What the wording of "blocking" adds to the owner's earlier decision: a way round counts only if the design offers it; blocking is limited to people in the stated context; a context description the evidence contradicts counts as resting on something false.
6. The evidence rule: a rule, guidance, or dropped.
7. With no record of the context of use, whether Fit does not hold or cannot be decided.
8. Whether audits are saved in the project.
9. Whether the gate gets sample cases at all.
