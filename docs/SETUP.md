# Setup

Three parts: run it locally, connect the Google Sheet, publish on GitHub Pages. About 15 minutes in total.

## 1. Run locally

Needs Python 3 or Node 18+.

```bash
git clone https://github.com/<your-account>/survive-the-scam.git
cd survive-the-scam
python -m http.server 5173
```

Open http://localhost:5173. Without an endpoint the game runs normally and logs each row to the browser console as `[sync disabled]`.

Run the rule tests with `npm test`.

## 2. Edit the game text

All text is in `js/content.js`: questions, the six days, outcomes, "why" screens, score bands. Keep each day with exactly one choice that has `points: 1` (the tests check this). After changing scenario text, bump `GAME_VERSION` in `js/config.js` so the analysis can tell old and new rows apart.

## 3. Connect the response Google Sheet

1. Create a new Google Sheet with a shared team account or P3's account, for example *Survive the Scam – responses*.
2. **Extensions → Apps Script.** Delete the sample code, paste in everything from `apps-script/Code.gs`, and save.
3. **Deploy → New deployment.** Type: **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Approve the permissions prompt (Google warns because the script is unverified: *Advanced → Go to project*).
5. Copy the **Web app URL** (ends in `/exec`).
6. Paste it into `js/config.js`:
   ```js
   export const ENDPOINT = 'https://script.google.com/macros/s/XXXX/exec';
   ```
7. Play once locally. A `responses` tab with a header row and your play should appear in the Sheet within a few seconds.
8. Share the Sheet (view only) with P1.

If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**, or the URL keeps running the old code.

> The URL only lets people add rows. It cannot read the Sheet. Spam rows are possible but unlikely; P1 can filter by `version` and sensible values.

## 4. Publish on GitHub Pages

1. Push the repo to GitHub (it must be public for free Pages).
2. Repo **Settings → Pages**. Source: **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
3. After about a minute the game is live at `https://<your-account>.github.io/survive-the-scam/`.
4. Send that link to P5 for the QR codes, and test it on two phones.

Every push to `main` redeploys automatically.

## 5. Close the game (Wed 23 Dec, 23:59)

Either set `ENDPOINT = ''` and push, or in Apps Script use **Deploy → Manage deployments → Archive**. The game stays playable for the report and the marker, but stops recording.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Blank page when opening `index.html` by double-click | Use a local server (step 1). |
| No rows in the Sheet | Check the URL ends in `/exec`, access is "Anyone", and you deployed a new version after editing. |
| Old text still showing on Pages | Hard refresh (Ctrl+Shift+R); Pages can cache for a few minutes. |
