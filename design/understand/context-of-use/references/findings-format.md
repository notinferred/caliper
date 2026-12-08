# Findings file format

A findings file is plain Markdown in `caliper/design/research/`, named `<YYYY-MM-DD>-<topic>.md` after the day it was made. The context of use links to findings by file and id, for example `[F3](research/2026-11-30-onboarding.md)`, so ids never change once the file is written. A later synthesis of new material is a new file with its own ids.

## Layout

```markdown
# Findings: <topic>

- Material: <what it is, how it was gathered, when>, <N> sources (<codes, such as P1 to P6>)
- Synthesised: <YYYY-MM-DD> by context-of-use

## F1: <one short statement of what was learned>

<How many sources support it, out of how many were read: "4 of 6 participants".>

- "<verbatim quote>" (P2, notes line 14)
- "<verbatim quote>" (T14)

Against: "<verbatim quote that contradicts it>" (P5, line 30). Write "none found" when there is none.

## Open questions

- <Something heard from one source, or inferred rather than read, that needs more research.>
```

## What a finding may say, and why

- **What the material shows, at the strength it shows it.** "4 of 6 participants", not "most users": the material is about the people studied, not the whole audience, and the context of use must not claim more than its evidence.
- **An observation or a stated need, kept apart from a design idea.** "Bookkeepers re-type client details for every invoice" is a finding; "add an address book" is a design idea and does not belong here, because a need written as a solution closes off the other ways of meeting it.
- **Only what at least one quote shows.** A finding with no quote is not written. Two or more sources make a finding and one source goes under open questions; this threshold is the library's own convention, chosen so that one remark does not become a fact the design is built on.
- **Contradicting evidence, under the finding it contradicts.** Leaving it out would make the finding look stronger than it is.

## What a quote must be, and why

- **Copied exactly**, character for character, including mistakes, shortened only with `…` and never joined from different places. Anyone must be able to find it in the source; a quote that cannot be found is not evidence.
- **Followed by its source code** and, where the source has them, the line, timestamp or ticket number, so it can be found quickly.
- **Free of personal details.** Names, email addresses, phone numbers and account numbers become `[name]`, `[email]` and so on, the only change allowed inside a quote, because the file is kept in the project and read by whoever works on it.

## Sources

The GOV.UK Service Manual's guidance on analysing a research session (https://www.gov.uk/service-manual/user-research/analyse-a-research-session) asks note-takers to write exactly what they saw or heard, such as verbatim quotes, rather than what they think it means, and to write findings as short statements of what was learned (cited by the skill this one replaced; not reopened for this file). ISO 25065:2019, 3.1.9 defines a user need as a "prerequisite identified as necessary for a user ... to achieve an intended outcome" that "is independent of any proposed solution" (preview, OPENED), which is why a finding is kept apart from a design idea. The counts, ids and the one-source rule are this library's conventions.
