#!/usr/bin/env bash
# Writes a small project with code and a README, and nothing else.
set -euo pipefail
mkdir -p src
cat > README.md <<'MD'
# Plotline

A waitlist for the Eastfield allotment society. People join the waitlist for a plot, and the committee offers plots as they come free.

## Development

    npm install
    npm run dev
MD
cat > package.json <<'JSON'
{
  "name": "plotline",
  "version": "0.1.0",
  "private": true,
  "scripts": { "dev": "vite", "build": "vite build" }
}
JSON
cat > src/index.html <<'HTML'
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Plotline</title></head>
<body>
  <main id="app"><h1>Join the allotment waitlist</h1></main>
  <script type="module" src="./main.js"></script>
</body>
</html>
HTML
cat > src/main.js <<'JS'
// Waitlist form goes here.
export const waitlist = [];
JS
