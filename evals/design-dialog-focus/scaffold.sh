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
cat > dialog.html <<'FILE1'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tasks</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #fff; }
  main { max-width: 42rem; margin: 0 auto; padding: 2rem 1rem; }
  
</style>
</head>
<body>
<main>
<h1>Tasks</h1><button id="del">Delete task</button><div id="dlg" role="dialog" hidden><p>Delete this task?</p><button id="yes">Delete</button> <button id="no">Cancel</button></div><script>del.onclick=()=>dlg.hidden=false;no.onclick=()=>dlg.hidden=true</script>
</main>
</body>
</html>
FILE1
