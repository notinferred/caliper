<!-- Generated from catalog/benchmarks/INF.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Interface benchmark (INF)

Every rule the Interface layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| INF-001 | All visible text has enough contrast with its background: at least 4.5:1, or 3:1 for large-scale text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum), Level AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) |
| INF-002 | At a viewport 320 CSS pixels wide the page does not scroll sideways. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.10 Reflow, Level AA](https://www.w3.org/TR/WCAG22/#reflow) |
| INF-003 | The most visually prominent element on the page is its main heading or its primary action. | judged | minor | — | [caliper, judged convention](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) |
| INF-004 | When the page is zoomed to 200%, no text that was fully shown before is cut off or overlaps other text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.4 Resize Text, Level AA](https://www.w3.org/TR/WCAG22/#resize-text) |
| INF-005 | When a person sets line height to 1.5 times the font size, space after paragraphs to 2 times, letter spacing to 0.12 times and word spacing to 0.16 times, no text is cut off, overlaps other text or keeps its old spacing. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.12 Text Spacing, Level AA](https://www.w3.org/TR/WCAG22/#text-spacing) |
| INF-006 | The page shows the same content in portrait and in landscape: it neither hides, covers nor turns content sideways in either orientation. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.3.4 Orientation, Level AA](https://www.w3.org/TR/WCAG22/#orientation) |
| INF-007 | Every link inside a block of text can be told apart from the text around it without relying on colour: it is underlined or otherwise styled differently, or its colour has a contrast ratio of at least 3:1 with the surrounding text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.1 Use of Color, Level A](https://www.w3.org/TR/WCAG22/#use-of-color) |
| INF-008 | No information on the page is conveyed by colour alone: everything colour signals is also shown by text, a symbol, a pattern, a shape or position. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.4.1 Use of Color, Level A](https://www.w3.org/TR/WCAG22/#use-of-color) |
| INF-009 | Every form field the page styles can be seen against its background: its border, underline, outline, shadow ring or fill has a contrast ratio of at least 3:1 with the colour around it. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast, Level AA](https://www.w3.org/TR/WCAG22/#non-text-contrast) |
| INF-010 | Icons, the parts of charts and graphics needed to understand them, and the drawn parts that show a control or its state have a contrast ratio of at least 3:1 with the colours next to them. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast, Level AA](https://www.w3.org/TR/WCAG22/#non-text-contrast) |
| INF-011 | Text is shown as real text, not as a picture of text, except in logotypes and where the particular appearance of the text is essential. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.4.5 Images of Text, Level AA](https://www.w3.org/TR/WCAG22/#images-of-text) |
| INF-012 | Every colour written in the project's style and markup source refers to one of the project's tokens rather than a literal value. | measured | minor | — | [caliper, judged convention](https://www.designtokens.org/tr/2025.10/format/) |
| INF-013 | Every margin, padding and gap written in the project's style and markup source refers to one of the project's spacing tokens rather than a literal length. | measured | minor | — | [caliper, judged convention](https://www.designtokens.org/tr/2025.10/format/) |
| INF-014 | In every group of actions offered together, the primary action has the strongest visual emphasis and no other action in the group shares its style. | judged | minor | — | [GOV.UK Design System, Button component, default buttons](https://design-system.service.gov.uk/components/button/) |
| INF-015 | Related items sit closer to each other than to unrelated items, so each group reads as one. | judged | minor | — | [caliper, judged convention](https://www.nngroup.com/articles/gestalt-proximity/) |

## INF-001

All visible text has enough contrast with its background: at least 4.5:1, or 3:1 for large-scale text.

- **Method:** measured, by the check `text-contrast`
- **Threshold:** Contrast ratio at least 4.5:1 for text, at least 3:1 for large-scale text (18 point, or 14 point bold), as computed by axe-core's color-contrast rule. Text in inactive controls, pure decoration, invisible text and logotypes is exempt. Where axe-core cannot decide because the text sits on a background image or gradient, the text is hidden and the rendered background behind its line boxes is photographed: the rule passes for that text when every pixel gives at least the required ratio against the solid text colour, fails when every pixel gives less, and stays unknown otherwise.
- **Evidence:** measurement pointer. For each failing element: its selector, the page URL, the measured ratio (for text over an image or gradient, the best ratio any background pixel gives) and the required ratio.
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

## INF-004

When the page is zoomed to 200%, no text that was fully shown before is cut off or overlaps other text.

- **Method:** measured, by the check `text-clipping`
- **Threshold:** The page is rendered at 1280 by 800 CSS pixels, then at 640 by 400, the layout viewport the same window has at 200% zoom. Text fully shown at the first size must not be cut off by a box that hides its overflow, nor overlap other text, at the second. Boxes that scroll, visually hidden text, text a layout hides on purpose at the narrower width, and overlap with fixed or sticky elements (which content can be scrolled out from under) are not counted.
- **Evidence:** measurement pointer. For each problem: the selector of the text's element, the page URL, what happened (cut off by how many pixels at the edge of which box, or which text it overlaps) and the start of the text.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.4 Resize Text, Level AA](https://www.w3.org/TR/WCAG22/#resize-text). WCAG accepts any text-scaling mechanism the browser offers; the check uses page zoom, which every major browser provides, and looks for the failure WCAG names F69 (text clipped, truncated or obscured). It does not see lost functionality, text-only zoom, or text hidden behind another element. Truncated text that the page lets people reveal in full still fails here; accept it with an exception.
- **Applies:** always; this rule is never n/a

## INF-005

When a person sets line height to 1.5 times the font size, space after paragraphs to 2 times, letter spacing to 0.12 times and word spacing to 0.16 times, no text is cut off, overlaps other text or keeps its old spacing.

- **Method:** measured, by the check `text-clipping`
- **Threshold:** At 1280 by 800 CSS pixels, the four spacing values are applied to every element as a user's style sheet would (paragraph spacing as the bottom margin of p elements). Text fully shown before must not be cut off by a box that hides its overflow, must not overlap other text, and its element must take the new line height, letter spacing and word spacing. Text inside shadow DOM is not reached.
- **Evidence:** measurement pointer. For each problem: the selector of the text's element, the page URL, what happened (cut off, overlapping which text, or which spacing the page kept) and the start of the text.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.12 Text Spacing, Level AA](https://www.w3.org/TR/WCAG22/#text-spacing). The failures checked are those WCAG names F104: text clipped or overlapped after the spacing is changed. A page that keeps its own spacing against the override, for example with an inline !important style, is treated as preventing the change.
- **Applies:** always; this rule is never n/a

## INF-006

The page shows the same content in portrait and in landscape: it neither hides, covers nor turns content sideways in either orientation.

- **Method:** measured, by the check `orientation`
- **Threshold:** The page is rendered at 600 by 960 CSS pixels (portrait) and at 600 by 400 (landscape); the width stays the same so that only the orientation changes. Every piece of text shown in one orientation must also be shown in the other and not be covered there by a fixed element that fills the whole viewport, and neither the root, the body nor any direct child of the body may be rotated by a quarter turn in either.
- **Evidence:** measurement pointer. The orientation in which content is lost, and for each lost piece of text or rotated element: its selector, the page URL and what happened to it.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.4 Orientation, Level AA](https://www.w3.org/TR/WCAG22/#orientation). The check finds the failures WCAG names F97 (locking the orientation) and F100 (a message asking people to turn the device). Locks through the Screen Orientation API or a web app manifest apply only in full screen or an installed app, and are not checked. Where one orientation is essential, such as a piano keyboard, accept the failure with an exception.
- **Applies:** always; this rule is never n/a

## INF-007

Every link inside a block of text can be told apart from the text around it without relying on colour: it is underlined or otherwise styled differently, or its colour has a contrast ratio of at least 3:1 with the surrounding text.

- **Method:** measured, by the check `link-distinction`
- **Threshold:** axe-core's link-in-text-block rule: a link inside a block of text passes when it differs from the surrounding text by a style other than colour (such as an underline or border), or when its text colour has a contrast ratio of at least 3:1 with the surrounding text and its background does not fail the same comparison.
- **Evidence:** measurement pointer. For each failing link: its selector, the page URL, the contrast ratio with the surrounding text and the required 3:1.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.1 Use of Color, Level A](https://www.w3.org/TR/WCAG22/#use-of-color). The 3:1 alternative is WCAG technique G183 (https://www.w3.org/WAI/WCAG22/Techniques/general/G183), listed as sufficient for 1.4.1; failure F73 covers links that are not visually evident without colour vision.
- **Applies:** always, except it is n/a when: The page has no link inside a block of text.

## INF-008

No information on the page is conveyed by colour alone: everything colour signals is also shown by text, a symbol, a pattern, a shape or position.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. List every place where a colour carries meaning: status or validation states, required, selected or current items, chart series and legends, differences highlighted in tables, and any instruction that refers to a colour. Links inside text are left out; INF-007 measures them.
  3. For each listed place, look for a second visual cue that conveys the same meaning: text, an icon or symbol, a pattern or shape, a change of weight, an underline or border, or position.
  4. Pass when every listed place has a second cue, or when no colour carries meaning. Fail when any listed place conveys its meaning by colour alone, and name each such place.
- **Evidence:** screenshot or selector pointer. For each place that relies on colour alone: the screenshot region and the selector of the element, with what the colour means.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.1 Use of Color, Level A](https://www.w3.org/TR/WCAG22/#use-of-color)
- **Applies:** always; this rule is never n/a

## INF-009

Every form field the page styles can be seen against its background: its border, underline, outline, shadow ring or fill has a contrast ratio of at least 3:1 with the colour around it.

- **Method:** measured, by the check `field-boundary-contrast`
- **Threshold:** For each visible, enabled text field, text area, select, checkbox and radio button whose border, background, outline or shadow differs from the browser's own drawing: the highest contrast ratio among its borders (at least 1 CSS pixel wide), outline, shadow colour and fill, each against the background colour behind the field, is at least 3:1. Fields over a background image or gradient are left unknown.
- **Evidence:** measurement pointer. For each failing field: its selector, the page URL, the best contrast ratio found and which part gave it, and the required 3:1.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast, Level AA](https://www.w3.org/TR/WCAG22/#non-text-contrast). WCAG's explanation of 1.4.11 (https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) requires 3:1 for the indicator that shows a text input is an input, whether a border, a bottom border or a background fill. Fields the browser draws unchanged are exempt. Checkboxes and radio buttons drawn by the page around a hidden native input are not reached by this check; INF-010 covers them.
- **Applies:** always, except it is n/a when: The page has no visible, enabled form field whose look the page changes from the browser's own drawing.

## INF-010

Icons, the parts of charts and graphics needed to understand them, and the drawn parts that show a control or its state have a contrast ratio of at least 3:1 with the colours next to them.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. List the graphics that are needed to understand the page or use it: icons that are a control's only label or that carry meaning (such as a warning sign), the lines, bars or segments of a chart that must be told apart, the drawn indicators of a control's state (a ticked box, the selected tab, a switch's position) and controls identified only by a graphic. Leave out text, the form fields INF-009 measures, inactive controls, decoration and controls the browser draws unchanged.
  3. For each listed graphic, take its colour and the colour of each area it touches from the CSS or SVG attributes, or from the screenshot when the code does not settle it, and compute the contrast ratio with WCAG's formula.
  4. Pass when every listed graphic reaches at least 3:1 against the colours next to it, or the list is empty. Fail when any falls below 3:1, and record the ratio. Leave the rule unknown when a colour cannot be determined, such as over a photograph.
- **Evidence:** measurement or screenshot or selector pointer. For each failing graphic: its selector or screenshot region, the two colours, the computed ratio and the required 3:1.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast, Level AA](https://www.w3.org/TR/WCAG22/#non-text-contrast). WCAG's explanation of 1.4.11 includes icons, arrows and symbol characters that identify a control.
- **Applies:** always; this rule is never n/a

## INF-011

Text is shown as real text, not as a picture of text, except in logotypes and where the particular appearance of the text is essential.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. List every image that shows words or numbers as a picture: img and picture elements, CSS background images, canvas elements and SVG images that draw text as shapes. SVG text elements are real text and are not listed.
  3. Remove from the list logotypes and brand names, text whose particular appearance is essential (such as a typeface sample or a reproduced historical document), text that is part of a photograph or illustration with other significant content, and images of text the person can restyle (font, size, colour and background).
  4. Pass when the list is then empty. Fail when any image of text remains, such as a heading, button label, banner or quotation drawn as a picture, and name each.
- **Evidence:** screenshot or selector pointer. For each image of text: its selector and the screenshot region, with the words it shows.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.4.5 Images of Text, Level AA](https://www.w3.org/TR/WCAG22/#images-of-text)
- **Applies:** always; this rule is never n/a

## INF-012

Every colour written in the project's style and markup source refers to one of the project's tokens rather than a literal value.

- **Method:** measured, by the check `token-use`
- **Threshold:** No colour literal (hex, rgb, hsl, hwb, lab, lch, oklab, oklch or color()) in style files, style blocks, style attributes or markup outside token definitions, as the inventory script finds them. Fallbacks inside var() and minified files are not counted. Colours written in JavaScript or TypeScript files, or computed at run time, are not seen.
- **Evidence:** measurement pointer. For each literal: the file and line, the property and value written, and that a colour token was expected.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.designtokens.org/tr/2025.10/format/). No standard requires a project to use its own tokens. caliper applies it because a literal next to a token set is a value the system does not know about: a theme or a change to a token misses it. The link is the Design Tokens Format Module 2025.10 (W3C Design Tokens Community Group, a community report rather than a W3C standard), which defines a token as a value with a human-readable name.
- **Applies:** always, except it is n/a when: The project defines no colour token (no token whose value is a colour) and does not use Tailwind.

## INF-013

Every margin, padding and gap written in the project's style and markup source refers to one of the project's spacing tokens rather than a literal length.

- **Method:** measured, by the check `token-use`
- **Threshold:** No margin, padding or gap value in px, rem or em other than zero, written as a literal in style files, style blocks, style attributes or a Tailwind spacing utility with an arbitrary value (p-, m-, gap-, space-), as the inventory script finds them. Percentages and viewport units are proportions of a layout, not spacing steps, and are not counted; nor are var() fallbacks or minified files.
- **Evidence:** measurement pointer. For each literal: the file and line, the property and value written, and that a spacing token was expected.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.designtokens.org/tr/2025.10/format/). No standard requires a project to use its own tokens; the reason is the same as for INF-012. A token counts as a spacing token when its name contains space, spacing, gap or gutter; Tailwind's spacing scale counts as a token set.
- **Applies:** always, except it is n/a when: The project defines no spacing token (no token whose name contains space, spacing, gap or gutter) and does not use Tailwind.

## INF-014

In every group of actions offered together, the primary action has the strongest visual emphasis and no other action in the group shares its style.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. Find each group of actions offered together: the buttons and button-styled links of one form, one dialog, one toolbar, or the first screen. Leave out groups with a single action.
  3. For each group, name the primary action: the one product.md names for this page if it does, otherwise the submit action of a form, otherwise the action that completes the task the group exists for.
  4. Compare the actions in the group by fill, colour, size and weight.
  5. Pass when in every group the primary action has a style no other action in the group shares and no other action is more emphasised. Fail when two or more actions share the strongest style, or a secondary action is more emphasised than the primary one; name the group.
- **Evidence:** screenshot or selector pointer. The screenshot region of the group, and the selectors of the primary action and of each action that matches or outranks it.
- **Severity:** minor
- **Quality:** none
- **Source:** [GOV.UK Design System, Button component, default buttons](https://design-system.service.gov.uk/components/button/). A design system's guidance, not a standard. It says to use a default (primary) button for the main call to action and to avoid several on one page, because more than one main call to action makes it harder for users to know what to do next. caliper applies the guidance to each group of actions rather than to the whole page.
- **Applies:** always, except it is n/a when: The page never offers more than one action at a time.

## INF-015

Related items sit closer to each other than to unrelated items, so each group reads as one.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. Take the groups the markup declares: each label with its field and hint text, each fieldset, each card or list item, and each heading with the content up to the next heading of the same or a higher level.
  3. For each group, measure in CSS pixels the largest gap between neighbouring members, and the smallest gap between the group and the nearest element outside it.
  4. Pass when, for every group, the largest gap inside is smaller than the smallest gap outside. Fail when any group's inside gap is equal to or larger than its gap to something outside, such as a label nearer the previous field than its own; name the group and both gaps.
- **Evidence:** screenshot or selector or measurement pointer. For each failing group: its selector or screenshot region, the largest gap inside it and the smaller gap to the element outside.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/gestalt-proximity/). No standard states this rule. It applies the Gestalt principle of proximity as the linked article (Nielsen Norman Group, 2020) explains it: items close together are seen as one group, so related items should be closer to each other than to unrelated ones. The article gives no spacing values. The groups are read from the markup, so this rule could later be measured.
- **Applies:** always; this rule is never n/a
