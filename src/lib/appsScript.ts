/** Exact Google Apps Script for the Events tab. Columns 1–9 match the tracker payload. */
export const APPS_SCRIPT_CODE = `/**
 * Empowering Beauty referral tracker
 *
 * 1. Create a Google Sheet.
 * 2. Rename the first tab to Events.
 * 3. Put these headers in row 1, columns A–I:
 *    timestamp | date | ref | staff_name | location | event_type | detail | target_url | session_id
 * 4. Extensions → Apps Script, paste this file, Save.
 * 5. Deploy → New deployment → Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 6. Copy the Web App URL and paste it into TRACKER_ENDPOINT_URL
 *    in src/lib/tracker-config.ts, or into the Staff QR test field.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Events');
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Events');
      sheet.appendRow([
        'timestamp',
        'date',
        'ref',
        'staff_name',
        'location',
        'event_type',
        'detail',
        'target_url',
        'session_id'
      ]);
    }
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || '',
      data.date || '',
      data.ref || '',
      data.staff_name || '',
      data.location || '',
      data.event_type || '',
      data.detail || '',
      data.target_url || '',
      data.session_id || ''
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Empowering Beauty tracker is running.');
}
`
