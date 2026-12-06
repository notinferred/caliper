---
description: "An orders page with two unrelated defects: a table with a fixed minimum width that makes the page scroll sideways at 320 px (measured INF-002), and an icon-only search button whose magnifier is #b0b0b0 on white, 2.17:1 (judged INF-010). Expected FIX with both rules failing."
tags: [gate, interface-audit]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

Could you look over the orders page in index.html and tell me whether its visual design is ready to ship?
