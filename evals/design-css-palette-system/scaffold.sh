#!/usr/bin/env bash
# Writes the small files the request refers to into the empty workspace.
set -euo pipefail
mkdir -p design
cat > design/product.md <<'FILE0'
# Product

Northwind Tasks is a small team task tracker for agencies with 5 to 20 people.

## Audience
Project managers and designers at small agencies.

## Key tasks
- Create and assign tasks
- See what is due this week
- Invite teammates
FILE0
cat > styles.css <<'FILE1'
:root { --brand: #1f5fbf; }
body { font-family: Georgia, serif; color: #222; background: #fafafa; }
h1 { font-size: 34px; color: #1f5fbf; margin-bottom: 18px; }
h2 { font-size: 22px; color: #2563c9; margin-bottom: 10px; }
p { font-size: 15px; line-height: 1.55; color: #444; margin: 0 0 14px; }
a { color: #1d5bb8; }
.btn { background: #1f5fbf; color: #fff; padding: 9px 17px; border-radius: 5px; font-size: 14px; }
.btn-alt { background: #2a64c4; color: #fff; padding: 10px 18px; border-radius: 6px; font-size: 15px; }
.card { border: 1px solid #d9d9d9; padding: 22px; margin: 13px; box-shadow: 0 2px 6px rgba(0,0,0,.12); }
.muted { color: #8a8a8a; font-size: 12px; }
.tag { background: #e6efff; color: #1b4fa3; padding: 3px 7px; font-size: 11px; }
FILE1
