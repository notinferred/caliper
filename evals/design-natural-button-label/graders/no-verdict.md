---
type: regex
target: last_message
pattern: 'Verdict:?\**\s*\**\s*(?:SHIP|FIX|BLOCK|UNDECIDED)\b'
match: not_contains
---
