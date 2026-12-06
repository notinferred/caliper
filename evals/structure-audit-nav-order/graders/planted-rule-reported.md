---
type: regex
target: last_message
flags: i
pattern: 'STR-011\b[^\n]{0,120}\b(?:major|fail)|\b(?:major|fail)[^\n]{0,120}\bSTR-011\b'
---
