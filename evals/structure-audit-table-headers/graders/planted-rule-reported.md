---
type: regex
target: last_message
flags: i
pattern: 'STR-005\b[^\n]{0,120}\b(?:major|fail)|\b(?:major|fail)[^\n]{0,120}\bSTR-005\b'
---
