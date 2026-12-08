# Presentation and operation, for any interface

What the Values and Elements sections of `caliper/design/interface.md`, and the presentation and operation part of each task's section, must say, and why. The reference for each kind of interface adds what is particular to it.

## Format

```markdown
## Values

Kept in the project at: <link to the token or theme file, if any>

| Name (by role) | Value | For | Replaces |
|---|---|---|---|
| color-text | #1a1a1a | body text on every surface | #111, #1b1b1b (12 uses) |

## Elements

### Button
- Parts: label (required), icon (optional)
- Variants: primary (one per group of actions), secondary
- States: default, focused, pressed, unavailable, busy — how each is seen, heard or felt
- Assistive technology is told: name from its label; role button; state pressed or unavailable
- Operated by: pointer, keyboard (Enter and Space), speech (its label)

## Task: Send an invoice to a client

### Presentation and operation

- Order of importance at the send step (S3 if the interaction has been written): the total, then Send invoice, then the item list
- Groups made perceptible: each item's description and amount together, set apart from the total
- Under the conditions: <for example, at a narrow width, or one-handed on a phone>
- State changes reach people: "Sending" and "Sent" are announced without moving the person on
- Operation: <the means, and anything particular to this task>
```

## What it must say, and why

- **Each value named by what it is for, not by what it looks like.** A value named "color-text" can change without breaking what uses it, and a theme changes only the role names. Keep the project's existing naming pattern.
- **Values start from those in use; near-duplicates are merged and each merge listed.** A set invented from nothing leaves existing values as drift, and people see what changes only if the merges are listed.
- **Each element's variants each have a purpose that separates them.** Variants that differ only in a value are drift, not choices.
- **How each state is perceived, by more than one means where people may miss one.** ISO 9241-112's detectability and discriminability ask that information be noticed and told apart; information carried by colour alone, sound alone or position alone is lost on people who do not perceive that one attribute (WCAG 2.2 1.4.1 Use of Color states this for colour on the web).
- **One thing is most prominent at each point, and it is the thing the task needs next.** Emphasis spent on everything reaches nothing; ISO 9241-112 names freedom from distraction as a principle.
- **Groups made perceptible: related things closer or more alike than unrelated ones.** The Structure and interaction decide what belongs together; this decides that people can perceive it (ISO 9241-112, 3.14: a group is "semantically related and perceptually distinct").
- **What assistive technology is told for every control: its name, role and state.** People using a screen reader, a braille display or speech input meet only what is exposed to their technology. WCAG 2.2 4.1.2 Name, Role, Value states this for web components; WCAG2ICT reads Robust as working with "assistive technologies and accessibility features of software". Exposing it is the code's job, and Engineering's; deciding what it says is this one's.
- **State changes reach people without moving them on.** A result, a "busy" or an error that only appears where the person is not looking or listening is missed; moving the person to it unasked disorients them. WCAG 2.2 4.1.3 Status Messages states this for the web.
- **Every function can be operated with the means the context of use names**, and none needs a means some of the people concerned lack (fine pointing, both hands, speech, sight). Operability is half of what this term decides; WCAG names it as a principle, and ISO/IEC 25066 counts "physical characteristics of the user interface that are not suitable for the physical characteristics of the user" among usability defects.
- **Evidence such as measured contrast or size is recorded as evidence.** A threshold met is a reason to think something is detectable; it is not the judgement, which the gate makes by the principles.
- **Consistency of each aspect across the product**: the same element looks, sounds and is operated the same way everywhere, because people learn it once.

## What it does not decide, and why

- **What is grouped with what, what happens, or what the words are.** Those are `interface-structure`, `interaction` and `wording`; this term makes their decisions perceptible and operable (TAXONOMY.md, section 5).
- **The code that renders it, including the token file and the choice of programming element.** That is Engineering's (border B3, D81).
- **Brand identity and aesthetics as such.** They are outside the library (TAXONOMY.md, NONE), and ISO 9241-110 excludes "marketing, aesthetics and corporate identity". Visual style that affects whether people notice, tell apart or read something is in scope for that reason.

## Sources

ISO 9241-112:2017: scope, principles for "the software-controlled presentation of information" across "the three main modalities (visual, auditory, tactile/haptic)", applying "to the perception and understanding of presented information" and "to outputs from interactive systems (such as printed documents, e.g. invoices)"; 3.14 group (preview, OPENED); 6.1 Detectability, 6.2 Freedom from distraction, 6.3 Discriminability, 6.4 Interpretability, 6.5 Conciseness, 6.6 Consistency (heading only). ISO 9241-110:2020, scope, excluding "marketing, aesthetics and corporate identity" (preview, OPENED). ISO/IEC 25066:2016, 3.17 (preview, OPENED). WCAG 2.2 success criteria 1.4.1, 4.1.2 and 4.1.3: opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (each criterion's title, level and opening sentence); WCAG2ICT as quoted (OPENED in `taxonomy/evidence/evidence-design-product.md`, not reopened here). The format and the naming of values by role are this library's own.
