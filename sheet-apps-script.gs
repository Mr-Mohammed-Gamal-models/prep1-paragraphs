// Prep 1 exam results - web app endpoint
// Receives JSON {name, model, score, total, pct, date} from the exam site
// and appends one row to the bound sheet, then returns JSON so the site can
// show "sent" only after the sheet confirms.
var SHEET_NAME = 'Results';
var HEADERS = ['التاريخ والوقت', 'اسم الطالب', 'الموديل', 'الدرجة', 'من', 'النسبة'];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    sh.appendRow([
      data.date || new Date(),
      String(data.name || '').slice(0, 60),
      String(data.model || '').slice(0, 20),
      Number(data.score) || 0,
      Number(data.total) || 30,
      String(data.pct || '')
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, row: sh.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'prep1-results' }))
    .setMimeType(ContentService.MimeType.JSON);
}
