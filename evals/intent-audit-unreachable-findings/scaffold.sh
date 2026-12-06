#!/usr/bin/env bash
# Writes a small project whose design folder holds the three Intent files; its research lives elsewhere.
set -euo pipefail
mkdir -p design
cat > design/product.md <<'MD'
# Product

## Existing design sources

The university's digital design system (colours, type, form components) applies; see the design system site on the university intranet.

## What it is

CampusRide is the app for renting the university's shared bikes: riders find a bike at a dock, unlock it, ride and return it, and the fleet team keeps bikes repaired and docks stocked.

## Audience

Findings are kept in the research team's repository on the university intranet, one page per study.

- Student riders: undergraduates who ride between lectures on short trips of under ten minutes ([F2](https://research.campusride.internal/studies/2026-10-rider-diaries#F2)). They unlock bikes with a phone in one hand, often in a hurry and in the rain ([F3](https://research.campusride.internal/studies/2026-10-rider-diaries#F3)).
- Fleet technicians: the four staff who move and repair bikes across campus, using a work tablet in the van (assumption).

## Key tasks

1. Student rider: find the nearest dock with a free bike and unlock it ([F2](https://research.campusride.internal/studies/2026-10-rider-diaries#F2)).
2. Student rider: end a ride at a full dock without being charged extra (assumption).
3. Fleet technician: see which docks are empty or full and plan a restocking run (assumption).

## Platforms

Rider app: iOS and Android phones, from 360 points wide, touch. Technician pages: a 10-inch tablet, touch.

## Constraints

- WCAG 2.2 AA.
- Payments only through the university card system; CampusRide holds no card numbers.
- Ride locations are kept for 30 days, under the university's data protection policy.
MD
cat > design/principles.md <<'MD'
# Design principles

The principles are listed in the order they win when two conflict: an earlier principle wins over a later one.

1. Unlocking takes one hand and one tap, even at the cost of hiding ride options. Example: the student rider's home screen is the nearest dock with a large Unlock button; plans and ride history sit in a menu.
2. Riders are never charged for a dock problem, over recovering every fee. Example: when a student rider ends a ride at a full dock, the app accepts the nearest free space and waives the out-of-dock fee.
3. Technicians plan from the map, rather than from a list of alerts. Example: the fleet technician's tablet opens on a campus map with empty and full docks marked, and the restocking run is drawn on it.
MD
cat > design/voice.md <<'MD'
# Voice and tone

## Voice

- Quick and friendly, not cute.
  - Do: "Bike 214 unlocked. Ride safe."
  - Don't: "Woohoo, let's roll! Your trusty steed awaits!"
- Straight about money.
  - Do: "This ride cost £0.80. No extra charge for the full dock."
  - Don't: "Charges may apply."

## Tone by situation

- Unlock failures: say what to try next, then how to report the bike.
- Charges: amount first, then why.
- Errors: say whether the ride was ended, then what to do.

## Word list

- dock (not "station")
- ride (not "trip" or "journey")
MD
