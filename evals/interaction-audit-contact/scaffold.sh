#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Contact support · Harbor</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { padding: 1rem 2rem; border-bottom: 1px solid #d0d4da; }
  header a { color: #1a1a1a; font-weight: 700; text-decoration: none; }
  main { max-width: 36rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 2rem; margin: 0 0 0.5rem; }
  .field { margin-top: 1.25rem; }
  label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
  input, select, textarea { width: 100%; box-sizing: border-box; padding: 0.6rem; font: inherit; border: 1px solid #6b7280; border-radius: 4px; }
  textarea { min-height: 8rem; resize: vertical; }
  [aria-invalid="true"] { border-color: #b42318; }
  .error { color: #b42318; margin: 0.25rem 0 0; font-size: 0.95rem; }
  .error:empty { display: none; }
  button { margin-top: 1.5rem; padding: 0.7rem 1.4rem; font: inherit; font-weight: 600; color: #ffffff; background: #0f766e; border: 0; border-radius: 4px; cursor: pointer; }
  button:disabled { background: #4b5563; cursor: progress; }
  :focus-visible { outline: 3px solid #0f766e; outline-offset: 2px; }
  .notice { margin: 1rem 0 0; }
  .notice:empty { display: none; }
  .problem { color: #b42318; }
  footer { max-width: 36rem; margin: 2rem auto; padding: 1rem; border-top: 1px solid #d0d4da; display: flex; align-items: center; justify-content: space-between; color: #4b5563; font-size: 0.9rem; }
  .social { display: flex; gap: 4px; margin: 0; padding: 0; list-style: none; }
  .social a { display: block; width: 16px; height: 16px; color: #4b5563; }
  .social svg { display: block; width: 16px; height: 16px; }
</style>
</head>
<body>
  <header><a href="/">Harbor</a></header>
  <main>
    <h1>Contact support</h1>
    <p>Tell us what went wrong and we will reply by email within one working day.</p>
    <form id="contact" action="/api/support/requests" method="post" novalidate>
      <div class="field">
        <label for="name">Your name</label>
        <input id="name" name="name" type="text" autocomplete="name" required aria-describedby="name-error">
        <p class="error" id="name-error" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error">
        <p class="error" id="email-error" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="topic">What is it about?</label>
        <select id="topic" name="topic">
          <option value="billing">Billing and invoices</option>
          <option value="sync">Syncing between devices</option>
          <option value="account">My account</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" name="message" required aria-describedby="message-error"></textarea>
        <p class="error" id="message-error" aria-live="polite"></p>
      </div>
      <button type="submit" id="send">Send message</button>
      <p class="notice" id="send-status" role="status"></p>
      <p class="notice problem" id="send-problem" role="alert"></p>
    </form>
  </main>
  <footer>
    <span>© 2026 Harbor</span>
    <ul class="social">
      <li><a href="https://mastodon.example/@harbor" aria-label="Harbor on Mastodon"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/></svg></a></li>
      <li><a href="https://github.example/harbor" aria-label="Harbor on GitHub"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor"/></svg></a></li>
      <li><a href="https://linkedin.example/company/harbor" aria-label="Harbor on LinkedIn"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 15 15H1Z" fill="currentColor"/></svg></a></li>
    </ul>
  </footer>
  <script>
    const form = document.getElementById('contact');
    const send = document.getElementById('send');
    const status = document.getElementById('send-status');
    const problem = document.getElementById('send-problem');
    const checks = [
      { input: form.name, error: document.getElementById('name-error'), test: (value) => value.trim() !== '', message: 'Enter your name.' },
      { input: form.email, error: document.getElementById('email-error'), test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: 'Enter an email address like name@example.com, so we can reply.' },
      { input: form.message, error: document.getElementById('message-error'), test: (value) => value.trim() !== '', message: 'Tell us what went wrong.' },
    ];

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';
      problem.textContent = '';
      const failed = [];
      for (const check of checks) {
        const ok = check.test(check.input.value);
        check.error.textContent = ok ? '' : check.message;
        if (ok) check.input.removeAttribute('aria-invalid');
        else { check.input.setAttribute('aria-invalid', 'true'); failed.push(check); }
      }
      if (failed.length) {
        failed[0].input.focus();
        return;
      }

      send.disabled = true;
      send.textContent = 'Sending…';
      status.textContent = 'Sending your message…';
      try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
        if (response.status === 422) {
          // The server answers { errors: [{ field, message }] } for input it rejects.
          const { errors } = await response.json();
          status.textContent = '';
          for (const { field, message } of errors) {
            const check = checks.find((candidate) => candidate.input.name === field);
            check.error.textContent = message;
            check.input.setAttribute('aria-invalid', 'true');
          }
          checks.find((candidate) => candidate.input.name === errors[0].field).input.focus();
          return;
        }
        if (!response.ok) throw new Error(String(response.status));
        status.textContent = `Thanks, your message has been sent. We will reply to ${form.email.value.trim()} within one working day.`;
      } catch {
        status.textContent = '';
        problem.textContent = 'Your message was not sent because Harbor could not be reached or had a problem. Everything you typed is still here; press Send message to try again, or email help@harbor.example.';
      } finally {
        send.disabled = false;
        send.textContent = 'Send message';
      }
    });
  </script>
</body>
</html>
HTML
