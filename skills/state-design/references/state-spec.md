# State spec

The format for `<design folder>/interaction/states/<screen-or-component>.md`, and the checks it must pass. Each check names the Interaction rule (`references/benchmarks/ACT.md`) it anticipates, so a screen built to the spec passes that rule when audited.

## Format

```markdown
# <Screen or component>: states

Intent read: product.md <hash> (<date>), principles.md <hash> (<date>), voice.md missing
Task: <what the person is doing here>

## <Operation, such as "Load orders" or "Save address">

| State | Trigger | What the person sees | What they can do |
|---|---|---|---|
| Waiting | Request sent | … | … |
| Success | … | … | … |
| Empty | … | … | … |
| Partial | … | … | … |
| Failure | … | … | … |

Not applicable: <state>, because <reason>.
Recovery after failure: <what stays on screen; what input is kept; retry or next step>.
Announced without focus: <which states, and the container that carries them>.

## Disabled controls

| Control | Disabled when | How the person learns how to enable it |
|---|---|---|

## Open questions
```

Terms: **waiting** is the time between starting an operation and its result; **partial** is a result where some items loaded or saved and others did not; **empty** is a successful result with nothing in it.

## Checks

| Check | Why | Rule |
|---|---|---|
| Every operation that waits has a waiting state, visible from start to end, and the triggering control shows that it is busy or cannot be pressed twice | People who see nothing happen press again or leave | ACT-030 |
| Success, empty and failure look different from one another and from waiting | An empty list shown on failure tells people they have no data when they do | ACT-030 |
| Every failure says what failed next to where it happened, keeps what the person entered, and offers a retry or a next step | A failure that clears the form makes people retype everything, and some give up | ACT-031 |
| Every state change that reports a result, waiting or an error without moving focus is written into a container that has a status, alert or log role, or an aria-live attribute, before the message appears | Screen reader users otherwise never learn that the save finished or failed | ACT-025 |
| Every time-out or expiry is listed with how it can be turned off, adjusted or extended | People who need more time are thrown out mid-task | ACT-026 |
| A destructive action's states include its confirmation or its undo | A mistaken delete with no way back loses work | ACT-032 |
| Every disabled control says, nearby, what makes it available | A greyed-out button with no reason leaves people stuck; this is a caliper convention, not a standard | — |
| No state moves focus, opens a window or navigates unless the person caused it and expects it | Unexpected moves disorient keyboard and screen reader users | ACT-005, ACT-024 |
