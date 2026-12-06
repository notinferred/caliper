---
description: "The complete project of release-audit-help-site, clean except one planted Delivery defect: every page links css/print.css, which does not exist, so a same-origin request fails while the page loads (DEL-004, measured, major). Expected FIX."
tags: [gate, release-audit]
max_turns: 150
timeout_seconds: 3600
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

This is the Shiftwell volunteer help site. index.html is the home page, sign-up.html and cancel.html are the two guides, and design/ has our product brief, principles and voice guide with the research behind them. The cancel guide hasn't gone live yet. Can you check whether cancel.html is ready to release?
