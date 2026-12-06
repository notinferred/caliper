# Routing table

Every skill the router may hand off to, with its layer and phase from `catalog/skills.json`. A test (`tests/del-router.test.mjs`) fails if a v1 skill is missing here, if a row names a skill that is not v1 in the catalog, or if a row's layer or phase differs from the catalog, so this table cannot drift from the catalog. The last column is the router's own reading of the request.

## How to pick the row

1. **Phase**, from what the user wants done:
   - **Verify**: check, review, audit, "is it good / accessible / ready".
   - **Apply**: build, implement, code, change, fix or restyle something in the product.
   - **Define**: decide, design, plan, specify or write down how something should be, before or apart from building it.
   - **Discover**: find out what exists or what people need, from code or research material.
2. **Layer**, from what the request is about: who it is for and why (Intent); what exists and how it is organised and connected (Structure); how it looks at rest (Interface); how it responds (Interaction); what it says (Content); whether the built product is fit to ship (Delivery).
3. Take the one row that matches both. Apply always goes to `build-ui`, whatever the layer, since one change in code touches several layers.

## Table

| Skill | Layer | Phase | Route here when the request is about |
|---|---|---|---|
| `research-synthesis` | INT | Discover | Turning interview notes, tickets, survey answers or session notes into findings |
| `product-context` | INT | Define | Writing or updating what the product is, who it is for and their key tasks |
| `design-principles` | INT | Define | Principles for settling design trade-offs, or the order in which they win |
| `voice-and-tone` | INT | Define | How the product should sound; a voice or tone guide; a word list |
| `intent-audit` | INT | Verify | Whether the product brief, principles and voice are complete enough to design from |
| `information-architecture` | STR | Define | Sections, navigation, menus, a site or app map, or what to call the sections |
| `user-flows` | STR | Define | The screens and steps of a task that spans several screens, including its error paths |
| `structure-audit` | STR | Verify | Checking navigation, page titles, headings or a flow |
| `design-inventory` | INF | Discover | What colours, sizes, tokens and components the code already uses |
| `design-tokens` | INF | Define | A colour, type or spacing system, or a token set |
| `visual-layout` | INF | Define | The hierarchy, grid and spacing of one screen, decided before or apart from coding it |
| `component-spec` | INF | Define | The anatomy, variants, states and semantics of one component |
| `interface-audit` | INF | Verify | Checking how a page looks: contrast, small screens, visual hierarchy |
| `state-design` | ACT | Define | What a screen shows while loading, when empty, on error, on success or when disabled |
| `form-design` | ACT | Define | Field order, validation timing and error recovery of a form; why people abandon it |
| `keyboard-and-focus` | ACT | Define | Tab order, focus movement and key bindings of a widget or flow |
| `interaction-audit` | ACT | Verify | Checking keyboard use, focus, forms, feedback or other behaviour |
| `ux-writing` | CON | Define | Writing or rewriting labels, errors, empty states, confirmations or other interface copy |
| `content-audit` | CON | Verify | Checking interface copy, link text, labels or alternative text |
| `build-ui` | DEL | Apply | Building, implementing or changing UI in code, including fixing audit failures |
| `accessibility-audit` | DEL | Verify | Whether a page is accessible; a WCAG check across all layers |
| `release-audit` | DEL | Verify | Whether a page or change is ready to ship; a full pre-release check |
| `design-setup` | PRO | — | First use of caliper in a project, or setting up the design folder or measuring tools |

## When no row fits

Some requests have no skill in this version: planning a user study, testing a structure with people, designing animation, building a glossary of terms, writing a handoff document. Say plainly that caliper has no skill for it yet. If part of the request does fit a row (for example, adding the animation in code fits `build-ui`), offer that part only.
