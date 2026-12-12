// Sends the player's anonymous progress to the Google Sheet.
// The same session id is sent each time, so the sheet keeps one row per play
// and drop-off between days shows up as rows that stop at an earlier step.
import { ENDPOINT } from './config.js';

export function newSessionId() {
  return (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`).slice(0, 18);
}

export function sync(row) {
  if (!ENDPOINT) {
    console.info('[sync disabled]', row);
    return;
  }
  // text/plain avoids a CORS preflight, which Apps Script does not answer.
  fetch(ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(row),
  }).catch(() => {});
}
