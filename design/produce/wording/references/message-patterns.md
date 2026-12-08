# Message patterns

How to write each kind of string people act on, and why. `guidance.md`'s voice and tone wins where it says something different; these patterns fill the gaps it leaves. Each gives its reason, so it can be bent when the reason does not hold. They are this library's writing guidance, not a standard, except where a source is named.

## Where the words are recorded

- **Vocabulary**, a product-wide section of `interface.md`: each term the product uses for its own objects and actions, with the terms to avoid in its place. One term for one thing, because people who meet two names for one thing assume two things.
- **Each task's words**, in the `### Words` sub-section of that task's `## Task:` section, as the template sets out. Each string is keyed to where it appears in the design: the step id if the task's interaction has been written, otherwise the element or point it belongs to. Where the product has code or files that hold the words, say where each lives, so Engineering can apply it; a product with none, such as a printed form, says only where it appears.

```markdown
## Vocabulary

| Use | Not | Why |
|---|---|---|
| client | customer, account | bookkeepers' own word (F2) |

## Task: Send an invoice to a client

### Words

| Where in the design | Kind | Words | In the project |
|---|---|---|---|
| S3, the send action | action | Send invoice | `strings/en.json`, `invoice.send` |
| S3, before sending | confirmation | Send this invoice to Sam Lee? You cannot unsend it. | same, `invoice.confirm` |
```

## Names of parts and labels

- **Name the thing as the people concerned call it**: "Email address", not "Login identifier". The label is what people scan or listen for, and what speech-input users say aloud. Take the words from the context of use or findings; mark a guess "(assumed)".
- **Put format and constraints next to the label, not inside the field.** A placeholder that disappears once typing starts leaves people to remember it.
- **Two inputs in one place never share a label** unless something else tells them apart.

## Actions

- **Say the action and, when it helps, its object**: "Save changes", "Delete project", "Send invoice"; for a command, a verb that says what it does (`prune`, not `run`). An action is a promise of what happens next; "Submit", "OK" and "Yes" make people reread to find out.
- **The same verb for the same action everywhere** ("Remove" or "Delete", not both).

## Prompts and spoken options

- **Say the option before the key or phrase that chooses it** ("To change a booking, press 2"), so people know whether to listen for the key. Keep the options to what the caller can hold in mind, and say how to hear them again.
- **Ask one thing at a time** and say what form of answer is expected.

## Instructions

- **Refer to controls by their words, not only by shape, colour or position**: "Select Next", not "press the arrow on the right", because not everyone sees the shape or the position.
- **Say what to do before why, and give the format by example**: "For example, 31 12 1990".

## Error messages

Three parts, in this order, in as few words as do the job:

1. **What went wrong**, specifically: "We could not save your changes", "The card number is too short".
2. **Why**, only when it helps the fix and is known: "because you are offline".
3. **What to do next**: "Check your connection and try again", "Enter the 16 digits on the front of your card".

- **Write the fix as an instruction when the right input is known.** Read the rule behind the check; never guess a length, format or range.
- **No bare codes or technical terms.** If support needs a code, put it after the plain message: "Something on our side failed. Try again in a few minutes. If it keeps happening, contact support and quote error 4012."
- **Describe the input, not the person**: avoid "you forgot", "illegal", "invalid", "forbidden". Do not apologise in place of helping. People who feel blamed hesitate to try again.

WCAG 2.2 3.3.1 Error Identification requires that a detected error be identified and "described to the user in text" (stated for web content).

## Empty results

Say three things: what will appear here, why it is empty now, and the action that fills it. "No invoices yet. Invoices you send appear here. Create invoice." Distinguish a first use from an empty search ("No invoices match 'Smith'. Clear the filter."), since the fix differs.

## Confirmations, before an action

- **Ask only before actions that are destructive, costly or hard to undo**; asking for everything teaches people to confirm without reading. Whether to ask is decided in the task's interaction.
- **Name the action and its object**: "Delete project 'Atlas'?"
- **State the consequence plainly, including what cannot be undone**, with real numbers from the data, never invented ones: "This deletes its 14 files for everyone. You cannot undo this."
- **The confirming action repeats the verb** ("Delete project"); the other says what it does ("Keep project").

## Success messages, after an action

- **Say what happened, in the past tense, with the object**: "Invoice sent to Sam Lee". Add the next step only if there is a likely one.
- **Where the interaction offers an undo, word it with the message** ("Undo"), next to what it undoes. Whether to offer one is the interaction's decision.

## Headings and section names

Name the topic in the few words a person would look for. "Overview" or "Details" helps nobody choose where to look.

## Text alternatives

For images and sounds that people act on, or that tell them what they can do:

- **An image that acts as a control: name the destination or action** ("Home", not "Company logo").
- **An image or sound that shows a state people act on: say the state** ("Overdue", "Unsaved changes").
- **Decoration, or content the nearby words already give: no alternative**, so assistive technology skips it.
- **Never "image of", a file name or a placeholder.**

A text alternative for an image people read to learn something, such as a chart or an illustration, is explanatory content and Writing's (border B4). How any alternative is attached is the code's, and Engineering's to apply.

## Sources

ISO 9241-112:2017: 6.4 Interpretability, 6.4.3 "ensuring unambiguous meaning", 6.4.5 "textual coherence", 6.5.2 "conciseness of content" (heading only); its introduction lists "Users do not understand information due to unknown conventions used in the information" (preview, OPENED). WCAG 2.2 success criterion 3.3.1: opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (each criterion's title, level and opening sentence). The patterns themselves were carried over from the skill this one replaced and are this library's writing guidance.
