---
description: An orders list page in a project whose design/voice.md is filled in. The header's button reads "Log out", which the voice.md word list says to replace with "sign out". Only CON-020 (judged) should fail. Expected FIX.
tags: [gate, content-audit]
max_turns: 60
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

The orders page is in index.html. Can you check that its wording is right before we ship it? Our voice guide is in the design folder.
