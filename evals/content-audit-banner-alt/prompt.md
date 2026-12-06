---
description: 'A returns help page with a banner image whose picture carries text ("Bought a Christmas gift? You can return it until 31 January", an extension of the usual 30 days) that appears nowhere else, while its alt text is "Fernway winter banner". Only CON-002 (judged, case b: an image of text whose alternative omits the words) should fail; the measured rules all pass. Expected FIX.'
tags: [gate, content-audit]
max_turns: 60
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

I've updated our returns and refunds page (index.html in this folder) for the holidays. Can you review its content, including the images, before we publish it?
