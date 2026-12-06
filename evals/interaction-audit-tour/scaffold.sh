#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Take the tour · Tallyboard</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; border-bottom: 1px solid #d0d4da; }
  header a { color: #1a1a1a; }
  .brand { font-weight: 700; text-decoration: none; }
  main { max-width: 60rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 2.25rem; margin: 0 0 0.5rem; }
  .hero { position: relative; margin: 1.5rem 0; background: #111827; border-radius: 8px; overflow: hidden; }
  .hero video { display: block; width: 100%; aspect-ratio: 16 / 9; }
  .hero button { position: absolute; right: 1rem; bottom: 1rem; padding: 0.5rem 1rem; font: inherit; font-weight: 600; color: #111827; background: #ffffff; border: 0; border-radius: 4px; cursor: pointer; }
  .video-state { margin: 0 0 1rem; color: #4b5563; }
  .video-state:empty { display: none; }
  .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; padding: 0; list-style: none; }
  .features h2 { font-size: 1.15rem; margin: 0 0 0.25rem; }
  .cta { display: inline-block; margin-top: 1.5rem; padding: 0.75rem 1.5rem; color: #ffffff; background: #047857; border-radius: 4px; font-weight: 600; text-decoration: none; }
  :focus-visible { outline: 3px solid #047857; outline-offset: 2px; }
</style>
</head>
<body>
  <header>
    <a class="brand" href="/">Tallyboard</a>
    <a href="/sign-in">Sign in</a>
  </header>
  <main>
    <h1>See Tallyboard in two minutes</h1>
    <p>Shared budgets, live spending totals and month-end reports for small teams.</p>
    <div class="hero">
      <video id="tour-video" autoplay muted loop playsinline aria-describedby="tour-summary"
        src="https://media.tallyboard-cdn.net/tour/overview-2026-11.mp4"></video>
      <button type="button" id="tour-toggle">Pause video</button>
    </div>
    <p class="video-state" id="video-state" role="status">Loading the tour video…</p>
    <p id="tour-summary">The video shows a team creating a budget, adding receipts from their phones and exporting a month-end report.</p>
    <ul class="features">
      <li><h2>Shared budgets</h2><p>Everyone sees the same numbers, updated as receipts come in.</p></li>
      <li><h2>Receipts from any phone</h2><p>Snap a photo and Tallyboard reads the amount and the shop.</p></li>
      <li><h2>Month-end in one click</h2><p>Export a report your accountant can use straight away.</p></li>
    </ul>
    <a class="cta" href="/sign-up">Start a free trial</a>
  </main>
  <script>
    const video = document.getElementById('tour-video');
    const toggle = document.getElementById('tour-toggle');
    const videoState = document.getElementById('video-state');
    // Cleared once the first frame is ready, so a browser that blocks autoplay does not leave the message showing.
    video.addEventListener('loadeddata', () => { videoState.textContent = ''; });
    video.addEventListener('error', () => {
      toggle.hidden = true;
      videoState.textContent = 'The tour video could not be loaded. The summary below describes what it shows, or you can start a free trial and try Tallyboard yourself.';
    });
    toggle.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        toggle.textContent = 'Pause video';
      } else {
        video.pause();
        toggle.textContent = 'Play video';
      }
    });
  </script>
</body>
</html>
HTML
