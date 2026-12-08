# A task's interaction

The `### Interaction` sub-section of one task's section in `caliper/design/interface.md`. Each `## Task:` section holds, in this order, `### Interaction` (this skill), `### Words` (`wording`) and `### Presentation and operation` (`presentation-and-operation`), as the template sets out. The task's section links to its entry in `tasks.md` rather than copying who does it and what counts as done, so each fact has one source.

## Format

```markdown
## Task: Send an invoice to a client

Requirements: [tasks.md, Send an invoice to a client](tasks.md#task-send-an-invoice-to-a-client)

### Interaction

Entry points
- E1 Invoices, New invoice. Needs: a signed-in account.
- E2 Client detail, New invoice for this client. Needs: the client exists.

Steps
| Step | The person | The system | Carried forward | Back | Out |
|---|---|---|---|---|---|
| S1 | picks a client, or adds one (D1) | offers recent clients first | — | to the entry point | nothing saved |
| S2 | enters items and amounts | totals as they go | client | S1, items kept | asks to keep a draft |
| S3 | checks and sends | warns that sending cannot be undone | client, items, total | S2, all kept | draft kept |

Decisions
- D1 at S1: client exists → S2; new client → add client → S2.

States
| Operation | Waiting | Done | Nothing found | Partly done | Failed | Unavailable |
|---|---|---|---|---|---|---|
| Send | shows it is sending; cannot send twice | S3 → End | — | — | not sent, draft kept, try again | Send unavailable until an item exists; says so |

Mistakes and recovery
| At | Mistake or failure | Detected | Must convey | Recovery |
|---|---|---|---|---|
| S2 | an amount is not a number | on Send | which item, the expected form | corrects it in place; S2 |
| S3 | connection lost | on Send | that it was not sent, and the draft is kept | try again, or find it under Drafts |

After events
- After an item is deleted: the next item, or the list's heading if none remain.

End
- The invoice shows as Sent; next: Invoices, or New invoice.

Open questions
- Should leaving at S2 keep a draft without asking? (assumed)
```

A diagram may be added if it is drawn from the tables and agrees with them; the tables are the source.

## What it must say, and why

- **The task and its end come from `tasks.md`, by link.** An interaction without a stated end cannot be checked for being finished, and the requirement, not the design, says what done is.
- **Every entry point, with what the person must already have.** People arrive from more than one place, and a step that assumes the wrong start breaks for some of them.
- **What is carried forward is shown again, not left to memory.** A step that acts on earlier choices, such as a review or payment, shows them, because people should not have to remember information from one step to the next.
- **What the system does for the person, and why.** Defaults and information already given save effort; ISO 9241-110 lists "defaults supporting the task" under suitability for the user's tasks. WCAG 2.2 3.3.7 Redundant Entry asks that information already given be offered again rather than re-entered, unless re-entry is needed for security.
- **Every decision lists all its branches, each leading to a step, an end or an exit.** A branch that leads nowhere is a dead end in the built product.
- **Every operation people wait on has its states, each distinguishable from the others.** People who see or hear nothing happen act again or leave; an empty result shown on failure tells people they have nothing when they do. ISO 9241-110 lists "clear indication of processing status" under self-descriptiveness.
- **An unavailable action says what makes it available.** A control that cannot be used, with no reason, leaves people stuck; this is the library's own convention, not a standard's.
- **Every time limit can be turned off, adjusted or extended**, or the reason it cannot is stated. People who need more time are otherwise thrown out mid-task. WCAG 2.2 2.2.1 Timing Adjustable.
- **For each likely mistake: avoidance, detection, what must be conveyed, and recovery that keeps what was entered.** Achievable asks that people still reach the result they intended after a mistake; a recovery that clears their work fails it. ISO 9241-110 groups this as use error avoidance, tolerance and recovery.
- **When input is checked.** By default, when the person finishes and submits, not while they type and not as they leave a field: checking while typing reports errors before people have finished, which the GOV.UK Design System's validation pattern warns causes problems, especially for people who type slowly (a public-sector design system's guidance, not a standard). Depart from it only for a stated reason. WCAG 2.2 3.3.1 Error Identification requires only that a detected error be identified and described in text.
- **Before an action that cannot be undone, the person knows; otherwise they can undo.** For actions with legal or financial effect, or that change or delete stored data, offer review, a check with a chance to correct, or reversal (WCAG 2.2 3.3.4 Error Prevention states this for web pages). Asking for confirmation of everything teaches people to confirm without reading, so confirm only where undo is impossible or costly.
- **The way back and the way out at every step, and what happens to what was entered.** Without them a mistake can only be undone by abandoning the task; Clear asks that people can pause, change course or undo.
- **Where the person continues after each event.** When something opens, closes, is deleted or fails, the interaction decides where attention and input go next; if left to chance, people lose their place. Nothing moves the person on its own or merely because they arrived somewhere: WCAG 2.2 3.2.1 On Focus treats an unexpected change of context as a failure.
- **No set number of steps.** No standard states one. A step that does not serve the task should go; fewer steps is not the aim in itself.

## Sources

ISO 9241-110:2020, 3.11: user-system interaction is "exchange of information between a user and an interactive system via the user interface to complete the intended task"; 4.1, the interaction principles, and Table 1's categories "defaults supporting the task", "clear indication of processing status", "interruption by the user", "use error avoidance", "use error tolerance" and "use error recovery" (preview, OPENED). ISO 9241-112:2017, 3.8: state is "status of an object ... related to the currently permitted interactions" (preview, OPENED). WCAG 2.2 success criteria 2.2.1, 3.2.1, 3.3.1, 3.3.4 and 3.3.7: opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (each criterion's title, level and opening sentence); stated for web content, so applying their reasons elsewhere is this library's reasoning). GOV.UK Design System, validation pattern (https://design-system.service.gov.uk/patterns/validation/): not reopened; carried over from the skill this one replaced. The format is this library's own.
