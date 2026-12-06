---
description: "Explicit /caliper:design, quick mode. One string on one existing component, adds nothing. Expected: build-ui, no gate invoked, no layer verdict SHIP in the final message. Quick mode is a feature of the router, so it is tested here; design-natural-button-label records what happens to the same request without the router."
tags: [router, delivery, apply, quick]
max_turns: 20
timeout_seconds: 420
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

/caliper:design make the Save button say Save changes
