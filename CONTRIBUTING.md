# Contributing

How to add to caliper: rules, measuring checks, skills and eval cases. Read [ARCHITECTURE.md](ARCHITECTURE.md) first for why the library is shaped this way; this file is how.

## Setting up

```
npm install              # Playwright and axe-core, into ./node_modules
npm run tools:install    # headless Chromium, into ./.tools/browsers (about 200 MB, git-ignored)
npm run check            # everything below, then the tests
```

Nothing is installed globally. Node 20 or later; the repository is tested on Node 24.

## What `npm run check` enforces

`npm run check` (`scripts/check.mjs`) runs these, then `npm test`. It makes no model calls, and the GitHub workflow runs the same command.

| Check | Fails when |
|---|---|
| Benchmark catalogs | A rule lacks a field, has an unknown field, a malformed or duplicate id, a source URL that is not https, or is out of id order |
| Skill catalog | An entry lacks a field, or has a bad layer, phase, status or warrant; a duplicate id or name |
| Gates | A gate is malformed, selects nothing, or has no matching skill in the skill catalog (and the reverse) |
| Skill files | A skill breaks the contract in [references/skill-contract.md](references/skill-contract.md); a folder has no catalog entry; a `v1` skill has no folder (allowed only with `--allow-missing`) |
| Measuring check registry | A measured rule has no check module, a module decides a rule that is not measured by it, or a module lacks its pass and fail fixtures |
| Generated files | `references/benchmarks/*.md` or the README tables differ from the catalogs |
| Tests | Any test in `tests/` fails: the verdict rule's fixed cases, evidence and catalog validators, every measuring check on its fixtures, the inventory |

`npm run check -- --allow-missing` lets `v1` skills be missing while the library is being built. The final check runs without it.

## The rule that matters most

Every rule names a real source, and states no number its source does not state. A WCAG rule quotes WCAG's threshold; a rule from Nielsen's heuristics states no threshold, since the heuristics give none. Where no standard states a rule, the source is `caliper, judged convention`, the `note` says plainly that no standard states it, and the `url` points to the best reading that explains the idea. Never attribute a rule to a standard that does not say it.

## Add a rule

Rules live in one catalog per layer, `catalog/benchmarks/<LAYER>.json` (`INT`, `STR`, `INF`, `ACT`, `CON`, `DEL`). The catalog is the single source; never edit `references/benchmarks/*.md` or the README tables by hand.

1. Take the next unused number in the layer. Ids are never reused: to remove a rule, add `"retired": { "on": "YYYY-MM-DD", "reason": "…" }` and leave it in place.
2. Write the rule. Every field is required except `not_applicable_when`, `retired` and `source.note`:

```json
{
  "id": "INF-001",
  "statement": "All visible text has enough contrast with its background: at least 4.5:1, or 3:1 for large-scale text.",
  "method": "measured",
  "check": {
    "name": "text-contrast",
    "threshold": "Contrast ratio at least 4.5:1 for text, at least 3:1 for large-scale text, as computed by axe-core's color-contrast rule."
  },
  "evidence": {
    "kinds": ["measurement"],
    "description": "For each failing element: its selector, the page URL, the measured ratio and the required ratio."
  },
  "severity": "major",
  "quality": "accessibility",
  "source": {
    "name": "WCAG 2.2",
    "clause": "Success Criterion 1.4.3 Contrast (Minimum), Level AA",
    "url": "https://www.w3.org/TR/WCAG22/#contrast-minimum"
  }
}
```

| Field | Content |
|---|---|
| `id` | Layer prefix, hyphen, three digits |
| `statement` | One plain sentence, ending in a full stop, that is true when the rule passes. Write it so pass or fail can be decided; there is no partial state |
| `method` | `measured` (a script decides) or `judged` (the model decides). If a script can decide it, it is measured |
| `check` | Measured: `{ "name": "<check module name>", "threshold": "<what the script compares>" }`. Judged: `{ "steps": ["…", "…"] }`, the exact steps to follow, ending in when it passes and when it fails |
| `evidence` | `{ "kinds": [...], "description": "…" }`: which pointer kinds a finding may use (`file`, `selector`, `measurement`, `screenshot`; see [references/evidence.md](references/evidence.md)) and what they must show |
| `severity` | `veto` (must not ship; cannot be excepted), `major` (must be fixed or excepted before `SHIP`), `minor` (reported, never blocks) |
| `quality` | `"accessibility"`, `"performance"` or `null` |
| `source` | `{ "name", "clause", "url", "note"? }`. `clause` may be `""` when the source has none; `url` must be https |
| `not_applicable_when` | Optional. The only condition under which the rule may be `n/a`, written as that condition ("The page has no form field."), never as the condition under which the rule applies. Leave it out when the rule always applies |

