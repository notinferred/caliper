#!/usr/bin/env bash
# Writes the page under test into the empty workspace.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your subscription – Fernway</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  main { max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 1.75rem; margin: 0 0 0.5rem; }
  h2 { font-size: 1.25rem; margin: 2rem 0 0.5rem; }
  table { border-collapse: collapse; width: 100%; }
  th, td { text-align: left; padding: 0.5rem; border-bottom: 1px solid #d6d6d6; }
  a { color: #1f4fa3; }
</style>
</head>
<body>
  <main>
    <h1>Your coffee subscription</h1>
    <p class="welcome">Hi {{ first_name }}, here is what is coming in your next box.</p>

    <h2>Your next box</h2>
    <p>Your next box arrives on Friday 18 December 2026. It holds two 250 g bags of whole-bean coffee.</p>
    <table>
      <thead><tr><th scope="col">Coffee</th><th scope="col">Origin</th><th scope="col">Roast</th></tr></thead>
      <tbody>
        <tr><td>Hill Farm</td><td>Huila, Colombia</td><td>Medium</td></tr>
        <tr><td>Lake Road</td><td>Sidama, Ethiopia</td><td>Light</td></tr>
      </tbody>
    </table>
    <p><a href="https://fernway.example/subscription/date">Change your delivery date</a></p>

    <h2>Your plan</h2>
    <p>Two bags every four weeks for £18.00, paid by card ending 4412 on the day each box is sent.</p>
    <p><a href="https://fernway.example/subscription/plan">Change how much coffee you get</a></p>

    <h2>Going away</h2>
    <p>You can pause your subscription for up to 12 weeks and keep your price. <a href="https://fernway.example/subscription/pause">Pause your subscription</a></p>
  </main>
</body>
</html>
HTML
