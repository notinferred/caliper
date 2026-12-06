#!/usr/bin/env bash
# Writes the page under test into the empty workspace. The page is inline so the case needs no other files.
set -euo pipefail
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>New meeting note · Minutely</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  header { padding: 1rem 2rem; border-bottom: 1px solid #d0d4da; }
  header a { color: #1a1a1a; font-weight: 700; text-decoration: none; }
  main { max-width: 44rem; margin: 0 auto; padding: 2rem 1rem; }
  h1 { font-size: 2rem; margin: 0 0 0.5rem; }
  .field { margin-top: 1.25rem; }
  label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
  .hint { margin: 0 0 0.25rem; color: #4b5563; font-size: 0.95rem; }
  input, textarea { width: 100%; box-sizing: border-box; padding: 0.6rem; font: inherit; border: 1px solid #6b7280; border-radius: 4px; }
  textarea { min-height: 14rem; font-family: ui-monospace, Menlo, monospace; tab-size: 2; }
  .actions { display: flex; gap: 1rem; align-items: center; margin-top: 1.5rem; }
  button { padding: 0.7rem 1.4rem; font: inherit; font-weight: 600; color: #ffffff; background: #b45309; border: 0; border-radius: 4px; cursor: pointer; }
  button:disabled { background: #4b5563; cursor: progress; }
  .actions a { color: #1d4ed8; }
  :focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
  .notice { margin: 1rem 0 0; }
  .notice:empty { display: none; }
  .problem { color: #b42318; }
</style>
</head>
<body>
  <header><a href="/">Minutely</a></header>
  <main>
    <h1>New meeting note</h1>
    <form id="note" action="/api/notes" method="post">
      <div class="field">
        <label for="title">Title</label>
        <input id="title" name="title" type="text" placeholder="Untitled meeting">
      </div>
      <div class="field">
        <label for="body">Notes</label>
        <p class="hint" id="body-hint">Write in Markdown. Indent a line to nest it under the one above.</p>
        <textarea id="body" name="body" aria-describedby="body-hint"></textarea>
      </div>
      <div class="actions">
        <button type="submit" id="save">Save note</button>
        <a href="/notes" id="back">Back to all notes</a>
      </div>
      <p class="notice" id="save-status" role="status"></p>
      <p class="notice problem" id="save-problem" role="alert"></p>
    </form>
  </main>
  <script>
    const form = document.getElementById('note');
    const body = document.getElementById('body');
    const save = document.getElementById('save');
    const status = document.getElementById('save-status');
    const problem = document.getElementById('save-problem');

    let unsaved = false;
    form.addEventListener('input', () => { unsaved = true; });
    document.getElementById('back').addEventListener('click', (event) => {
      if (unsaved && !window.confirm('Leave without saving? The changes to this note will be lost.')) event.preventDefault();
    });
    window.addEventListener('beforeunload', (event) => {
      if (unsaved) event.preventDefault();
    });

    // Tab indents the current line and Shift+Tab outdents it, as in a code editor.
    body.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      event.preventDefault();
      const start = body.selectionStart;
      const lineStart = body.value.lastIndexOf('\n', start - 1) + 1;
      if (event.shiftKey) {
        if (body.value.startsWith('  ', lineStart)) {
          body.setRangeText('', lineStart, lineStart + 2, 'preserve');
          body.selectionStart = body.selectionEnd = Math.max(lineStart, start - 2);
        }
      } else {
        body.setRangeText('  ', lineStart, lineStart, 'preserve');
        body.selectionStart = body.selectionEnd = start + 2;
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      save.disabled = true;
      save.textContent = 'Saving…';
      status.textContent = 'Saving your note…';
      problem.textContent = '';
      try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
        if (!response.ok) throw new Error(String(response.status));
        unsaved = false;
        status.textContent = 'Note saved.';
      } catch {
        status.textContent = '';
        problem.textContent = 'Your note was not saved because Minutely could not be reached or had a problem. Your note is still here; press Save note to try again.';
      } finally {
        save.disabled = false;
        save.textContent = 'Save note';
      }
    });
  </script>
</body>
</html>
HTML
