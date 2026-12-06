<!-- Generated from catalog/benchmarks/INF.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Interface benchmark (INF)

Every rule the Interface layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| INF-001 | All visible text has enough contrast with its background: at least 4.5:1, or 3:1 for large-scale text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) |
| INF-002 | At a viewport 320 CSS pixels wide the page does not scroll sideways. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.10 Reflow, Level AA](https://www.w3.org/TR/WCAG22/#reflow) |
| INF-003 | The most visually prominent element on the page is its main heading or its primary action. | judged | minor | — | [caliper, judged convention](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) |

## INF-001

All visible text has enough contrast with its background: at least 4.5:1, or 3:1 for large-scale text.

- **Method:** measured, by the check `text-contrast`
- **Threshold:** Contrast ratio at least 4.5:1 for text, at least 3:1 for large-scale text, as computed by axe-core's color-contrast rule. Text in inactive controls, pure decoration, invisible text and logotypes is exempt.
- **Evidence:** measurement pointer. For each failing element: its selector, the page URL, the measured ratio and the required ratio.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- **Applies:** always; this rule is never n/a

## INF-002

At a viewport 320 CSS pixels wide the page does not scroll sideways.

- **Method:** measured, by the check `reflow`
- **Threshold:** With the viewport set to 320 CSS pixels wide, the document's scroll width is no larger than the viewport width. Content that scrolls inside its own box, such as a wide data table, does not count.
- **Evidence:** measurement pointer. The outermost elements that extend past the right edge of the viewport: selector, page URL and how far they extend.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.10 Reflow, Level AA](https://www.w3.org/TR/WCAG22/#reflow). WCAG exempts parts of the content that need two-dimensional layout, such as maps, diagrams and data tables. The check allows content that scrolls inside its own box; a page that is itself such content needs an exception.
- **Applies:** always; this rule is never n/a

## INF-003

The most visually prominent element on the page is its main heading or its primary action.

- **Method:** judged, in these steps:
  1. Take a screenshot of the page at 1280 CSS pixels wide, showing the first screen without scrolling.
  2. Name the page's main heading or primary action: the page's h1 or the action the page exists for, as stated in product.md when it says so.
  3. Rank the three most prominent elements in the screenshot by size, weight, colour contrast and position.
  4. Pass when the first-ranked element is the main heading or primary action. Fail when another element, such as a banner, a secondary button or decoration, draws the eye first.
- **Evidence:** screenshot or selector pointer. The screenshot with the region of the element that draws the eye first, and the selector of the main heading or primary action.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/). No standard states this rule. It is a caliper convention; the linked article (Nielsen Norman Group, 2021) describes visual hierarchy and advises making the most important element the most prominent.
- **Applies:** always, except it is n/a when: The page shows a single message with nothing else to rank, such as a blank page, a loading screen or an error page.
