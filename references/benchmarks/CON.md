<!-- Generated from catalog/benchmarks/CON.json by scripts/generate.mjs. Edit the catalog, then run npm run generate. -->

# Content benchmark (CON)

Every rule the Content layer is audited against. A measured rule is decided by a script; a judged rule is decided by the model following the steps given, with evidence. See references/verdict-rule.md for how states become a verdict.

| ID | Statement | Method | Severity | Quality | Source |
|---|---|---|---|---|---|
| CON-001 | Every image, image button, image-map area, embedded object and element with the role img has a text alternative or is marked as decorative. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A](https://www.w3.org/TR/WCAG22/#non-text-content) |
| CON-002 | Every text alternative serves the purpose of its image, and every image marked as decorative carries no information the page needs. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A](https://www.w3.org/TR/WCAG22/#non-text-content) |
| CON-003 | Every link has an accessible name. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.4.4 Link Purpose (In Context), Level A](https://www.w3.org/TR/WCAG22/#link-purpose-in-context) |
| CON-004 | Every button has an accessible name. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A (Controls, Input)](https://www.w3.org/TR/WCAG22/#non-text-content) |
| CON-005 | The purpose of every link can be told from its text, or from its text together with the sentence, paragraph, list item or table cell it sits in. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.4.4 Link Purpose (In Context), Level A](https://www.w3.org/TR/WCAG22/#link-purpose-in-context) |
| CON-006 | The page's default language, and the language of every element given a lang attribute, is named by a valid language tag. | measured | major | accessibility | [WCAG 2.2, Success Criterion 3.1.1 Language of Page, Level A](https://www.w3.org/TR/WCAG22/#language-of-page) |
| CON-007 | Every passage of text is in the language that its nearest lang attribute names. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.1.2 Language of Parts, Level AA](https://www.w3.org/TR/WCAG22/#language-of-parts) |
| CON-008 | Every video element that can play sound has a captions track that loads. | measured | major | accessibility | [WCAG 2.2, Success Criterion 1.2.2 Captions (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#captions-prerecorded) |
| CON-009 | Every prerecorded audio-only item has a text transcript, and every prerecorded video-only item has a text description or an audio track giving the same information. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.2.1 Audio-only and Video-only (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#audio-only-and-video-only-prerecorded) |
| CON-010 | Every live stream with sound shows captions. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.2.4 Captions (Live), Level AA](https://www.w3.org/TR/WCAG22/#captions-live) |
| CON-011 | Every prerecorded video with sound has audio description of any information shown only in the picture. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.2.5 Audio Description (Prerecorded), Level AA; meeting it also meets 1.2.3 Audio Description or Media Alternative (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#audio-description-prerecorded) |
| CON-012 | No instruction identifies a part of the page only by its shape, size, position, orientation or sound. | judged | major | accessibility | [WCAG 2.2, Success Criterion 1.3.3 Sensory Characteristics, Level A](https://www.w3.org/TR/WCAG22/#sensory-characteristics) |
| CON-013 | Every heading names the topic of its section, and every label names the purpose of its control. | judged | major | accessibility | [WCAG 2.2, Success Criterion 2.4.6 Headings and Labels, Level AA](https://www.w3.org/TR/WCAG22/#headings-and-labels) |
| CON-014 | Every control whose name is set apart from its visible text has a name that contains that visible text. | measured | major | accessibility | [WCAG 2.2, Success Criterion 2.5.3 Label in Name, Level A](https://www.w3.org/TR/WCAG22/#label-in-name) |
| CON-015 | Links and controls on the page that do the same thing are named the same. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.2.4 Consistent Identification, Level AA](https://www.w3.org/TR/WCAG22/#consistent-identification) |
| CON-016 | Every input error message that the page can show, where the correct form of the input is known, says how to correct it. | judged | major | accessibility | [WCAG 2.2, Success Criterion 3.3.3 Error Suggestion, Level AA](https://www.w3.org/TR/WCAG22/#error-suggestion) |
| CON-017 | Every error message says what went wrong in plain words, without a bare error code, and says what the user can do next. | judged | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 9: Help users recognize, diagnose, and recover from errors](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| CON-018 | No visible text shows an unfilled template placeholder, a raw programming value or placeholder copy. | measured | major | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 2: Match between the system and the real world](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| CON-019 | The page calls each object and each action by one term. | judged | minor | — | [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 4: Consistency and standards](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| CON-020 | The page's copy follows every checkable instruction and word-list entry in voice.md. | judged | major | — | [caliper, judged convention](https://www.nngroup.com/articles/tone-of-voice-dimensions/) |

## CON-001

Every image, image button, image-map area, embedded object and element with the role img has a text alternative or is marked as decorative.

- **Method:** measured, by the check `text-alternatives`
- **Threshold:** No violation of axe-core's image-alt, input-image-alt, area-alt, role-img-alt, svg-img-alt or object-alt rules. An empty alt attribute (alt="") or role="presentation" counts as marked decorative. Whether the text describes the image is not measured; CON-002 judges it.
- **Evidence:** measurement pointer. For each element with no text alternative: its selector, the page URL and the axe-core rule it failed.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A](https://www.w3.org/TR/WCAG22/#non-text-content)
- **Applies:** always; this rule is never n/a

## CON-002

Every text alternative serves the purpose of its image, and every image marked as decorative carries no information the page needs.

- **Method:** judged, in these steps:
  1. Take the list of images and their text alternatives that the runner recorded under values.images for CON-001 in measured.json. Take a full-page screenshot at 1280 CSS pixels wide.
  2. For each image in the list, find it in the screenshot and decide which case it is: (a) the only content of a link or button; (b) an image that contains text, a logo included; (c) an image that gives information, such as a chart, diagram, photo of a product or status icon; (d) decoration, or a picture whose content is fully given by text next to it.
  3. Case (a) fails when its text alternative does not name the link's destination or the button's action. Case (b) fails when its text alternative does not contain the words shown in the image. Case (c) fails when its text alternative is empty, or does not state the information a sighted reader takes from the image. Case (d) passes with an empty alternative or one that names the image briefly.
  4. Any image also fails when its text alternative is a file name, a placeholder such as 'image', 'photo', 'graphic', 'icon' or 'untitled', or describes a different image.
  5. Pass when no image fails. Fail when at least one does; name each failing image and the case it fell under.
- **Evidence:** screenshot or selector pointer. For each failing image: the screenshot with its region, its selector and URL, and the text alternative it has.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A](https://www.w3.org/TR/WCAG22/#non-text-content)
- **Applies:** always, except it is n/a when: The page has no image, image button, image-map area, embedded object or element with the role img (values.images in measured.json is empty).

## CON-003

Every link has an accessible name.

- **Method:** measured, by the check `control-names`
- **Threshold:** No violation of axe-core's link-name rule: each a element with an href has visible text, an aria-label, an aria-labelledby that points to text, or a title. Whether the name says where the link goes is not measured; CON-005 judges it.
- **Evidence:** measurement pointer. For each link with no name: its selector, the page URL and its href.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.4 Link Purpose (In Context), Level A](https://www.w3.org/TR/WCAG22/#link-purpose-in-context). A link with no name has no link text from which its purpose could be determined. WCAG also counts this as a failure of 4.1.2 Name, Role, Value.
- **Applies:** always; this rule is never n/a

## CON-004

Every button has an accessible name.

- **Method:** measured, by the check `control-names`
- **Threshold:** No violation of axe-core's button-name or input-button-name rules: each button element, and each input of type button, submit or reset, has text, a value, an aria-label, an aria-labelledby that points to text, or a title.
- **Evidence:** measurement pointer. For each button with no name: its selector, the page URL and the axe-core rule it failed.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.1.1 Non-text Content, Level A (Controls, Input)](https://www.w3.org/TR/WCAG22/#non-text-content). 1.1.1 requires that non-text content which is a control has a name that describes its purpose; a button with no text is almost always shown as an icon. WCAG also counts a nameless button as a failure of 4.1.2 Name, Role, Value.
- **Applies:** always; this rule is never n/a

## CON-005

The purpose of every link can be told from its text, or from its text together with the sentence, paragraph, list item or table cell it sits in.

- **Method:** judged, in these steps:
  1. Take the candidate links the runner recorded for CON-003 in measured.json: values.genericLinks (link text that is only a generic English phrase, such as 'click here' or 'read more') and values.sameNameDifferentTarget (links with the same text that go to different places).
  2. If the page is not in English, also read every link's text yourself and add any whose text, translated, is only a generic phrase of the same kind.
  3. For each candidate, read its context as WCAG defines it: the sentence and the paragraph, list item or table cell that contains the link, and the header cell of that table cell. Text in aria-label, aria-labelledby or aria-describedby on the link counts as part of it.
  4. A candidate passes when that context names where the link goes or what it does. It also passes when the purpose would be unclear to every reader, sighted or not, from everything on the page (WCAG's 'ambiguous to users in general').
  5. Pass when every candidate passes. Fail when at least one does not; a nearby heading or picture alone does not count as context.
- **Evidence:** selector or screenshot pointer. For each failing link: its selector and URL, its text, and the context that was read.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.4 Link Purpose (In Context), Level A](https://www.w3.org/TR/WCAG22/#link-purpose-in-context). WCAG lets the surrounding context supply a link's purpose, so a generic phrase such as 'read more' is not by itself a failure. The script therefore only lists candidates and the model decides. The candidate phrase list is English only.
- **Applies:** always, except it is n/a when: The page has no links.

## CON-006

The page's default language, and the language of every element given a lang attribute, is named by a valid language tag.

- **Method:** measured, by the check `page-language`
- **Threshold:** No violation of axe-core's html-has-lang, html-lang-valid, html-xml-lang-mismatch or valid-lang rules: the html element has a non-empty lang whose primary subtag is a known language, lang and xml:lang agree when both are set, and every other lang attribute is a known language. Whether the tag names the language the text is actually in is not measured; CON-007 judges it.
- **Evidence:** measurement pointer. For each failing element: its selector, the page URL and the lang value found (or 'missing').
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.1.1 Language of Page, Level A](https://www.w3.org/TR/WCAG22/#language-of-page). An invalid lang on an element inside the page fails Success Criterion 3.1.2 Language of Parts (https://www.w3.org/TR/WCAG22/#language-of-parts), since the passage's language then cannot be determined by software; the check covers both.
- **Applies:** always; this rule is never n/a

## CON-007

Every passage of text is in the language that its nearest lang attribute names.

- **Method:** judged, in these steps:
  1. Read the page's visible text and the lang attributes the runner recorded under values.langAttributes for CON-006 in measured.json, with the html element's lang first.
  2. Check that the html element's lang names the language most of the page's text is in.
  3. Look for passages or phrases in another language: quotations, names of other-language versions in a language switcher, foreign phrases. Proper names, technical terms, words of no particular language and foreign words that have become part of the surrounding language are exempt.
  4. Pass when the page's lang is right and every non-exempt passage in another language sits inside an element whose lang names that language. Fail otherwise, naming the passage and the language it is in.
- **Evidence:** selector or screenshot pointer. The selector of the element whose lang is wrong or missing, its URL, the text, and the language it is actually in.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.1.2 Language of Parts, Level AA](https://www.w3.org/TR/WCAG22/#language-of-parts). A wrong lang on the html element also fails 3.1.1 Language of Page; that half is judged here because the script can check only that the tag is valid.
- **Applies:** always; this rule is never n/a

## CON-008

Every video element that can play sound has a captions track that loads.

- **Method:** measured, by the check `media-captions`
- **Threshold:** Each video element that is not both muted and without controls has a track element of kind captions whose file loads (over http or https), or exists and starts with WEBVTT (for a local file). A captions track that fails to load is a fail. A video with no captions track is unknown, because WCAG also accepts open captions burned into the picture and requires none for video without sound, and neither can be detected. Videos embedded from another site in a frame are not inspected; the runner lists them under values.frames.
- **Evidence:** measurement pointer. For each failing video: its selector, the page URL and the captions track source that did not load.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.2.2 Captions (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#captions-prerecorded). Treating a video that is muted and offers no controls as having no audio for anyone is caliper's reading, not WCAG's text; such a video may still need a text alternative under 1.2.1 (CON-009). A page whose videos carry open captions and no track stays unknown here and needs a person to confirm.
- **Applies:** always, except it is n/a when: The page has no video element that can play sound: none at all, or only videos that are muted and offer no controls.

## CON-009

Every prerecorded audio-only item has a text transcript, and every prerecorded video-only item has a text description or an audio track giving the same information.

- **Method:** judged, in these steps:
  1. Take the media the runner recorded for CON-008 in measured.json (values.videos, values.audios, values.frames) and look at the page in a screenshot at 1280 CSS pixels wide for players, podcasts and animations.
  2. Classify each item: audio-only (sound, no picture, such as a podcast), video-only (picture, no sound, such as a silent product demo), or neither. Items that are only decoration, such as a looping background, and items clearly labelled as a media version of text already on the page, are neither.
  3. An audio-only item passes when a transcript of everything said and every meaningful sound is on the page or one link away. A video-only item passes when a text description of what it shows is on the page or one link away, or an audio track describes it.
  4. Pass when every audio-only and video-only item passes. Fail when at least one does not.
- **Evidence:** selector or screenshot pointer. For each failing item: its selector and URL, or the screenshot region of the player, and which kind it is.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.2.1 Audio-only and Video-only (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#audio-only-and-video-only-prerecorded)
- **Applies:** always, except it is n/a when: The page has no prerecorded audio-only or video-only content: values.videos, values.audios and values.frames for CON-008 are empty, or every item there is decoration or has both sound and picture.

## CON-010

Every live stream with sound shows captions.

- **Method:** judged, in these steps:
  1. Decide from the page text and the player whether any media on the page is live (a stream marked live, a webinar or broadcast in progress).
  2. For each live item, look for captions: a captions control on the player, captions shown in the picture, or a live text transcript beside it that updates as people speak.
  3. Pass when every live item with sound offers captions. Fail when one does not.
- **Evidence:** screenshot or selector pointer. The player: its screenshot region or selector and URL, and what was looked for.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.2.4 Captions (Live), Level AA](https://www.w3.org/TR/WCAG22/#captions-live)
- **Applies:** always, except it is n/a when: The page has no live audio or video.

## CON-011

Every prerecorded video with sound has audio description of any information shown only in the picture.

- **Method:** judged, in these steps:
  1. Take the videos the runner recorded for CON-008 in measured.json (values.videos and values.frames) that have sound and are not decoration.
  2. For each, decide whether the picture shows information the soundtrack does not give, such as on-screen text, actions without narration, or charts. Use the page's transcript or description of the video if there is one; if you cannot watch the video and there is no transcript, leave the rule unknown and say so.
  3. A video whose soundtrack already gives all the information passes. A video that shows more passes when it has audio description: a description track (track kind descriptions), a described version linked beside it, or narration that covers the visual information.
  4. Pass when every such video passes. Fail when one does not.
- **Evidence:** selector or screenshot pointer. For each failing video: its selector and URL, and the information shown only in the picture.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.2.5 Audio Description (Prerecorded), Level AA; meeting it also meets 1.2.3 Audio Description or Media Alternative (Prerecorded), Level A](https://www.w3.org/TR/WCAG22/#audio-description-prerecorded). 1.2.3 (https://www.w3.org/TR/WCAG22/#audio-description-or-media-alternative-prerecorded) accepts either audio description or a full text alternative; at Level AA, 1.2.5 requires the audio description, so caliper checks the stricter of the two in one rule.
- **Applies:** always, except it is n/a when: The page has no prerecorded video with sound.

## CON-012

No instruction identifies a part of the page only by its shape, size, position, orientation or sound.

- **Method:** judged, in these steps:
  1. Read every instruction on the page and in its visible help text: text that tells the user what to do or where to look (for example 'use the button on the right', 'press the round icon', 'fields marked below', 'when you hear the tone').
  2. For each, note how it identifies the thing it refers to.
  3. Pass when every instruction also names the thing by its visible text or label (for example 'select Next, on the right'). Fail when an instruction identifies it only by shape, size, visual position, orientation or sound. Instructions that rely on colour are judged under the Interface layer, not here.
- **Evidence:** selector or screenshot or file pointer. The instruction text: its selector and URL, or the file and line where it is written.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 1.3.3 Sensory Characteristics, Level A](https://www.w3.org/TR/WCAG22/#sensory-characteristics)
- **Applies:** always; this rule is never n/a

## CON-013

Every heading names the topic of its section, and every label names the purpose of its control.

- **Method:** judged, in these steps:
  1. List the page's headings (h1 to h6 and elements with the role heading) with the content under each, and its labels: form labels, button text, and the visible text of tabs and menu items.
  2. A heading fails when it is placeholder text ('Heading', 'Section 2', 'Lorem ipsum'), or names a topic the section below it does not cover.
  3. A label fails when it is placeholder text, when it names something other than what the control asks for or does, or when two controls in the same form or group carry the same label but do different things and nothing else on screen tells them apart.
  4. Pass when no heading or label fails. Whether a label exists at all is judged under the Interaction layer; how headings nest is judged under the Structure layer.
- **Evidence:** selector or screenshot pointer. For each failing heading or label: its selector and URL, its text, and what it heads or labels.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.4.6 Headings and Labels, Level AA](https://www.w3.org/TR/WCAG22/#headings-and-labels)
- **Applies:** always; this rule is never n/a

## CON-014

Every control whose name is set apart from its visible text has a name that contains that visible text.

- **Method:** measured, by the check `label-in-name`
- **Threshold:** No violation of axe-core's label-content-name-mismatch rule: for each widget whose accessible name comes from aria-label or aria-labelledby, the name contains the element's visible text, ignoring case, extra spaces and symbols that are not words. Labels shown as images of text are not checked.
- **Evidence:** measurement pointer. For each failing control: its selector, the page URL, its visible text and its accessible name.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 2.5.3 Label in Name, Level A](https://www.w3.org/TR/WCAG22/#label-in-name). People who use speech input say the visible label to activate a control; it works only when the name contains it.
- **Applies:** always; this rule is never n/a

## CON-015

Links and controls on the page that do the same thing are named the same.

- **Method:** judged, in these steps:
  1. Take the pairs the runner recorded for CON-003 in measured.json under values.sameTargetDifferentName (links with the same destination and different names). Add buttons and icons that perform the same action in more than one place, such as two search boxes or two 'save' controls.
  2. For each group, compare the names. Names that differ only in case, spaces or punctuation count as the same. A name that adds detail to the same words counts as the same ('Download' and 'Download report').
  3. Pass when every group uses the same name. Fail when a group uses different words for the same function ('Remove' and 'Delete', a logo link named 'Acme' and a text link named 'Home' for the same page). A logo or image link that goes to the same place as a text link fails only when its name uses different words from that link.
- **Evidence:** selector or screenshot pointer. The selectors and URL of the controls in the inconsistent group, and the name each carries.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.2.4 Consistent Identification, Level AA](https://www.w3.org/TR/WCAG22/#consistent-identification). WCAG states this across a set of pages. A gate audits one page, so the rule checks within it; to cover a set, audit each page and compare the names the runner recorded.
- **Applies:** always; this rule is never n/a

## CON-016

Every input error message that the page can show, where the correct form of the input is known, says how to correct it.

- **Method:** judged, in these steps:
  1. Find the error messages the page can show for input: in the rendered page, and in the source where its validation messages are written (search for the strings shown next to invalid fields).
  2. For each message, decide whether the correct form of the input is known to the product (a format, a range, a length, a list of allowed values, a required field).
  3. A message passes when it says what to enter or how to fix it (for example 'Enter a date in the format 31 12 2026' when the field needs that format). It also passes when giving the correction would defeat the field's purpose, such as which part of a password was wrong.
  4. Pass when every message where the correction is known passes. Fail when one only says that something is wrong ('Invalid date', 'Error in field').
- **Evidence:** file or selector or screenshot pointer. For each failing message: the file and line where it is written, or its selector and URL, and the message text.
- **Severity:** major
- **Quality:** accessibility
- **Source:** [WCAG 2.2, Success Criterion 3.3.3 Error Suggestion, Level AA](https://www.w3.org/TR/WCAG22/#error-suggestion)
- **Applies:** always, except it is n/a when: The page has no input that the product checks, so it can show no input error message.

## CON-017

Every error message says what went wrong in plain words, without a bare error code, and says what the user can do next.

- **Method:** judged, in these steps:
  1. Find the error messages the page can show: input errors, failed saves and loads, missing pages, lost connections, permission problems. Look in the rendered page and in the source where the messages are written.
  2. For each, check three things. It names the actual problem ('We could not save your changes', not 'Something went wrong'). It uses words the audience in product.md would know, and any error code or technical term is accompanied by a plain explanation. For errors other than input errors (which CON-016 covers), it says what the user can do next: retry, change something, or who to contact.
  3. Pass when every message meets all three. Fail when one does not, naming which part it misses.
- **Evidence:** file or selector or screenshot pointer. For each failing message: the file and line where it is written, or its selector and URL, the message text, and which part it misses.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 9: Help users recognize, diagnose, and recover from errors](https://www.nngroup.com/articles/ten-usability-heuristics/). Nielsen states that error messages should be in plain language with no error codes, precisely indicate the problem and constructively suggest a solution. Examples of technical and blaming wording to avoid are in the GOV.UK Design System guidance on error messages (https://design-system.service.gov.uk/components/error-message/).
- **Applies:** always, except it is n/a when: The page can show no error message: it has no input, and loads or saves nothing that could fail.

## CON-018

No visible text shows an unfilled template placeholder, a raw programming value or placeholder copy.

- **Method:** measured, by the check `leaked-code-text`
- **Threshold:** No rendered text, and no alt, aria-label, placeholder or title attribute, contains the words undefined or NaN, '[object …]', a '{{ … }}' or '${…}' placeholder, or 'lorem ipsum'. Text inside code, pre, kbd, samp, textarea, script and style elements is ignored, since a page may show code on purpose.
- **Evidence:** measurement pointer. For each element: its selector, the page URL and the text found.
- **Severity:** major
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 2: Match between the system and the real world](https://www.nngroup.com/articles/ten-usability-heuristics/). Nielsen states that the design should speak the users' language. A raw value or unfilled placeholder is the plainest case of the system speaking its own; this narrow, measurable case is caliper's choice. A page that legitimately uses one of these words, such as a mathematics page about undefined values, needs an exception.
- **Applies:** always; this rule is never n/a

## CON-019

The page calls each object and each action by one term.

- **Method:** judged, in these steps:
  1. List the nouns and verbs that name the product's objects and actions in the page's headings, labels, buttons, links, messages and help text.
  2. Group the terms that refer to the same object or action (for example 'basket' and 'cart', 'sign in' and 'log in', 'project' and 'workspace' for the same thing).
  3. If voice.md has a word list, the preferred term there is the one to use; otherwise any one term will do.
  4. Pass when every group holds one term. Fail when a group holds two or more, naming the group and where each term appears. Controls that do the same thing are checked under CON-015, so count only running text, headings and messages here.
- **Evidence:** selector or screenshot or file pointer. For each group with more than one term: where each term appears, by selector and URL or by file and line.
- **Severity:** minor
- **Quality:** none
- **Source:** [Nielsen Norman Group, 10 Usability Heuristics for User Interface Design, Heuristic 4: Consistency and standards](https://www.nngroup.com/articles/ten-usability-heuristics/). Nielsen states that users should not have to wonder whether different words mean the same thing.
- **Applies:** always; this rule is never n/a

## CON-020

The page's copy follows every checkable instruction and word-list entry in voice.md.

- **Method:** judged, in these steps:
  1. Read voice.md in the design folder. List its checkable instructions: word-list entries (preferred terms and the terms to avoid in their place) and each do or don't that a reader can test against a string (for example 'buttons in sentence case', 'no exclamation marks in errors'). Traits that cannot be tested against a string, such as 'warm', are not checked; list them in 'inspected'.
  2. Read the page's visible text, its alt text and its error and empty-state messages in the source.
  3. Pass when no text breaks a checkable instruction. Fail when one does, naming the instruction from voice.md and the text that breaks it.
- **Evidence:** selector or file or screenshot pointer. For each breach: the text, by selector and URL or by file and line, and the voice.md line it breaks (as a file pointer).
- **Severity:** major
- **Quality:** none
- **Source:** [caliper, judged convention](https://www.nngroup.com/articles/tone-of-voice-dimensions/). No standard states this rule. The project's own voice.md sets the standard; the rule checks the copy against it. The linked article (Nielsen Norman Group, Kate Moran, 2016) describes tone of voice as a set of chosen dimensions and advises keeping the brand's personality consistent.
- **Applies:** always, except it is n/a when: The design folder has no voice.md, or it still starts with the caliper:unfilled marker.
