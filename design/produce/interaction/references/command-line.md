# Interaction: command-line tools

Load with `interaction.md` when the interface is a command-line or text terminal tool.

- **A step is a command, a prompt or a stage of output.**
- **What the command does with no arguments**, and whether that is safe.
- **Whether anyone is there to answer.** A command that may run from a script must not wait for an answer: offer a way to answer in advance (such as `--yes`) and fail with a clear message when input is not a terminal.
- **What it reports while it works, when it is done and when it fails, and its exit status**, which scripts depend on.
- **A destructive command says what it will change before it changes it**, or offers a dry run.

Evidence: no source read for this library covers command-line tools. This is the library's own reasoning from the principles.
