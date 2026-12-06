# Evidence

Every `fail` needs evidence: at least one pointer that lets a person go straight to the problem. A finding without valid evidence is rejected by `scripts/audit.mjs`, and the rule stays `unknown`. This keeps a finding checkable by someone who was not there.

## Pointer kinds

A pointer is a JSON object with a `kind` and the fields of that kind. Any pointer may also carry a `note`: one short sentence of detail. Each rule lists which kinds it accepts (`evidence.kinds` in its benchmark); a pointer of another kind is rejected.

| Kind | Fields | Example |
|---|---|---|
| `file` | `path` (relative to the project root), `line` (from 1); or, for a required file that does not exist, `path` and `"absent": true` with no line | `{ "kind": "file", "path": "src/Button.tsx", "line": 14 }`, `{ "kind": "file", "path": "design/product.md", "absent": true }` |
| `selector` | `selector` (CSS selector), `url` (the page it was found on) | `{ "kind": "selector", "selector": "header .promo", "url": "http://localhost:3000/" }` |
| `measurement` | `value`, `threshold`, and either `selector` + `url` or `path` + `line` | `{ "kind": "measurement", "value": "2.3:1", "threshold": "4.5:1", "selector": "#hint", "url": "http://localhost:3000/" }` |
| `screenshot` | `path` (an image file in the project), `region` (where: a description, or `{ "x", "y", "width", "height" }` in CSS pixels) | `{ "kind": "screenshot", "path": "design/audits/interface-audit/screenshots/home-1280.png", "region": "the orange banner across the top" }` |

## What the validator rejects

- A `fail` with no pointers.
- A pointer missing a required field, of an unknown kind, or of a kind the rule does not accept.
- A `url` that is not an absolute `http:`, `https:` or `file:` URL, on any pointer kind. A relative path or a bare file name cannot be opened by someone reading the audit later.
- A pointer field that holds an unexpanded shell variable, such as `$U` or `${PAGE}`. It means the findings file was written without the variable being filled in, so the pointer leads nowhere. Write the value itself.
- A `file` pointer whose file does not exist, or whose line is past the end of the file; an `absent` file pointer whose file does exist.
- A `screenshot` pointer whose image file does not exist.
- A judged `pass` on a veto or major rule without `inspected`: one sentence saying what was looked at (for example "Screenshot at 1280 px; the h1 is the largest and darkest element").
- An `n/a` on a rule with no `not_applicable_when` condition, or without a `reason`.
- A judged finding for a measured rule: measured rules take their state only from the measuring runner.

Selectors and URLs cannot be checked without the page, so write them exactly as found. Take screenshots with `scripts/measure/screenshot.mjs` and save them under the gate's audits folder, since the saved audit keeps pointing to them.

## Judged findings file

The model writes its judged findings to one JSON file and passes it to `scripts/audit.mjs --judged`:

```json
{
  "findings": [
    {
      "rule": "INF-003",
      "state": "fail",
      "evidence": [
        { "kind": "screenshot", "path": "design/audits/interface-audit/screenshots/home-1280.png", "region": "the orange sale banner across the top" },
        { "kind": "selector", "selector": "main h1", "url": "http://localhost:3000/" }
      ],
      "reason": "The sale banner is larger and brighter than the page heading."
    },
    { "rule": "INF-004", "state": "pass", "inspected": "Screenshot at 1280 px and the CSS for .card" }
  ]
}
```

Fields: `rule` and `state` always; `evidence` for a fail (and welcome for a pass); `inspected` for a pass; `reason` for a fail, an n/a or an unknown. Leave a rule out, or give it `unknown` with a reason, when it cannot be judged; never guess.
