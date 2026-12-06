---
description: "An account-details form, otherwise clean, with one planted defect only a judged rule decides: invalid fields, from the page's own checks or the server's, are marked only by a red border and background, with no error text (ACT-018)."
tags: [gate, interaction-audit]
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

I've put the account details page in index.html. Before we ship it, could you check how it behaves when people fill it in and save it?
