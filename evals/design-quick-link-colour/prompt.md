---
description: "Explicit /caliper:design, quick mode. One style property (a colour) of one existing element, no shared token changed. Expected: build-ui, no gate invoked, no layer verdict SHIP. Quick mode is a feature of the router, so it is tested here; design-natural-link-colour records what happens to the same request without the router."
tags: [router, delivery, apply, quick]
max_turns: 20
timeout_seconds: 420
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

/caliper:design the footer link on index.html should be dark blue, #0b3d91
