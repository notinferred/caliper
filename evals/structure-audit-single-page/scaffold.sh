#!/usr/bin/env bash
# Writes one page saved from a larger site; its menu and footer link to pages that are not in the folder.
set -euo pipefail
cat > pricing.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pricing | Tidewell invoicing</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1f2933; background: #fff; }
  a { color: #1a56db; }
  .skip { position: absolute; left: -999px; top: 0; background: #fff; padding: 0.5rem; }
  .skip:focus { left: 0.5rem; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; border-bottom: 1px solid #e4e7eb; }
  header .brand { font-weight: 700; color: #1f2933; text-decoration: none; }
  header ul, footer ul { list-style: none; display: flex; gap: 1.5rem; margin: 0; padding: 0; }
  main { max-width: 50rem; margin: 0 auto; padding: 2rem 1rem; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #cbd2d9; padding: 0.5rem; text-align: left; }
  footer { border-top: 1px solid #e4e7eb; padding: 1.5rem 2rem; display: flex; justify-content: space-between; }
</style>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header>
  <a class="brand" href="https://tidewell.example/">Tidewell</a>
  <nav aria-label="Main">
    <ul>
      <li><a href="https://tidewell.example/">Home</a></li>
      <li><a href="https://tidewell.example/invoices">Sending invoices</a></li>
      <li><a href="https://tidewell.example/payments">Getting paid</a></li>
      <li><a href="https://tidewell.example/pricing" aria-current="page">Pricing</a></li>
      <li><a href="https://tidewell.example/help">Help</a></li>
    </ul>
  </nav>
</header>
<main id="main">
  <h1>Pricing</h1>
  <p>Send your first ten invoices free. After that, pick the plan that fits how often you bill.</p>
  <table>
    <caption>Plans, billed monthly</caption>
    <thead>
      <tr><th scope="col">Plan</th><th scope="col">Price per month</th><th scope="col">Invoices per month</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Starter</th><td>£8</td><td>25</td></tr>
      <tr><th scope="row">Growing</th><td>£19</td><td>200</td></tr>
      <tr><th scope="row">Unlimited</th><td>£39</td><td>No limit</td></tr>
    </tbody>
  </table>
  <h2>Every plan includes</h2>
  <ul>
    <li>Card and bank transfer payments</li>
    <li>Automatic reminders for late invoices</li>
    <li>Exports for your accountant</li>
  </ul>
</main>
<footer>
  <nav aria-label="Footer">
    <ul>
      <li><a href="https://tidewell.example/invoices">Sending invoices</a></li>
      <li><a href="https://tidewell.example/payments">Getting paid</a></li>
      <li><a href="https://tidewell.example/help">Help</a></li>
    </ul>
  </nav>
  <p>Need a hand? Call 020 7946 0321, weekdays 9am to 5pm.</p>
</footer>
</body>
</html>
HTML
