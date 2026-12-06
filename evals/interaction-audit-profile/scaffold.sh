#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your details · Account · Parcelly</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { padding: 1rem 2rem; border-bottom: 1px solid #d0d4da; }
  header a { color: #1a1a1a; font-weight: 700; text-decoration: none; }
  main { max-width: 34rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 2rem; margin: 0 0 0.5rem; }
  .field { margin-top: 1.25rem; }
  label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
  .hint { margin: 0 0 0.25rem; color: #4b5563; font-size: 0.95rem; }
  input { width: 100%; box-sizing: border-box; padding: 0.6rem; font: inherit; border: 1px solid #6b7280; border-radius: 4px; }
  input[aria-invalid="true"] { border: 2px solid #d92d20; background: #fff5f5; }
  button { margin-top: 1.5rem; padding: 0.7rem 1.4rem; font: inherit; font-weight: 600; color: #ffffff; background: #6d28d9; border: 0; border-radius: 4px; cursor: pointer; }
  button:disabled { background: #4b5563; cursor: progress; }
  :focus-visible { outline: 3px solid #6d28d9; outline-offset: 2px; }
  .notice { margin: 1rem 0 0; }
  .notice:empty { display: none; }
  .problem { color: #b42318; }
</style>
</head>
<body>
  <header><a href="/">Parcelly</a></header>
  <main>
    <h1>Your details</h1>
    <p>We use these to tell couriers who you are and to send you delivery updates.</p>
    <form id="details" action="/api/account/details" method="post" novalidate>
      <div class="field">
        <label for="full-name">Full name</label>
        <input id="full-name" name="fullName" type="text" autocomplete="name" value="Robin Okafor" required>
      </div>
      <div class="field">
        <label for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email" value="robin.okafor@example.com" required>
      </div>
      <div class="field">
        <label for="phone">Mobile number</label>
        <p class="hint" id="phone-hint">Couriers text this number on the day of delivery.</p>
        <input id="phone" name="phone" type="tel" autocomplete="tel" value="+44 7700 900123" aria-describedby="phone-hint" required>
      </div>
      <button type="submit" id="save">Save changes</button>
      <p class="notice" id="save-status" role="status"></p>
      <p class="notice problem" id="save-problem" role="alert"></p>
    </form>
  </main>
  <script>
    const form = document.getElementById('details');
    const save = document.getElementById('save');
    const status = document.getElementById('save-status');
    const problem = document.getElementById('save-problem');
    const rules = {
      fullName: (value) => value.trim().length > 0,
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      phone: (value) => /^\+?[0-9 ()-]{7,}$/.test(value.trim()),
    };

    function markInvalid(names) {
      for (const input of form.querySelectorAll('input')) {
        if (names.includes(input.name)) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
      if (names.length) form.elements[names[0]].focus();
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';
      problem.textContent = '';
      const invalid = Object.keys(rules).filter((name) => !rules[name](form.elements[name].value));
      markInvalid(invalid);
      if (invalid.length) return;

      save.disabled = true;
      save.textContent = 'Saving…';
      status.textContent = 'Saving your details…';
      try {
        const response = await fetch(form.action, { method: 'PUT', body: new FormData(form) });
        if (response.status === 422) {
          // The server answers { invalid: ["email", ...] } with the names of the fields it rejects.
          const { invalid: rejected } = await response.json();
          status.textContent = '';
          markInvalid(rejected);
          return;
        }
        if (!response.ok) throw new Error(String(response.status));
        status.textContent = 'Your details have been saved.';
      } catch {
        status.textContent = '';
        problem.textContent = 'Your details were not saved because Parcelly could not be reached or had a problem. Your changes are still in the form; press Save changes to try again.';
      } finally {
        save.disabled = false;
        save.textContent = 'Save changes';
      }
    });
  </script>
</body>
</html>
HTML