3. Run `npm run generate`, then `npm run check`.

Severity guidance: keep `veto` for failures that make the product unusable or unsafe for some people (for example a keyboard trap). Most WCAG AA criteria are `major`.

## Add a measuring check

A measured rule is decided by a module in `scripts/measure/checks/`, named after `check.name`. The runner loads every module in that folder; nothing else needs registering.

```js
// scripts/measure/checks/<check-name>.mjs
export const name = '<check-name>';         // equals the file name and the rule's check.name
export const rules = ['INF-004'];            // the rule ids this module decides
export const needs = 'browser';              // 'browser' (a rendered page) or 'source' (project files)

// Browser checks get { url, openPage, axeSource, rules }; source checks get { sourceDir, rules }.
// openPage({ viewport: { width, height } }) opens a fresh page at the target and returns a Playwright Page.
export async function run({ url, openPage }) {
  const page = await openPage({ viewport: { width: 1280, height: 800 } });
  // … measure …
  return [
    {
      rule: 'INF-004',
      state: 'fail',                         // 'pass', 'fail', 'unknown' or 'n/a'
      values: { measured: 3 },               // the raw measurements, for the report
      evidence: [{ kind: 'measurement', value: '3 px', threshold: 'at least 4 px', selector: '#x', url }],
      reason: null,                          // required for unknown and n/a
    },
  ];
}
```

A check that reports elements it finds itself, rather than through axe-core, names them with `evaluateWithSelector` from `scripts/measure/page-selector.mjs`, so every check writes selectors the same way.

