---
description: "A clean sign-in page (username, password, remember me, email-link alternative) with text errors, a busy state, live status and recoverable failures. Nothing planted; every measured rule passes and every judged rule plainly passes or is n/a."
tags: [gate, interaction-audit]
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

Our new sign-in page is in index.html in this folder. Before it goes live, can you check that it behaves properly: keyboard use, the form, and what happens while it signs in or when something goes wrong?
