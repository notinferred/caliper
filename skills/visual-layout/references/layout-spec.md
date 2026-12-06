# Layout spec

One file per screen at `<design folder>/interface/layouts/<screen>.md`, named after the screen in lowercase words joined by hyphens.

## Format

```markdown
# <Screen name>

- Task: <the one task this screen exists for, and who does it>
- Primary action: <its label>
- Intent read: product.md <hash> (<date>), principles.md …, voice.md … (or "no intent on file")

## Order of importance

1. <item>: <how it is made most prominent: size, weight, colour, position>
2. …

## Groups

| Group | Members | Gap inside | Gap to neighbours |
|---|---|---|---|
| <name> | <items> | <token> | <token> |

## Layout

- Narrow (320 CSS px): <regions top to bottom; anything collapsed and how it is reached>
- Wide (<width>): <columns and what sits in each>
- Between: <what moves or wraps, and at which width the project already switches, if it has breakpoints>

## Open questions

- <values with no token; decisions for the user>
```

## Checks

Each check anticipates a rule the `interface-audit` gate applies to the built screen; a spec that fails one produces a screen that fails the gate.

| Check | Why |
|---|---|
| The first item in the order is the main heading or the primary action | INF-003: the most prominent element is the heading or primary action |
| Every group of actions has one primary action, and no other action in the group shares its emphasis | INF-014 |
| Every group's gap inside is a smaller token step than its gap to neighbours | INF-015: related items sit closer to each other than to unrelated ones |
| Every size and gap is a token or is listed as an open question | INF-012 and INF-013: values come from the project's tokens |
| The narrow layout fits 320 CSS px without sideways scrolling; only content that needs two dimensions, such as a data table or map, scrolls inside its own box | INF-002 (WCAG 1.4.10 Reflow) |
| No box that holds text has a fixed height, or a fixed width with hidden overflow | INF-004 and INF-005: text must survive 200% zoom and wider spacing without being cut off |
| The same content appears in portrait and landscape | INF-006 (WCAG 1.3.4 Orientation) |
| Nothing is told apart by colour alone: states and categories also have text, a shape or position | INF-008 (WCAG 1.4.1) |
| Headings and labels are real text, not images | INF-011 (WCAG 1.4.5) |
