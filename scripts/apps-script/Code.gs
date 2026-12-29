/**
 * Sample Google Apps Script for the Sales Dashboard workbook.
 * Fictional-data demonstration by Saad Solutions.
 * Paste into Extensions > Apps Script in Google Sheets, then reload.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Sales Tools')
    .addItem('Generate weekly report', 'generateWeeklyReport')
    .addItem('Find duplicate order IDs', 'findDuplicates')
    .addToUi();
}

function generateWeeklyReport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = ss.getSheetByName('Data').getDataRange().getValues();
  var byRegion = {};
  var total = 0;
  for (var i = 1; i < data.length; i++) {
    var region = data[i][2];
    var revenue = Number(data[i][7]) || 0;
    byRegion[region] = (byRegion[region] || 0) + revenue;
    total += revenue;
  }
  var report = ss.getSheetByName('Weekly Report') || ss.insertSheet('Weekly Report');
  report.clear();
  report.getRange(1, 1).setValue('Weekly Sales Report (generated ' + new Date().toDateString() + ')');
  report.getRange(2, 1).setValue('Total revenue');
  report.getRange(2, 2).setValue(total);
  var row = 4;
  Object.keys(byRegion).sort().forEach(function (region) {
    report.getRange(row, 1).setValue(region);
    report.getRange(row, 2).setValue(byRegion[region]);
    row++;
  });
  SpreadsheetApp.getUi().alert('Weekly report generated on the Weekly Report sheet.');
}

function findDuplicates() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ids = ss.getSheetByName('Data').getRange('A2:A').getValues();
  var seen = {};
  var dupes = [];
  ids.forEach(function (r, idx) {
    var id = String(r[0]).trim();
    if (!id) return;
    if (seen[id]) dupes.push(id + ' (row ' + (idx + 2) + ')');
    seen[id] = true;
  });
  var msg = dupes.length ? 'Duplicates found:\n' + dupes.join('\n') : 'No duplicate order IDs found.';
  SpreadsheetApp.getUi().alert(msg);
}
