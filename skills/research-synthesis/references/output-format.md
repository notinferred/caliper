# Findings file format

A findings file is plain Markdown in `<design folder>/research/`, named `<YYYY-MM-DD>-<topic>.md` after the day it was synthesised. `product.md` links to findings by file and id, for example `[F3](research/2026-11-30-onboarding.md)`, so ids must never change once the file is written. A later synthesis of new material is a new file with its own ids.

## Layout

```markdown
# Findings: <topic>

- Material: <what it is, how it was gathered, when>, <N> sources (<codes, such as P1 to P6>)
- Synthesised: <YYYY-MM-DD> by research-synthesis
- Intent read: product.md <hash> (<date>), principles.md missing, voice.md missing

## F1: <one short statement of what was learned>

<How many sources support it, out of how many were read: "4 of 6 participants".>

- "<verbatim quote>" (P2, notes line 14)
- "<verbatim quote>" (T14)

Against: "<verbatim quote that contradicts it>" (P5, line 30). Write "none found" when there is none.

## Open questions

- <Something heard from one source, or inferred rather than read, that needs more research.>
```

## What a finding may say

- **What the material shows, at the strength it shows it.** Write "4 of 6 participants", not "most users"; the material is about the people studied, not the whole audience.
- **An observation or a stated need, separate from a design idea.** "Bookkeepers re-type client details for every invoice" is a finding; "add an address book" is a design idea and does not belong here.
- **Only what at least one quote shows.** A finding with no quote is not written. Two or more sources make a finding; one source goes under Open questions.

## What a quote must be

- Copied exactly from the source, character for character, including mistakes. Shorten only with `…` and never join words from different places into one quote.
- Followed by the source code and, where the source has them, the line, timestamp or ticket number.
- Free of personal details: names, email addresses, phone numbers and account numbers are replaced with `[name]`, `[email]` and so on, the only change allowed inside a quote.

## Sources

The GOV.UK Service Manual's guidance on analysing a research session (https://www.gov.uk/service-manual/user-research/analyse-a-research-session) asks note-takers to write exactly what they saw or heard, such as verbatim quotes, rather than what they think it means, and to write findings as short statements that summarise what was learned. The counts, ids and the one-source rule are caliper's conventions, so that `intent-audit` can check every claim that cites a finding.
