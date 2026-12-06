#!/usr/bin/env bash
# Writes the page under test and the project's voice guide into the empty workspace.
set -euo pipefail
mkdir -p design
cat > design/voice.md <<'MD'
# Voice and tone

Voice is how Fernway sounds everywhere; tone is how that voice shifts with the situation.

## Voice

- **Plain, not clever.** Do: "Your order has left our warehouse." Don't: "Your goodies are on the move!"
- **Calm, not breathless.** Do: "Your box arrives on Friday." Don't: "Great news! Your box arrives Friday!!"
- **Helpful, not formal.** Do: "Choose a delivery day that suits you." Don't: "Please select your preferred delivery date from the options provided."

## Tone by situation

- **Errors:** say what happened and what to do next. No exclamation marks, and never blame the customer.
- **Confirmations:** one short sentence that says what has been done.
- **Empty states:** say why the space is empty and offer the next step.

## Rules for every screen

- Buttons and links use sentence case: "Save changes", not "Save Changes".
- Write dates as day, date and month: "Friday 18 December".
- Write prices with the pound sign and two decimal places: "£18.00".

## Word list

| Use | Not |
|---|---|
| order | purchase |
| delivery | shipping, shipment |
| parcel | package |
| sign in, sign out | log in, log out, login, logout |
| basket | cart, bag |
MD

cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your orders – Fernway</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; border-bottom: 1px solid #d6d6d6; }
  header form { margin: 0; }
  header button { font: inherit; padding: 0.4rem 0.9rem; color: #1f4fa3; background: #ffffff; border: 1px solid #1f4fa3; }
  main { max-width: 44rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 1.75rem; margin: 0 0 0.5rem; }
  table { border-collapse: collapse; width: 100%; margin-top: 1rem; }
  th, td { text-align: left; padding: 0.5rem; border-bottom: 1px solid #d6d6d6; }
  a { color: #1f4fa3; }
</style>
</head>
<body>
  <header>
    <span>Fernway · Sam Rivera</span>
    <form method="post" action="https://fernway.example/session/end">
      <button type="submit">Log out</button>
    </form>
  </header>
  <main>
    <h1>Your orders</h1>
    <p>Orders from the last 12 months. Select an order to see its items, track its parcel or start a return.</p>
    <table>
      <thead><tr><th scope="col">Order</th><th scope="col">Placed</th><th scope="col">Delivery</th><th scope="col">Total</th></tr></thead>
      <tbody>
        <tr><td><a href="https://fernway.example/orders/4821">Order 4821</a></td><td>Wednesday 2 December</td><td>Arriving Tuesday 8 December</td><td>£37.45</td></tr>
        <tr><td><a href="https://fernway.example/orders/4610">Order 4610</a></td><td>Monday 9 November</td><td>Delivered Thursday 12 November</td><td>£18.00</td></tr>
        <tr><td><a href="https://fernway.example/orders/4377">Order 4377</a></td><td>Saturday 10 October</td><td>Delivered Wednesday 14 October</td><td>£52.90</td></tr>
      </tbody>
    </table>
    <p>Looking for something older? <a href="https://fernway.example/help/contact">Contact our support team</a> for orders placed more than 12 months ago.</p>
  </main>
</body>
</html>
HTML
