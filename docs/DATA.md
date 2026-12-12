# Data dictionary

One row per play in the `responses` tab. A row is created when the player leaves the intro and is overwritten after every step, so a row that stops early shows where the player dropped off.

No names, emails, student IDs or IP addresses are collected. The session id is random and not linked to the person.

| Column | Values | Meaning |
|---|---|---|
| `session` | random string | One play. Key used to update the row. |
| `version` | e.g. `1.0` | Game text version (`js/config.js`). |
| `started_at` | ISO time | When the play began (player's clock). |
| `play_number` | 1, 2, … | 2+ means "Play again" from the same browser tab. |
| `step` | see below | Last screen reached. |
| `country` | text or blank | Optional, picked from every country. `Malaysia` = local comparison group. |
| `level` | text or blank | Optional level of study. |
| `pre_q1`..`pre_q3` | `a`/`b`/`c`/`x` | Start answers. `x` = "I'm not sure". |
| `pre_score` | 0–3 | Correct start answers (correct = `b` for all three). |
| `d1`..`d6` | choice id | Decision each day (table below). |
| `d4_variant` | `takeover` / `reuse` | Which Day 4 the player saw. |
| `game_score` | 0–6 | Points from the six days. |
| `savings_end` | 0–2000 | In-game savings ($) after the choices so far. |
| `locks_end` | 0–3 | In-game security locks after the choices so far. |
| `post_q1`..`post_q3` | `a`/`b`/`c`/`x` | End answers, same questions. |
| `post_score` | 0–3 | Correct end answers. |
| `rating` | 1–5 | "How useful was this game for you?" |
| `finished` | 0 / 1 | 1 = reached the badge screen. |
| `updated_at` | ISO time | Server time of the last update. |

### `step` values, in order

`profile` → `pre` → `day0` → `result0` → `day1` → … → `result5` → `score` → `post` → `finish`

`dayN` is Day N+1's scenario; `resultN` is its consequence and "why" screen.

### Choice ids (1 point marked ✓)

| Day | Choice ids |
|---|---|
| d1 | `obey`, `badge`, `hangup` ✓ |
| d2 | `accept`, `friend`, `report` ✓ |
| d3 | `login`, `forward`, `check` ✓ |
| d4 takeover | `resetone`, `resetall` ✓ |
| d4 reuse | `keep`, `unique` ✓ |
| d5 | `readout`, `hangup` ✓ |
| d6 | `quiet`, `report` ✓ |

## Suggested analysis for section (f)

Filter to `finished = 1` for learning and reaction; use all rows for reach.

| Measure | How |
|---|---|
| Reach | Count rows; count `finished = 1`. Completion rate = finished / rows. |
| Drop-off | Count rows by `step` for unfinished plays. |
| Learning | Mean `pre_score` vs mean `post_score`; % of players who improved. |
| Behaviour intent | % choosing the ✓ option per day. Compare `d1`..`d6` to find the hardest day. |
| Reaction | Mean and distribution of `rating`. |
| Country comparison | Above measures split by `country`, with a small-sample caveat. |
| First plays only | Filter `play_number = 1` to avoid counting replays twice. |
