# Structure: command-line tools

Load with `structure.md` when the interface is a command-line or text terminal tool.

- **The parts are commands, subcommands, arguments and options.** Group subcommands by what people come to do, each with one home, and list the tree.
- **The ways to reach them** are `--help` at every level, a list of subcommands when a group is run with none, completion where the shell supports it, and suggestions for a mistyped name. A command people cannot discover exists only for those who were told.
- **The same pattern everywhere**: the same option name for the same meaning across subcommands, and the same place in the help for the same kind of information, because people learn it once.

Evidence: no source read for this library covers command-line tools. This is the library's own reasoning from the principles.
