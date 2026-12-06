<!-- Generated from catalog/benchmarks/INT.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Intent benchmark (INT)

Every rule the Intent layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| INT-001 | product.md exists in the design folder, is no longer the unfilled template, and its What it is, Audience, Key tasks, Platforms and Constraints sections each have content. | measured | major | — | [ISO 9241-210:2019, 5.2 The design is based upon an explicit understanding of users, tasks and environments](https://www.iso.org/standard/77520.html) |
| INT-002 | principles.md exists in the design folder, is no longer the unfilled template, and states at least one numbered principle. | measured | major | — | [caliper, judged convention](https://www.nngroup.com/articles/design-principles/) |
| INT-003 | voice.md exists in the design folder, is no longer the unfilled template, and its Voice and Tone by situation sections each have content. | measured | major | — | [caliper, judged convention](https://styleguide.mailchimp.com/voice-and-tone/) |
| INT-004 | Every user group in product.md's Audience section is named by a role, situation or relationship to the product, with at least one stated characteristic that affects design. | judged | major | — | [ISO 9241-210:2019, 5.2 The design is based upon an explicit understanding of users, tasks and environments](https://www.iso.org/standard/77520.html) |
| INT-005 | Every key task in product.md is written as something a person does, and says whose task it is when the Audience names more than one group. | judged | major | — | [ISO 9241-210:2019, 3.12 task; 3.13 usability](https://www.iso.org/standard/77520.html) |
| INT-006 | Every claim about users in product.md either links to the research finding it rests on or is marked as an assumption. | judged | major | — | [caliper, judged convention](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs) |
| INT-007 | Every research finding that product.md cites exists where its link points and states what product.md claims from it. | judged | veto | — | [caliper, judged convention](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) |
| INT-008 | principles.md says which principle wins when two of them conflict. | judged | major | — | [caliper, judged convention](https://www.nngroup.com/articles/design-principles/) |
| INT-009 | Every principle in principles.md names the value it is chosen over and gives an example of a decision it settles in this product. | judged | major | — | [caliper, judged convention](https://www.nngroup.com/articles/design-principles/) |
| INT-010 | Every voice trait in voice.md has a do example and a don't example, each a piece of interface copy. | judged | major | — | [caliper, judged convention](https://styleguide.mailchimp.com/voice-and-tone/) |
| INT-011 | Every user group, task and platform that principles.md or voice.md mentions is one that product.md names. | judged | major | — | [caliper, judged convention](https://www.iso.org/standard/77520.html) |

## INT-001

product.md exists in the design folder, is no longer the unfilled template, and its What it is, Audience, Key tasks, Platforms and Constraints sections each have content.

- **Method:** measured, by the check `intent-files`
- **Threshold:** The file exists; it does not contain the line <!-- caliper:unfilled -->; it has a level-two heading for each of the five sections (case ignored), and each section holds text other than HTML comments and headings.
- **Evidence:** file pointer. The file marked absent when it does not exist; otherwise the line of the unfilled marker, of each empty section's heading, or line 1 for a section that has no heading, each with a note naming the gap.
- **Severity:** major
- **Quality:** none
- **Source:** [ISO 9241-210:2019, 5.2 The design is based upon an explicit understanding of users, tasks and environments](https://www.iso.org/standard/77520.html). The clause says products should be designed to take account of the people who will use them, and calls the characteristics of the users, tasks and environment the context of use (defined in 3.2 as the combination of users, goals and tasks, resources, and environment). It prescribes no file or headings; the file and its five sections are caliper's way of making that understanding explicit. Clause text was read in the public preview of the standard, as iso.org refused automated access.
- **Applies:** always; this rule is never n/a

## INT-002

principles.md exists in the design folder, is no longer the unfilled template, and states at least one numbered principle.

- **Method:** measured, by the check `intent-files`
- **Threshold:** The file exists; it does not contain the line <!-- caliper:unfilled -->; outside HTML comments it has at least one numbered list item with text after the number.
- **Evidence:** file pointer. The file marked absent when it does not exist; otherwise the line of the unfilled marker, or line 1 when no numbered principle has text, each with a note naming the gap.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/design-principles/). No standard requires a principles file. The linked article (Maria Rosala, Nielsen Norman Group, 2020) describes product-specific design principles as a way to make trade-off decisions; caliper keeps them in one file so every later skill reads the same ones.
- **Applies:** always; this rule is never n/a

## INT-003

voice.md exists in the design folder, is no longer the unfilled template, and its Voice and Tone by situation sections each have content.

- **Method:** measured, by the check `intent-files`
- **Threshold:** The file exists; it does not contain the line <!-- caliper:unfilled -->; it has a level-two heading for each of the two sections (case ignored), and each section holds text other than HTML comments and headings. The Word list section may be empty.
- **Evidence:** file pointer. The file marked absent when it does not exist; otherwise the line of the unfilled marker, of each empty section's heading, or line 1 for a section that has no heading, each with a note naming the gap.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://styleguide.mailchimp.com/voice-and-tone/). No standard requires a voice file. The linked guide (Mailchimp Content Style Guide) separates a voice that stays the same from a tone that changes with the situation; caliper's two required sections follow that split.
- **Applies:** always; this rule is never n/a

## INT-004

Every user group in product.md's Audience section is named by a role, situation or relationship to the product, with at least one stated characteristic that affects design.

- **Method:** judged, in these steps:
  1. Open product.md in the design folder and read the Audience section, ignoring HTML comments.
  2. List each group of users it names.
  3. For each group, check (a): it is identified by a role, situation or relationship to the product (for example 'freelance bookkeepers who invoice monthly'), not only by a word that fits any user, such as 'users', 'everyone', 'people', 'customers' or 'anyone'.
  4. For each group, check (b): at least one characteristic of theirs is stated that affects design: what they already know, the devices or setting they use the product in, or an access need.
  5. Pass when every group meets (a) and (b). Fail when any group misses either; point to that group's line.
- **Evidence:** file pointer. The line in product.md of each group that is not specific enough, with a note saying whether the role or the characteristic is missing.
- **Severity:** major
- **Quality:** none
- **Source:** [ISO 9241-210:2019, 5.2 The design is based upon an explicit understanding of users, tasks and environments](https://www.iso.org/standard/77520.html). The clause says all relevant user and stakeholder groups should be identified, and that usability and accessibility depend on the specified users, goals, tasks and environment (usability is defined in 3.13, from ISO 9241-11:2018, for specified users). The test of 'specific enough' in the steps is caliper's. Clause text was read in the public preview of the standard.
- **Applies:** always, except it is n/a when: product.md does not exist, is still the unfilled template, or its Audience section is empty; INT-001 reports that.

## INT-005

Every key task in product.md is written as something a person does, and says whose task it is when the Audience names more than one group.

- **Method:** judged, in these steps:
  1. Open product.md in the design folder and read the Key tasks and Audience sections, ignoring HTML comments.
  2. For each item in Key tasks, check (a): it is an action a person takes, with its object or outcome (for example 'send an invoice to a client'). It fails (a) if it is a feature or screen name ('Dashboard', 'Notifications') or a goal of the business ('increase retention').
  3. If Audience names more than one group, check (b) for each task: it names the group or groups it belongs to, or says it belongs to all of them.
  4. Pass when every task meets (a), and (b) where it applies. Fail when any task does not; point to its line.
- **Evidence:** file pointer. The line in product.md of each task that fails, with a note saying whether it is not an action or does not say whose task it is.
- **Severity:** major
- **Quality:** none
- **Source:** [ISO 9241-210:2019, 3.12 task; 3.13 usability](https://www.iso.org/standard/77520.html). ISO 9241-210 takes both definitions from ISO 9241-11:2018: a task is a set of activities undertaken to achieve a specific goal, and usability is the extent to which a product can be used by specified users to achieve specified goals. It does not say how to write a task list; the action form and naming whose task it is are caliper's. Definitions were read in the public preview of the standard.
- **Applies:** always, except it is n/a when: product.md does not exist, is still the unfilled template, or its Key tasks section is empty; INT-001 reports that.

## INT-006

Every claim about users in product.md either links to the research finding it rests on or is marked as an assumption.

- **Method:** judged, in these steps:
  1. Open product.md in the design folder and read it in full, ignoring HTML comments.
  2. Mark every claim about users: a sentence or list item that says what users are, know, want, do, use, feel or struggle with. Every Audience and Key tasks item is such a claim. Statements about the product itself, and constraints that are brand, legal or technical commitments, are not.
  3. For each claim, look for its basis in the same sentence or list item, or in a line directly under its section heading that states the basis for the whole section: a link to a findings file that names a finding id (for example [F3](research/2026-11-30-onboarding.md)), or the word 'assumption'.
  4. Pass when every claim has a basis. Fail when any claim has neither a finding link nor the word 'assumption'; point to its line.
- **Evidence:** file pointer. The line in product.md of each claim about users that has no basis.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs). No standard states this rule. The GOV.UK Service Standard, point 1 (Understand users and their needs), says testing assumptions early and often reduces the risk of building the wrong thing; marking each claim as a finding or an assumption shows which claims are known and which still need testing. The link format is caliper's.
- **Applies:** always, except it is n/a when: product.md does not exist or is still the unfilled template; INT-001 reports that.

## INT-007

Every research finding that product.md cites exists where its link points and states what product.md claims from it.

- **Method:** judged, in these steps:
  1. Open product.md in the design folder and list every link to a research finding, with the claim it supports.
  2. For each link, open the linked file and find the finding with the id the link names. A relative link to a file that is not in the project, or to a finding the file does not hold, fails. A link whose target cannot be opened from here (for example an intranet address, or a web page that cannot be fetched) is unknown, never a fail and never a pass, since nothing shows whether the finding exists or what it says; name the location in the reason.
  3. Compare the claim with the finding's text. The link fails when the claim states a group of users, a behaviour, a need or a quantity that the finding does not state (for example the claim says 'most users' and the finding says '2 of 9 participants', or the claim names a need the finding does not mention). A claim that says less than the finding, or the same in other words, does not fail.
  4. Pass when every link exists and its finding states the claim. Fail when any link fails; point to the claim's line in product.md, and to the finding's line when it exists. Otherwise, when any link's target could not be opened, the rule is unknown, with each such location named in the reason.
- **Evidence:** file pointer. The claim's line in product.md, and the cited finding's line in the findings file when it exists, with a note saying whether the finding is missing or says something different.
- **Severity:** veto
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.gov.uk/service-manual/user-research/analyse-a-research-session). No standard states this rule. GOV.UK's guidance on analysing a research session asks for notes of exactly what was seen or heard, such as verbatim quotes, and for findings written as short statements of what was learned. A claim that cites research which does not say it presents a guess as evidence, so every later decision rests on a false basis; it is a veto so that it cannot be accepted as an exception.
- **Applies:** always, except it is n/a when: product.md does not exist, is still the unfilled template, or cites no research finding.

## INT-008

principles.md says which principle wins when two of them conflict.

- **Method:** judged, in these steps:
  1. Open principles.md in the design folder and read it, ignoring HTML comments.
  2. Pass when the visible text states that the list order decides conflicts (an earlier principle wins over a later one) and the principles are numbered, or when every principle states which of the others it wins or loses against. A principle may also name a situation in which it wins against the order; that does not fail the rule.
  3. Fail when no such statement is visible, or when the principles are not numbered and give no pairwise order; point to line 1 of the file or to the unnumbered principles.
- **Evidence:** file pointer. Line 1 of principles.md when no order is stated, or the line of each principle that has no place in an order.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/design-principles/). No standard states this rule. The linked article (Maria Rosala, Nielsen Norman Group, 2020) warns that principles should not conflict and, where two both matter in different contexts, asks teams to specify in which contexts one is more important than the other. A stated order is caliper's way of meeting that for every pair at once.
- **Applies:** always, except it is n/a when: principles.md does not exist, is still the unfilled template, or has no numbered principle (INT-002 reports those), or it states only one principle, so nothing can conflict.

## INT-009

Every principle in principles.md names the value it is chosen over and gives an example of a decision it settles in this product.

- **Method:** judged, in these steps:
  1. Open principles.md and product.md in the design folder, ignoring HTML comments.
  2. For each numbered principle, check (a): it names a competing value it wins over, in words such as 'over', 'rather than', 'even when', 'at the cost of', or a 'Chosen over' line. The competing value must be something a team could reasonably want in this product, such as speed, flexibility, density or brand expression; a defect such as 'confusion', 'errors' or 'bad design' does not count.
  3. For each numbered principle, check (b): it gives an example that names a screen, task, feature or user group of this product and the choice the principle settles there.
  4. Pass when every principle meets (a) and (b). Fail when any does not; point to its line.
- **Evidence:** file pointer. The line of each principle that fails, with a note saying whether the competing value or the example is missing.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/design-principles/). No standard states this rule. The linked article (Maria Rosala, Nielsen Norman Group, 2020) says design principles are specific to the product being designed, and that it helps to call out a value explicitly over another regularly conflicting value. The two checks are caliper's way of telling a principle that settles a decision from a slogan.
- **Applies:** always, except it is n/a when: principles.md does not exist, is still the unfilled template, or has no numbered principle; INT-002 reports that.

## INT-010

Every voice trait in voice.md has a do example and a don't example, each a piece of interface copy.

- **Method:** judged, in these steps:
  1. Open voice.md in the design folder and read the Voice section, ignoring HTML comments.
  2. List each trait the section names (for example 'plain, not technical').
  3. For each trait, check that at least one example is labelled as one to follow and at least one as one to avoid (labels such as 'Do' and 'Don't', or a two-column table), and that each example is copy a person would see in this product, such as a label, a message or a sentence, not a description of copy such as 'be friendly'.
  4. Pass when every trait has both. Fail when any trait lacks either, or an example is a description rather than copy; point to the trait's line.
- **Evidence:** file pointer. The line of each trait in voice.md that lacks a do or a don't example, with a note saying which.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://styleguide.mailchimp.com/voice-and-tone/). No standard states this rule. The linked guide (Mailchimp Content Style Guide) describes each voice trait by what it is and what it is not, such as 'smart but not snobbish'; the Nielsen Norman Group article on tone of voice (Kate Moran, 2016, https://www.nngroup.com/articles/tone-of-voice-dimensions/) suggests choosing anti-tone words, the tones to avoid. Requiring a written example of each is caliper's, so that writers who did not write the guide apply it the same way.
- **Applies:** always, except it is n/a when: voice.md does not exist, is still the unfilled template, or its Voice section is empty; INT-003 reports that.

## INT-011

Every user group, task and platform that principles.md or voice.md mentions is one that product.md names.

- **Method:** judged, in these steps:
  1. Open product.md, principles.md and voice.md in the design folder, ignoring HTML comments.
  2. List every user group, user task and platform that principles.md or voice.md mentions, examples included.
  3. For each, look for it in product.md's Audience, Key tasks or Platforms section. It counts as found under the same name or an obvious variant of it (a plural, an abbreviation, a different word order).
  4. Pass when every mention is found. Fail when any is not; point to the mention's line in principles.md or voice.md.
- **Evidence:** file pointer. The line in principles.md or voice.md of each user group, task or platform that product.md does not name.
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.iso.org/standard/77520.html). No standard states this rule. ISO 9241-210:2019 (5.2, and the definition of usability in 3.13) ties design to specified users, goals and context of use; principles or a voice written for a group, task or platform that product.md does not specify are designing for someone else. Checking the three files against each other is caliper's.
- **Applies:** always, except it is n/a when: product.md does not exist or is still the unfilled template, or neither principles.md nor voice.md exists filled in; INT-001 to INT-003 report those.
