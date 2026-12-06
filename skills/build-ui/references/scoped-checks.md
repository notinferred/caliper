# Scoped checks after a change

How `build-ui` (and the router's quick mode) chooses, runs and reports the measured checks for one change. `PLUGIN` and `DATA` are the absolute paths the skill gave you; the Bash tool does not know them as variables.

A scoped check tells you whether the change broke a measured rule on the page it appears on. It does not tell you whether a layer is ready to ship: judged rules are not looked at and other pages are not loaded. That is why the report never carries a verdict.

## 1. Choose the rules

Open the benchmark files in `PLUGIN/references/benchmarks/`. Each rule marked "measured, by the check `<name>`" is a candidate. Keep a rule when the change could alter what its statement is about:

| The change touches | Keep measured rules about |
|---|---|
| Text colour, background colour, opacity, font size or weight | Contrast of text and of non-text parts |
| Widths, layout, spacing, fonts, line height, fixed positioning | Reflow, text spacing and resizing, target size |
| A link, button, form field or any element people operate | Names, roles, labels, keyboard and focus |
| Headings, landmarks, page title, lists or tables | Structure and page titles |
| Images or icons | Text alternatives and broken images |
| Scripts, data fetching, assets or the build | Failed requests, script errors, load metrics |
| The document head | Viewport zoom, page title, page language |

When unsure whether a rule applies, keep it: a measured check costs seconds, and a missed failure costs more. Write down the rule ids you kept.

## 2. Run them

The checks need a page a browser can render that shows the change. Use the URL or HTML file the user works with. If it needs a development server that is not running, ask the user to start it, or start it yourself only with their agreement and stop it when done. Create a working folder with `mktemp -d "${TMPDIR:-/tmp}/caliper.XXXXXX"`, then run:

```
node "PLUGIN/scripts/measure/run.mjs" --target "<page>" --rules <ids, comma-separated> --out "<work>/measured.json" --tools-dir "DATA/tools" --source "<project root>"
```

Exit 0: all passed. Exit 1: at least one failed. Exit 2: at least one could not be measured; the message says why. If the tools are missing, pass on the install command the message names and report the rules as not run. Read `<work>/measured.json` for the findings, then delete the working folder.

If the changed part only appears after an action (an error message, an open menu), the runner cannot reach it: say so and list those rules as not measured. For native mobile or desktop UI there is nothing to render; say that no measured check could run.

## 3. Report

- Label the results "scoped to this change", with the page and the rule ids run.
- A check measures the whole page. Put failures whose selector lies inside what you changed first, as caused or kept by this change; list other failures apart as already on the page.
- List each rule that stayed `unknown` with its reason.
- Never write `Verdict:`, `SHIP`, `FIX`, `BLOCK` or `UNDECIDED`, and never say a layer passes. Suggest the layer's gate for a verdict.
