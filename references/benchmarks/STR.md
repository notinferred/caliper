<!-- Generated from catalog/benchmarks/STR.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Structure benchmark (STR)

Every rule the Structure layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| STR-001 | The page has a title that is not empty. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.4.2 Page Titled, Level A](https://www.w3.org/TR/WCAG22/#page-titled) |
| STR-002 | The page title names the page's topic or purpose. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.4.2 Page Titled, Level A](https://www.w3.org/TR/WCAG22/#page-titled) |
| STR-003 | The page has a level-one heading, and no heading is more than one level deeper than the heading before it. | measured | minor | accessibility | [axe-core best practice, Rules page-has-heading-one and heading-order](https://dequeuniversity.com/rules/axe/4.10/heading-order) |
| STR-004 | Every heading, bulleted or numbered list, and data table that the page shows is marked up as one. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.3.1 Info and Relationships, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships) |
| STR-005 | List and table markup is well formed: list items sit in lists, and table header cells and headers attributes refer to real data cells. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.3.1 Info and Relationships, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships) |
| STR-006 | The page has one main landmark, or, if it has more than one, each has a different label. | measured | minor | accessibility | [W3C WAI-ARIA Authoring Practices Guide, Landmark Regions, Main](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/#aria_lh_main) |
| STR-007 | Every group of links for moving between pages or sections of the site is inside a navigation landmark. | judged | minor | accessibility | [W3C WAI-ARIA Authoring Practices Guide, Landmark Regions, Navigation](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/#aria_lh_navigation) |
| STR-008 | The page offers a way to bypass blocks repeated on other pages: a main landmark, headings, or a first link that jumps to the main content. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.4.1 Bypass Blocks, Level A](https://www.w3.org/TR/WCAG22/#bypass-blocks) |
| STR-009 | Where the order of content affects its meaning, the order in the page's code matches the order in which it is read on screen. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.3.2 Meaningful Sequence, Level A](https://www.w3.org/TR/WCAG22/#meaningful-sequence) |
| STR-010 | There are at least two different ways to reach the page within its site. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.4.5 Multiple Ways, Level AA](https://www.w3.org/TR/WCAG22/#multiple-ways) |
| STR-011 | Navigation repeated on several pages of the site keeps its items in the same relative order on each. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.2.3 Consistent Navigation, Level AA](https://www.w3.org/TR/WCAG22/#consistent-navigation) |
| STR-012 | A help mechanism repeated on several pages of the site is in the same place in the order of each page's content. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.2.6 Consistent Help, Level A](https://www.w3.org/TR/WCAG22/#consistent-help) |
| STR-013 | The top-level sections of the navigation are named and grouped by what users come to do or look for, not by how the organisation or its systems are divided. | judged | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 2: Match between the system and the real world](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| STR-014 | At 1280 CSS pixels wide, the top-level sections of the main navigation are shown as links, not only behind a menu button. | judged | minor | — | [caliper, judged convention](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| STR-015 | Each step of a multi-step task offers a way back to the previous step and a way out of the task. | judged | minor | — | [caliper, judged convention](https://www.nngroup.com/articles/ten-usability-heuristics/) |

## STR-001

The page has a title that is not empty.

- **Method:** measured, by the check `page-title`
- **Threshold:** After the page has loaded, document.title holds at least one character that is not white space.
- **Evidence:** measurement pointer. The page URL, the selector of the title element (or html when there is none), and the title as found.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.2 Page Titled, Level A](https://www.w3.org/TR/WCAG22/#page-titled). The script decides only that a title exists. Whether it describes the page is judged in STR-002.
- **Applies:** always; this rule is never n/a

## STR-002

The page title names the page's topic or purpose.

- **Method:** judged, in these steps:
  1. Read the page title: the title value in measured.json (the values of STR-001), or the title element in the page's HTML.
  2. Read the page's main heading (the first level-one heading in the headings list in measured.json, the values of STR-003) and look at a screenshot of the first screen at 1280 CSS pixels wide. Write in a few words what the page is about or what task it serves.
  3. Pass when the title contains words that name that topic or task, so that someone who sees only the title, in a list of tabs, the browser history or a search result, can tell what the page is; a site or product name may be added to it.
  4. Fail when the title is empty; when it is only the site or product name on a page other than the home page; when it is a placeholder such as Untitled, Document, Page, New tab, a file name or a framework's default; or when it names a different topic from the main heading. If other pages of the same site were supplied, also fail when two pages about different topics have the same title.
- **Evidence:** selector or screenshot pointer. The selector of the title element (or html) with the page URL and, in the note, the title text and the topic the page is actually about.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.2 Page Titled, Level A](https://www.w3.org/TR/WCAG22/#page-titled). The Understanding document names failure F25, a title that does not identify the page's contents, and says a single-page application should change the title to reflect each view.
- **Applies:** always; this rule is never n/a

## STR-003

The page has a level-one heading, and no heading is more than one level deeper than the heading before it.

- **Method:** measured, by the check `heading-outline`
- **Threshold:** axe-core's page-has-heading-one rule passes (an h1, or an element with role heading and aria-level 1, is present) and its heading-order rule finds no heading whose level is more than one deeper than the previous heading's. Going back up any number of levels is allowed. Results axe-core cannot decide leave the rule unknown.
- **Evidence:** measurement pointer. For a missing level-one heading: the page URL and selector html. For each skipped level: the selector of the heading, the page URL, and its level against the level of the heading before it.
- **Severity:** minor
- **Quality:** accessibility
- **Source:** [axe-core best practice, Rules page-has-heading-one and heading-order](https://dequeuniversity.com/rules/axe/4.10/heading-order). Not a WCAG requirement: WCAG 2.2 asks that headings be marked up as headings (Success Criterion 1.3.1, judged in STR-004) but requires neither a level-one heading nor levels in sequence. Deque classes both axe-core rules as best practice with moderate impact, so a failure here is minor. People who use screen readers move through a page by its headings, and a missing top heading or a skipped level makes them wonder whether they missed a section.
- **Applies:** always; this rule is never n/a

## STR-004

Every heading, bulleted or numbered list, and data table that the page shows is marked up as one.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. In the screenshot, list each visual heading: text on its own line that introduces the content after it and is set apart from the body text by size, weight or colour. Check each against the headings list in measured.json (the values of STR-003) or the page's HTML: it must be an h1 to h6 element or have role heading.
  3. List each visual list: items stacked or in a row, each with a bullet, number or letter in front. Each must be an li inside a ul or ol (or a dt and dd inside a dl), or have roles list and listitem.
  4. List each data table: values laid out in rows and columns where a value's meaning depends on its column or row heading. It must be a table element, or have role table or grid, and its heading cells must be th elements or have role columnheader or rowheader.
  5. Pass when every item listed is marked up as stated. Fail when any is not, or when text that introduces no content after it, such as a whole paragraph or a caption styled large, is marked up as a heading.
- **Evidence:** screenshot or selector pointer. For each failure: the screenshot region showing the heading, list or table, and the selector of the element that carries it, with the page URL.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.1 Info and Relationships, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships). Covers only the structural part of 1.3.1 (sufficient techniques H42, ARIA12, H48, H51; failures F2, F43, F91). Association of form labels with fields belongs to the Interaction layer. Lists without visible markers, such as a row of links, are left to STR-007.
- **Applies:** always; this rule is never n/a

## STR-005

List and table markup is well formed: list items sit in lists, and table header cells and headers attributes refer to real data cells.

- **Method:** measured, by the check `list-and-table-markup`
- **Threshold:** axe-core's list, listitem, definition-list, dlitem, th-has-data-cells and td-headers-attr rules report no violations. Results axe-core cannot decide leave the rule unknown. A page with no lists or tables passes, since nothing is malformed.
- **Evidence:** measurement pointer. For each violation: the selector, the page URL, the axe-core rule that failed and its message.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.1 Info and Relationships, Level A](https://www.w3.org/TR/WCAG22/#info-and-relationships). axe-core tags all six rules with 1.3.1; the failures map to F90 and F91 in the Understanding document. The script cannot tell whether something that looks like a list or table is marked up at all; that is judged in STR-004.
- **Applies:** always; this rule is never n/a

## STR-006

The page has one main landmark, or, if it has more than one, each has a different label.

- **Method:** measured, by the check `main-landmark`
- **Threshold:** Count the rendered main landmarks in the top document: main elements and elements with role main, leaving out any that are hidden. Pass when there is exactly one, or more than one and each has a non-empty accessible name (aria-label or aria-labelledby) that no other has. Fail when there are none, or several without distinct labels.
- **Evidence:** measurement pointer. The page URL, the number of main landmarks found, and the selector of each (html when there is none).
- **Severity:** minor
- **Quality:** accessibility
- **Source:** [W3C WAI-ARIA Authoring Practices Guide, Landmark Regions, Main](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/#aria_lh_main). The guide says each page should have one main landmark, and that several need a unique label each. It is guidance, not a WCAG requirement: landmarks are one sufficient technique (ARIA11) for 1.3.1 and 2.4.1 among others, so a failure here is minor; the WCAG requirement to offer a way past repeated content is STR-008.
- **Applies:** always; this rule is never n/a

## STR-007

Every group of links for moving between pages or sections of the site is inside a navigation landmark.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. List each group of links whose purpose is moving around the site or the page: the site menu, a section menu, tabs that go to other pages, a breadcrumb, pagination, a table of contents, and footer menus. Links that sit inside running text are not such a group.
  3. For each group, find its element in the landmarks list in measured.json (the values of STR-006) or in the page's HTML, and check it is inside a nav element or an element with role navigation.
  4. Pass when every group is inside one, or the page has no such group. Fail when any group is not.
- **Evidence:** screenshot or selector pointer. For each group outside a navigation landmark: its screenshot region and the selector of its container, with the page URL.
- **Severity:** minor
- **Quality:** accessibility
- **Source:** [W3C WAI-ARIA Authoring Practices Guide, Landmark Regions, Navigation](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/#aria_lh_navigation). The guide says navigation landmarks identify groups of links intended for site or page navigation. It is guidance, not a WCAG requirement, so a failure is minor.
- **Applies:** always; this rule is never n/a

## STR-008

The page offers a way to bypass blocks repeated on other pages: a main landmark, headings, or a first link that jumps to the main content.

- **Method:** measured, by the check `bypass-blocks`
- **Threshold:** Pass when any one of these is present: a rendered main landmark (technique ARIA11); at least one rendered heading, h1 to h6 or role heading (technique H69); or a first link on the page whose href points to an element that exists on the same page and is not hidden with display none or visibility hidden (technique G1). Fail when none is present. The script does not check that every section starts with a heading, which H69 also asks.
- **Evidence:** measurement pointer. The page URL, selector html, and which of the three mechanisms were looked for and not found.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.1 Bypass Blocks, Level A](https://www.w3.org/TR/WCAG22/#bypass-blocks). The Understanding document lists skip links (G1, G123, G124), landmarks (ARIA11) and section headings (H69) among the sufficient techniques. The criterion concerns content repeated across pages; a page with no repeated blocks, such as a single standalone page, cannot fail it, so a fail there needs an exception.
- **Applies:** always; this rule is never n/a

## STR-009

Where the order of content affects its meaning, the order in the page's code matches the order in which it is read on screen.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide and list the page's content blocks in the order a sighted reader reads them: top to bottom, and across in the page's reading direction.
  2. List the same blocks in the order they occur in the code: the headings list in measured.json (the values of STR-003) gives the order of sections; for the content within a section, use the page's HTML, or the rendered DOM when the page is built by script.
  3. Mark the pairs whose order carries meaning: steps of a sequence or instructions, a heading and the content it introduces, a question and its answers, a label or name and its value, a price and what it is for. Independent blocks, such as two separate articles or a sidebar beside the main text, carry no order.
  4. Pass when every marked pair is in the same order in both lists. Fail when any marked pair is reversed, or one of its parts is placed in the code inside unrelated content, for example by positioning with CSS.
- **Evidence:** screenshot or selector pointer. The screenshot region showing the visual order and the selectors of the blocks that are out of order in the code, with the page URL; the note states both orders.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.2 Meaningful Sequence, Level A](https://www.w3.org/TR/WCAG22/#meaningful-sequence). The Understanding document says a particular order is required only where it affects meaning, and that independent articles or sidebars may come in any order. Failures F1 (meaning changed by positioning with CSS) and F49 (a layout table that makes no sense when read in order).
- **Applies:** always; this rule is never n/a

## STR-010

There are at least two different ways to reach the page within its site.

- **Method:** judged, in these steps:
  1. Decide only from the target page together with the site's home page; if the target is not the home page and the home page was not supplied, leave the rule unknown with the reason that the home page is needed.
  2. On those pages, list the ways present, each of these kinds counting once: a navigation menu; links to related pages; a table of contents; a site map; a search function; a list of links to all pages; links from the home page to every page of the site.
  3. For each way, check that it reaches the target page: the page is linked in the menu, the site map, the table of contents or a related-pages list; a site-wide search counts as reaching every page.
  4. Pass when at least two different kinds of way reach the target page. Fail when fewer than two do.
- **Evidence:** screenshot or selector pointer. The ways found, each by selector and page URL or by screenshot region, and the note naming which kind of way is missing.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.5 Multiple Ways, Level AA](https://www.w3.org/TR/WCAG22/#multiple-ways). The kinds of way are the sufficient techniques the Understanding document lists, to be used two or more together: G125, G64, G63, G161, G126 and G185.
- **Applies:** always, except it is n/a when: The page is the result of, or a step in, a process (such as a checkout step or the confirmation after a transfer), or it is the only page of its site.

## STR-011

Navigation repeated on several pages of the site keeps its items in the same relative order on each.

- **Method:** judged, in these steps:
  1. Decide only from the target page and at least one other page of the same site at the same viewport width; if no other page was supplied, leave the rule unknown with the reason that another page of the site is needed.
  2. On each page, list the navigation that also appears on the other pages: site menu, section menu, search, breadcrumb, skip link, footer menu. Record the order of these blocks on the page, and the order of the links within each.
  3. Items added or removed on one page, such as an expanded sub-menu, do not break the order; compare only the items that appear on both pages.
  4. Pass when every block and every link that appears on both pages comes in the same order relative to the others. Fail when any two of them are swapped, unless the change follows something the user did, such as changing a setting.
- **Evidence:** screenshot or selector pointer. Screenshots or selectors of the navigation on both pages, with both page URLs, and the note naming the items that are in a different order.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.2.3 Consistent Navigation, Level AA](https://www.w3.org/TR/WCAG22/#consistent-navigation). The definition of same relative order allows items to be inserted or removed. Failure F66: navigation links in a different relative order on different pages.
- **Applies:** always, except it is n/a when: The page is the only page of its site, or no navigation on it is repeated on other pages.

## STR-012

A help mechanism repeated on several pages of the site is in the same place in the order of each page's content.

- **Method:** judged, in these steps:
  1. On the target page, look for help of these kinds, on the page or as a direct link: contact details for a person (phone, email, address, opening hours), a way to contact a person (a chat or contact form), self-help (help pages, frequently asked questions), and an automated contact such as a chatbot.
  2. Decide only from the target page and at least one other page of the same site that carries the same help, at the same viewport width; if no such page was supplied, leave the rule unknown with the reason that another page carrying the help is needed.
  3. For each help mechanism found on both pages, note what content comes just before and after it in the order of the page's code or a full-page screenshot, for example last item in the header, or first link in the footer.
  4. Pass when each one is in the same position relative to the other content on both pages. Fail when any is in a different position, unless the user changed something such as the zoom or orientation.
- **Evidence:** screenshot or selector pointer. The help mechanism on both pages, by selector or screenshot region with both page URLs, and the note describing the two positions.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.2.6 Consistent Help, Level A](https://www.w3.org/TR/WCAG22/#consistent-help). The Understanding document says the criterion applies only to pages that include a help mechanism; its absence from some pages is not a failure, and only the order in the content is compared, not the visual position.
- **Applies:** always, except it is n/a when: The target page has none of the four kinds of help mechanism.

## STR-013

The top-level sections of the navigation are named and grouped by what users come to do or look for, not by how the organisation or its systems are divided.

- **Method:** judged, in these steps:
  1. List the top-level items of the site's main navigation, from a screenshot at 1280 CSS pixels wide and the navigation's links.
  2. For each item, decide whether it names a user task, a thing users look for, or a common term of the field (for example Invoices, Pay a bill, Opening hours), or names an internal division: a department, team, internal product or project code name, a back-end system, or a term only staff use. Use product.md's audience and key tasks where present.
  3. Pass when no item names an internal division. Fail when any does; name it in the note with the user term it hides, when one is clear.
- **Evidence:** screenshot or selector pointer. The navigation item by selector with the page URL, or by screenshot region, and the note saying which internal division it names.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 2: Match between the system and the real world](https://www.nngroup.com/articles/ten-usability-heuristics/). The heuristic asks for words, phrases and concepts familiar to the user rather than internal jargon, and for information in a natural and logical order. The wording and tone of each label belongs to the Content layer; this rule covers only what the sections are and how they are divided.
- **Applies:** always; this rule is never n/a

## STR-014

At 1280 CSS pixels wide, the top-level sections of the main navigation are shown as links, not only behind a menu button.

- **Method:** judged, in these steps:
  1. Take a screenshot of the first screen at 1280 CSS pixels wide.
  2. Find the main navigation: the links to the site's top-level sections.
  3. Pass when those links are visible without opening anything. Fail when they appear only after activating a control such as a menu or hamburger button.
- **Evidence:** screenshot or selector pointer. The screenshot region of the menu control and its selector with the page URL.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/ten-usability-heuristics/). No standard states this rule. It is caliper's reading of Nielsen's heuristic 6, recognition rather than recall, which asks that options such as menu items be visible or easily retrievable: at a desktop width there is room to show them, so people can recognise where to go rather than remember what is in a closed menu. The width is the audit's standard desktop screenshot width, not a figure from the heuristic.
- **Applies:** always, except it is n/a when: The site has no navigation between sections, such as a single page or an application screen with one task.

## STR-015

Each step of a multi-step task offers a way back to the previous step and a way out of the task.

- **Method:** judged, in these steps:
  1. Take a full-page screenshot at 1280 CSS pixels wide.
  2. Find a way back: a link or button that returns to the previous step. The first step passes this part, since it has no previous step.
  3. Find a way out: a link or button that cancels or leaves the task, or the site's main navigation still shown on the step.
  4. Pass when both are present, or when the page is the last step, a confirmation of a task already done. Fail when either is missing; a browser's own back button does not count, since it is not part of the page.
- **Evidence:** screenshot or selector pointer. The screenshot of the step with the region where the missing way back or out would be expected, and the selector of the step's actions, with the page URL.
- **Severity:** minor
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/ten-usability-heuristics/). No standard states this rule. It is a flow-design convention; the linked article's heuristic 3, user control and freedom, says people need a clearly marked emergency exit to leave an unwanted action. How the controls behave belongs to the Interaction layer; this rule covers only that the paths exist.
- **Applies:** always, except it is n/a when: The page is not a step in a task that spans several pages or screens.
