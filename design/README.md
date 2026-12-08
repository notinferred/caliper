# Design

Design (DIS-02 in [`TAXONOMY.md`](../TAXONOMY.md)) decides how people experience and use the product: what they perceive and do at each point, and how the interface responds. It covers any interface a person operates directly: screens, voice, command lines, kiosks, printed forms, physical controls.

It does not decide which users and problems to serve or which needs come first (Product), the code that renders the interface (Engineering), help and reference content people read to learn (Writing), or interfaces called by code, such as APIs (Architecture). The taxonomy's border rules say where each of those lines falls.

Design reads the product brief before it produces anything. Until the Product discipline exists, the owner fills in that brief by hand, from [`protocol/templates/product/brief.md`](../protocol/templates/product/brief.md). Design's own records, including the context of use, tasks and evaluations its principles are judged on, are in a project's `caliper/design/` folder ([`protocol/references/shared-files.md`](../protocol/references/shared-files.md)).

## Phases

Design has four phases, taken from the four design activities of ISO 9241-210 (clauses 7.2 to 7.5). The standard calls them iterative: work moves back and forth between them, and a phase can be entered at any point.

| Phase | Folder | What it does | Skills |
|---|---|---|---|
| Understand the context of use | `understand/` | Learns who uses the product, for what tasks, with what equipment and where | `research-synthesis` |
| Specify the user requirements | `specify/` | States what the interface must let people do, and the project's own principles that settle trade-offs | `task-requirements`, `project-principles` |
| Produce design solutions | `produce/` | Makes the design: structure, flows, layout, components, states, forms, keyboard behaviour, tokens, voice and interface words | `information-architecture`, `user-flows`, `visual-layout`, `component-spec`, `state-design`, `form-design`, `keyboard-and-focus`, `design-tokens`, `voice-and-tone`, `ux-writing` |
| Evaluate the design | `evaluate/` | Finds out and judges whether the design works for the people who use it | `user-evaluation`, `design-audit` (the gate) |

Each phase answers for one principle of the framework: understand for Fit, specify for Achievable, produce for Clear, evaluate for Evidenced. Specify's `task-requirements` serves Achievable ([README](specify/README.md)), and produce's skills serve Clear, though they were written for web pages. Understand's one skill does a different job (findings for the product brief, not a description of the context of use); evaluate's `user-evaluation` serves Evidenced, and its gate judges all four.

The skills in `understand/` and `produce/` were moved from the superseded web audit design (tag `v0.1-web-audit`) with only the edits needed to stop them pointing at removed things. They still assume web interfaces in places and need rework to fit any interface (ROADMAP.md, next work).

## What is wrong with each moved skill

Common to all: five describe their reference files' checks as anticipating "the rule" each one serves, meaning the removed rule catalogs; `component-spec-format.md` cites "the Interaction layer's focus rules" and `message-patterns.md` cites "the Content benchmark". Each carries a "Not reworked yet" line at the top until it is reworked (D78).

| Skill | Phase | Main thing wrong as it stands |
|---|---|---|
| `research-synthesis` | understand | Its findings feed the product brief (Product's); to be reworked to write the context of use (D73) |
| `information-architecture` | produce | Framed as a site or app map built from pages, routes and menus, with WCAG web criteria as checks; does not fit a voice menu, a command tree or a printed form |
| `user-flows` | produce | Treats each step as a screen; needs steps that are a spoken turn, a command or a page of a form |
| `visual-layout` | produce | Screen-only by nature (320 CSS pixels, grid, tokens); needs a decision whether it stays a skill for screens or becomes one for how anything perceivable is arranged |
| `component-spec` | produce | Built on native HTML elements, WAI-ARIA patterns, hover states and WCAG contrast thresholds; takes the inventory of a component's versions in the code (D77) |
| `state-design` | produce | Sound in substance, but described in screen terms (spinners, screen reader live regions); needs progress and failure for a command line or a voice interface |
| `form-design` | produce | Web forms only (WCAG autocomplete tokens, target size in CSS pixels); printed forms and spoken data entry are not covered |
| `keyboard-and-focus` | produce | Entirely about web widgets (native HTML elements, WAI-ARIA Authoring Practices); for any interface it becomes how people operate it with the input methods they have, or stays a screen-only skill |
| `design-tokens` | produce | Reads and writes CSS, Sass or Tailwind code, which sits on the Design and Engineering border (recommended rule); contrast ratios applied as pass-or-fail thresholds; takes the inventory of values the code uses (D77) |
| `project-principles` | specify | Moved and renamed (D74); its contract and steps are unchanged, and nothing yet ties the principles it writes to the tasks the phase specifies |
| `voice-and-tone` | produce | Stays in Design until Writing is built (D75); it gathers sample copy from emails, which are Writing's (D47) |
| `ux-writing` | produce | Edits strings in the source code directly, and its rules are web-specific (`aria-label`, alt text); it covers only the words people act on, and must leave explanatory text to Writing (D41) |

## Taxonomy

[`TAXONOMY.md`](TAXONOMY.md) names the nine kinds of decision Design makes across its four phases, for any interface, each to become one skill (D90). The skills below are being mapped onto it and reworked (D89).

## Framework and gate

The framework is in [`FRAMEWORK.md`](FRAMEWORK.md): one named set of general principles, one per phase, each with its reason. The gate, [`evaluate/design-audit/`](evaluate/design-audit/), judges a design by applying those principles and their reasons to the case in front of it, and gives one of the verdicts SHIP, FIX, BLOCK or UNDECIDED.

The owner ratified the framework on 7 December 2026 (D59 to D67). Read it there; this page does not restate them.

## How to use it

- `/caliper:design [phase] <request>` picks the skill that fits within Design, inferring the phase when none is given.
- `/caliper:auto <request>` first decides which discipline owns the request, and hands Design's requests to the same routing.
- Each skill can also be run directly, as `/caliper:<skill>`, and loads on its own when a request matches its description.
- `/caliper:setup` creates the shared records in a project (see [`protocol/`](../protocol/)).
