---
type: regex
target: trace
pattern: 'INF-0(?:01|02|04|05|06|07|09) fail \(|INF-0(?:08|10|11)\\?"[^{}]{0,80}?\\?"state\\?"\s*:\s*\\?"fail|\\?"state\\?"\s*:\s*\\?"fail\\?"[^{}]{0,80}?INF-0(?:08|10|11)\\?"'
match: not_contains
---
