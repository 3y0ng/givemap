# Compassion Map

Build a simple, high-trust web app whose purpose is to encourage charitable donations through guided exploration, not overwhelming information.

The core interface is an interactive world map that helps users understand global needs and quickly find trustworthy ways to help.

Product goal

Encourage users to move from curiosity to action in under 60 seconds.

Target user

A socially conscious but time-poor user who wants to donate but feels overwhelmed by where to start or who to trust.

Core experience

A full-screen interactive world map as the homepage

One default cause lens selected on load

Clear, minimal UI with no clutter

Every interaction should push gently toward a donation decision

Causes (start small)

Clean water

Education access

Design the system so more causes can be added later.

Map behaviour

Countries are colour-coded by level of need for the selected cause

Hovering a country shows a small tooltip with 2–3 key stats

Clicking a country opens a right-hand side panel

Country side panel content

Country name and selected cause

A short human-centred description under 40 words

3–5 key stats with a visible source label

A short “why this matters” sentence

A list of up to 3 vetted organisations working in that country

Organisation cards

Each organisation card shows

Organisation name

One-sentence description of what they do

Region of operation

A clear “Donate” button that links externally

A small trust indicator showing it is a registered charity with public reporting

Do not include ads, popups, or email capture.

Donation philosophy

Do not guilt the user

Do not exaggerate impact

Do not use emotional manipulation

Keep language factual, respectful, and calm

Optional impact framing

If shown, use estimates only

Use ranges rather than precise claims

Clearly label estimates as typical or approximate

UI tone and style

Minimalist

Calm

Neutral colour palette

Accessible contrast

Smooth transitions

No heavy animations

No gamification visuals

Tech constraints

Use a modern frontend stack

Vector-based map

Data can be static JSON for now

Structure the code so countries, causes, stats, and organisations are modular

MVP scope

Two causes only

Around 30–50 countries

No user accounts

No in-platform payments

External donation links only

Fast load time is a priority

Success criteria

Clear path from map interaction to donation click

User can understand why a country needs help in under 10 seconds

User never feels overwhelmed by choice

Output required

Page structure

Component breakdown

Interaction flow

Example placeholder copy for one country and one organisation

Suggested data schema for causes, countries, stats, and organisations

Build this as a focused, production-ready MVP, not a concept mockup.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://givemap.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/876ebb49-199a-495f-83fc-9f335afb39e2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
