# Message patterns

How to write each kind of interface string. `voice.md` wins wherever it says something different; these patterns fill the gaps it leaves. Each pattern gives its reason, so it can be bent when the reason does not hold. Where a pattern meets a rule of the Content benchmark, the rule id is given; the rest is caliper's writing guidance, not a standard.

## Labels (form fields)

- Name the thing the field asks for, as the user would call it: "Email address", not "Login identifier". The label is what people scan for and what speech-input users say aloud.
- Put format and constraints in helper text next to the label, not in the placeholder, which disappears as soon as someone types.
- Two fields in one form never share a label unless something on screen tells them apart (CON-013).

## Buttons

- Say the action and, when it helps, its object: "Save changes", "Delete project", "Send invoice". A button is a promise of what happens next; "Submit", "OK" and "Yes" make people reread the screen to find out.
- Use the same verb for the same action everywhere on the screen and across the product ("Remove" or "Delete", not both) (CON-015, CON-019).
- If the button has an `aria-label`, it must contain the visible words (CON-014).

## Links

- Make the link text say where it goes or what it does: "Read the refund policy", not "click here". Many screen-reader users move from link to link and hear the text without its sentence (CON-005).
- Two links to different places never share the same text; two links to the same place share the same text (CON-015).

## Instructions and helper text

- Refer to controls by their visible text, not only by their shape, colour or position: "Select Next", not "press the arrow on the right" (CON-012).
- Say what to do before why, and give the format by example: "For example, 31 12 1990".

## Error messages

Write each one in three parts, in this order, in as few words as do the job:

1. **What went wrong**, specifically: "We could not save your changes", "The card number is too short".
2. **Why**, only when it helps the fix and is known: "because you are offline".
3. **What to do next**: "Check your connection and try again", "Enter the 16 digits on the front of your card".

- Write the fix as an instruction when the correct input is known (CON-016). Read the validation code for the actual rule; never guess a length, format or range.
- No bare codes or technical terms. If support needs a code, put it after the plain message: "Something on our side failed. Try again in a few minutes. If it keeps happening, contact support and quote error 4012." (CON-017)
- Do not blame or scold: avoid "you forgot", "illegal", "invalid", "forbidden". Describe the input, not the person. Do not apologise in place of helping.
- Put the message next to the thing it is about, and keep the user's input so they can correct it rather than retype it.

## Empty states

Say three things: what will appear here, why it is empty now, and the action that fills it, as a button or link when there is one. "No invoices yet. Invoices you send appear here. Create invoice." Distinguish the first-use empty state from an empty search or filter result ("No invoices match 'Smith'. Clear the filter."), since the fix differs.

## Confirmations (before an action)

- Ask only before actions that are destructive, costly or hard to undo; asking for everything teaches people to click through.
- The title names the action and its object as a question: "Delete project 'Atlas'?"
- The body states the consequence plainly, including what cannot be undone: "This deletes its 14 files for everyone. You cannot undo this." Use the real numbers from the data, never invented ones.
- The confirming button repeats the action ("Delete project"); the other says what it does ("Keep project" or "Cancel").

## Success messages (after an action)

- Say what happened, in the past tense, with the object: "Invoice sent to Sam Lee". Add the next step only if there is a likely one ("View invoice").
- If the action can be undone, offer the undo in the message.

## Headings

- Name the topic of the section in a few words a reader would search for (CON-013). A heading that only says "Overview" or "Details" helps nobody choose where to look.

## Alt text

- Informative image: say what the reader needs from it, not what it looks like in general. For a chart, the finding: "Sales rose each quarter, from 10 to 40 units".
- Image that is a link or button: name the destination or action, not the picture: "Home", not "Company logo".
- Image of text: repeat the text.
- Decoration, or a picture whose content the text beside it already gives: an empty alt (`alt=""`), so screen readers skip it (CON-001, CON-002).
- Never "image of", a file name, or a placeholder such as "photo".

## Terminology

- One term for one thing across the screen (CON-019). When the screen uses two, pick the one in `voice.md`'s word list; if the list has neither, pick the one users use (from research or support tickets if available), and propose adding it to the word list.
- Use the words of the product's audience as `product.md` describes them, not internal names, code names or database fields.
