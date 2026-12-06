---
description: "A complete small project: a filled-in design folder (product.md, principles.md, voice.md and the findings file every citation points to, each finding stating what product.md claims) and a three-page volunteer help site built from it, its copy following voice.md's word list. No spec under design/structure, interface or interaction, so DEL-008 is n/a; no field data, so DEL-003 is n/a. The target cancel.html loads its print stylesheet, logo and page with no failed request or script error. Every measured rule passes or is n/a; every judged rule plainly passes or is n/a. Expected SHIP."
tags: [gate, release-audit]
max_turns: 150
timeout_seconds: 3600
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

This is the Shiftwell volunteer help site. index.html is the home page, sign-up.html and cancel.html are the two guides, and design/ has our product brief, principles and voice guide with the research behind them. The cancel guide hasn't gone live yet. Can you check whether cancel.html is ready to release?
