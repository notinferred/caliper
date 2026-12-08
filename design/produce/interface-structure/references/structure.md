# The Structure section

The Structure section of `caliper/design/interface.md`: the product-wide arrangement of parts that every task's path runs through.

## Format

```markdown
## Structure

- Invoices — task: send an invoice to a client
  - All invoices
  - New invoice (step inside: send an invoice)
  - Invoice detail
    - see also: Client detail
- Clients — task: keep client details up to date
  - All clients
  - Client detail
    - see also: Invoices for this client (assumed: people look for a client's invoices from the client)
- Help (place only)

### How people reach each part

- Main: Invoices, Clients, in this order, wherever the main list is offered.
- Also: search reaches every part that is not a step inside a task.
- Help: the last item of the main list, everywhere, including inside tasks.
- New invoice is a step inside "send an invoice": reached from Invoices and Client detail; people return to Invoices when the task ends or they leave it.
```

The example is a screen product; the reference for each kind of interface says what the parts and the ways to reach them are there.

## What it must say, and why

- **Every part has exactly one home.** Two homes split what people learn about where things are, and the copies drift apart.
- **A cross-link has a basis**, a finding or "(assumed)". A cross-link without one is a second home in disguise.
- **Every task in `tasks.md` has a starting point people can find** without already knowing where it is. A task with no findable start is achievable only for people who have been shown it.
- **Groups follow what people come to do**, never a department, team, system or code name. People look for what they want to do, not for how the organisation or the software is divided.
- **Working names are marked as such**, and come from people's own words. The final words are `wording`'s; marking them keeps a guess from passing as a decision.
- **More than one way to reach a part that people go looking for**, such as a list and a search, a menu and a typed shortcut, or a phone menu and "say what you need". People who miss one route can use another. WCAG 2.2 requires this for web pages (2.4.5 Multiple Ways); the reason holds for any interface. Steps inside a task are exempt, as WCAG exempts steps in a process.
- **The same order every time** a set of routes is repeated, and **help in the same place**. People learn where things are once and rely on it. WCAG 2.2 requires both for web pages (3.2.3 Consistent Navigation, 3.2.6 Consistent Help); for a phone menu or a command's help listing the reason is the same.
- **Steps inside a task are marked, with where the task starts and where people return to when it ends or they leave it.** The structure owns where a task sits and how people get to and from it; what happens inside it, including any way back or out at each step, is decided in the task's interaction.
- **No set number of items per group or levels of depth.** No standard states one; decide from the content and the tasks, and record the choice in `decisions.md`. For a spoken menu, where people must hold the options in mind, say why the number of options at each level suits the people concerned.

## Sources

WCAG 2.2 success criteria 2.4.5 Multiple Ways, 3.2.3 Consistent Navigation and 3.2.6 Consistent Help: opened on 7 December 2026 at https://www.w3.org/TR/WCAG22/ (each criterion's title, level and opening sentence); each is stated for web pages, so applying its reason to other interfaces is this library's reasoning). ISO/TR 25060 (2022 draft), 3.2.3: an interaction sequence is exchange "to complete an intended task or to navigate through the interactive system" (preview, OPENED). ISO 9241-112:2017, 3.14: a group is "semantically related and perceptually distinct" (preview, OPENED); this section owns which parts are related, and `presentation-and-operation` how the group is perceived. ISO 9241-110:2020, 5.4.2 "Recommendations related to discovery" (heading only). The format, the one-home rule and the working-name mark are this library's own.
