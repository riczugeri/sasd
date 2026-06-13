// Google Apps Script példa
// 1) Google Sheet -> Extensions / Bővítmények -> Apps Script
// 2) Illeszd be ezt
// 3) Deploy -> New deployment -> Web app
// 4) Execute as: Me, Who has access: Anyone
// 5) A kapott Web App URL-t rakd be a script.js GOOGLE_SCRIPT_URL változójába

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const payload = JSON.parse(e.postData.contents || '{}');

  const sheetName = payload.sheet === 'Inaktivitas' ? 'Inaktivitas' : 'Jelentesek';
  let sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  if (sheetName === 'Jelentesek') {
    ensureHeader_(sheet, ['Időpont', 'Név', 'Jelentés típusa', 'Bizonyíték link', 'Pénzösszeg', 'Pénznem']);
    sheet.appendRow([
      payload.timestamp || new Date().toISOString(),
      payload.officerName || '-',
      payload.reportType || '-',
      payload.evidenceUrl || '-',
      payload.amount ?? '-',
      payload.currency || 'USD'
    ]);
  }

  if (sheetName === 'Inaktivitas') {
    ensureHeader_(sheet, ['Időpont', 'Név', 'Indok', 'Mettől', 'Meddig']);
    sheet.appendRow([
      payload.timestamp || new Date().toISOString(),
      payload.officerName || '-',
      payload.reason || '-',
      payload.fromDate || '-',
      payload.toDate || '-'
    ]);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureHeader_(sheet, headers) {
  const firstRow = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  const isEmpty = firstRow.every(cell => cell === '');

  if (isEmpty) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
}
