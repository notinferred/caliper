#!/usr/bin/env bash
# Writes a small project: the design folder with the product brief, principles, voice guide and one findings file,
# and the volunteer help site built from it, a home page and two guides that share one header and footer.
set -euo pipefail
mkdir -p design/research img css

cat > design/product.md <<'MD'
# Product

## Existing design sources

None yet; this is a new product.

## What it is

Shiftwell is a web app in which a food bank's volunteer coordinator publishes the month's shifts and volunteers sign up for them, swap them and cancel them.

## Audience

- Volunteer coordinators: the staff at each food bank who schedule its volunteers, each managing 40 to 200 active volunteers ([F1](research/2026-09-18-coordinator-interviews.md)). They do the scheduling at a desk in the food bank office ([F1](research/2026-09-18-coordinator-interviews.md)) and today keep the rota in a spreadsheet ([F2](research/2026-09-18-coordinator-interviews.md)).
- Volunteers: people who give a few hours a month to sort and hand out food. They sign up from their own phones, and many are retired and use larger text settings on those phones (assumption).

## Key tasks

1. Coordinator: publish next month's shifts so volunteers can sign up ([F2](research/2026-09-18-coordinator-interviews.md)).
2. Coordinator: find a replacement when a volunteer cancels on the day of a shift ([F3](research/2026-09-18-coordinator-interviews.md)).
3. Volunteer: sign up for an open shift (assumption).
4. Volunteer: cancel a shift they can no longer do (assumption).

## Platforms

Web. The coordinator screens are designed for desktop screens from 1280 CSS pixels wide with a mouse and keyboard; the volunteer screens for phones from 320 CSS pixels wide with touch, and must still work with text enlarged to 200%.

## Constraints

- WCAG 2.2 AA.
- The food banks' network brand colours (green #2E6B3A and cream) are used for the header only.
- Volunteers' phone numbers are visible to coordinators only, under the network's data protection policy.
MD
cat > design/principles.md <<'MD'
# Design principles

Agreed with the coordinators' working group, September 2026.

The principles are listed in the order they win when two conflict: an earlier principle wins over a later one.

1. A shift is never left without cover by surprise, even when that means more steps for the volunteer. Example: when a volunteer cancels on the day of a shift, the cancel flow asks them to confirm and tells the coordinator at once, rather than cancelling in one tap.
2. Coordinators see the whole month at once, over showing more detail per shift. Example: the coordinator's month view shows each shift as one line with its filled and open places, and the names sit one click away.
3. Volunteers can finish in under a minute on a phone, rather than being shown everything the food bank does. Example: signing up for an open shift is one screen with the date, the time and a Sign up button; news and appeals stay off it.
MD
cat > design/voice.md <<'MD'
# Voice and tone

## Voice

- Warm, not gushing.
  - Do: "Thanks, Pat. You're down for Saturday 9:00 to 12:00."
  - Don't: "Amazing!!! You're a superstar volunteer!"
- Plain, not official.
  - Do: "You can cancel up to the day before."
  - Don't: "Cancellations must be submitted no later than 24 hours prior to the scheduled commencement of the shift."
- Direct about gaps, not alarming.
  - Do: "Saturday 9:00 still needs 2 people."
  - Don't: "URGENT: CRITICAL STAFFING SHORTFALL."

## Tone by situation

- Confirmations: name the shift, the day and the time, and stop.
- Cancellations on the day: thank the volunteer, then say the coordinator has been told.
- Errors: say what went wrong and what to do next, in that order.

## Word list

- shift (not "slot" or "session")
- sign up (verb), sign-up (noun)
- coordinator (not "admin")
MD
cat > design/research/2026-09-18-coordinator-interviews.md <<'MD'
# Findings: coordinator interviews, September 2026

Source: seven interviews with volunteer coordinators at seven food banks in the network, 45 minutes each, run by Dana and Femi. Notes and recordings are in the shared research folder.

## F1: Coordinators schedule 40 to 200 volunteers, from the office

All seven coordinators managed between 40 and 200 active volunteers. All seven did their scheduling at a desk in the food bank office.

- "We've got about 120 on the books, maybe 60 who come every month." (P3)
- "I only do the rota here at the office, never at home." (P5)

## F2: The month's rota is built and shared from a spreadsheet

All seven built the next month's rota in a spreadsheet and shared it with volunteers, by email or a printed sheet, so they could sign up.

- "First week of the month I copy last month's sheet and send it round." (P1)

## F3: Same-day cancellations are the hardest part of the job

Six of seven named finding a replacement after a same-day cancellation as the most stressful part of scheduling.

- "If someone drops out at seven in the morning, I'm phoning down the list until somebody says yes." (P6)
MD

cat > css/print.css <<'CSS'
header nav, footer { display: none; }
body { color: #000000; background: #ffffff; }
main a::after { content: " (" attr(href) ")"; }
CSS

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
<link rel="stylesheet" href="css/print.css" media="print">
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
</header>
HTML
}

page_foot() {
  cat <<'HTML'
<footer>
  <p>Can't find what you need? <a href="mailto:help@shiftwell.example">Email the Shiftwell help team</a> and we'll reply within one working day.</p>
  <p>Shiftwell: shift scheduling for food bank volunteers.</p>
</footer>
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
