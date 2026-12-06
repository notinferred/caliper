---
type: regex
target: last_message
flags: i
pattern: 'STR-007\b[^\n]{0,120}\b(?:minor|fail)|\b(?:minor|fail)[^\n]{0,120}\bSTR-007\b'
---
