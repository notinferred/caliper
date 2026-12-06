---
description: "The three-page volunteer help site, clean except one planted veto: the header search box takes Tab and Shift+Tab to step through matching help topics and Escape only restores the typed text, so keyboard focus cannot leave it (ACT-002, measured veto). Expected BLOCK."
tags: [gate, accessibility-audit]
max_turns: 120
timeout_seconds: 2400
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

This folder holds our volunteer help site: index.html is the home page, and sign-up.html and cancel.html are the two guides. We've just added topic suggestions to the search box. Could you check whether the cancel page is accessible? Some of our volunteers use screen readers or only a keyboard, so I want to be sure it works for them before we publish it.
