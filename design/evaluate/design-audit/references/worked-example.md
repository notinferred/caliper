# Worked example: two invented cases

This file shows how the gate applies FACE (`${CLAUDE_PLUGIN_ROOT}/design/FRAMEWORK.md`) to two interfaces that are not web pages. Both cases are invented, and the example was worked by hand, not by running the gate. Like the framework, it is a **proposal** and has not been ratified.

## Case A: `tidyup`, a command-line tool that deletes old build files

**What the auditor has:** the README, which says only "a tool for developers"; a transcript of three commands; no product brief; no record of anyone else trying the tool.

```
$ tidyup --help
Usage: tidyup [--older-than DAYS] [--all]
  Removes build outputs older than DAYS (default 7). --all removes everything.
$ tidyup --all
$                                  # transcript line 4: returns at once, prints nothing
$ tidyup
Traceback (most recent call last): ... KeyError: 'root'   # line 6: no config file present
```

| Principle | Conclusion | Evidence | Reasoning |
|---|---|---|---|
| Fit | Does not hold (fixable) | No brief; the README says only "a tool for developers"; searched the README, the repository root and `design/` | Nothing says whether the tool runs by hand or unattended in automated builds. That is the question the missing confirmation depends on, so the design cannot be checked against its context. |
| Achievable | Does not hold (**blocking**) | Transcript line 4 | `--all` also deletes the current build, with no confirmation and no way back. A person who mistypes or misreads the flag loses work. The task "clear old files, keep current ones" can turn into its opposite. |
| Clear | Does not hold (fixable) | Transcript lines 4 and 6 | The help is clear. But line 4 does not say what was removed, and line 6 does not tell the person that a config file is missing or how to create one. The same silent deletion also fails "what will happen". |
| Evidenced | Does not hold (fixable) | No record of a trial by anyone but the author | The tool deletes files, so the stakes are high enough that some trial is needed. Watching one colleague use it on a real project would count, if its limits were stated. |

**Verdict: BLOCK.** Achievable fails in a blocking way, because a mistake loses work.

## Case B: a printed application form for a residents' parking permit

**What the auditor has:** a product brief to which the project has added a "Context of use" section (the template has no such section, and where this record belongs is not yet defined); it names residents, many of them over 70, some with low vision, filling the form in at home; its task is "apply and be accepted first time". Also a phone photo of the two A4 pages, and the counter staff's summary of why forms are sent back.

| Principle | Conclusion | Evidence | Reasoning |
|---|---|---|---|
| Fit | Holds | Brief, "Context of use" section | Users, task, place and range of abilities are recorded and say where they came from (counter staff). That is enough to judge the questions below. |
| Achievable | Does not hold (fixable) | Photo, page 2, "Section C: complete if applicable"; the staff summary names section C as the most common reason forms are sent back | Nothing on the form says when section C applies, so people cannot complete it correctly the first time. They can still succeed after a form is sent back, so this is not blocking. |
| Clear | Cannot decide | Photo, page 1, footnotes in small grey type | Labels and sections can be followed, and the form says how to correct an entry (cross it out and initial it). But the printed size and contrast of the footnotes cannot be measured from a phone photo. For readers with low vision this is the part that matters, so the principle cannot be decided. A printed copy is needed. |
| Evidenced | Does not hold (fixable) | The staff summary exists; the form is unchanged since it was written | Real use was observed, but what it found was not acted on or recorded as accepted. |

**Verdict: FIX.** Two principles do not hold and neither failure blocks. Clear is listed as undecided and needs a printed copy.

## What working the cases changed in the framework

- **Fit was hard to decide** until the framework said how much understanding is enough: enough to settle the questions the design depends on. That sentence was added.
- **The same defect fell under two principles**: the silent `--all` fails both Achievable and Clear. The framework now says to report it under both, which is safe because the verdict does not count failures.
- **One part of Clear could not be decided while the rest held.** The framework now says how to judge a principle as a whole: it does not hold if any part fails, and it cannot be decided if any part that matters remains unjudged.
- **The wording worked on paper without change.** For a form, "undo" means correcting an entry and "where they are" means which section comes next.
