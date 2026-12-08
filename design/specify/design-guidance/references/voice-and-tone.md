# Voice and tone

Voice is how the product sounds in every word people act on; tone is how that voice adjusts to the situation, such as an error compared with a confirmation. It applies to every kind of interface: the words on a screen, a spoken prompt, a command's messages, the labels of a printed form. A voice described only in adjectives ("friendly, clear, human") is read differently by every writer, so each trait is shown with real words.

## Voice traits: what each must say, and why

A few traits, each as "X, not Y": what the voice is, and the nearby thing it must not slide into. The "not" half is what makes a trait usable, since most writers already aim for the "X".

```markdown
- Plain, not technical.
  - Do: "This invoice is 5 days late."
  - Don't: "Invoice status: OVERDUE (D+5)."
```

- **Both examples are words a person would meet in this product**: a label, a prompt, a message. "Be friendly" is a description, not an example.
- **Examples come from the product's own words where possible**; the Don't is often a real string that prompted the guide.
- **The list stays short.** If two traits always produce the same edits, merge them.

## Tone by situation, and why

Start with errors, where tone matters most: the person is stuck and may be worried. Then the situations the product has: empty results, confirmations, destructive actions, first use, waiting. For each, one or two lines on how the voice shifts, with an example if the shift is not obvious. Tone matters to whether people dare to act: a message that blames or alarms them makes them hesitate or give up.

## What it does not cover, and why

- **The word list.** Preferred terms and the terms to avoid are the vocabulary in `interface.md`, written by `wording`, because naming the product's own objects is a decision about the words of the interface (D90's P3).
- **Help, guides, emails and notices people read but do not act on.** Those are Writing's (D41, D47); Writing may later share this voice or point to its own.
- **Brand flavour that changes nothing about whether people understand or act.** That is brand identity, outside the library (TAXONOMY.md, NONE).

## Sources

The Mailchimp Content Style Guide (https://styleguide.mailchimp.com/voice-and-tone/) separates a voice that stays the same from a tone that changes, and describes its voice by what it is and is not; the Nielsen Norman Group article on tone of voice (Kate Moran, 2016, https://www.nngroup.com/articles/tone-of-voice-dimensions/) suggests naming the tones to avoid (both cited by the skill this one replaced; not reopened for this file). Requiring a Do and a Don't for every trait is this library's convention.
