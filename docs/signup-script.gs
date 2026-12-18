/**
 * AfricanTrove Sign-ups receiver (Google Apps Script)
 * Receives the coming-soon page forms and adds one row per sign-up.
 * Columns are named to match HubSpot's contact import.
 */
var SHEET_NAME = 'Sign-ups';
var HEADERS = ['Date', 'Signup Type', 'Full Name', 'Email', 'Phone',
  'Company / Business', 'Category', 'Enquiry Type', 'City', 'Country',
  'Message', 'Consent', 'Page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents || '{}');
    if (!d.email || String(d.email).indexOf('@') < 1) return reply({ ok: false, error: 'email' });
    var sheet = getSheet();
    var clean = function (v) {
      v = (v === undefined || v === null) ? '' : String(v).slice(0, 2000);
      return /^[=+\-@]/.test(v) ? "'" + v : v; // stop formula injection
    };
    sheet.appendRow([
      new Date(),
      clean(d.form),
      clean(d.full_name),
      clean(d.email).toLowerCase(),
      clean(d.phone),
      clean(d.business_name || d.organization),
      clean(d.category),
      clean(d.enquiry),
      clean(d.city),
      clean(d.country),
      clean(d.description || d.message),
      d.consent === true || d.consent === 'true' ? 'Yes' : (d.form === 'Launch Updates' ? 'Yes (subscribed)' : 'No'),
      clean(d.page)
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return reply({ ok: true, service: 'AfricanTrove sign-ups' }); }

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#1f7a3a').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to create the header row. */
function setup() { getSheet(); }
