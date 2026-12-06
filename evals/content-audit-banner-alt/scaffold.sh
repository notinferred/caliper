#!/usr/bin/env bash
# Writes the page under test and its images into the empty workspace.
set -euo pipefail
mkdir -p img
cat > img/winter.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="120" viewBox="0 0 640 120">
  <rect width="640" height="120" fill="#1f3d2b"/>
  <circle cx="560" cy="30" r="5" fill="#ffffff"/><circle cx="600" cy="70" r="4" fill="#ffffff"/>
  <circle cx="520" cy="90" r="3" fill="#ffffff"/><circle cx="610" cy="20" r="3" fill="#ffffff"/>
  <text x="28" y="52" font-family="Georgia, serif" font-size="28" fill="#ffffff">Bought a Christmas gift?</text>
  <text x="28" y="88" font-family="Georgia, serif" font-size="22" fill="#f2d98d">You can return it until 31 January</text>
</svg>
SVG
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Returns and refunds – Fernway</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  main { max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 1.75rem; margin: 0 0 1rem; }
  h2 { font-size: 1.25rem; margin: 2rem 0 0.5rem; }
  .banner { display: block; width: 100%; height: auto; margin-bottom: 1.5rem; }
  a { color: #1f4fa3; }
</style>
</head>
<body>
  <main>
    <h1>Returns and refunds</h1>
    <img class="banner" src="img/winter.svg" alt="Fernway winter banner" width="640" height="120">

    <h2>How long you have</h2>
    <p>Usually you can send items back within 30 days of delivery, as long as they are unused and in their original packaging.</p>

    <h2>How to send something back</h2>
    <ol>
      <li>Go to your orders and choose the order the item came in.</li>
      <li>Select Start a return and pick the items you are sending back.</li>
      <li>Print the label we email you, or show the QR code at any ParcelLine drop-off point.</li>
    </ol>
    <p><a href="https://fernway.example/orders">Go to your orders</a></p>

    <h2>Refunds</h2>
    <p>We refund you to the card you paid with within five working days of the item reaching us. Returns are free: the label we email you is already paid for.</p>

    <h2>Items we cannot take back</h2>
    <p>For hygiene reasons we cannot take back opened coffee or tea. If one of these arrived damaged, <a href="https://fernway.example/help/contact">contact our support team</a> and we will replace it.</p>
  </main>
</body>
</html>
HTML
