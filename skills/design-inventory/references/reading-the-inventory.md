# Reading the inventory

`inventory.json` is written by `scripts/inventory.mjs` from the source, read as text. It has no timestamp, so a second run on unchanged code gives the same file and git shows real changes only.

## Fields

| Field | Holds |
|---|---|
| `summary` | Counts of tokens, colour literals, length literals and component files |
| `tailwind` | `true` when the project has a Tailwind config or a stylesheet that imports Tailwind. Tailwind's own theme scale is then a token set even if the project defines no tokens of its own |
| `tokens` | Each token: `name`, `value`, `kind` (`custom-property`, `sass-variable`, `less-variable`, `tailwind-theme`), `file`, `line` |
| `literals` | Each colour or length written outside a token definition: `type` (`colour` or `length`), `value`, `property` (the CSS property it sets, or `null` when unknown), `file`, `line` |
| `literalCounts` | Each distinct literal value with its number of uses, most used first |
| `components` | Component files found by convention: `name`, `file`, `framework` |

What is not counted: comments, build output folders (`dist`, `build` and similar), minified files (`*.min.*`), fallback values inside `var()`, and the design folder itself.

## Finding drift

- **A literal equal to a token's value** (compare `literals[].value` with `tokens[].value`, ignoring case and hex shorthand such as `#fff` for `#ffffff`): the token exists and was bypassed. These are the first to report, with file and line, since the fix is mechanical.
- **Near-duplicates:** colours that differ by a few units in each channel, or lengths one or two pixels apart (`15px`, `16px`). Report them as candidates for one value; do not decide which is right, as that is for `design-tokens` and the user.
- **Spacing:** only literals whose `property` is a margin, padding or gap count against spacing tokens. Widths, breakpoints in media queries and borders are not spacing.
- **Components:** two files with the same `name` in different folders, or names that differ by a suffix (`Button`, `ButtonNew`, `PrimaryButton`), are likely copies; open them before saying so.

The gate rules INF-012 and INF-013 (`references/benchmarks/INF.md`) fail on any colour, or any margin, padding or gap, written as a literal in a project that has tokens. The inventory is the list those rules are decided from, so its counts tell the user what an interface audit will report.
