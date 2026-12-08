# What the guidance record says

The record `caliper/design/guidance.md`, with four parts: Standards, Conventions, Priorities, Voice and tone, and a list of the existing sources it points to. The produce skills follow it, and the gate uses it as evidence of what was chosen.

## What each part must say, and why

- **Standards: each with its level, the parts that apply, and why.** For example "WCAG 2.2, level AA, because the brief's Constraints name it and the context includes screen reader users", or "WCAG 2.2 applied to non-web software as WCAG2ICT describes, because this is a command-line tool". A standard named without a level or scope cannot be followed, and one chosen without a reason cannot be revisited when the context changes.
- **Obligations as links, not copies.** A law or contract the brief names is linked to its line in the brief. The obligation is Product's record; copying it creates two sources that drift apart.
- **Conventions: each with whose it is and why it is kept.** Platform conventions (a phone system's keypad, a terminal's exit codes and `--help`, an operating system's standard shortcuts), domain conventions (the field order of a familiar paper form) and the project's own. People predict what an interface will do from the conventions they know, so the design should break one only for a stated reason. A convention no source states is labelled as the project's own.
- **Priorities, in the order they win.** See `priorities.md`. The order settles conflicts between principles and requirements, which ISO 9241-110 says are made "in practice ... within design situations"; writing the order down means the same conflict is settled the same way twice.
- **Voice and tone**, if the project has one. See `voice-and-tone.md`. It governs the words people act on; explanatory content is Writing's.
- **Existing sources**, as links with one line each on what they hold: style guides, accessibility statements or conformance reports, platform guidelines the team follows. One source per fact.

## Choosing standards for each kind of interface

These are starting points to discuss with the user, not requirements; the context of use decides.

- **Screens, web or app:** WCAG 2.2 is the usual reference; the level is set by the brief's obligations or the organisation's policy, and AA is the level most obligations name.
- **Software that is not on the web, including command-line tools and documents:** WCAG2ICT, a W3C Group Note, explains how WCAG applies; it says the first three principles apply "directly as written" and reads Robust as working with "assistive technologies and accessibility features of software". It is "informative guidance", "not a standard", and "not sufficient by itself" for non-web software.
- **Voice and telephone interfaces, printed forms, physical controls and kiosks:** no source read for this library covers them. Say so in the record, and state the project's own guidance with its reasons, drawn from the context of use (for example time to respond, how options are repeated, print size for the people concerned, reach and force).

## What it must not say, and why

- **What one task must achieve.** That is `tasks.md`'s. The test: a statement tied to one task's outcome is a task requirement; one that binds the whole design whatever the task is guidance.
- **A list of pass-or-fail rules for the gate.** Guidance says what the design aims to follow; the gate still judges by the principles, with conformance results as evidence (FRAMEWORK.md, evidence rule). A guidance record that turns into a rule list brings back what the library removed (D53).

## Sources

ISO 25065:2019, 6.7 "User interface design guidance to be applied" (heading only). ISO 9241-210:2019, Table 1 lists "Required design guidance" among the outputs of specifying user requirements (preview, OPENED). ISO 9241-110:2020, 4.5: "constraints can make it necessary to make 'trade-offs' between the application of principles", and "In practice, within design situations for an interactive system, compromises are made" (preview, opened 7 December 2026, clause 4.5). ISO 9241-112:2017, 4.1: ISO standards "do not prescribe 'standardized solutions' in terms of conventions", which are "published by industry sources" (preview, OPENED). WCAG2ICT (W3C Group Note), as quoted above (OPENED in `taxonomy/evidence/evidence-design-product.md`; not reopened here). The four parts are this library's own (D90).
