#!/usr/bin/env bash
# Writes the small files the request refers to into the empty workspace.
set -euo pipefail
mkdir -p notes
cat > notes/interview-1.md <<'FILE0'
# Interview 1 (Priya, studio manager)

Q: How do you track who is doing what?
A: Honestly a spreadsheet and a lot of Slack. I never know what is due until Monday morning.
Q: What do you do on Monday?
A: Scroll back through messages. It takes me about forty minutes.
FILE0
mkdir -p notes
cat > notes/interview-2.md <<'FILE1'
# Interview 2 (Tom, designer)

Q: What annoys you about your current tool?
A: Too many clicks to assign something. I stop updating it, then it is out of date and nobody trusts it.
Q: Who looks at it?
A: Only the PM. I don't open it unless I'm told to.
FILE1
mkdir -p notes
cat > notes/interview-3.md <<'FILE2'
# Interview 3 (Dana, project manager)

Q: What would make you switch?
A: One screen that shows what is due this week, per person. I don't need Gantt charts.
Q: Anything stopping you?
A: Inviting everyone again. Last time half the team never got the email.
FILE2
