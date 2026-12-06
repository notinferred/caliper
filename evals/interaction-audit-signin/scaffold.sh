#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sign in to Ledgerly</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #f6f7f9; }
  main { max-width: 26rem; margin: 3rem auto; padding: 2rem; background: #ffffff; border: 1px solid #d0d4da; border-radius: 8px; }
  h1 { font-size: 1.75rem; margin: 0 0 1.5rem; }
  .field { margin-bottom: 1.25rem; }
  label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
  input[type="text"], input[type="password"] { width: 100%; box-sizing: border-box; padding: 0.6rem; font: inherit; border: 1px solid #6b7280; border-radius: 4px; }
  input[aria-invalid="true"] { border-color: #b42318; }
  .remember { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; }
  .remember input { width: 1.25rem; height: 1.25rem; margin: 0; }
  .remember label { font-weight: 400; margin: 0; }
  .error { color: #b42318; margin: 0.25rem 0 0; font-size: 0.95rem; }
  .error:empty { display: none; }
  button { width: 100%; padding: 0.75rem; font: inherit; font-weight: 600; color: #ffffff; background: #1d4ed8; border: 0; border-radius: 4px; cursor: pointer; }
  button:disabled { background: #4b5563; cursor: progress; }
  :focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
  .notice { margin: 1rem 0 0; }
  .notice:empty { display: none; }
  .notice.problem { color: #b42318; }
  .links { margin: 1.5rem 0 0; padding: 0; list-style: none; }
  .links li { margin-top: 0.75rem; }
  a { color: #1d4ed8; }
</style>
</head>
<body>
  <main>
    <h1>Sign in to Ledgerly</h1>
    <form id="sign-in" action="/api/session" method="post" novalidate>
      <div class="field">
        <label for="username">Username</label>
        <input id="username" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required aria-describedby="username-error">
        <p class="error" id="username-error" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" autocomplete="current-password" required aria-describedby="password-error">
        <p class="error" id="password-error" aria-live="polite"></p>
      </div>
      <div class="remember">
        <input id="remember" name="remember" type="checkbox">
        <label for="remember">Keep me signed in on this device</label>
      </div>
      <button type="submit" id="submit">Sign in</button>
      <p class="notice" id="form-status" role="status"></p>
      <p class="notice problem" id="form-problem" role="alert"></p>
    </form>
    <ul class="links">
      <li><a href="/sign-in/email-link">Email me a sign-in link instead</a></li>
      <li><a href="/password/reset">Forgot your password?</a></li>
      <li><a href="/sign-up">Create an account</a></li>
    </ul>
  </main>
  <script>
    const form = document.getElementById('sign-in');
    const submit = document.getElementById('submit');
    const status = document.getElementById('form-status');
    const problem = document.getElementById('form-problem');
    const fields = {
      username: { input: document.getElementById('username'), error: document.getElementById('username-error'), missing: 'Enter your username.' },
      password: { input: document.getElementById('password'), error: document.getElementById('password-error'), missing: 'Enter your password.' },
    };

    function showFieldError(name, message) {
      fields[name].input.setAttribute('aria-invalid', 'true');
      fields[name].error.textContent = message;
    }

    function clearMessages() {
      for (const { input, error } of Object.values(fields)) {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
      }
      status.textContent = '';
      problem.textContent = '';
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearMessages();
      const missing = Object.keys(fields).filter((name) => fields[name].input.value.trim() === '');
      for (const name of missing) showFieldError(name, fields[name].missing);
      if (missing.length) {
        fields[missing[0]].input.focus();
        return;
      }

      submit.disabled = true;
      submit.textContent = 'Signing in…';
      status.textContent = 'Signing in…';
      try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
        if (response.ok) {
          status.textContent = 'Signed in. Opening your accounts…';
          window.location.assign('/accounts');
          return;
        }
        status.textContent = '';
        if (response.status === 404) {
          showFieldError('username', 'There is no account with this username. Check the spelling, or create an account.');
          fields.username.input.focus();
        } else if (response.status === 401) {
          showFieldError('password', 'This password is not right for this username. Try again, or reset your password.');
          fields.password.input.focus();
        } else {
          problem.textContent = 'Sign-in is not working right now. Your details are still filled in: try again in a minute.';
        }
      } catch {
        status.textContent = '';
        problem.textContent = 'We could not reach Ledgerly. Check your internet connection, then press Sign in again.';
      } finally {
        submit.disabled = false;
        submit.textContent = 'Sign in';
      }
    });
  </script>
</body>
</html>
HTML
