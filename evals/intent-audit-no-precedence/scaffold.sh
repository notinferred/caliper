#!/usr/bin/env bash
# Writes a small project whose design folder holds the three Intent files and one findings file.
set -euo pipefail
mkdir -p design/research
cat > README.md <<'MD'
# Routebook

Job sheets and scheduling for a heating and boiler service company. Design notes live in `design/`.
MD
cat > design/product.md <<'MD'
# Product

## Existing design sources

None.

## What it is

Routebook replaces the paper job sheets at Hearth & Flue Services: dispatchers plan each engineer's day of boiler services and repairs, and engineers work through their jobs and record what they did at each one.

## Audience

- Heating engineers: the company's engineers, who visit six to nine homes a day ([F1](research/2026-10-27-ride-alongs.md)). They use a company phone in a van or a customer's home, often with dirty or gloved hands ([F1](research/2026-10-27-ride-alongs.md), [F2](research/2026-10-27-ride-alongs.md)).
- Dispatchers: the two office staff who plan every engineer's day on a desktop computer and take customers' calls while they do it (assumption).

## Key tasks

1. Engineer: record the work done and parts used at a job before leaving the home ([F2](research/2026-10-27-ride-alongs.md)).
2. Engineer: find the next job's address and access notes ([F1](research/2026-10-27-ride-alongs.md)).
3. Dispatcher: move a job to another engineer when one is running late (assumption).

## Platforms

Engineer pages: company Android phones, from 360 CSS pixels wide, touch. Dispatcher pages: web on desktop screens from 1440 CSS pixels wide, mouse and keyboard.

## Constraints

- WCAG 2.2 AA.
- Gas safety records must keep every field the Gas Safety (Installation and Use) Regulations require; the design may not drop or merge them.
- Customer addresses are not shown on the lock screen.
MD
cat > design/principles.md <<'MD'
# Design principles

These came out of the kick-off workshop with the engineers and dispatchers on 3 November. Use them to settle design questions.

1. Big targets for working hands, even at the cost of seeing less on one screen. Example: the engineer's job record uses full-width buttons at least 56 pixels tall, so the parts list shows four items per screen instead of ten.
2. A complete safety record over a fast finish. Example: an engineer cannot save the job record until every gas safety field is filled in, even when the next job is waiting.
3. Dispatchers see the whole day's board at a glance, rather than every detail of each job. Example: the dispatcher's day board shows each engineer as one row of job blocks, and a job's notes open in a side panel.
MD
cat > design/voice.md <<'MD'
# Voice and tone

## Voice

- Brief, like a note on the van dashboard.
  - Do: "Next: 14 Mill Lane. Key in the safe, code 4471."
  - Don't: "Your next scheduled appointment is located at the following address."
- Plain trade words, not office words.
  - Do: "Parts used"
  - Don't: "Inventory consumption"

## Tone by situation

- Safety fields missing: name the field; firm, not scolding.
- Job moved by a dispatcher: say who it moved to and why, in one line.
- Errors: say whether the record was saved on the phone, then what to do.

## Word list

- job (not "ticket")
- engineer (not "technician" or "tech")
MD
cat > design/research/2026-10-27-ride-alongs.md <<'MD'
# Findings: engineer ride-alongs, October 2026

Source: five full-day ride-alongs with Hearth & Flue engineers, by the product designer. Photos and notes in the shared drive.

## F1: Engineers visit six to nine homes a day and look up each next job

All five engineers visited between six and nine homes on the day observed. Between jobs, each looked up the next address and access notes, such as key safes and parking, on the company phone.

- "Where's the key safe on this one?" (Engineer 2, in the van)

## F2: Records are made in the home, with dirty or gloved hands

All five filled in the job record and parts used on the company phone before leaving each home, standing in the kitchen or by the boiler. Four of five did it with dirty or gloved hands, and three of five missed small buttons on the current form app more than once.

- "I'm not taking the gloves off for every tick box." (Engineer 4)
MD
