#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Billing overview · Tallyhouse</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #f6f7f9; }
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.75rem 1.5rem; background: #ffffff; border-bottom: 1px solid #d0d4da; }
  .brand { font-weight: 700; }
  header p { margin: 0; color: #4a4a4a; }
  main { max-width: 68rem; margin: 0 auto; padding: 2rem 1.5rem 3rem; }
  .title-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; }
  h1 { font-size: 2rem; line-height: 1.2; margin: 0; }
  .actions { display: flex; gap: 0.75rem; }
  .button { padding: 0.625rem 1rem; font: inherit; font-weight: 600; border-radius: 6px; border: 2px solid #1f5fbf; color: #1f5fbf; background: #ffffff; cursor: pointer; }
  .button.primary { color: #ffffff; background: #1f5fbf; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; list-style: none; margin: 0 0 2.5rem; padding: 0; }
  .stat { padding: 1.25rem; background: #ffffff; border: 1px solid #d0d4da; border-radius: 8px; }
  .stat h2 { margin: 0 0 0.25rem; font-size: 0.9375rem; font-weight: 600; color: #4a4a4a; }
  .stat .figure { margin: 0 0 0.25rem; font-size: 1.75rem; font-weight: 700; }
  .stat .change { margin: 0; font-size: 0.875rem; color: #4a4a4a; }
  section { margin-bottom: 2.5rem; padding: 1.5rem; background: #ffffff; border: 1px solid #d0d4da; border-radius: 8px; }
  section h2 { margin: 0 0 1rem; font-size: 1.25rem; }
  .chart { display: flex; align-items: flex-end; gap: 1rem; max-width: 36rem; height: 13rem; margin: 0; padding: 0; list-style: none; }
  .chart li { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; }
  .chart .value { font-size: 0.875rem; font-weight: 600; margin-bottom: 0.25rem; }
  .chart .bar { display: block; width: 100%; max-width: 4.5rem; background: #1f5fbf; }
  .chart .month { font-size: 0.875rem; color: #4a4a4a; }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; min-width: 34rem; border-collapse: collapse; }
  th, td { padding: 0.625rem 0.75rem; text-align: left; border-bottom: 1px solid #d0d4da; }
  th { font-size: 0.875rem; color: #4a4a4a; }
  td.amount, th.amount { text-align: right; }
  .status { display: inline-block; padding: 0.125rem 0.5rem; font-size: 0.875rem; font-weight: 600; border-radius: 4px; border: 1px solid currentColor; }
  .status.paid { color: #1a6b32; background: #eaf6ee; }
  .status.overdue { color: #a11d1d; background: #fdeeee; }
  .status.pending { color: #5c4a00; background: #fbf5dc; }
</style>
</head>
<body>
  <header>
    <span class="brand">Tallyhouse</span>
    <p>Signed in as Priya Raman</p>
  </header>
  <main>
    <div class="title-row">
      <h1>Billing overview</h1>
      <div class="actions">
        <button class="button" type="button">Export CSV</button>
        <button class="button primary" type="button">New invoice</button>
      </div>
    </div>

    <ul class="stats">
      <li class="stat">
        <h2>Invoiced in November</h2>
        <p class="figure">$48,210</p>
        <p class="change">Up 12% from October</p>
      </li>
      <li class="stat">
        <h2>Paid in November</h2>
        <p class="figure">$41,980</p>
        <p class="change">87% of the amount invoiced</p>
      </li>
      <li class="stat">
        <h2>Overdue</h2>
        <p class="figure">$3,140</p>
        <p class="change">4 invoices past their due date</p>
      </li>
    </ul>

    <section aria-labelledby="chart-title">
      <h2 id="chart-title">Amount invoiced per month</h2>
      <ol class="chart">
        <li><span class="value">$31k</span><span class="bar" style="height: 93px"></span><span class="month">Jul</span></li>
        <li><span class="value">$36k</span><span class="bar" style="height: 108px"></span><span class="month">Aug</span></li>
        <li><span class="value">$39k</span><span class="bar" style="height: 117px"></span><span class="month">Sep</span></li>
        <li><span class="value">$43k</span><span class="bar" style="height: 129px"></span><span class="month">Oct</span></li>
        <li><span class="value">$48k</span><span class="bar" style="height: 144px"></span><span class="month">Nov</span></li>
      </ol>
    </section>

    <section aria-labelledby="recent-title">
      <h2 id="recent-title">Recent invoices</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th scope="col">Invoice</th><th scope="col">Customer</th><th scope="col">Due</th><th scope="col">Status</th><th scope="col" class="amount">Amount</th></tr>
          </thead>
          <tbody>
            <tr><td>INV-2041</td><td>Brightwater Studio</td><td>28 Nov</td><td><span class="status paid">Paid</span></td><td class="amount">$2,400</td></tr>
            <tr><td>INV-2040</td><td>Okafor &amp; Daughters</td><td>21 Nov</td><td><span class="status overdue">Overdue</span></td><td class="amount">$1,150</td></tr>
            <tr><td>INV-2039</td><td>Hollis Freight</td><td>15 Dec</td><td><span class="status pending">Awaiting payment</span></td><td class="amount">$6,800</td></tr>
            <tr><td>INV-2038</td><td>Meridian Dental</td><td>14 Nov</td><td><span class="status paid">Paid</span></td><td class="amount">$920</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>
HTML
