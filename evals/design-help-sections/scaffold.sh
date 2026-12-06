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
mkdir -p help
cat > help/articles.txt <<'FILE1'
How to reset password
Inviting teammates
Billing FAQ
Export to CSV
Slack integration
Change your plan
Deleting a workspace
Notification settings
Keyboard shortcuts
What is a project
Assigning tasks
Recurring tasks
Invoices and receipts
Two-step sign-in
API keys
FILE1
