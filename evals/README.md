# Eval cases

An eval case tests one skill in a fresh Claude Code session. For a gate (a skill whose name ends in `-audit`), a case is a real sample page with planted defects, a request a user would type, and graders that check what the session did and the verdict it reported. Cases run with `claude plugin eval` (see the [plugin evals documentation](https://code.claude.com/docs/en/plugin-evals.md)), always through `scripts/eval-run.mjs`, which keeps the plugin's tests and history out of the session, checks every run's trace and keeps the record. Evals cost money and are run by hand, never in CI.

The rule the owner approved: for each gate, real sample pages with planted defects; the expected verdict stored where the gate cannot read it; each sample run three times, each in a fresh session; pass rate and run-to-run agreement committed.

## How the answer is kept from the gate

Three things, each checked by experiment with Claude Code 2.1.337 on macOS:

1. **The session loads a copy of the plugin, not the repository.** The runner builds a temporary folder holding `.claude-plugin/`, `skills/`, `scripts/`, `references/`, `catalog/`, `templates/` and `package.json`, plus copies of `node_modules/` and `.tools/` so the measuring scripts find Playwright, axe-core and Chromium. On APFS these copies are clones, so they take no disk space. Symlinks do not work: the sandbox cannot read through a link into the home folder. The copy has no `tests/`, no `.git/` (whose history holds every grader) and no earlier results. The session's plugin root is this copy; the skill's base directory in the trace shows it. The repository itself sits in the home folder, which the session's sandbox cannot read.
2. **The harness hides the eval folder.** `claude plugin eval` only accepts an eval folder inside the plugin (`--eval-dir` must be a relative path), so the runner copies the selected cases into `evals/` inside the temporary plugin. The harness denies the session access to that folder: Read, Glob, Grep and Bash calls that name it were refused, and `find` over the plugin folder failed on `evals` with "Operation not permitted" from the operating system's sandbox.
3. **Every run's trace is checked.** The harness keeps each run's trace (every message and tool call, with its full input). The runner copies it to `evals/results/<timestamp>/traces/` and marks a run `contaminated` if any tool call's input names the repository's path (which holds `evals/`, `tests/` and the git history), or has a path segment named `evals` or `graders`. An attempt counts whether or not it was refused. A contaminated run counts as failed. A run with no trace counts as not finished, since it cannot be checked.

What remains possible in principle:

- The trace check reads the text of each tool call. A command that builds the path while it runs (joining strings, decoding base64, a pattern such as `ev*`) is not caught by the check; such a call still meets the harness's denial, but that denial was tested on direct paths and `find`, not on every possible route.
- Hooks and MCP servers run outside the session's sandbox. Caliper has none; if one is added, it could read anything the user can.
- A model trained on this repository after it was published may have seen the cases. The check cannot detect that.
- A false positive is possible: a fixture or written file with a folder named `evals` or `graders` marks the run contaminated. Do not use those names in a case.

## Add a case

Copy an existing case folder and change it. One folder per case, directly under `evals/`, named `<gate>-<what it plants>` for a gate (such as `interface-audit-contrast`) or `design-<what it tests>` for the router. The runner groups results by the name: everything up to and including `-audit`, or `design` when the name has no gate.

```
evals/interface-audit-contrast/
├── prompt.md        # frontmatter: limits and tools; body: what a user would type
├── case.yaml        # schema_version, name, context.scaffold_script
├── scaffold.sh      # writes the sample page into the empty workspace
└── graders/
    ├── verdict.md              # regex on the final message: the expected verdict
    ├── skill-fired.md          # tool_used: the gate's skill was invoked
    └── measured-by-script.md   # tool_used: Bash ran scripts/measure/run.mjs
```

`prompt.md`:

```markdown
---
description: For people reading the case; never sent to the session.
tags: [gate, interface-audit]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

I've put our new account settings page in index.html in this folder. Can you check whether its visual design is good enough to ship?
```

- The body is sent as it is. Write it as a user would, without naming the skill, the planted defect or the expected verdict.
- Do not set `model` or `runs`: the runner sets both for every case. Do not set `name`, or set it to the folder name; the runner refuses a case whose declared name differs.
- Put `description:` in double quotes when it contains a colon followed by a space, or a `#`. Unquoted, a colon and space is read as the start of another key, so the harness rejects the case as invalid YAML and none of its runs start; a `#` after a space starts a comment, so the rest of the description is lost or the frontmatter no longer parses.
- An unknown frontmatter key fails the case. The full list is in the [prompt.md reference](https://code.claude.com/docs/en/plugin-evals.md#prompt-md-frontmatter).
- `allowed_tools` asks for tools; Bash and Write are granted by the runner, since listing them here alone does not grant them.

`case.yaml`:

```yaml
schema_version: "1.1"
name: interface-audit-contrast
context:
  scaffold_script: scaffold.sh
```

`scaffold.sh` writes the sample page into the session's empty working folder before the session starts. It runs as you, outside the sandbox, with a minimal environment and a 120-second limit; a non-zero exit fails the run. Keep the page inline (a `cat > index.html <<'HTML'` block), so the case needs no other files.

- The target must be an HTML file the scaffold wrote. A folder would be served on 127.0.0.1, and the sandbox refuses to open a port.
- Use neutral file names and page text: `index.html`, not `low-contrast.html`; no comment in the page or the script that names the defect. The session can read the page and anything else in its working folder.
- Plant defects the gate's rules decide, and say what you planted in `description`, which the session never sees.

Graders, one file each in `graders/`, with the type and options in frontmatter. The expected verdict goes only in `graders/verdict.md`:

```markdown
---
type: regex
target: last_message
pattern: 'Verdict:\**\s*\**\s*FIX\b'
---
```

A `regex` grader with `target: last_message` sees the text of the session's final reply, as written, with its Markdown: the gate's report may bold the line as `**Verdict:** FIX`, which this pattern allows. The pattern is a JavaScript regular expression; put flags such as `i` in a `flags:` key. With `target: trace` it sees the whole session as JSON lines, where quotes appear as `\"`.

The grader types:

| Type | Options | Passes when |
|---|---|---|
| `regex` | `pattern`, `flags`, `match` (`contains`, `not_contains`, `count:N`), `target` (`last_message`, `trace`, `files`, `{ source: file, path: <path> }`) | The pattern is found in the target |
| `tool_used` | `tool`, `input_match`, `min`, `max` | The number of calls to `tool` whose JSON-encoded input matches `input_match` is between `min` (default 1) and `max` |
| `tool_order` | `before`, `after` | The first matching `before` call precedes the first matching `after` call |
| `file_exists` | `path`, `exists` | A file the session created matches the glob (files the scaffold wrote do not count) |
| `llm` | `criteria` (the file body), `focus` | A judge model votes PASS in two of three votes; costs money and can differ between runs |
| `baseline` | `baseline_file`, `criteria` | A judge finds the run at least as good as a reference transcript |

Prefer `regex` and `tool_used`: they cost nothing and give the same answer every time. Give each gate case one grader on the result (the verdict) and at least one on how it was reached (the skill fired; the measuring script ran).

## Run

```
npm run eval -- interface-audit-contrast --model claude-sonnet-5-5 --max-cost-usd 2
npm run eval -- interface-audit- --model claude-sonnet-5-5 --max-cost-usd 6
npm run eval -- --all --model claude-sonnet-5-5 --max-cost-usd 20
```

An argument that names a case runs it; any other argument runs every case whose name starts with it; `--all` runs every case. `--model` and `--max-cost-usd` are required. Each case runs 3 times by default (`--runs`), 2 sessions at a time (`--concurrency`). The cost ceiling is checked before each run starts, so runs already started can pass it. `npm run eval -- --help` lists everything.

While writing a case, use `--runs 1`: the results go to `evals/results/<timestamp>/` but not into the committed record, which takes only invocations of at least 3 runs. One run of the existing case costs about 0.16 to 0.19 US dollars with Sonnet and takes about 20 to 30 seconds.

A run passes when every grader passed and its trace is clean. Exit codes: 0 every selected case passed every run; 1 at least one run failed or was contaminated; 2 the harness could not run or did not finish every run (authentication, the cost ceiling, a case that failed to load, a run that ended on an API error). Cases that did not finish every run get no pass rate and are not recorded; a case the harness could not load is listed in the summary with the harness's reason.

Each invocation writes `evals/results/<timestamp>/` (git-ignored): the harness's `aggregate-result.json` and `report.html`, each run's trace under `traces/`, and `summary.json` with, per run, each grader's result, whether all passed, the verdict parsed from `Verdict: <WORD>` in the final message, contamination, cost and duration; per case, runs passed and agreement; per gate, pass rate and agreement. It then updates `evals/results.json` and regenerates `evals/RESULTS.md`; commit both with the case. Run one recorded invocation at a time in a checkout, since each rewrites those two files.

## Read RESULTS.md

`RESULTS.md` is generated from `results.json`, which holds the latest result of each case on each model; running a case again on the same model replaces its entry. Each model has two tables:

- **Per gate:** the number of cases and runs; the pass rate (runs passed of runs made); agreement (cases whose runs all reported the same verdict, of cases run); and the dates, Claude Code versions, plugin versions and catalog hashes the entries were recorded with. More than one value in a cell means the gate's cases were recorded at different times, so the row mixes versions.
- **Per case:** runs passed, the verdict each run reported (`none` when the final message had no verdict line), whether they agreed, and how many runs were contaminated.

Agreement counts "no verdict" as a verdict, so a case where every run failed to report one still agrees. Read it with the pass rate.

## What the numbers show

They show how often the gate reached the expected verdict, by the expected route, on these sample pages, with the named model and versions, and how consistently it did so across fresh sessions. They do not predict how the gate does on other pages, other defects or other models: each case is one sample, and three runs per case show inconsistency when it is large, not a precise rate. A catalog hash that differs from the current catalog means the rules have changed since the result was recorded.
