# Week One: Survive the Scam

A 5-minute 3D game for CST339 (Management of Cybersecurity, USM), built with Three.js. You play a new international student who just moved into a hostel room in Penang. Each day something happens: the phone rings, an email lands on the laptop, someone knocks on the door. Walk over, decide what to do, and watch your **savings** and **account locks** react. Wrong moves play out safely, then a "why" screen explains the red flag, the trick and the right move.

**Key message:** Pause. Check. Lock.
**Topics:** #1 Phishing and social engineering · #2 Password management and MFA · #8 Incident reporting

## How a play goes

1. Title screen with the consent line, then optional country and level of study
2. Orientation check: 3 warm-up questions (baseline)
3. Days 1 to 6 in the 3D room:
   - a marker shows which object needs you (phone, laptop or door)
   - walk there (tap the floor, WASD / arrow keys, or press **Go there**)
   - the scenario opens on that device; pick a choice (click or keys 1–3)
   - coins fly out or a green shield pops, the HUD updates, then the "why" screen
   - go to sleep: the room turns to night and the next day starts
4. Score out of 6 with a band (6 *Scam-proof*, 4–5 *Almost there*, 0–3 *Play again*), savings and locks left
5. Exit check: the same 3 questions again, plus a 1–5 rating
6. Downloadable badge and the Pause. Check. Lock. card

**HUD:** day, savings (start RM 6,000), 3 security locks, stars (score). Reporting on Day 6 recovers half of any money lost.

Every play is saved anonymously as one row in a Google Sheet, so the game produces the evaluation data for section (f) while people play.

## Run it locally

No build step. Three.js loads from a CDN through an import map. ES modules need a local server (opening `index.html` directly will not work):

```bash
python -m http.server 5173
# or: npm start
```

Open http://localhost:5173.

Tests for the scoring and branching rules:

```bash
npm test
```

## Project layout

```
index.html            page shell
css/style.css         all styling (visual identity tokens at the top)
js/content.js         every word of game text: edit here
js/engine.js          scoring, Day 4 branching, bands, savings/locks (pure, tested)
js/world.js           Three.js room, player movement, objects, effects, day/night
js/game.js            game flow, HUD, popups, data tracking
js/sync.js            sends anonymous progress to the Google Sheet
js/badge.js           draws the finish badge (PNG)
js/config.js          endpoint URL, deletion date, game version
apps-script/Code.gs   Google Apps Script that writes rows into the Sheet
tests/                node:test unit tests
scripts/              regenerates docs/CONTENT.md from content.js
docs/                 PRD, setup, content script, data dictionary
```

## Docs

- [docs/PRD.md](docs/PRD.md): product requirements and scope
- [docs/SETUP.md](docs/SETUP.md): connect the Google Sheet and publish on GitHub Pages
- [docs/CONTENT.md](docs/CONTENT.md): full game script for fact-checking
- [docs/DATA.md](docs/DATA.md): what each column in the response sheet means and how it maps to section (f)

## Team

| P | Package | Who |
|---|---|---|
| P1 | Evidence and evaluation | Rohit |
| P2 | Strategy and plan | to confirm |
| P3 | Game | Fatra |
| P4 | Video | Leena |
| P5 | Promotion and report finish | to confirm |

All scenarios are fictional. Names, numbers and domains in the game are made up.

If a device has no WebGL, the game falls back to the same popups over a plain background, so nobody is locked out.
