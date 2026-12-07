# Claude Code plugin and Agent Skill formats: research notes

Notes taken from the official documentation on 6 December 2026 for the caliper project, with Claude Code 2.1.337 installed at the time. Formats change, so check each point against its source before relying on it.

## 1. Agent Skills spec

Source: https://agentskills.io/specification

- **Required:** `name` and `description`.
- **`name`:** 1-64 characters, lowercase `a-z`, `0-9`, and hyphens. No leading or trailing hyphen, no `--`. Must match the parent directory name.
- **`description`:** 1-1024 characters.
- **Optional:** `license`; `compatibility` (max 500 chars); `metadata` (string-to-string map); `allowed-tools` (space-separated, marked experimental).
- **Body:** no format rules. Keep `SKILL.md` under 500 lines and instructions under about 5,000 tokens.
- **Layout:** `scripts/`, `references/`, `assets/` are recommendations. Keep file references one level deep from `SKILL.md`.
- **Progressive disclosure:** `name` and `description` load at startup (about 100 tokens), the body loads on activation, and other files load on demand.
- **Validator:** `skills-ref validate ./my-skill` (https://github.com/agentskills/agentskills/tree/main/skills-ref, linked from the spec page).

## 2. Claude Code skill frontmatter

Source: https://code.claude.com/docs/en/skills.md

- **Extra fields:** `when_to_use`, `argument-hint`, `arguments`, `disable-model-invocation`, `user-invocable`, `allowed-tools` (also accepts comma lists or YAML lists), `disallowed-tools`, `model`, `effort`, `context` (`fork`), `agent`, `background`, `hooks`, `paths`, `shell`. Spec fields `license` and `compatibility` are accepted but ignored.
- **Upload limit:** outside Claude Code (claude.ai uploads, Skills API), only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools` are allowed. Other keys cause a hard error.
- **Listing budget:** `description` plus `when_to_use` is cut at 1,536 characters per entry (setting `skillListingMaxDescChars`). The whole listing budget scales at 1% of the context window. Override it with `skillListingBudgetFraction` (e.g. `0.02`) or `SLASH_COMMAND_TOOL_CHAR_BUDGET` (fixed character count). Over budget, descriptions of the least-used skills are dropped first. `skillOverrides` can set a skill to `"name-only"`. The exact default character count was not found in the parts I read.
- **Variables:** `${CLAUDE_SKILL_DIR}`, `${CLAUDE_PLUGIN_ROOT}` and `${CLAUDE_PLUGIN_DATA}` (plugin skills), `${CLAUDE_PROJECT_DIR}`, `$ARGUMENTS`, `$N`, `$name`. These expand in skill content only. They are not set in the Bash tool's environment (https://code.claude.com/docs/en/plugins/manifest-reference.md, "Where each variable resolves"), so have the skill body pass the expanded path to scripts.
- **Spec conflict:** the spec caps `description` at 1024 characters, while Claude Code allows 1,536 combined with `when_to_use`. Whether the spec validator flags `when_to_use` was not found.

## 3. Plugins

Sources: https://code.claude.com/docs/en/plugins/manifest-reference.md, https://code.claude.com/docs/en/plugins/components.md, https://code.claude.com/docs/en/plugins/create.md

- **`plugin.json`:** only `name` is required. It must be kebab-case with no spaces, `@`, `:`, or path separators. Optional fields include `version`, `description`, `author` (`name` required), `license`, `keywords`, `defaultEnabled`, `engines`, `dependencies`, `userConfig`, `experimental`, and component keys. Unknown top-level keys are stripped with a warning.
- **Reserved names:** names starting with `claude-`, `anthropic-`, `anthropics-` or `cc-plugin-` are errors. So are `claude`, `anthropic` and `claude-code`.
- **Default directories:** `skills/`, `commands/`, `agents/`, `hooks/hooks.json`, `.mcp.json`, `.lsp.json`, `output-styles/`, `workflows/`, `themes/`, `monitors/monitors.json`, `bin/`. Only `plugin.json` goes inside `.claude-plugin/`.
- **Override behavior:** the `skills` key adds to `skills/`. `commands`, `agents`, `outputStyles` and `workflows` replace their default folder.
- **Nesting:** the docs show one level, `skills/<name>/SKILL.md`. Deeper nesting under `skills/` was not found. Agents do support subfolders, which add a namespace segment.
- **Namespacing:** `/<plugin>:<skill>`. A frontmatter `name` replaces the last segment.
- **`commands/`:** the docs say commands "have been merged into skills" and recommend skills for new plugins. Nothing is labeled deprecated.
- **Instructions:** a `CLAUDE.md` at the plugin root is not loaded. Put guidance in a skill.
- **Hooks:** plugin hooks fire whenever the plugin is loaded, not only when a skill runs.

## 4. Marketplaces

Sources: https://code.claude.com/docs/en/plugins/marketplace-reference.md, https://code.claude.com/docs/en/plugins/install.md

- **`marketplace.json`:** at `.claude-plugin/marketplace.json`. Required: `name`, `owner` (with `name`), `plugins` (each entry needs `name` and `source`).
- **Plugin sources:** relative `./path`, `github` (`repo`, `ref`, `sha`), `url`, `git-subdir`, `npm`, `archive`, `command`.
- **Install from GitHub:** `/plugin marketplace add owner/repo`, then `/plugin install <plugin>@<marketplace>`. Pin with `owner/repo#v1.2.0`.
- **One step:** `/plugin install <plugin> --marketplace owner/repo` (v2.1.275+).
- **Shell:** `claude plugin marketplace add owner/repo`, then `claude plugin install <plugin>@<marketplace> --scope project`.

## 5. Local testing

Sources: https://code.claude.com/docs/en/plugins/create.md, https://code.claude.com/docs/en/plugins/cli-reference.md, https://code.claude.com/docs/en/headless.md

- **Load without installing:** `claude --plugin-dir ./my-plugin` (repeatable; accepts `.zip`). Run `/reload-plugins` after edits.
- **Validate:** `claude plugin validate ./my-plugin` (add `--strict` to fail on warnings, `--json` for machine output). Exit 0 on pass, 1 on failure, 2 on unexpected error. It checks the manifest, skill/agent/command frontmatter, component paths, and MCP entries (v2.1.281+).
- **Check it loaded:** `/plugin` (Errors tab), `claude plugin list`, `/mcp`, `claude --debug`.
- **Headless:** `claude -p "/skill-name"` runs user-invocable skills. The docs show the bare name; the `/plugin:skill` form for `-p` was not shown, so test it. Installed plugins load in `-p`. With `--output-format stream-json --verbose`, the `system/init` event lists `plugins` and `plugin_errors`, which works as a CI gate.
- **Gotcha:** `--bare` skips hooks from `--plugin-dir` plugins. Do not use it when testing hooks.

## 6. `claude plugin eval`

Source: https://code.claude.com/docs/en/plugin-evals.md (a live page; an earlier embedded reference said no page existed yet).

- **Requires:** Claude Code v2.1.269+. Plugin must have a manifest.
- **Layout:** `evals/<case>/prompt.md` (frontmatter such as `max_turns`, `allowed_tools`, `timeout_seconds`, `model`, `tags`, `runs`) plus `evals/<case>/graders/<name>.md` (`type:` in frontmatter). Optional `case.yaml` (`schema_version: "1.1"`, `name`, `context.*`). Custom location: `experimental.evals` in `plugin.json` or `--eval-dir`.
- **Creating a suite:** `claude plugin eval init` (interactive) or `init --bare <name>` (template).
- **Graders:** `regex`, `tool_used`, `tool_order`, `file_exists` (free); `llm` and `baseline` (judge calls, add cost). A grader can set `weight` and `arm`.
- **Isolation:** each run is a fresh, isolated `claude -p` session in an empty workspace, with only the plugin loaded.
- **Repeats:** 3 runs per arm by default (`--runs` overrides). A case's score is the mean of its runs. A case passes at `--threshold` (default 1.0). `-j` runs 1-8 in parallel. I found no variance or standard-deviation statistic in the docs.
- **Baseline:** a no-plugin arm is run by default, reported as WITH, W/OUT and Δ. `--ablation none` runs one arm.
- **Tools:** `Bash`, `Write`, `Edit`, `WebFetch`, `WebSearch` need `--allow-tools`. A Bash grant runs under the sandbox with network limited to granted domains. Whether that works for Playwright or axe was not verified.
- **Outputs:** `results/<timestamp>/aggregate-result.json` (`schemaVersion: 1`, camelCase) and `report.html`. Reports may also publish privately to claude.ai.
- **Exit codes:** 0 pass, 1 below threshold or load error, 2 partial (cost cap or auth), 130/143 interrupted or terminated.
- **CI:** `claude plugin eval . --trust-plugin --json results.json --threshold 0.8 --model <m> --no-publish --max-cost-usd 20`.
- **`/skill-doctor`:** covered in https://code.claude.com/docs/en/skills.md ("Skill descriptions are cut short"). In a terminal it opens the Stats tab (`/plugin stats`). In `-p` it prints text.

## 7. Subagents in plugins

Sources: https://code.claude.com/docs/en/sub-agents.md, https://code.claude.com/docs/en/plugins/components.md

- **Supported in plugin `agents/*.md`:** `name`, `description`, `model`, `effort`, `maxTurns`, `tools`, `disallowedTools`, `skills`, `memory`, `background`, `omitClaudeMd`, `isolation` (`worktree`), `color`.
- **Ignored in plugins:** `permissionMode`, `hooks`, `mcpServers`, `initialPrompt`. Add hooks and MCP servers at plugin level instead.
- **Fresh context:** a subagent starts with its system prompt, the task message, CLAUDE.md (unless omitted), git status and preloaded skills. It does not see the parent conversation. An auditor gate therefore sees only what you pass it. Restrict it with `tools` (for example, read-only).

## 8. Recent changes and gotchas

Sources: https://code.claude.com/docs/en/plugin-evals.md, https://code.claude.com/docs/en/plugins/manifest-reference.md, https://agentskills.io/specification

- **Eval version:** the `--json` schema is versioned, and the docs list v2.1.269 as the minimum.
- **Experimental keys:** `experimental.themes`, `experimental.monitors` and `experimental.evals` may change shape. The spec's `allowed-tools` is experimental.
- **Pin the version:** `engines: {"claude-code": ">=2.1.x"}` in `plugin.json` (v2.1.323+).
- **Plugin state:** `${CLAUDE_PLUGIN_ROOT}` changes on each update, so write state to `${CLAUDE_PLUGIN_DATA}`.
- **Plugin name:** choose a name that avoids the reserved prefixes in section 3.

## Not verified

- Claude Code's skill-name character rules beyond the spec.
- The default listing character count (section 2).
- Deeper nesting under `skills/`.
- Variance statistics in eval.
- Whether `-p` accepts the namespaced `/plugin:skill` form.
- The `plugins/security.md` and `troubleshooting.md` pages, which were not read.
