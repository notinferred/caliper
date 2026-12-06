#!/usr/bin/env bash
# Writes a small project whose design folder holds the three Intent files and one findings file.
set -euo pipefail
mkdir -p design/research
cat > README.md <<'MD'
# Shiftwell

Shift scheduling for food bank volunteers. The app is not built yet; design work starts from the files in `design/`.
MD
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
