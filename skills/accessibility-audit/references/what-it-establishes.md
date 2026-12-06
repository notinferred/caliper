# What an accessibility audit of one page establishes

Every accessibility-audit report ends with these points, in plain words. They exist because a SHIP verdict is easily read as "this site is accessible", which one audit cannot show.

## What it does establish

- For the one page audited, in the state it was loaded in and at the widths used, every rule tagged accessibility in caliper's catalogs is in the state reported: measured rules by script, judged rules by the model with evidence.
- Those rules are WCAG 2.2 A and AA success criteria, plus a few best-practice rules that no WCAG criterion requires (STR-003 heading outline, STR-006 one main landmark, STR-007 navigation landmarks). The best-practice rules are minor, so they are reported but never change the verdict.
- A `fail` is a verified problem with a pointer to where it is. A `SHIP` means no veto or major accessibility rule failed or stayed unknown on that page.

## What it does not establish

- **It is not a WCAG conformance claim.** WCAG 2.2 defines conformance only for full web pages, and when a page is one step of a process, every page in the process must conform (Conformance requirements 5.2.2 Full pages and 5.2.3 Complete processes, https://www.w3.org/TR/WCAG22/#conformance). One audit of one page says nothing about the rest of the site or the rest of a process.
- **Not every criterion is tested.** List the WCAG 2.2 A and AA criteria that no caliper rule cites (from `scripts/wcag-coverage.mjs`), and the rules that stayed unknown or n/a. Those parts of WCAG were not checked.
- **Only the states reached were checked.** Content that appears after an action the audit did not take (an error message, a modal, a later step) was not seen unless a rule's steps produced it.
- **Scripts find only some problems.** Automated checks decide what can be computed from the page; much of accessibility needs judgement, and the judged rules are one careful reading, not testing.
- **No one with a disability tested it.** No screen reader, voice control, switch or magnifier session took place, so problems that only show in real use with assistive technology may remain.

Suggest, where it fits the user's goal: auditing each page and each step of the key tasks in `product.md`, and testing with disabled people before claiming conformance.
