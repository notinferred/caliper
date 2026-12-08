# What the context of use says

The record `caliper/design/context-of-use.md`, which the principle Fit is judged on. Its sections follow the template in `protocol/templates/design/context-of-use.md`: Users, Tasks, Equipment, Environment, Sources.

## What each part must say, and why

- **Users: each group the brief names, never "users" in general.** For each, what they already know, what they are trying to achieve, and the conventions they already expect from tools like this one (a phone keypad's `0` for an operator, `--help` on a command, the order of fields on a familiar paper form). Different groups need different things, and conformity with what people expect can only be judged against what they are known to expect.
- **The range of abilities among them**: sight, hearing, movement and dexterity, reading, attention, memory, language, and the assistive technology they use. Fit names "the full range of abilities", because a design checked only against typical abilities fails the people it was not checked against.
- **People affected who are not operators**: someone who receives a printed statement, a passer-by at a kiosk, a colleague who reads a command's log. ISO 9241-210 asks that groups "affected (directly or indirectly)" by use be identified, and the design can harm them too.
- **Tasks as people do them today**, written as something a person does ("send an invoice to a client"), with how often, what interrupts them, and what they use now. What each task must achieve with the new interface is written in `tasks.md`, not here: this record describes, it does not commit.
- **Equipment**: devices, displays, input methods, connection, paper, or none, as for a voice or physical interface; and the constraints they set, such as an 80-column terminal, a kiosk with no keyboard or a phone line with only a keypad. Constraints set by the equipment are facts the design must work within, so they are recorded with their basis like anything else.
- **Environment**: the technical, physical, social and organisational conditions: noise, light, movement, gloves, hurry, being watched, working unattended, running from a script with nobody there. A design can be right at a desk and fail in a warehouse.
- **Every statement marked (observed), with a link to its source, or (assumed).** Later work treats this file as decided, and the gate cannot tell evidence from a guess unless the file says which is which. An assumption is allowed; an unmarked one is not.
- **Enough detail to settle the questions the design depends on, and no more.** Name those questions. A tool that may run unattended must say so, because a prompt that waits for an answer would hang it; a context that does not settle such a question leaves the design to guess.
- **Sources**: the findings files, existing research and other material the statements rest on, as links, never copies, so each fact has one source.

## What it must not say, and why

- **Which groups to serve or which needs come first.** That is Product's decision (TAXONOMY.md, border B1); a disagreement with the brief is raised as an open question for it.
- **What the interface must let people achieve**, which is `tasks.md`'s, or **how it should work**, which is the produce phase's. A context of use that contains design ideas steers the design before the requirements are stated.

## Sources

ISO 9241-210:2019: 5.1 a) "the design is based upon an explicit understanding of users, tasks and environments"; 5.2, "all relevant user and stakeholder groups should be identified", including those "who can be affected (directly or indirectly) by their use" (preview, opened 7 December 2026, clause 5.2); 3.2, context of use is the "combination of users, goals and tasks, resources, and environment", whose environment "includes the technical, physical, social, cultural and organizational environments" (preview, OPENED). Sub-clauses 7.2.2 "Context-of-use description" and 7.2.3 "Sufficient detail to support design" (heading only). Accessibility: "the widest range of user needs, characteristics and capabilities" (9241-210, 3.1, preview, OPENED). ISO 9241-110:2020, 4.1: conformity with user expectations is behaviour "predictable based on the context of use and commonly accepted conventions in this context" (preview, OPENED). The sections and the observed-or-assumed marks are this library's own.
