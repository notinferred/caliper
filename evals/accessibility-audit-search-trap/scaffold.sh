#!/usr/bin/env bash
# Writes a small help site for volunteers: a home page and two articles that share one header, search and footer.
set -euo pipefail
mkdir -p img

cat > img/logo.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="150" height="36" viewBox="0 0 150 36">
  <rect x="2" y="6" width="24" height="24" rx="5" fill="none" stroke="#ffffff" stroke-width="3"/>
  <path d="M8 18 l5 5 l8 -10" fill="none" stroke="#ffffff" stroke-width="3"/>
  <text x="34" y="25" font-family="Verdana, sans-serif" font-size="18" font-weight="700" fill="#ffffff">Shiftwell</text>
</svg>
SVG

page_head() {
  cat <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$1</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #1a1a1a; background: #ffffff; }
  .skip { position: absolute; left: -999px; top: 0; z-index: 1; padding: 0.5rem 1rem; color: #1a1a1a; background: #ffffff; }
  .skip:focus { left: 0.5rem; top: 0.5rem; }
  :focus-visible { outline: 3px solid #1a1a1a; outline-offset: 2px; }
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.5rem; color: #ffffff; background: #2e6b3a; }
  header :focus-visible { outline-color: #ffffff; }
  .brand { display: inline-block; }
  .brand img { display: block; }
  header ul { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; list-style: none; margin: 0; padding: 0; }
  header nav a { display: inline-block; padding: 0.25rem 0; color: #ffffff; }
  header nav a[aria-current="page"] { font-weight: 700; text-decoration-thickness: 3px; }
  .search { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
  .search input { width: 12rem; max-width: 100%; padding: 0.4rem 0.5rem; font: inherit; color: #1a1a1a; background: #ffffff; border: 2px solid #ffffff; border-radius: 4px; }
  .search button { padding: 0.4rem 0.9rem; font: inherit; font-weight: 600; color: #2e6b3a; background: #ffffff; border: 2px solid #ffffff; border-radius: 4px; cursor: pointer; }
  main { max-width: 44rem; margin: 0 auto; padding: 2rem 1.5rem 3rem; }
  h1 { font-size: 2rem; line-height: 1.25; margin: 0 0 1rem; }
  h2 { font-size: 1.375rem; margin: 2rem 0 0.75rem; }
  main a { color: #1d4ed8; }
  main li + li { margin-top: 0.5rem; }
  .topics { list-style: none; padding: 0; }
  .topics li { padding: 1rem; border: 1px solid #c4c4c4; border-radius: 6px; }
  .topics li + li { margin-top: 1rem; }
  .topics a { font-weight: 600; font-size: 1.125rem; }
  .topics p { margin: 0.25rem 0 0; }
  footer { padding: 1.5rem; border-top: 1px solid #c4c4c4; }
  footer p { max-width: 41rem; margin: 0 auto 0.5rem; }
  footer a { color: #1d4ed8; }
</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header>
  <a class="brand" href="index.html"><img src="img/logo.svg" alt="Shiftwell help home" width="150" height="36"></a>
  <nav aria-label="Main">
    <ul>
      <li><a href="index.html"$( [ "$2" = home ] && printf ' aria-current="page"' )>Help home</a></li>
      <li><a href="sign-up.html"$( [ "$2" = sign-up ] && printf ' aria-current="page"' )>Sign up for a shift</a></li>
      <li><a href="cancel.html"$( [ "$2" = cancel ] && printf ' aria-current="page"' )>Cancel a shift</a></li>
    </ul>
  </nav>
  <form class="search" role="search" action="search.html" method="get">
    <label for="q">Search help</label>
    <input id="q" name="q" type="search">
    <button type="submit">Search</button>
  </form>
</header>
HTML
}

page_foot() {
  cat <<'HTML'
<footer>
  <p>Can't find what you need? <a href="mailto:help@shiftwell.example">Email the Shiftwell help team</a> and we'll reply within one working day.</p>
  <p>Shiftwell: shift scheduling for food bank volunteers.</p>
</footer>
<script>
  const box = document.getElementById('q');
  const topics = ['Cancel a shift', 'Change your phone number', 'Sign up for a shift', 'Swap a shift'];
  let typed = '';
  let current = -1;
  box.addEventListener('input', () => { typed = box.value; current = -1; });
  // Tab and Shift+Tab step through the help topics that start with what was typed, as in a command line; Escape goes back to the typed text.
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { box.value = typed; current = -1; return; }
    if (event.key !== 'Tab') return;
    event.preventDefault();
    const matches = topics.filter((topic) => topic.toLowerCase().startsWith(typed.trim().toLowerCase()));
    if (!matches.length) return;
    current = (current + (event.shiftKey ? matches.length - 1 : 1)) % matches.length;
    box.value = matches[current];
  });
</script>
</body>
</html>
HTML
}

{
  page_head "Shiftwell help for volunteers" home
  cat <<'HTML'
<main id="content">
  <h1>Shiftwell help for volunteers</h1>
  <p>Shiftwell is where your food bank posts its shifts each month. These guides show you how to use it on your phone or computer.</p>
  <h2>Help topics</h2>
  <ul class="topics">
    <li><a href="sign-up.html">Sign up for a shift</a><p>Find an open shift and add yourself to it.</p></li>
    <li><a href="cancel.html">Cancel a shift</a><p>Let your coordinator know you can't make it.</p></li>
  </ul>
</main>
HTML
  page_foot
} > index.html

{
  page_head "Sign up for a shift | Shiftwell help" sign-up
  cat <<'HTML'
<main id="content">
  <h1>Sign up for a shift</h1>
  <p>Your coordinator posts next month's shifts in the first week of each month. You can sign up for any shift that still has places.</p>
  <h2>Sign up in the app</h2>
  <ol>
    <li>Open <strong>Open shifts</strong>.</li>
    <li>Choose a day, then a shift with places left.</li>
    <li>Select <strong>Sign up</strong>.</li>
  </ol>
  <p>You'll see the day and time of your shift, and it appears under <strong>My shifts</strong>.</p>
  <nav aria-labelledby="related">
    <h2 id="related">Related help</h2>
    <ul>
      <li><a href="cancel.html">Cancel a shift</a></li>
    </ul>
  </nav>
</main>
HTML
  page_foot
} > sign-up.html

{
  page_head "Cancel a shift | Shiftwell help" cancel
  cat <<'HTML'
<main id="content">
  <h1>Cancel a shift</h1>
  <p>If you can no longer do a shift, cancel it in the app. Your coordinator is told straight away, so they can ask someone else.</p>
  <h2>Cancel in the app</h2>
  <ol>
    <li>Open <strong>My shifts</strong>.</li>
    <li>Choose the shift you can no longer do.</li>
    <li>Select <strong>Cancel this shift</strong>, then <strong>Yes, cancel it</strong>.</li>
  </ol>
  <p>The shift goes back on the list so another volunteer can take it.</p>
  <h2>If the shift is today</h2>
  <p>Cancel it in the app in the same way. Thanks for letting us know: your coordinator has been told, so they can find cover.</p>
  <nav aria-labelledby="related">
    <h2 id="related">Related help</h2>
    <ul>
      <li><a href="sign-up.html">Sign up for a shift</a></li>
    </ul>
  </nav>
</main>
HTML
  page_foot
} > cancel.html
