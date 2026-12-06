---
description: A repairs-reporting service for a housing association. All three Intent files are filled in and specific, but one Audience claim in product.md, that most tenants have no computer at home, cites finding F2, which says three of twelve tenants interviewed had none. The claim is stronger than its finding, so the judged veto INT-007 fails. Expected BLOCK, with INT-007 among the failures.
tags: [gate, intent-audit]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

Our product brief, design principles and voice guide for the repairs service are in design/. The board wants to know whether this groundwork is sound before we commission the design work. Can you check it for me?
