<!-- Generated from catalog/benchmarks/DEL.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Delivery benchmark (DEL)

Every rule the Delivery layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| DEL-001 | In a lab load under the stated conditions, Largest Contentful Paint is at most 2.5 seconds. | measured | major | performance | [web.dev, Web Vitals, Largest Contentful Paint: good is 2.5 seconds or less](https://web.dev/articles/vitals) |
| DEL-002 | In a lab load under the stated conditions, Cumulative Layout Shift is at most 0.1. | measured | major | performance | [web.dev, Cumulative Layout Shift (CLS), Good is 0.1 or less; session windows of shifts less than 1 second apart, at most 5 seconds long](https://web.dev/articles/cls) |
| DEL-003 | In the field data supplied for the page, Largest Contentful Paint is at most 2.5 seconds, Interaction to Next Paint at most 200 milliseconds and Cumulative Layout Shift at most 0.1, each at the 75th percentile. | judged | major | performance | [web.dev, Web Vitals, Core Web Vitals thresholds at the 75th percentile; a page passes when all three meet their targets](https://web.dev/articles/vitals) |
| DEL-004 | Every request the page makes to its own origin while loading succeeds, apart from rendered images and captions tracks, which DEL-006 and CON-008 check. | measured | major | — | [caliper, judged convention](https://www.rfc-editor.org/rfc/rfc9110#section-15) |
| DEL-005 | The page raises no uncaught script error while loading. | measured | major | — | [Chrome Lighthouse, Best Practices, Browser errors were logged to the console](https://developer.chrome.com/docs/lighthouse/best-practices/errors-in-console) |
| DEL-006 | No image shown on the page is broken. | measured | major | — | [caliper, judged convention](https://html.spec.whatwg.org/multipage/images.html#img-error) |
| DEL-007 | The page's viewport settings do not stop people from zooming to at least 200%. | measured | major | accessibility | [W3C ACT Rules, Meta viewport allows for zoom (b4f0c3), for WCAG 2.2 Success Criterion 1.4.4 Resize Text, Level AA](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) |
| DEL-008 | The built page matches every spec on file for it, or the difference is recorded as a later decision. | judged | major | — | [caliper, judged convention](https://csrc.nist.gov/glossary/term/verification) |

## DEL-001

In a lab load under the stated conditions, Largest Contentful Paint is at most 2.5 seconds.

- **Method:** measured, by the check `load-vitals`
- **Threshold:** Largest Contentful Paint at most 2.5 seconds, read with a PerformanceObserver in the page (the start time of the last largest-contentful-paint entry). Conditions: headless Chromium, viewport 1280 by 800 CSS pixels, no network or CPU throttling, browser cache off; one warm-up load is discarded, then the median of three loads is compared. Each load is observed until no new entry has arrived for 1 second, for at most 5 seconds after the load event.
- **Evidence:** measurement pointer. The median LCP in seconds, the three load values, the threshold, and the selector of the largest contentful element in the median load, with the page URL.
- **Severity:** major
- **Quality:** performance
- **Source:** [web.dev, Web Vitals, Largest Contentful Paint: good is 2.5 seconds or less](https://web.dev/articles/vitals). web.dev defines the 2.5 second threshold for the 75th percentile of real page loads (field data), split by mobile and desktop, and says lab measurement is not a substitute for field measurement. A lab load is not that: caliper applies the same number to a lab load as a convention, since no standard states a lab threshold. A lab pass does not show the field target is met; a lab fail on an unthrottled machine means the largest content is slow even in good conditions. A development server's build can be slower than the shipped one; measure the production build where possible. DEL-003 judges field data when the user supplies it.
- **Applies:** always; this rule is never n/a

## DEL-002

In a lab load under the stated conditions, Cumulative Layout Shift is at most 0.1.

- **Method:** measured, by the check `load-vitals`
- **Threshold:** Cumulative Layout Shift at most 0.1: the largest session window of layout-shift entries without recent input, where a window holds shifts less than 1 second apart and lasts at most 5 seconds, read with a PerformanceObserver in the page. Same conditions and median of three loads as DEL-001. Only shifts during loading are seen; shifts after user interaction are not measured.
- **Evidence:** measurement pointer. The median CLS, the three load values, the threshold, and the selector of the element that moved most in the worst window of the median load, with the page URL.
- **Severity:** major
- **Quality:** performance
- **Source:** [web.dev, Cumulative Layout Shift (CLS), Good is 0.1 or less; session windows of shifts less than 1 second apart, at most 5 seconds long](https://web.dev/articles/cls). web.dev defines the 0.1 threshold for the 75th percentile of real page loads over the whole life of the page. A lab load sees only shifts while the page loads, with no user, so it can miss shifts that real users see; caliper applies the field threshold to the lab load as a convention, since no standard states a lab threshold.
- **Applies:** always; this rule is never n/a

## DEL-003

In the field data supplied for the page, Largest Contentful Paint is at most 2.5 seconds, Interaction to Next Paint at most 200 milliseconds and Cumulative Layout Shift at most 0.1, each at the 75th percentile.

- **Method:** judged, in these steps:
  1. Use only field data: measurements from real users' visits, such as a Chrome UX Report or PageSpeed Insights field section, or the team's own real-user monitoring export, that the user has supplied as a file in the project or that the project already holds. Never estimate a field value from a lab load.
  2. If the user pasted figures instead of a file, ask whether to save them to a file in the project they choose; if they decline, leave the rule unknown and quote the figures in the reason.
  3. Prefer data for this page's URL; use data for the whole origin only when no page data exists, and say so in the finding. Use the 75th percentile values; if the data gives mobile and desktop separately, check each.
  4. Pass when LCP is at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1 in every set checked. Fail when any of the three is above its threshold in any set. Unknown when the data lacks one of the three metrics.
- **Evidence:** file or screenshot pointer. The data file and line, or a screenshot of the field data report, showing the metric over its threshold, with the date range of the data.
- **Severity:** major
- **Quality:** performance
- **Source:** [web.dev, Web Vitals, Core Web Vitals thresholds at the 75th percentile; a page passes when all three meet their targets](https://web.dev/articles/vitals). web.dev states that tools that load a page without a user cannot measure INP, so INP is judged here from field data only and is never guessed.
- **Applies:** always, except it is n/a when: No field data for the page or its origin has been supplied by the user or exists in the project, such as for a page not yet released.

## DEL-004

Every request the page makes to its own origin while loading succeeds, apart from rendered images and captions tracks, which DEL-006 and CON-008 check.

- **Method:** measured, by the check `load-errors`
- **Threshold:** No request to the page's own origin (for a local file, any other local file) ends in a network error or an HTTP status of 400 or above, from navigation until the network has been quiet for 0.5 seconds or 5 seconds have passed after the load event. Requests the page itself cancels (net::ERR_ABORTED) do not count. Requests to other origins are not checked. A failed request for a rendered img element's image (DEL-006) or for a captions track of a video that can play sound (CON-008) is left out and listed under values.reportedByOtherRules, so one missing file fails one rule.
- **Evidence:** measurement pointer. For each failed request: its URL in the note, the status or network error as the value, and the page URL with selector html.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.rfc-editor.org/rfc/rfc9110#section-15). No standard states this rule. A failed request for the page's own script, style, font or data usually means part of the page is missing or broken. The link is RFC 9110 on HTTP status codes: 4xx means the request cannot be fulfilled, 5xx that the server failed. Requests to other origins, such as analytics blocked by a browser extension, are left out because the project often cannot fix them.
- **Applies:** always; this rule is never n/a

## DEL-005

The page raises no uncaught script error while loading.

- **Method:** measured, by the check `load-errors`
- **Threshold:** No uncaught exception or unhandled promise rejection is reported by the browser, from navigation until the network has been quiet for 0.5 seconds or 5 seconds have passed after the load event. Errors after user interaction are not measured; console.error messages are not counted.
- **Evidence:** measurement pointer. For each error: its message as the value, the page URL with selector html, and the first line of its stack in the note.
- **Severity:** major
- **Quality:** none
- **Source:** [Chrome Lighthouse, Best Practices, Browser errors were logged to the console](https://developer.chrome.com/docs/lighthouse/best-practices/errors-in-console). Lighthouse flags every browser error logged to the console and says to fix each so the page works as intended. caliper checks only the uncaught errors, the part that shows a script stopped part-way.
- **Applies:** always; this rule is never n/a

## DEL-006

No image shown on the page is broken.

- **Method:** measured, by the check `broken-images`
- **Threshold:** After the page is scrolled to the end so lazy images load, no rendered img element with a source is in the broken state: complete, with no decodable image data. Images that are not rendered (display none) and CSS background images are not checked. If an image is still loading after 5 seconds and none is broken, the rule is unknown.
- **Evidence:** measurement pointer. For each broken image: its selector, the page URL, and the image URL it tried to load.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://html.spec.whatwg.org/multipage/images.html#img-error). No standard says a page must not show broken images; caliper holds that it must, since the user loses whatever the image showed and sees a broken-image placeholder. The link is the HTML Standard's definition of the broken state: all the data the browser can get, but not enough to decode the image.
- **Applies:** always; this rule is never n/a

## DEL-007

The page's viewport settings do not stop people from zooming to at least 200%.

- **Method:** measured, by the check `viewport-zoom`
- **Threshold:** No meta element named viewport has user-scalable set to no or maximum-scale set to a value less than 2, with values read as browsers translate them: user-scalable is no when it is no, an unknown word, or a number between -1 and 1 (so 0 counts as no); maximum-scale yes is 1, no and unknown words are 0.1, device-width and device-height are 10, and a negative maximum-scale is ignored.
- **Evidence:** measurement pointer. The offending property and value from the viewport meta element, with its selector and the page URL.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [W3C ACT Rules, Meta viewport allows for zoom (b4f0c3), for WCAG 2.2 Success Criterion 1.4.4 Resize Text, Level AA](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/). Desktop browsers ignore the viewport meta element and many current mobile browsers let people override it, so the people locked out are mainly those on mobile browsers that honour it. The rule's own text says a page can fail it and still meet 1.4.4 through another way of resizing text; that case needs an exception with its reason. The rule's expectation names the value no, and its failed example 4 reads maximum-scale=yes as 1.0, so it judges values as browsers translate them; caliper uses the translation in CSS Device Adaptation (W3C Working Draft, 15 September 2011, section 10.4), under which user-scalable=0 also means no.
- **Applies:** always; this rule is never n/a

## DEL-008

The built page matches every spec on file for it, or the difference is recorded as a later decision.

- **Method:** judged, in these steps:
  1. Find the specs on file for this page, as references/shared-files.md lists them: the files under structure/, interface/ and interaction/ in the design folder that describe this page, a flow it is part of, or a component it shows, plus any other spec file the user names. Leave out the Intent files, research/, decisions.md, exceptions.md, inventory/ and audits/.
  2. From each spec, list every concrete requirement it states for this page: elements and their order, component variants and states, labels and messages given word for word, and tokens named for a part.
  3. Check each requirement against the built page: a screenshot at each width the spec names (1280 CSS pixels if it names none), the DOM and the source. A state that needs an action to appear, such as an error state, is checked by producing it or by reading the code that renders it.
  4. A difference counts as recorded when decisions.md has an entry dated after the spec that names the change.
  5. Pass when every requirement is met or its difference is recorded. Fail when any requirement is missing or different and no decision records it.
- **Evidence:** file or screenshot or selector pointer. The spec file and line of the requirement, and the screenshot region or selector of the built element that differs or the place where it is missing.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://csrc.nist.gov/glossary/term/verification). No standard requires a built page to match its design specs. The rule applies verification, which ISO 9000:2015 defines as confirmation, through the provision of objective evidence, that specified requirements have been fulfilled (quoted in the NIST glossary linked), to the specs the Define skills write; in design teams the practice is often called design QA. Whether the spec itself is good is judged by the other layers' rules, not here.
- **Applies:** always, except it is n/a when: No spec for this page, a flow it is part of, or a component it shows is on file.
