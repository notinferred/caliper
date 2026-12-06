#!/usr/bin/env bash
# Writes a small project whose design folder holds the three Intent files and one findings file.
set -euo pipefail
mkdir -p design/research
cat > design/product.md <<'MD'
# Product

## Existing design sources

The association's web style guide (colours, type, logo) is at https://www.example.org/brand and applies unchanged.

## What it is

FixIt is the online service where tenants of Calder Valley Homes report a repair in their home and follow it until it is done, and where the repairs team triages and books those repairs.

## Audience

- Tenants: people renting one of the association's homes who need something repaired. They have a smartphone and use it for most things online ([F2](research/2026-09-30-tenant-research.md)), and most have no computer at home ([F2](research/2026-09-30-tenant-research.md)). Many find it hard to describe the fault in words and would rather show it ([F1](research/2026-09-30-tenant-research.md)).
- Repairs officers: the six staff in the repairs team who triage every report and book a contractor, working on desktop computers in the office with two screens (assumption).

## Key tasks

1. Tenant: report a repair, with a photo of the problem ([F1](research/2026-09-30-tenant-research.md)).
2. Tenant: see when the contractor is coming and change the appointment if needed ([F3](research/2026-09-30-tenant-research.md)).
3. Repairs officer: decide how urgent a reported repair is and book a contractor (assumption).

## Platforms

Tenant pages: web on phones from 320 CSS pixels wide, touch. Repairs officer pages: web on desktop screens from 1280 CSS pixels wide, mouse and keyboard.

## Constraints

- WCAG 2.2 AA.
- Emergency repairs (gas, flooding, no heating in winter) must direct tenants to the 24-hour phone line; the online form does not take them.
- Photos are kept for 12 months, under the association's retention policy.
MD
cat > design/principles.md <<'MD'
# Design principles

The principles are listed in the order they win when two conflict: an earlier principle wins over a later one.

1. Emergencies go to a person at once, even when the tenant has started the online form. Example: if a tenant picks "water coming through the ceiling" when reporting a repair, the form stops and shows the 24-hour number with a Call button.
2. Show it, don't describe it, over a complete written description. Example: reporting a repair starts with "Add a photo", and the text box is optional.
3. Repairs officers triage from one queue, rather than switching between tabs per trade. Example: the repairs officer's queue lists every new report with its photo thumbnail and lets them set urgency and book a contractor without leaving the row.
MD
cat > design/voice.md <<'MD'
# Voice and tone

## Voice

- Plain and human, not housing jargon.
  - Do: "When can someone come in to fix it?"
  - Don't: "Please indicate your access availability for operative attendance."
- Honest about timing.
  - Do: "A plumber will come on Tuesday 14 October, between 8 and 12."
  - Don't: "Your repair has been scheduled."

## Tone by situation

- Emergencies: short, direct, one action: call the number.
- Appointment changes: confirm the new date and time first.
- Errors: say whether the report was sent, then what to try.

## Word list

- repair (not "job" or "works order")
- home (not "property" or "unit")
MD
cat > design/research/2026-09-30-tenant-research.md <<'MD'
# Findings: tenant interviews and repairs call analysis, September 2026

Source: twelve home-visit interviews with tenants who had reported a repair in the last six months, and a review of 200 calls to the repairs line from August 2026. Notes in the research folder on the shared drive.

## F1: Tenants struggle to describe faults and would rather show them

In 61 of 200 calls the officer could not tell what the fault was from the tenant's description. Nine of twelve tenants interviewed said they would rather send a photo than describe the problem.

- "I don't know what the thing under the sink is called, I can just show you." (Tenant 7)

## F2: Tenants have smartphones; some have no computer at home

All twelve tenants interviewed had a smartphone and used it for most things online. Three of twelve had no computer at home.

- "The laptop's my son's, he took it with him." (Tenant 3)

## F3: Missed appointments come from not knowing when the contractor is coming

Eight of twelve tenants had missed at least one contractor visit, and all eight said they had not known the time slot or could not change it without phoning.

- "They said Tuesday. Tuesday's a long day when you work." (Tenant 11)
MD
