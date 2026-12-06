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
cat > orders.html <<'FILE1'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orders</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #fff; }
  main { max-width: 42rem; margin: 0 auto; padding: 2rem 1rem; }
  
</style>
</head>
<body>
<main>
<h1>Orders</h1><table id="orders"><thead><tr><th>Order</th><th>Date</th><th>Total</th></tr></thead><tbody></tbody></table><script>fetch("/api/orders").then(r=>r.json()).then(rows=>{const b=document.querySelector("tbody");rows.forEach(o=>{b.insertAdjacentHTML("beforeend","<tr><td>"+o.id+"</td><td>"+o.date+"</td><td>"+o.total+"</td></tr>")})})</script>
</main>
</body>
</html>
FILE1
