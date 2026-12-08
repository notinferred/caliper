# Contributing

How to add to caliper and what the automated check holds you to. [TAXONOMY.md](TAXONOMY.md) says which discipline owns which kind of decision; read it before deciding where a skill goes.

## Setting up

```
npm run check    # the layout check, then its unit tests
```

There are no dependencies to install. Node 20 or later; CI runs Node 24. The check reads files only: no model, no network.

## Layout

```
.claude-plugin/plugin.json       the manifest; its "skills" key lists every folder that holds skills
design/                          the Design discipline
  README.md                      what Design decides, its phases, framework, gate and skills
  FRAMEWORK.md                   its principles, ratified
  TAXONOMY.md                    the kinds of decision it makes, one skill each, ratified
  understand/<skill>/SKILL.md    phase 1: understand the context of use
  specify/<skill>/SKILL.md       phase 2: specify what the interface must let people do
  produce/<skill>/SKILL.md       phase 3: produce design solutions
  evaluate/<skill>/SKILL.md      phase 4: evaluate the design; the gate design-audit lives here
product/ architecture/ engineering/ writing/ operations/ moments/
                                 one README each; not built, so no skills
protocol/                        shared records used by every discipline
  setup/                         the setup skill
  templates/                     the files setup copies into a project's caliper/ folder
  references/shared-files.md     what each shared file holds, who writes it, and the approval rule
commands/design.md               /caliper:design [phase] <request>
commands/auto.md                 /caliper:auto <request>
scripts/check.mjs, tests/        the check and its unit tests
taxonomy/                        the evidence reports and sorting test behind TAXONOMY.md
studies/                         what was read before the library was designed, including the study of the library whose pattern it follows
.claude/CLAUDE.md                what a Claude Code session in this repository loads first
TAXONOMY.md ARCHITECTURE.md DECISIONS.md ROADMAP.md
                                 what each discipline owns, how the library is built, what is decided, what is next
```

Claude Code loads skills from each folder listed in the manifest's `skills` key; each listed folder holds `<skill>/SKILL.md` folders. A skill's command name is `/caliper:<skill>`, and Claude also loads it on its own when a request matches its description. The two files in `commands/` are commands only a person runs (`disable-model-invocation: true`), so they never compete with the skills.

## Add a skill to a phase

1. Decide which discipline owns the decision the skill makes, by the taxonomy's split question and border rules. Only Design is built; a skill for another discipline waits until that discipline is built and its phases are decided.
2. Decide which of Design's phases the skill serves, and create `design/<phase>/<name>/SKILL.md`. The name says what the skill produces, in lowercase words joined by hyphens, and equals the folder name. Each skill makes one kind of decision in `design/TAXONOMY.md`, and says which term and which principle of `design/FRAMEWORK.md` it serves; each phase answers mainly for one principle (understand: Fit, specify: Achievable, produce: Clear, evaluate: Evidenced; D48 as read by D90). A new skill needs a kind of decision no existing skill makes, which means a change to the taxonomy first.
3. If it is the first skill in its phase folder, add the folder to `skills` in `.claude-plugin/plugin.json` (for example `"./design/specify/"`); otherwise its skills do not load.
4. Add a row for it to the table in `commands/design.md`, with its phase and when to use it.
5. Put detail the skill needs only sometimes in `references/` inside its folder, and list each file under `## References` with when to load it, so the skill costs little context when it loads.
6. Run `npm run check`.

A skill file has frontmatter with `name` and `description` only, then a purpose paragraph and the sections `## Contract` (Reads, Writes, Done when, Next skill), `## Steps` and `## References`. The skills in the repository follow this shape; the check does not enforce the body.

## The description

```yaml
description: "Use when <triggers, in the words people use>; produces <output>. Not for <closest near-miss>, use <other-skill>."
```

The description decides when Claude loads the skill, so write the triggers as people say them. The "Not for" sentence names the closest request that belongs elsewhere. When no built skill covers that request, end the clause by naming the discipline or phase that owns it instead (for example "which belongs to the Engineering discipline (not built yet)"). Wrap the description in double quotes, since `: ` inside plain YAML breaks the frontmatter and Claude Code then ignores it.

## Paths in skills

Claude Code replaces `${CLAUDE_PLUGIN_ROOT}` with the plugin's folder inside `SKILL.md` and command files, not inside reference files and not in the Bash tool's environment. Write plugin paths in full in `SKILL.md`, and wrap them in double quotes inside a shell command (`cp "${CLAUDE_PLUGIN_ROOT}/protocol/templates/product/brief.md" …`). Never write state into the plugin folder; it is replaced on every update. Files the skills write go in the user's project, as `protocol/references/shared-files.md` describes, and owner-approved files are written only after the user says yes.

## What `npm run check` enforces

- Every `SKILL.md` has `name` and `description` frontmatter, and `name` equals its folder; no two skills share a name.
- Every description follows the pattern above, and every skill it names exists.
- Every skill sits in a Design phase folder (`design/understand`, `specify`, `produce` or `evaluate`) or in `protocol/`. A skill anywhere else fails, including in a discipline that is not built.
- Every file a skill or command points to (`${CLAUDE_PLUGIN_ROOT}/…`, or `references/…` inside the skill's folder) exists.
- The table in `commands/design.md` lists exactly the skills in Design's phase folders, each under its phase; the table in `commands/auto.md` lists every discipline folder once, marked "skeleton" or "built" when it holds skills and "not built" when it does not; every `caliper:<skill>` a command names exists.
- Every discipline folder has a `README.md`.
- The manifest's `skills` key lists exactly the phase folders that hold skills, plus `protocol/`.

Then it runs the unit tests in `tests/`. `claude plugin validate . --strict` is a separate check of the manifest by Claude Code itself; run it before a pull request. Its warnings that the plugin has no icon and the README no install line are expected until both are made (ROADMAP.md, housekeeping).

## Style

- Code: plain ES modules and the Node standard library. Names say what things mean; comment only a reason or a constraint the code cannot show, in one line.
- Prose: plain and direct, British spelling, a reason with every rule, no marketing tone, no invented statistics. Explain a term the first time it is used. Name a real source for anything presented as coming from a standard, and say plainly when something is the library's own choice.
