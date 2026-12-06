---
description: The four-page product site, clean except one planted defect on the target features.html. Its header menu lists Pricing before Features, while the home, pricing and help pages list Features before Pricing. Only the judged rule STR-011 (consistent navigation) decides it, and only by comparing pages. Expected FIX with STR-011 judged as failing.
tags: [gate, structure-audit]
max_turns: 60
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

I've just finished the features page of our site (features.html). The other pages are in this folder as well: index.html is the home page, and there's pricing.html and help.html. Could you check the features page's structure and navigation and tell me whether it's ready to go live?
