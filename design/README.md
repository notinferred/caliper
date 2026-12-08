# Design

Design (DIS-02 in [`TAXONOMY.md`](../TAXONOMY.md)) decides how people experience and use the product: what they perceive and do at each point, and how the interface responds. It covers any interface a person operates directly: screens, voice, command lines, kiosks, printed forms, physical controls.

It does not decide which users and problems to serve or which needs come first (Product), the code that renders the interface (Engineering), help and reference content people read to learn (Writing), or interfaces called by code, such as APIs (Architecture). The taxonomy's border rules say where each of those lines falls.

Design reads the product brief before it produces anything. Until the Product discipline exists, the owner fills in that brief by hand, from [`protocol/templates/product/brief.md`](../protocol/templates/product/brief.md). Design's own records, including those its principles are judged on, are in a project's `caliper/design/` folder ([`protocol/references/shared-files.md`](../protocol/references/shared-files.md)).

## Phases

Design has four phases, taken from the four design activities of ISO 9241-210 (clauses 7.2 to 7.5). The standard calls them iterative: work moves back and forth between them, and a phase can be entered at any point. Each skill makes one kind of decision from the taxonomy, [`TAXONOMY.md`](TAXONOMY.md) (D90), and each phase answers mainly for one principle of the framework.

| Phase | Folder | Principle | Skills, with the kind of decision each makes |
|---|---|---|---|
| Understand the context of use | `understand/` | Fit | `context-of-use` (DES-U1): who uses it, their tasks, equipment, conditions and range of abilities |
| Specify the user requirements | `specify/` | Achievable, and Clear for the guidance | `task-requirements` (DES-S1): what each task must achieve; `design-guidance` (DES-S2): the standards, conventions, priorities and voice the whole design follows |
| Produce design solutions | `produce/` | Clear | `interface-structure` (DES-P1); `interaction` (DES-P2); `wording` (DES-P3); `presentation-and-operation` (DES-P4) |
| Evaluate the design | `evaluate/` | Evidenced; the gate judges all four | `user-evaluation` (DES-E1); `design-audit` (DES-E2), the gate |

Each skill writes one record in a project's `caliper/design/`: `context-of-use.md` (with its evidence in `research/`), `tasks.md`, `guidance.md`, `evaluations/`; the four produce skills each write their own parts of one `interface.md`. Design skills write only to `caliper/`; applying a decision to the project's code is Engineering's (border B3).

## What the skills replaced

The skills carried over from the superseded web audit design (tag `v0.1-web-audit`) were mapped onto the taxonomy and reworked for any interface (D89):

| Earlier skill | Now |
|---|---|
| `research-synthesis` | `context-of-use` |
| `project-principles` | `design-guidance` (its priorities) |
| `voice-and-tone` | `design-guidance` (voice and tone) and `wording` (the word list) |
| `information-architecture` | `interface-structure` |
| `user-flows`, `state-design` | `interaction` |
| `ux-writing` | `wording` |
| `visual-layout`, `component-spec`, `design-tokens` | `presentation-and-operation` |
| `form-design` | split: sections and order to `interface-structure`, checking and submitting to `interaction`, labels to `wording`, target size and autofill to `presentation-and-operation` |
| `keyboard-and-focus` | split: where a person continues after an event to `interaction`, the rest to `presentation-and-operation` |

Their records went the same way: `principles.md` and `voice.md` into `guidance.md` and the Vocabulary in `interface.md`; `map.md`, `flows/`, `layouts/`, `components/`, `states/`, `forms/` and `keyboard/` into `interface.md`.

## Framework and gate

The framework is in [`FRAMEWORK.md`](FRAMEWORK.md): one named set of general principles, each with its reason, each phase answering mainly for one. The gate, [`evaluate/design-audit/`](evaluate/design-audit/), judges a design by applying those principles and their reasons to the case in front of it, and gives one of the verdicts SHIP, FIX, BLOCK or UNDECIDED.

The owner ratified the framework on 7 December 2026 (D59 to D67). Read it there; this page does not restate them.

## How to use it

- `/caliper:design [phase] <request>` picks the skill that fits within Design, inferring the phase when none is given.
- `/caliper:auto <request>` first decides which discipline owns the request, and hands Design's requests to the same routing.
- Each skill can also be run directly, as `/caliper:<skill>`, and loads on its own when a request matches its description.
- `/caliper:setup` creates the shared records in a project (see [`protocol/`](../protocol/)).
