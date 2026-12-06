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
cat > checkout.html <<'FILE1'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Checkout</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #fff; }
  main { max-width: 42rem; margin: 0 auto; padding: 2rem 1rem; }
  label{display:block;margin-top:1rem;font-weight:600} input{width:100%;padding:.5rem;box-sizing:border-box} button{margin-top:1.5rem;padding:.6rem 1.2rem} button:focus,input:focus{outline:none} .opt{margin-top:1rem;cursor:pointer}
</style>
</head>
<body>
<main>
<h1>Checkout</h1>
<form action="/pay" method="post">
  <label for="n">Name on card</label><input id="n" name="n" autocomplete="cc-name">
  <label for="a">Address</label><input id="a" name="a">
  <label for="c">City</label><input id="c" name="c">
  <label for="z">Postcode</label><input id="z" name="z">
  <div class="opt" onclick="document.getElementById('c2').checked=!document.getElementById('c2').checked">Gift wrap</div>
  <input type="checkbox" id="c2">
  <button type="submit">Pay now</button>
</form>
</main>
</body>
</html>
FILE1
