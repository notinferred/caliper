# Map format and checks

The file `caliper/design/map.md`. Plain Markdown, so people can read and edit it and git keeps its history.

## Format

```markdown
# Site map


## Map

- Invoices (global) — task: send an invoice to a client
  - All invoices
  - New invoice (process: create invoice, steps 1 to 3)
  - Invoice detail
    - see also: Client detail
- Clients (global) — task: keep client details up to date
  - All clients
  - Client detail
    - see also: Invoices for this client (assumption: people look for a client's invoices from the client)
- Help (utility)
- Account (utility)

## Navigation model

- Global: Invoices, Clients. Shown on every page except process steps, in this order.
- Local: within a section, its pages as tabs.
- Utility: Help, Account, search. Top right, after the global navigation, on every page.
- Ways to reach a page: global navigation and search for every page; related links where listed under "see also".
- Help: a Help link, last item of the utility navigation, on every page including process steps.
- Process steps: New invoice steps 1 to 3 show only a way back, a way out (Cancel) and Help.

## Open questions

- Do people look for a client's invoices from the client or from Invoices? (assumption; a tree test would settle it)
```

- One line per item, indented under its home. `(global)`, `(local)` or `(utility)` says which navigation shows it.
- `task:` names the key task from the product brief that the group serves.
- `see also:` marks a cross-link, not a second home. Add its basis: a finding link, or `(assumption)`.
- `process:` marks a page that is a step in a task; its flow lives in `flows/`.

## Checks

Each check, its reason, and the audit rule it prepares for where there is one.

| Check | Reason |
|---|---|
| Every item in the content list appears exactly once as a home | Two homes split what people learn about where things are, and the copies drift apart |
| Every key task in the product brief starts from a page reachable from the global navigation | A task with no starting point in the navigation can be found only by people who already know where it is |
| No group is named after a department, team, system or code name  | People look for what they want to do, not for how the organisation is divided |
| Every name without a basis in research or the user's content is marked `(assumption)` | So later work, and a findability test, can tell a known name from a guess |
| Every page that is not a step in a process can be reached two different ways, such as navigation and search  | WCAG 2.2 Success Criterion 2.4.5 requires it at level AA |
| The global navigation has one order, used on every page that shows it  | WCAG 2.2 Success Criterion 3.2.3 requires the same relative order |
| Help, if offered, has one fixed place in the order of every page  | WCAG 2.2 Success Criterion 3.2.6 requires the same relative order |
| Every cross-link has a basis | A cross-link without one is a second home in disguise |

No rule here sets a number of items per menu or levels of depth: no standard states one, so decide depth from the content and the tasks, and record the choice in `decisions.md`.
