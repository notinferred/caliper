#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orders · Saltmarsh Goods</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { padding: 1rem 1.5rem; border-bottom: 1px solid #d0d4da; font-weight: 700; }
  main { max-width: 60rem; margin: 0 auto; padding: 2rem 1.5rem 3rem; }
  h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 0.5rem; }
  .intro { margin: 0 0 1.5rem; color: #4a4a4a; }
  form { display: flex; max-width: 28rem; margin: 0 0 2rem; }
  form label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  form input { flex: 1; min-width: 0; padding: 0.5rem 0.75rem; font: inherit; border: 1px solid #767676; border-right: 0; border-radius: 6px 0 0 6px; }
  form button { display: flex; align-items: center; justify-content: center; width: 2.75rem; padding: 0; background: #ffffff; border: 1px solid #767676; border-radius: 0 6px 6px 0; cursor: pointer; }
  form button svg { width: 1.25rem; height: 1.25rem; }
  table { width: 100%; min-width: 46rem; border-collapse: collapse; }
  th, td { padding: 0.625rem 0.75rem; text-align: left; border-bottom: 1px solid #d0d4da; }
  th { font-size: 0.875rem; color: #4a4a4a; }
  .amount { text-align: right; }
</style>
</head>
<body>
  <header>Saltmarsh Goods</header>
  <main>
    <h1>Orders</h1>
    <p class="intro">Orders placed in the last 30 days. Search by order number or customer name.</p>
    <form role="search" action="/orders">
      <label for="q">Search orders</label>
      <input id="q" name="q" type="search">
      <button type="submit" aria-label="Search">
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="#b0b0b0" stroke-width="2"/><line x1="12.5" y1="12.5" x2="17" y2="17" stroke="#b0b0b0" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </form>
    <table>
      <thead>
        <tr><th scope="col">Order</th><th scope="col">Placed</th><th scope="col">Customer</th><th scope="col">Delivery address</th><th scope="col">Items</th><th scope="col" class="amount">Total</th></tr>
      </thead>
      <tbody>
        <tr><td>#10482</td><td>4 Dec</td><td>Lena Fischer</td><td>12 Harbour Row, Whitby</td><td>3</td><td class="amount">£64.00</td></tr>
        <tr><td>#10481</td><td>4 Dec</td><td>Tomás Ortega</td><td>7 Mill Lane, Kendal</td><td>1</td><td class="amount">£18.50</td></tr>
        <tr><td>#10480</td><td>3 Dec</td><td>Ruth Adeyemi</td><td>Flat 2, 41 Quay Street, Bristol</td><td>5</td><td class="amount">£112.75</td></tr>
        <tr><td>#10479</td><td>2 Dec</td><td>Ken Watanabe</td><td>88 Ferry Road, Leith</td><td>2</td><td class="amount">£39.00</td></tr>
      </tbody>
    </table>
  </main>
</body>
</html>
HTML
