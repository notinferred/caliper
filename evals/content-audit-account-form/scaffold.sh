#!/usr/bin/env bash
# Writes the page under test and its script into the empty workspace.
set -euo pipefail

cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your account – Fernway</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  main { max-width: 36rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 1.75rem; margin: 0 0 0.5rem; }
  h2 { font-size: 1.25rem; margin: 2rem 0 0.5rem; }
  label { display: block; font-weight: 600; margin-top: 1rem; }
  .check label { display: inline; font-weight: 400; }
  .check { margin-top: 1rem; }
  input[type=text], input[type=email], input[type=tel] { width: 100%; box-sizing: border-box; padding: 0.5rem; font: inherit; border: 1px solid #6b6b6b; }
  .error { color: #a4161a; font-weight: 600; margin: 0.25rem 0 0; }
  .notice { padding: 0.75rem 1rem; margin-top: 1rem; border-left: 4px solid #1d5a2b; background: #eef6ef; }
  .notice.problem { border-color: #a4161a; background: #fbeeee; }
  button { margin-top: 1.5rem; padding: 0.6rem 1.2rem; font: inherit; color: #ffffff; background: #1f4fa3; border: 0; }
  a { color: #1f4fa3; }
</style>
</head>
<body>
  <main>
    <h1>Your account</h1>
    <p>Signed in as sam.rivera@example.com.</p>

    <h2>Contact details</h2>
    <form id="details" novalidate>
      <label for="full-name">Full name</label>
      <input type="text" id="full-name" name="fullName" autocomplete="name" value="Sam Rivera" aria-describedby="full-name-error">
      <p class="error" id="full-name-error" hidden></p>

      <label for="email">Email address</label>
      <input type="email" id="email" name="email" autocomplete="email" value="sam.rivera@example.com" aria-describedby="email-error">
      <p class="error" id="email-error" hidden></p>

      <label for="phone">Phone number (optional)</label>
      <input type="tel" id="phone" name="phone" autocomplete="tel" aria-describedby="phone-hint phone-error">
      <p id="phone-hint">We only call if there is a problem with a delivery.</p>
      <p class="error" id="phone-error" hidden></p>

      <div class="check">
        <input type="checkbox" id="news" name="news" checked>
        <label for="news">Email me about new products and offers</label>
      </div>

      <button type="submit">Save changes</button>
      <div id="save-result" role="status"></div>
    </form>

    <h2>Password</h2>
    <p>You last changed your password on 12 October 2026. <a href="https://fernway.example/account/password">Change your password</a></p>

    <h2>Close your account</h2>
    <p>Closing your account deletes your order history and saved addresses. <a href="https://fernway.example/account/close">Find out what happens when you close your account</a></p>
  </main>
  <script src="details.js"></script>
</body>
</html>
HTML

cat > details.js <<'JS'
// Checks the contact details form and saves it.
const form = document.getElementById('details');
const result = document.getElementById('save-result');

const messages = {
  nameMissing: 'Enter your full name.',
  emailMissing: 'Enter your email address.',
  emailFormat: 'Enter an email address in the correct format, like name@example.com.',
  phoneFormat: 'Enter a phone number using only digits and spaces, like 07700 900123.',
  saved: 'Your changes have been saved.',
  offline: 'We could not save your changes because the connection was lost. Check that you are online, then select Save changes again.',
  serverProblem: 'We could not save your changes because of a problem on our side. Try again in a few minutes. If it keeps happening, contact our support team at help@fernway.example.',
};

function showError(fieldId, text) {
  const error = document.getElementById(`${fieldId}-error`);
  error.textContent = text;
  error.hidden = !text;
  document.getElementById(fieldId).setAttribute('aria-invalid', text ? 'true' : 'false');
}

function check() {
  const name = form.fullName.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  showError('full-name', name ? '' : messages.nameMissing);
  showError('email', !email ? messages.emailMissing : /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? '' : messages.emailFormat);
  showError('phone', !phone || /^[0-9 ]+$/.test(phone) ? '' : messages.phoneFormat);
  return form.querySelector('.error:not([hidden])') === null;
}

function showResult(text, problem) {
  result.className = problem ? 'notice problem' : 'notice';
  result.textContent = text;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!check()) return;
  try {
    const response = await fetch('/api/account/details', { method: 'POST', body: new FormData(form) });
    if (response.ok) showResult(messages.saved, false);
    else showResult(messages.serverProblem, true);
  } catch {
    showResult(messages.offline, true);
  }
});
JS
