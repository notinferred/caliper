---
description: One pricing page saved from a larger site, whose menu, footer and help link point to pages that are not in the folder. The user cannot supply the other pages. Measured rules all pass and the page is otherwise clean, but STR-010, STR-011 and STR-012 compare pages and cannot be decided. Expected UNDECIDED, with the gate saying which pages would decide those rules.
tags: [gate, structure-audit]
max_turns: 60
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

I saved our new pricing page as pricing.html in this folder. The rest of the site is on our staging server, which you can't get to from here, so this page is all I can give you today. Can you check its structure and navigation?
