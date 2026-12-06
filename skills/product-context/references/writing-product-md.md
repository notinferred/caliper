# Writing product.md

What each section of `product.md` needs to settle a design question. The test for every line: could a designer use it to choose between two options? If not, it is too vague.

## Marking the basis of a claim

A claim about users is any sentence or list item that says what users are, know, want, do, use, feel or struggle with. Every Audience and Key tasks item is one. End each with its basis:

- a link to a finding that states it: `([F2](research/2026-11-30-interviews.md))`, the path relative to `product.md`;
- or `(assumption)`.

When a whole section rests on the same basis, one line directly under the heading may say so ("All tasks below: (assumption)"). An answer the user gave you is an assumption unless they point to research. An assumption is fine; an unmarked one is not, since later skills would treat it as known.

Only cite a finding that states the claim at the strength you write it. If the finding says "4 of 6 participants", do not write "users always". `intent-audit` follows every link, and a link to a finding that does not say the claim is a veto failure: it would make a guess look like evidence.

## Sections

**What it is.** One or two sentences: what the product does and for whom.

**Audience.** Each group on its own line, named by role, situation or relationship to the product, with at least one trait that affects design: what they already know, the device or setting, or an access need.

- Weak: "Small businesses."
- Strong: "Freelance bookkeepers who invoice five to twenty small clients a month; expert in accounting, not in design tools; work on a laptop at a desk ([F1](research/2026-11-30-interviews.md))."

**Key tasks.** The few things people come to do, most important first, each an action with its object, and, when there is more than one group, whose task it is.

- Weak: "Dashboard", "Notifications", "Increase retention".
- Strong: "Bookkeeper: see which invoices are overdue and remind the client (assumption)."

**Platforms.** Web, iOS, Android or desktop; the screen sizes and input methods that matter.

**Constraints.** Brand, legal, technical or accessibility commitments, such as WCAG 2.2 AA. Write "None known" rather than leaving it empty, so silence is not read as "none".

**Existing design sources.** Links to design files the project already had. May stay empty.

## Why these sections

ISO 9241-210:2019, clause 5.2, says design should rest on an explicit understanding of users, tasks and environments, which it calls the context of use. The sections and the basis markers are caliper's way of writing that down; the rules that check them are INT-001 and INT-004 to INT-007.
