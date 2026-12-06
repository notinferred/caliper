# Flow format and checks

One file per task: `<design folder>/structure/flows/<task>.md`, where `<task>` is the task in lowercase words joined by hyphens, such as `send-an-invoice.md`.

## Format

```markdown
# Send an invoice to a client

Intent read: product.md 3f2a9c1 (2026-11-30), principles.md 8b04d2e (2026-11-30), voice.md missing

- Who: a freelancer who has finished a piece of work
- Done when: the client has been sent the invoice and it shows as Sent

## Entry points

- E1 Invoices page, New invoice button. Needs: a signed-in account.
- E2 Client detail page, New invoice for this client. Needs: the client exists.

## Steps

| Step | Screen or action | The person | Shown from earlier steps | Back | Out |
|---|---|---|---|---|---|
| S1 | Choose client | picks a client, or adds one (D1) | — | to the entry point | Cancel: nothing saved |
| S2 | Add items | enters items and amounts | client name | S1, items kept | Cancel: asks to keep a draft |
| S3 | Review and send | checks and sends | client, items, total | S2, all kept | Cancel: draft kept |

## Decisions

- D1 at S1: the client exists → S2; the client is new → add client form → S2.

## Errors

| At | What can go wrong | The person is told | Recovery |
|---|---|---|---|
| S2 | an amount is not a number | which item, and the expected form | corrects it in place; S2 |
| S3 | sending fails | that it was not sent, and the draft is kept | Try again, or leave and find it under Drafts |

## End

- The invoice page with status Sent; next: back to Invoices, or New invoice.

## Diagram

(optional) a Mermaid flowchart of the same steps, for people who read a picture faster.

## Open questions

- Should leaving at S2 keep a draft without asking? (assumption)
```

The table is the source; a diagram, if added, is drawn from it and must agree with it.

## Checks

| Check | Reason |
|---|---|
| The task is something a person does, with a stated end state | A flow without an end state cannot be checked for being finished |
| Every entry point is a page in the map or a named outside source, and says what the person must already have | People arrive from more than one place, and a step that assumes the wrong starting point breaks for some of them |
| Every step after the first has a way back, and every step has a way out that says what happens to what was entered (audit rule STR-015) | Without them a mistake can only be undone by abandoning the task |
| Every decision lists all its branches, and each branch leads to a step, an end or an exit | A branch that leads nowhere is a dead end in the built product |
| Every error the product can detect has a message and a recovery that leads back to a step or to an exit | An error with no way on is a dead end |
| A step that acts on earlier choices, such as a review or payment, shows them | People should not have to remember information from one part of the interface to another (Nielsen's heuristic 6, recognition rather than recall) |
| Pages that are steps in the task are marked `process:` in the map | Multiple ways (STR-010) does not apply to them, and the audit needs to know which they are |

No check sets a number of steps: no standard states one. Fewer steps is not the aim; a step that does not serve the task should go.
