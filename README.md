# Week One: Survive the Scam

A 5-minute 3D visual-novel game for CST339 (Management of Cybersecurity, USM), built with Three.js. You play a new international student who just moved into a hostel room in Penang. Each day something happens: the phone rings, an email lands on the laptop, someone knocks on the door. Walk over and the scene plays out visual-novel style, with character portraits, dialogue and a choice menu. Your **savings** and **account locks** react to what you pick. Afterwards your senior buddy **Aina** explains the red flag, the trick and the right move.

**Key message:** Pause. Check. Lock.
**Topics:** #1 Phishing and social engineering · #2 Password management and MFA · #8 Incident reporting

## How a play goes

1. Title screen with the consent line, then hostel check-in (optional country from a full list of countries, and level of study)
2. Prologue: Aina introduces herself and Pause. Check. Lock.
3. Orientation check: 3 warm-up questions (baseline)
4. Days 1 to 6 in the 3D room:
   - a marker shows which object needs you (phone, laptop or door)
   - walk there (tap the floor, WASD / arrow keys, or press **Go there**)
   - the scene plays as a visual novel: callers appear in a phone frame, visitors at the door in person, emails and alerts as cards
   - pick a choice (tap or keys 1–3); the character reacts, coins fly or a shield pops, the HUD updates
   - Aina drops by to explain why (red flag, trick, right move, rule)
   - the room goes dark, night falls, next day
5. Aina's verdict, then score out of 6 with a band (6 *Scam-proof*, 4–5 *Almost there*, 0–3 *Play again*), savings and locks left
6. Exit check: the same 3 questions again, plus a 1–5 rating
7. Downloadable badge and the Pause. Check. Lock. card

**Dialogue:** tap or Space/Enter to continue; a first tap finishes the line, a second moves on.

**HUD:** day, savings (start $2,000), 3 security locks, stars (score). Reporting on Day 6 recovers half of any money lost.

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
js/vn.js              visual-novel runner: dialogue box, typewriter, sprites, choices
js/cast.js            the characters and their SVG portraits (drawn in code, 5 moods)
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

If a device has no WebGL, the story still plays as a visual novel over a plain background, so nobody is locked out.

## Characters

| Character | Role |
|---|---|
| Aina | Senior buddy. Introduces the key message and explains every "why". |
| Insp. Hafiz? | Fake police caller (Day 1) |
| Jess | Telegram "job" recruiter (Day 2) |
| Kai | Roommate who reuses passwords (Day 4, reuse version) |
| "Fraud Team" | Fake bank caller asking for the TAC (Day 5) |
| Lina | Coursemate who was scammed and wants to stay quiet (Day 6) |

All characters are fictional and drawn in `js/cast.js`.
