#!/usr/bin/env bash
# Writes a small project whose design folder holds the three Intent files and one findings file.
set -euo pipefail
mkdir -p design/research src
cat > package.json <<'JSON'
{
  "name": "platewise",
  "version": "0.0.1",
  "private": true,
  "description": "School lunch pre-ordering",
  "scripts": { "dev": "vite" }
}
JSON
cat > src/main.js <<'JS'
// Entry point; screens to follow once the design is agreed.
document.querySelector('#app').textContent = 'Platewise';
JS
cat > design/product.md <<'MD'
# Product

## Existing design sources

The trust's colour palette and logo are in `src/brand/` (to be added by the trust's comms team).

## What it is

Platewise lets parents at the trust's 14 primary schools choose their child's school lunch for the coming week, and gives each school kitchen the count of every meal to prepare each day.

## Audience

- Parents and carers of primary school children, ordering for one to three children ([F1](research/2026-10-12-parent-and-kitchen-interviews.md)). Most order on a phone in the evening ([F1](research/2026-10-12-parent-and-kitchen-interviews.md)); some read English as a second language (assumption).
- Kitchen managers: the cook in charge of each school kitchen, who plans the next day's meals each afternoon and would read the count on the kitchen's shared tablet ([F2](research/2026-10-12-parent-and-kitchen-interviews.md)).

## Key tasks

1. Parent: choose next week's lunches for each child before the Thursday cut-off ([F1](research/2026-10-12-parent-and-kitchen-interviews.md)).
2. Parent: record a child's allergy or dietary need so unsafe meals cannot be chosen (assumption).
3. Kitchen manager: see tomorrow's count of each meal, by class ([F2](research/2026-10-12-parent-and-kitchen-interviews.md)).

## Platforms

Web. Parent pages: phones from 320 CSS pixels wide, touch. Kitchen pages: a 10-inch tablet in landscape, touch.
MD
cat > design/principles.md <<'MD'
# Design principles

The principles are listed in the order they win when two conflict: an earlier principle wins over a later one.

1. A child is never served a meal their allergy rules out, even when that slows ordering down. Example: when a parent picks a meal containing an allergen recorded for that child, the meal cannot be selected and the reason is shown next to it, rather than a warning the parent can dismiss.
2. A parent can order a whole week in one go, over offering a choice for every day separately. Example: next week's order is one screen per child with all five days, and "Same as last week" fills it in.
3. The kitchen count is readable from arm's length, at the cost of showing fewer details. Example: the kitchen manager's daily count shows each meal and its number in large type; the class breakdown opens on tap.
MD
cat > design/voice.md <<'MD'
# Voice and tone

## Voice

- Friendly and brief.
  - Do: "Done. Maya's lunches for next week are ordered."
  - Don't: "Your order submission has been received and is now being processed by our system."
- Clear about food safety, never vague.
  - Do: "Not available: contains milk, which Maya can't have."
  - Don't: "This item may not be suitable."

## Tone by situation

- Cut-off reminders: say the day and time and how many days are not yet chosen.
- Allergy blocks: name the allergen and the child; no apology, no exclamation marks.
- Errors: say whether the order was saved, then what to do.

## Word list

- lunch (not "meal plan" in parent pages)
- cut-off (not "deadline")
MD
cat > design/research/2026-10-12-parent-and-kitchen-interviews.md <<'MD'
# Findings: parent and kitchen interviews, October 2026

Source: ten parent interviews and four kitchen manager visits across four of the trust's primary schools, by the digital team.

## F1: Parents order for one to three children, on a phone in the evening

All ten parents ordered for between one and three children. Eight of ten did it on a phone, and those eight all did it in the evening after the children were in bed. All ten knew the Thursday cut-off for the next week's lunches.

- "It's a Wednesday night job, on my phone, once they're asleep." (Parent 4)

## F2: Kitchen managers plan from the afternoon count, on the shared tablet

All four kitchen managers planned the next day's meals in the afternoon, from a printed count, and said they would use the kitchen's shared tablet if the count were on it. Each wanted the count split by class for service.

- "Give me the numbers by two o'clock and by class and I'm happy." (Kitchen manager, School B)
MD
