# PRD: Week One: Survive the Scam

| | |
|---|---|
| Owner | P3 (Fatra) |
| Course | CST339, USM |
| Status | v1.0 built, playtest pending |
| Pilot launch | Sun 20 Dec 2026 |
| Game closes | Wed 23 Dec 2026, 23:59 |

## 1. Problem

New international and exchange students at USM arrive without knowing the local scam patterns (Macau-style "police" calls, mule-account job offers, TAC requests) or where to report in Malaysia. Scams chain together: a phishing login leaks a password, a reused password opens other accounts, and MFA only helps if the code is never shared. Most awareness material treats these as separate topics.

## 2. Goal and objectives

**Goal:** students recognise pressure tactics, verify before acting, protect their accounts, and report fast.

**Objectives (measured during the pilot, 20 to 23 Dec):**

| # | Objective | Measured by |
|---|---|---|
| O1 | 50+ plays started | `responses` rows |
| O2 | 70%+ of started plays reach the score screen | `step` column |
| O3 | Average end-quiz score higher than start-quiz score | `pre_score` vs `post_score` |
| O4 | Average rating of 4 or more out of 5 | `rating` |

P2 finalises these in section (c).

## 3. Audience

- **Primary:** USM international and exchange students in their first semesters.
- **Comparison group:** local Malaysian students (via the optional country field).
- Most will open the game on a phone after scanning a QR poster, so mobile is the main layout.

## 4. Key messages

- **Pause:** pressure is the red flag.
- **Check:** verify through a channel you found yourself.
- **Lock:** unique passwords, MFA on, and never share the code.

## 5. Scope

### In scope (v1)

- 3D web game (Three.js, low-poly isometric hostel room) with **visual-novel scenes**, static files, hosted on GitHub Pages.
- Visual-novel layer: character portraits with five expressions and talking mouths, dialogue box with name tag and typewriter text, choice menu, message cards for emails and alerts. Six characters, including the mentor Aina who delivers every "why" screen.
- Prologue (Aina's welcome) and epilogue (Aina's verdict by score band).
- Player character the user walks around: tap/click the floor, WASD or arrow keys, or a **Go there** button (accessibility and impatient players).
- Each day highlights one object (phone, laptop or door) with a marker and an animation (ringing, glowing, knocking). Reaching it starts that day's visual-novel scene.
- HUD with day, savings ($2,000 at the start), 3 security locks and stars. Bad choices cost money or locks with coin and screen-shake effects; good choices show a green shield. Reporting on Day 6 recovers half of the money lost.
- Day/night cycle between days.
- Consent screen; optional country (every country, ~200 options) and level of study.
- 3 start questions based on Gartner's three "people" questions (recognise, choose to report, know how).
- 6 days, one decision each. Each choice shows a consequence and a "why" screen with four parts: red flag, trick, right move, rule.
- Day 4 branches: players who logged in on Day 3's fake eLearn page get the account-takeover version; everyone else gets the password-reuse version.
- Day 6 shows a "Back home" list of each country's reporting channel.
- Score out of 6, band, per-day ✓/✗ summary.
- Same 3 questions again plus a 1–5 rating.
- Downloadable PNG badge and the Pause. Check. Lock. card.
- Share button (native share on phones, copy link elsewhere).
- Anonymous progress saved to a Google Sheet, one row per play.

### Out of scope

- Accounts, logins, leaderboards.
- Any collection of names, emails, student IDs or IP addresses.
- Languages other than English (possible later rollout).
- Saving progress across a page refresh.

## 6. Requirements

### Functional

| ID | Requirement |
|---|---|
| F1 | The intro shows the consent line and deletion date before any data is sent. |
| F2 | Country and level are optional and default to "Skip". |
| F3 | All 3 start and end questions must be answered to continue. Each has an "I'm not sure" option. |
| F4 | Each day has exactly one 1-point choice. Score = sum of points (0–6). |
| F5 | Day 4 variant depends only on the Day 3 choice (`login` → takeover). |
| F6 | Bands: 6 Scam-proof, 4–5 Almost there, 0–3 Play again. |
| F7 | The badge shows score, band and Pause. Check. Lock., and downloads as PNG. |
| F8 | After every step the game sends the full anonymous row; the sheet keeps one row per session id. |
| F9 | Play again starts a new session (new row) and keeps the profile answers, with `play_number` counting up. |
| F10 | The game still works if the sheet endpoint is empty or offline; sending never blocks the player. |
| F11 | Savings and locks follow each choice's `effect` in `content.js`; savings (in $) never drop below $0 and locks stay between 0 and 3. |
| F12 | Dialogue advances only on tap, click, Space or Enter. The first tap finishes the line; taps within 200 ms of a line finishing are ignored so double-taps do not skip text. |

### Non-functional

- Loads fast on mobile data: no build step, about 40 KB of game code plus Three.js (~170 KB gzipped from a CDN) and one web font. No 3D model files; everything is built from simple shapes.
- Falls back to popups over a plain background if WebGL is unavailable.
- Works on current Chrome, Safari and Firefox, phone and desktop.
- Accessible: real buttons and form controls, visible focus, fully keyboard playable (WASD to walk, Space/Enter for dialogue, 1–3 to choose), respects reduced motion, text contrast at least 4.5:1.
- Simple English, short sentences.

## 7. Order of screens and design decisions

The plan put the badge before the end questions. The build shows the **score and band first, then the 4 end questions, then the badge**. Offering the badge as the reward for the end questions should reduce drop-off before the learning measure, which section (f) depends on. Raise it with the group if anyone prefers the original order.

## 8. Measurement (feeds section f)

| Level | Data |
|---|---|
| Baseline | `pre_q1..3`, `pre_score` (plus the separate baseline survey) |
| Learning (Kirkpatrick 2) | `post_score` minus `pre_score` |
| Behaviour intent (Kirkpatrick 3) | `d1`..`d6` choices |
| Reaction (Kirkpatrick 1) | `rating` |
| Reach | rows started vs `finished = 1`; `step` shows where people stopped |
| Country comparison | `country` (small-sample caveat) |

Details in [DATA.md](DATA.md).

## 9. Milestones

| Date | Milestone |
|---|---|
| Wed 16 Dec | Game runs start to finish |
| Thu 17 Dec | All six days final, badge, Back home line |
| Fri 18 Dec | Team plays once, bugs fixed |
| Sat 19 Dec | Playtest with 3–5 classmates, final fixes, screen-record Day 1 for the video |
| Sun 20 Dec | Pilot launch with QR posters |
| Wed 23 Dec 23:59 | Close the game, share the sheet with P1 |

## 10. Open items

- [ ] P1 fact-checks every "why" screen (see [CONTENT.md](CONTENT.md)).
- [ ] Confirm Pakistan's reporting channel for the Day 6 "Back home" list.
- [ ] Agree the data deletion date (currently 31 January 2027 in `js/config.js`).
- [ ] P5 confirms colours and logo match the posters.
- [ ] Team decision: the in-game currency is $ (requested by the team) while the story is set in Malaysia; keep it or switch back to RM.
- [ ] To close the game on 23 Dec: set `ENDPOINT` to `''` or undeploy the Apps Script.
