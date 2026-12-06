---
description: "The three-page volunteer help site, clean except one planted defect on every page: the viewport meta element sets maximum-scale=1, which stops people zooming on mobile browsers that honour it (DEL-007, measured, major, an accessibility rule in the Delivery layer). Expected FIX."
tags: [gate, accessibility-audit]
max_turns: 120
timeout_seconds: 2400
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

This folder holds our volunteer help site: index.html is the home page, and sign-up.html and cancel.html are the two guides. Could you check whether the cancel page is accessible? A lot of our volunteers are older and some use screen readers or zoom right in, so I want to be sure it works for them before we publish it.
