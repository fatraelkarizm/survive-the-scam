# Week One: Survive the Scam

A 5-minute, choose-your-path web game for CST339 (Management of Cybersecurity, USM). The player is a new international student in Penang. Each day of their first week brings one scam decision. Wrong moves play out safely, then a "why" screen explains the red flag, the trick and the right move.

**Key message:** Pause. Check. Lock.
**Topics:** #1 Phishing and social engineering · #2 Password management and MFA · #8 Incident reporting

## How a play goes

1. Consent line, optional country and level of study
2. 3 warm-up questions (baseline)
3. Days 1 to 6: scenario → choice → consequence → "why"
4. Score out of 6 with a band: 6 *Scam-proof*, 4–5 *Almost there*, 0–3 *Play again*
5. The same 3 questions again, plus a 1–5 rating
6. Downloadable badge and the Pause. Check. Lock. card

Every play is saved anonymously as one row in a Google Sheet, so the game produces the evaluation data for section (f) while people play.

## Run it locally

No build step. ES modules need a local server (opening `index.html` directly will not work):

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
js/engine.js          scoring, Day 4 branching, score bands (pure, tested)
js/game.js            screens and events
js/sync.js            sends anonymous progress to the Google Sheet
js/badge.js           draws the finish badge (PNG)
js/config.js          endpoint URL, deletion date, game version
apps-script/Code.gs   Google Apps Script that writes rows into the Sheet
tests/                node:test unit tests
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