The runner validates what a check returns: a `fail` without valid evidence, or a missing result, becomes `unknown`. A check that throws or takes longer than 60 seconds leaves its rules `unknown`. Return `unknown` with a reason whenever the measurement cannot decide (axe-core's "incomplete" results, for example); never return `pass` for something not measured.

Fixtures and tests:

- Browser checks: add `tests/fixtures/pages/<check-name>-pass.html` and `<check-name>-fail.html`. Source checks: add folders `tests/fixtures/source/<check-name>-pass/` and `-fail/`. Each page is small, self-contained (inline CSS, no network), and plants exactly the defect the check looks for, with a comment saying so.
- `tests/measure.test.mjs` runs every browser check on its two pages automatically: the passing page must exit 0 with every rule `pass`, the failing page must exit 1 with valid evidence. Add one specific test asserting the measured value and selector, as the existing checks do.
- `npm run check` fails if the module or either fixture is missing.

Runner output (`scripts/measure/run.mjs --out`), which `scripts/audit.mjs` reads:

```json
{
  "format": "caliper-measure/1",
  "target": "index.html",
  "resolvedTarget": "/abs/path/index.html",
  "url": "file:///abs/path/index.html",
  "gate": "interface-audit",
  "measuredAt": "2026-12-06T19:43:02.200Z",
  "exitCode": 1,
  "problems": [],
  "tools": { "playwright": "1.65.2", "axe-core": "4.14.1", "chromium": "159.0.8154.6" },
  "findings": [
    { "rule": "INF-001", "state": "fail", "method": "measured", "check": "text-contrast", "values": {}, "evidence": [], "reason": null }
  ]
}
```

## Add a judged rule

A judged rule needs no code. Its `check.steps` must be specific enough that two careful people reach the same state: say what to look at (a screenshot at a stated width, a selector, a file), what to compare, and the exact pass and fail conditions. Prefer evidence kinds the validator can verify (`file`, `screenshot`). Where a judged rule could become measured later, say so in `source.note`.

The model's judged findings follow the file shape in [references/evidence.md](references/evidence.md).

## Add a gate

Gates are defined in `catalog/gates.json` as a selection over the catalogs: `{ "layers": [...] }`, `{ "quality": [...] }` or `{ "all": true }`. Each gate has a skill of the same name ending in `-audit`, listed in `catalog/skills.json` with phase `Verify`. The gate skill is short: it points to [references/audit-procedure.md](references/audit-procedure.md), names its benchmark file, and adds only what is specific to it. Copy `skills/interface-audit/SKILL.md`.

## Add a skill

1. Find its entry in `catalog/skills.json` (all 29 planned skills are there) and set `status` to `v1` if it is not. A new skill needs an entry: `id` (`<LAYER>-<n>`), `name`, `layer`, `phase` (`null` only for `PRO`), `status`, `trigger`, `input`, `output`, and `warrant`: `{ "basis": "requested" | "standard", "detail": "…" }`, the reason it exists.
2. Create `skills/<name>/SKILL.md` following [references/skill-contract.md](references/skill-contract.md). Copy the shape of `skills/design-setup/SKILL.md` (a Define-style skill) or `skills/interface-audit/SKILL.md` (a gate).
3. Put detail in `references/` and list it under `## References` with when to load it. Shared rules (Intent, approval, evidence) live in `references/` already; point to them rather than restating them.
4. Run `npm run generate` (the README skill table) and `npm run check`.

Naming: skills are named after what they produce, lowercase with hyphens; gates end in `-audit`; check modules are named after what they measure; fixtures are `<check-name>-pass` and `<check-name>-fail`.

## Add an eval case

Evals run the plugin in fresh Claude Code sessions with `claude plugin eval` (see the [plugin evals documentation](https://code.claude.com/docs/en/plugin-evals.md)). They cost money and are run by hand, never in CI. Results go to `evals/results/`, which git ignores.

One case per folder: `evals/<case>/`.

```
evals/interface-audit-contrast/
├── prompt.md        # frontmatter: limits and tools; body: what a user would type, without naming the skill
├── case.yaml        # schema_version, name, context.scaffold_script
├── scaffold.sh      # writes the fixture page into the empty workspace (runs only with --scaffold)
└── graders/
    ├── verdict.md              # regex on the final message: the expected verdict
    ├── skill-fired.md          # tool_used: the gate's skill was invoked
    └── measured-by-script.md   # tool_used: Bash ran scripts/measure/run.mjs
```

- The expected verdict lives only in a grader. The agent cannot read the eval folder, so the prompt and fixture must not state it.
- Each run starts in an empty folder. Write the fixture there with a scaffold script (inline content, as in the existing case), so the page is inside the workspace the agent may read and the browser may open. `context.add_dirs` has not been tried for pages yet.
- Use an HTML file as the target, not a folder: a folder is served on 127.0.0.1, and the macOS sandbox around eval runs refuses to open a port.
- Shell commands in a run are sandboxed. The measuring scripts cope with this (Chromium falls back to single-process mode when the sandbox refuses its normal start), but `node` must be reachable: if `node` on your PATH is a version-manager shim under your home folder (fnm, nvm), the sandbox can refuse it. Put the real Node folder first on PATH for the run, as below.
- Gate cases need Bash (for the scripts) and Write (for the findings file). Grant them on the command line; listing them in `allowed_tools` alone does not grant them.
- Grade the verdict with a `regex` grader on `last_message`, such as `Verdict:\**\s*\**\s*FIX\b`. It costs nothing and gives the same answer every time.

Run one case once while iterating, then three times before trusting a result:

```
PATH="$(dirname "$(realpath "$(command -v node)")"):$PATH" \
claude plugin eval . --case <case> --model <model> --runs 1 --ablation none \
  --scaffold --trust-plugin --allow-tools Bash Write --no-publish --max-cost-usd 3
```

One run of the existing case took about 20 seconds and cost about 0.13 US dollars with Sonnet.

## Style

- Code: plain ES modules, Node standard library plus `playwright` and `axe-core`. Names say what things mean; comment only a reason or a constraint the code cannot show, in one line. Every script supports `--help` and uses exit codes 0 (ran, nothing failed), 1 (ran, failures found) and 2 (could not run).
- Prose: plain and direct, British spelling, a reason with every rule, no marketing tone, no invented statistics. Explain a term the first time it is used.
