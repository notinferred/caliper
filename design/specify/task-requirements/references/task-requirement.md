# What a task requirement says

One entry per task in `caliper/design/tasks.md`. Each field below is there because the principle Achievable asks for it: people in the context of use can complete every task the interface exists for, completely and correctly, with no more steps, input or information than the task needs, and can still reach the result they intended after a mistake (`design/FRAMEWORK.md`). A field left vague cannot be judged, so the gate would have to say "cannot decide".

## Shape

```markdown
## Task: <the task, as a person would say it>

- **Who:** <the group, or groups, from the context of use> (observed) [link] or (assumed)
- **Done when:** <the end state the person can tell they have reached> (observed) [link] or (assumed)
- **Needs:** <what the person must provide or know, and nothing else> (observed) [link] or (assumed)
- **Conditions:** <equipment, environment, interruptions and range of abilities it must work under> (observed) [link] or (assumed)
- **After a mistake:** <the likely mistakes, and what the person must still be able to reach after each; any step that cannot be undone by its nature> (observed) [link] or (assumed)
- **Acceptance target** (optional): <a measurable level for effectiveness, efficiency or satisfaction, with who set it and why> [link to the brief or the context of use]

Where groups doing the same task differ in a field, give each group its own line under that field; it is still one task.
```

## What each field must say, and why

- **The task, as a person would say it** ("send an invoice to a client"), not a feature ("invoice module"). A feature name already assumes a design, and the requirement must leave the design open.
- **Who** names a group from the context of use, not "users", and every group that does the task. Different groups can need different things from the same task, and a requirement for no one in particular cannot be checked against anyone.
- **Done when** is an end state seen from the person's side, complete and correct: "the client has the invoice and the person knows it was sent", not "the send button works". Achievable is judged on completion, and a feature that exists is not a task that was done.
- **Needs** lists only what the task cannot be done without: the information the person must give, and what they must know or decide. Achievable asks for no more steps, input or information than the task needs, and that can only be judged against a stated need.
- **Conditions** come from the context of use: equipment, environment, interruptions and the range of abilities among the people concerned. A task that can be done only at a desk, with full sight and no interruption, is not achievable for people whose context says otherwise.
- **After a mistake** names the mistakes likely in these conditions (a wrong amount, a lost connection, a slip of the hand in gloves) and what the person must still be able to reach after each. It also names any step that cannot be undone by its nature, such as a payment made or a message sent, so that the produce phase makes sure people know before they act. Whether anything else can be undone is the design's choice, not the requirement's. A mistake that loses the person's work means the interface has failed, however good each step looks.
- **No interface in the requirement.** "Must be able to correct the amount before sending" is a requirement; "an edit button next to the amount" is a design. The exception is a constraint the context sets, such as "without looking at a screen", which is stated as a condition.
- **Acceptance target, only where something outside the design calls for a level.** A contract, a safety case or a service standard may require, for example, that people complete the task without help on their first attempt, or within a stated time. Write the level, who set it and why, linked to the brief or the context of use. Leave the field out otherwise: Achievable is judged as can or cannot, and a target nobody needs invites a number that has not been calibrated against people.
- **Each statement shows its basis**: (observed) with a link to what it was drawn from, such as a finding or a passage of the context of use, or (assumed). Later work treats this file as decided and must know which parts rest on evidence.

## Sources

Achievable restates ISO 9241-110:2020, 4.1 "Suitability for the user's tasks" and "Use error robustness" (headings and the clause read in preview; the definitions in clause 5 not read), and ISO 9241-11's effectiveness, "accuracy and completeness with which users achieve specified goals", and efficiency, "resources used in relation to the results achieved" (quoted through ISO 9241-210:2019, 3.3 and 3.4). The phase is ISO 9241-210, 7.3 "Specifying the user requirements", and ISO 9241-220, HCP.3.3 "Establish the user requirements"; only their headings were read, so nothing here is presented as their content. ISO 25065:2019 counts "use-related quality requirements (expressed in terms of effectiveness, efficiency and satisfaction)" that "can be used as criteria for system acceptance" among user requirements (preview, opened 7 December 2026, Introduction and clause 1, Scope); that is the source of the optional target, and keeping it optional is the owner's decision (D90). The fields, and the rule that a requirement names no interface, are this library's own, drawn from the principle.
