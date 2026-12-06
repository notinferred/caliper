#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Welcome · Fieldnote</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  .hero { padding: 4rem 1.5rem; background: linear-gradient(90deg, #1e4e8c 0%, #3b7fc4 55%, #5aa9e6 100%); }
  .hero-inner { max-width: 60rem; margin: 0 auto; }
  .hero h1 { margin: 0 0 0.75rem; font-size: 2.75rem; line-height: 1.15; color: #ffffff; }
  .hero p { margin: 0; max-width: 52rem; font-size: 1.25rem; color: #ffffff; }
  main { max-width: 60rem; margin: 0 auto; padding: 3rem 1.5rem 4rem; }
  h2 { font-size: 1.5rem; margin: 0 0 1.5rem; }
  .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1.5rem; margin: 0 0 2.5rem; padding: 0; list-style: none; counter-reset: step; }
  .steps li { padding: 1.25rem; border: 1px solid #c4c4c4; border-radius: 8px; counter-increment: step; }
  .steps li::before { content: "Step " counter(step); display: block; margin-bottom: 0.25rem; font-size: 0.875rem; font-weight: 600; color: #4a4a4a; }
  .steps h3 { margin: 0 0 0.5rem; font-size: 1.125rem; }
  .steps p { margin: 0; color: #333333; }
  .start { display: inline-block; padding: 0.75rem 1.25rem; font-weight: 600; color: #ffffff; background: #1f5fbf; border-radius: 6px; text-decoration: none; }
</style>
</head>
<body>
  <div class="hero">
    <div class="hero-inner">
      <h1>Welcome to Fieldnote, Amara</h1>
      <p>Your workspace is ready. Fieldnote keeps your team's research notes, recordings and highlights together in one searchable place, so findings are easy to share.</p>
    </div>
  </div>
  <main>
    <h2>Get set up in three steps</h2>
    <ol class="steps">
      <li>
        <h3>Invite your team</h3>
        <p>Add the people who run or watch your research sessions.</p>
      </li>
      <li>
        <h3>Import your notes</h3>
        <p>Bring in documents and spreadsheets from earlier studies.</p>
      </li>
      <li>
        <h3>Start a project</h3>
        <p>Group sessions by study so findings stay together.</p>
      </li>
    </ol>
    <a class="start" href="/projects/new">Start your first project</a>
  </main>
</body>
</html>
HTML
