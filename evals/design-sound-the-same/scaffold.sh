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
mkdir -p src
cat > src/strings.json <<'FILE1'
{
  "save": "Save",
  "cancel": "Nope, go back",
  "err": "ERROR: Invalid input (code 422)",
  "ok": "Yay! All done :)",
  "email_subject": "Notification regarding your task assignment",
  "empty": "No tasks. Please create a task in order to proceed."
}
FILE1
