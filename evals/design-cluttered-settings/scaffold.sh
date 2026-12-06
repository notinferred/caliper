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
cat > settings.html <<'FILE1'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Settings</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #fff; }
  main { max-width: 42rem; margin: 0 auto; padding: 2rem 1rem; }
  section{border:1px solid #ccc;padding:1rem;margin:0 0 1rem} button{padding:.4rem .8rem;margin-right:.3rem}
</style>
</head>
<body>
<main>
<h1>Settings</h1>
<section><h2>Profile</h2><p>Name, photo, bio, pronouns, time zone, language.</p><button>Edit</button> <button>Change photo</button> <button>Export</button></section>
<section><h2>Notifications</h2><p>Email, push, weekly digest, mentions, reminders, quiet hours.</p><button>Edit</button> <button>Mute all</button></section>
<section><h2>Billing</h2><p>Plan, invoices, payment method, tax details, seats.</p><button>Edit</button> <button>Upgrade</button> <button>Download invoices</button></section>
<section><h2>Security</h2><p>Password, two-step sign-in, sessions, API keys.</p><button>Edit</button> <button>Sign out everywhere</button></section>
<section><h2>Danger zone</h2><p>Delete workspace.</p><button>Delete</button></section>
</main>
</body>
</html>
FILE1
