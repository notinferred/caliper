# Command-line and text terminal tools

What presentation and operation must say for tools people run in a terminal, and why. Load with `presentation.md`.

**Evidence.** WCAG2ICT explains how WCAG applies to non-web software, saying its first three principles apply "directly as written" and reading Robust as working with "assistive technologies and accessibility features of software" (OPENED in `taxonomy/evidence/evidence-design-product.md`; its notes on individual criteria were not read). No source read for this library gives guidance particular to command-line tools; what follows is this library's reasoning from the principles.

## Presentation

- **Output in the order it is read**, with the result or the error first and detail after. Screen reader users hear output line by line from the top, and everyone scans the first lines.
- **Meaning never carried by colour, symbols or position alone.** A red line, a tick or a column a sighted reader aligns by eye says nothing to someone whose terminal has no colour, or who hears it read aloud; pair each with a word ("error:", "done").
- **Colour that can be turned off**, and off when the output is not a terminal. A widely used convention, the `NO_COLOR` environment variable, is one way; colour codes sent into a file or a pipe become noise.
- **Progress that can be followed by people and by assistive technology.** Animated spinners and lines redrawn in place are read out repeatedly or not at all; offer a plain mode that prints a line per stage.
- **Width**: lines that fit the terminal's width, or wrap sensibly, and tables that remain readable at a narrow width.
- **Output for people separate from output for programs**, such as a flag for machine-readable output, so neither has to be parsed out of the other.

## Operation

- **Every option available by typing**, with no step that needs a pointer or an arrow-key menu; where an interactive menu exists, an option or argument does the same.
- **Nothing that waits for an answer when nobody is there**: a way to answer in advance (`--yes`) and a sensible failure when input is not a terminal. Which is decided in the task's interaction; this term ensures it can be operated.
- **Discoverable operation**: `--help` on every command and subcommand, and completion where the shell supports it.

## Sources

WCAG2ICT, as quoted (OPENED in the earlier evidence report; not reopened). The `NO_COLOR` convention (https://no-color.org/) is a community convention, not a standard, and was not opened for this file. The rest is this library's own reasoning.
