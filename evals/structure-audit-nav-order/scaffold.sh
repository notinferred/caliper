#!/usr/bin/env bash
# Writes a small product site: a home page and three inner pages that share one header and footer.
set -euo pipefail

NAV_ITEMS='      <li><a href="index.html">Home</a></li>
      <li><a href="features.html">Features</a></li>
      <li><a href="pricing.html">Pricing</a></li>
      <li><a href="help.html">Help</a></li>'

head_html() {
  cat <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$1</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1c1c1c; background: #fff; }
  .skip { position: absolute; left: -999px; top: 0; background: #fff; padding: 0.5rem; }
  .skip:focus { left: 0.5rem; }
  header { display: flex; align-items: center; justify-content: space-between; padding: 1rem 2rem; border-bottom: 1px solid #ddd; }
  header .brand { font-weight: 700; color: #1c1c1c; text-decoration: none; font-size: 1.25rem; }
  header nav ul, footer nav ul { list-style: none; display: flex; gap: 1.5rem; margin: 0; padding: 0; }
  header nav a, footer a { color: #1d4ed8; }
  main { max-width: 48rem; margin: 0 auto; padding: 2rem 1rem; }
  .cards { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
  .cards li { border: 1px solid #ddd; padding: 1rem; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #ccc; padding: 0.5rem; text-align: left; }
  footer { border-top: 1px solid #ddd; padding: 1.5rem 2rem; display: flex; justify-content: space-between; }
</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header>
  <a class="brand" href="index.html">Fernbook</a>
  <nav aria-label="Main">
    <ul>
$2
    </ul>
  </nav>
</header>
HTML
}

foot_html() {
  cat <<'HTML'
<footer>
  <nav aria-label="Footer">
    <ul>
      <li><a href="features.html">Features</a></li>
      <li><a href="pricing.html">Pricing</a></li>
      <li><a href="help.html">Help</a></li>
    </ul>
  </nav>
  <p>Questions? Email <a href="mailto:hello@fernbook.example">hello@fernbook.example</a></p>
</footer>
</body>
</html>
HTML
}

{
  head_html "Fernbook: online booking for small studios" "$NAV_ITEMS"
  cat <<'HTML'
<main id="content">
  <h1>Bookings that run themselves</h1>
  <p>Fernbook takes appointments, sends reminders and collects deposits for yoga studios, salons and small clinics.</p>
  <h2>Find out more</h2>
  <ul class="cards">
    <li><h3><a href="features.html">Features</a></h3><p>Calendars, reminders, deposits and staff rotas.</p></li>
    <li><h3><a href="pricing.html">Pricing</a></h3><p>Three plans, billed monthly, cancel any time.</p></li>
    <li><h3><a href="help.html">Help</a></h3><p>Guides, answers to common questions and how to reach us.</p></li>
  </ul>
</main>
HTML
  foot_html
} > index.html

{
  head_html "Features | Fernbook" '      <li><a href="index.html">Home</a></li>
      <li><a href="pricing.html">Pricing</a></li>
      <li><a href="features.html">Features</a></li>
      <li><a href="help.html">Help</a></li>'
  cat <<'HTML'
<main id="content">
  <h1>Features</h1>
  <p>Everything a small studio needs to take bookings without a phone call.</p>
  <h2>Online calendar</h2>
  <p>Clients see your free slots and book in a few taps. You set opening hours, breaks and how far ahead people can book.</p>
  <h2>Reminders</h2>
  <p>Fernbook sends each client a reminder before their appointment, so fewer people forget to turn up.</p>
  <ul>
    <li>Email reminder the day before</li>
    <li>Text message reminder two hours before</li>
    <li>A link to cancel or move the booking</li>
  </ul>
  <h2>Deposits</h2>
  <p>Ask for a deposit when a client books. It is taken off the final bill.</p>
  <nav aria-labelledby="related">
    <h2 id="related">Related pages</h2>
    <ul>
      <li><a href="pricing.html">Compare plans and prices</a></li>
      <li><a href="help.html">Read the setup guides</a></li>
    </ul>
  </nav>
</main>
HTML
  foot_html
} > features.html

{
  head_html "Pricing | Fernbook" "$NAV_ITEMS"
  cat <<'HTML'
<main id="content">
  <h1>Pricing</h1>
  <p>Every plan includes the online calendar and email reminders.</p>
  <table>
    <caption>Monthly plans</caption>
    <thead>
      <tr><th scope="col">Plan</th><th scope="col">Price per month</th><th scope="col">Staff</th><th scope="col">Text reminders</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Solo</th><td>£12</td><td>1</td><td>No</td></tr>
      <tr><th scope="row">Studio</th><td>£29</td><td>Up to 5</td><td>Yes</td></tr>
      <tr><th scope="row">Clinic</th><td>£59</td><td>Up to 20</td><td>Yes</td></tr>
    </tbody>
  </table>
  <nav aria-labelledby="related">
    <h2 id="related">Related pages</h2>
    <ul>
      <li><a href="features.html">See what each feature does</a></li>
    </ul>
  </nav>
</main>
HTML
  foot_html
} > pricing.html

{
  head_html "Help | Fernbook" "$NAV_ITEMS"
  cat <<'HTML'
<main id="content">
  <h1>Help</h1>
  <p>Guides for setting up and running your Fernbook account.</p>
  <h2>Getting started</h2>
  <ol>
    <li>Add your opening hours.</li>
    <li>Add your services and their prices.</li>
    <li>Share your booking link with clients.</li>
  </ol>
  <h2>Common questions</h2>
  <h3>Can clients cancel their own bookings?</h3>
  <p>Yes. Every reminder has a link to cancel or move the booking.</p>
  <h3>Can I change plan later?</h3>
  <p>Yes, from your account settings, at any time.</p>
</main>
HTML
  foot_html
} > help.html
