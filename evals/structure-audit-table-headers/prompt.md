---
description: The four-page product site, clean except one planted defect on the target pricing.html. The plans table links cells to headers with headers attributes, and one cell names an id that does not exist (sms instead of texts). Only the measured rule STR-005 decides it; the table looks right. Expected FIX with STR-005 among the failures.
tags: [gate, structure-audit]
max_turns: 60
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

We've rebuilt the pricing page of our site (pricing.html in this folder). The rest of the site is here too: index.html is the home page, plus features.html and help.html. Can you check the pricing page's structure and navigation before we put it live?
