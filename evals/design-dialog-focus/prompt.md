---
description: "Natural near-miss keyboard-and-focus vs interaction-audit. Right: keyboard-and-focus: asks where focus should go when a dialog closes and about Esc (a design decision about a widget); interaction-audit checks a built page."
tags: [router, interaction, define]
max_turns: 6
timeout_seconds: 180
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

when someone closes the delete-confirmation dialog, where should keyboard focus land? and should Esc close it?
