# Sorting test

The material and full results of the test that checks whether [`TAXONOMY.md`](../../TAXONOMY.md) places requests consistently. TAXONOMY.md, section 8, gives the headline; this page says what each file is, records both rounds in full, and says how to run the test again.

## Files

| File | What it is |
|---|---|
| `sorting-requests.json` | The 44 requests, each with an ID (`R01` to `R44`), its text, its kind (`plain`: clearly one discipline's; `border`: written to sit on a border) and, for border requests, the organiser's note on which border it tests. Sorters never see this file. |
| `sorting-requests-blind.json` | The same 44 requests with only ID and text: what the sorters get. |
| `taxonomy-definitions.json` | The taxonomy as the sorters see it: the question, each class's definition, scope notes and border rules. This is version 0.2, the text that was tested in the second round. TAXONOMY.md 0.2.1 has changed the wording of the moment's definition and rule B0 since; that wording has not been re-tested. |
| `results-0.1/sort-1.json` to `sort-5.json` | The five sorters' placements against version 0.1. |
| `results-0.2/sort2-1.json` to `sort2-5.json` | The five sorters' placements against version 0.2. |

Each results file is a list with one entry per request: `id`, `class` (the one class chosen), `second` (a second class the sorter considered, or `null`), `confidence` (`high`, `medium` or `low`), `rule` (the rule the sorter relied on, or `null`) and `why` (a short reason).

The definitions file used for version 0.1 was not kept. Its content is the 0.1 text of TAXONOMY.md, which git holds in commit `adf80f7` ("Add a first draft of the discipline taxonomy with its sorting test").

## How the test was run

1. An agent that had not seen the taxonomy wrote the 44 requests: 26 plain and 18 border.
2. Five fresh agents (Claude Sonnet), each working alone, were given only `taxonomy-definitions.json` and `sorting-requests-blind.json`, and asked to place every request in exactly one class and to report the fields above. They did not see each other's answers, the organiser's notes or TAXONOMY.md.
3. Agreement was counted per request (all five chose the same class, or not) and measured as Fleiss' kappa over all requests, the plain ones and the border ones. Fleiss' kappa is agreement between several raters corrected for the agreement chance alone would give: 1 is complete agreement, 0 is what chance would give.
4. Requests the sorters split on, and the places where they said the text did not decide, were used to revise the definitions and rules. The rule is to fix the definition or rule, not the request.

The exact instructions given to the sorters were not saved. A new run should write them down and keep them here.

## How to run it again

1. Export the current TAXONOMY.md into a new definitions file in the same shape as `taxonomy-definitions.json`, and keep the old one.
2. Give five fresh agents, each alone, only the new definitions file and `sorting-requests-blind.json`. Ask each for the fields listed above.
3. Save the results as a new `results-<version>/` folder, then count agreement and compute Fleiss' kappa as above, overall and for plain and border requests. Compare the majority placement of each request with the previous round, and with the owner's decided cases in TAXONOMY.md rule B0.
4. Record the numbers, the changed placements and the places the text still fails to decide under "Results" below, and update the headline in TAXONOMY.md, section 8.

New requests can be added, but keep the old ones so that rounds stay comparable.

## What the numbers show and what they do not

- The five sorters are the same model reading the same text, so they share habits. Their agreement is an upper bound on what people would reach, not a measure of it.
- Agreement on the outcome can be higher than the text deserves: sorters often said the text did not fully decide and then chose the same class anyway. Those shared choices come from the model, not from the taxonomy.
- The test measures reliability (the same request is placed the same way), not validity (the placement is the one the owner wants). Only the owner's decisions settle validity. In round 0.2 the majority placed one request against the owner's decided case (see "Results").

## Results

Terms used below: TAXONOMY.md's classes (DIS-01 to DIS-06, MOMENT for the moments level, NONE for requests outside the library) and its border rules B0 to B8 (section 4).

### Version 0.1, 7 December 2026

 44 requests were written by an agent that had not seen the taxonomy: 26 plain and 18 written to sit on a border. Five fresh agents (Claude Sonnet), each working alone from the definitions, scope notes and rules only, placed every request in one class.

| | Requests | All five agreed | Fleiss' kappa |
|---|---|---|---|
| Plain | 26 | 26 | 1.00 |
| Border | 18 | 16 | 0.93 |
| All | 44 | 42 | 0.97 |

What this shows and what it does not:

- The five sorters are the same model reading the same text, so they share habits. Their agreement is an upper bound on what people would reach, not a measure of it.
- Agreement on the outcome was higher than the text deserved. On 18 requests at least three of the five sorters said the definitions and rules did not fully decide, and then chose the same class anyway. Those shared choices come from the model, not from the taxonomy.
- The test says nothing about validity: whether the placements are the ones the owner wants. One request (onboarding emails for trial users) was placed in NONE by all five; whether that is right is the owner's call.

The two requests the sorters split on:

- "Build the settings screen; there are no mockups, so group the toggles sensibly": Engineering 3, Design 2. Rule B3 does not say which wins when one request asks for both the design and its implementation.
- "Write the deprecation notice and propose the shutdown timeline for an API retiring on a fixed date": Moments 4, Writing 1. Rule B0 gives no test for when a dated event counts as an occasion.

Where the written text failed to decide, as the sorters reported it:

- A request with two outputs of equal weight (a pricing limit and how it is enforced; a migration plan and a banner message). B0 says "main output" and gives no tie-break.
- A build pipeline that only builds and tests, against a deployment pipeline: Engineering lists "builds", Operations lists "deployment pipelines".
- Feature flags, analytics instrumentation and design tokens are named in no class.
- Whether a technology choice "binds more than one part" cannot be told from a request that does not say.
- Whether a deadline alone makes an occasion, and whether work after the occasion (a post-release review) belongs to it.
- A message users read but do not act on (a maintenance banner) fits neither side of B4.
- Emails that teach the product while pushing an action: marketing (NONE) or Writing.

Version 0.2 answers each of these: B0 for two decisions in one request and for occasions, B4 for messages and notices, B2 for technology choices, B3 for design tokens, B7 and the scope notes for pipelines, feature flags and analytics.

### Version 0.2, 7 December 2026

 The same 44 requests, five new sorters (Claude Sonnet), each alone, given only the 0.2 definitions file and the requests without notes.

| | Requests | All five agreed | Fleiss' kappa |
|---|---|---|---|
| Plain | 26 | 26 | 1.00 |
| Border | 18 | 16 | 0.93 |
| All | 44 | 42 | 0.97 |

Confidence over the 220 placements: 133 high, 80 medium, 7 low (0.1: 128, 86, 6).

Four majority placements changed from 0.1:

| Request | 0.1 | 0.2 |
|---|---|---|
| "Build the notification settings screen in SwiftUI. There are no mockups, so group the toggles in whatever way seems sensible" | Engineering 3 of 5 | Design 5 of 5 |
| "Draft the five emails sent to new trial users over their first 14 days", each pushing one action | NONE 5 of 5 | Writing 5 of 5 |
| "Add tracking events for each step of signup … and tell me which steps are worth tracking" | Engineering 5 of 5 | Product 5 of 5 |
| "We're retiring v1 of the public API on June 30. Write the deprecation notice … and propose the timeline for warnings, brownouts and the final shutdown" | MOMENT 4 of 5 | Operations 4 of 5 |

The last goes against the owner's decided case, which makes this request a MOMENT. The sorters doubted that a retirement is an "occasion", since the 0.2 definition's only examples were a launch and a major release. Version 0.2.1 names a retirement among the examples and adds the decided cases to B0; that wording has not been re-tested.

The two requests the 0.2 sorters split on:

- The API retirement above: Operations 4, MOMENT 1.
- "The rich text editor binds Ctrl+B and Ctrl+I, and NVDA users say those clash with their own screen reader commands. Make the shortcuts remappable …": Engineering 3, Design 2.

Where the 0.2 text still failed to decide, as the sorters reported it:

- Whether a request with no design given is one request or two.
- Token names as against token values.
- A request that mixes adding a flag, a percentage rollout and a cleanup date.
- Who sets a user-facing performance target.
- Whether a schema migration run in production is Engineering or Operations.
- Who owns a review whose subject is an incident.
- Whether a message to existing users that pushes an action is marketing.
- Whether a marketing site is the product.

What the 0.2 round shows and does not show is the same as for 0.1: the sorters are one model reading one text, so their agreement is an upper bound on what people would reach; it measures whether the text is applied consistently, not whether the placements are the ones the owner wants. Unchanged kappa with four changed placements means the revised text moved the sorters together, not that it moved them to the right place: one of the four moved away from the owner's decided case.
