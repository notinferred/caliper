#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Account settings</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  main { max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 2rem; margin: 0 0 0.5rem; }
  label { display: block; font-weight: 600; margin-top: 1rem; }
  input { width: 100%; box-sizing: border-box; padding: 0.5rem; font: inherit; border: 1px solid #767676; }
  .hint { color: #b3b3b3; font-size: 0.875rem; margin: 0.25rem 0 0; }
  button { margin-top: 1.5rem; padding: 0.6rem 1.2rem; font: inherit; color: #ffffff; background: #1f5fbf; border: 0; }
</style>
</head>
<body>
  <main>
    <h1>Account settings</h1>
    <p>Change the name and email address shown on your account.</p>
    <label for="name">Display name</label>
    <input id="name" name="name" value="Sam">
    <p class="hint" id="name-hint">This is the name other people see.</p>
    <label for="email">Email address</label>
    <input id="email" name="email" type="email" value="sam@example.com">
    <button type="submit">Save changes</button>
  </main>
</body>
</html>
HTML
