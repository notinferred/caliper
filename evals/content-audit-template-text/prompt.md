---
description: A subscription page whose greeting shows an unfilled template placeholder, "Hi {{ first_name }}". Only CON-018 (measured) should fail; every judged rule is clean. Expected FIX.
tags: [gate, content-audit]
max_turns: 60
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

The subscription page is in index.html here. We'd like to launch it next week; could you look over the text on it first and tell me if it's ready?
