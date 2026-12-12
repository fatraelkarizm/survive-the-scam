/**
 * Response collector for "Week One: Survive the Scam".
 * Paste into Extensions > Apps Script of the response Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
 * See docs/SETUP.md.
 *
 * Keeps one row per play: a new session adds a row, later updates overwrite it.
 */
const SHEET_NAME = 'responses';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    data.updated_at = new Date().toISOString();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    let headers = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    const missing = Object.keys(data).filter((k) => headers.indexOf(k) === -1);
    if (missing.length) {
      headers = headers.concat(missing);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const values = headers.map((h) => (h in data ? data[h] : ''));
    const ids = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat() : [];
    const at = ids.indexOf(data.session);
    const rowNum = at === -1 ? sheet.getLastRow() + 1 : at + 2;
    sheet.getRange(rowNum, 1, 1, values.length).setValues([values]);

    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Survive the Scam collector is running.');
}
