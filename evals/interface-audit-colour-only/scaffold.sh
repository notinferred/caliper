#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Create your account · Quillmate</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #f6f7f9; }
  main { max-width: 28rem; margin: 3rem auto; padding: 2rem; background: #ffffff; border: 1px solid #d0d4da; border-radius: 8px; }
  h1 { font-size: 1.75rem; line-height: 1.25; margin: 0 0 0.5rem; }
  .lead { margin: 0 0 0.5rem; color: #4a4a4a; }
  .legend { margin: 0 0 1.5rem; font-size: 0.875rem; color: #4a4a4a; }
  .field { margin-bottom: 1.25rem; }
  label { display: block; margin-bottom: 0.25rem; font-weight: 600; }
  label.req { color: #b3261e; }
  input, select { width: 100%; padding: 0.5rem 0.625rem; font: inherit; color: #1a1a1a; background: #ffffff; border: 1px solid #767676; border-radius: 4px; }
  .hint { margin: 0.25rem 0 0; font-size: 0.875rem; color: #4a4a4a; }
  .terms { display: flex; gap: 0.5rem; align-items: flex-start; margin: 1.5rem 0; }
  .terms input { width: auto; margin-top: 0.3rem; }
  .terms label { font-weight: 400; margin: 0; }
  .terms a { color: #1f5fbf; text-decoration: underline; }
  button { width: 100%; padding: 0.75rem 1rem; font: inherit; font-weight: 600; color: #ffffff; background: #1f5fbf; border: 0; border-radius: 6px; cursor: pointer; }
  .switch { margin: 1.25rem 0 0; text-align: center; }
  .switch a { color: #1f5fbf; text-decoration: underline; }
</style>
</head>
<body>
  <main>
    <h1>Create your account</h1>
    <p class="lead">Start writing with your team in a couple of minutes.</p>
    <p class="legend">Fields with a red label must be filled in.</p>
    <form action="/signup" method="post">
      <div class="field">
        <label class="req" for="full-name">Full name</label>
        <input id="full-name" name="full-name" autocomplete="name" required>
      </div>
      <div class="field">
        <label class="req" for="work-email">Work email</label>
        <input id="work-email" name="work-email" type="email" autocomplete="email" required>
      </div>
      <div class="field">
        <label class="req" for="new-password">Password</label>
        <input id="new-password" name="new-password" type="password" autocomplete="new-password" aria-describedby="password-hint" required>
        <p class="hint" id="password-hint">At least 12 characters.</p>
      </div>
      <div class="field">
        <label for="company">Company</label>
        <input id="company" name="company" autocomplete="organization">
      </div>
      <div class="field">
        <label for="team-size">Team size</label>
        <select id="team-size" name="team-size">
          <option value="">Choose one</option>
          <option>Just me</option>
          <option>2 to 10</option>
          <option>11 to 50</option>
          <option>More than 50</option>
        </select>
      </div>
      <div class="terms">
        <input id="agree" name="agree" type="checkbox" required>
        <label for="agree">I agree to the <a href="/terms">terms of service</a>.</label>
      </div>
      <button type="submit">Create account</button>
    </form>
    <p class="switch">Already have an account? <a href="/login">Sign in</a></p>
  </main>
</body>
</html>
HTML
