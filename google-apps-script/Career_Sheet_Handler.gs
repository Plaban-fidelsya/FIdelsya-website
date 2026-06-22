/**
 * Fidelsya – Career Application Sheet Handler
 * ─────────────────────────────────────────────
 * Paste this entire file into Google Apps Script, then deploy as a Web App.
 *
 * SETUP STEPS (do this once):
 *  1. Open your Google Sheet  →  Extensions  →  Apps Script
 *  2. Delete the default code and paste this entire file.
 *  3. Click  Save  (Ctrl+S).
 *  4. Click  Deploy  →  New deployment.
 *  5. Type: Web app
 *     Execute as: Me
 *     Who has access: Anyone
 *  6. Click Deploy  →  Authorise access (allow all permissions).
 *  7. Copy the Web app URL that appears.
 *  8. Paste that URL into careerpage.tsx:
 *       const SHEET_WEBHOOK_URL = '<paste here>';
 *
 * SHEET STRUCTURE (auto-created on first submission):
 *  Col A  Submitted At
 *  Col B  Job Title
 *  Col C  Job Type        (Internship / Full-time)
 *  Col D  Department
 *  Col E  Full Name
 *  Col F  Email
 *  Col G  Phone
 *  Col H  Portfolio URL
 *  Col I  Cover Letter
 *  Col J  CV File Name
 *  Col K  CV (link to file saved in Drive)
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
// Name of the sheet tab where rows will be written
var SHEET_NAME = 'Applications';

// Google Drive folder ID where CV files will be saved.
// Create a folder in Drive → share it → copy the ID from the URL.
// e.g. https://drive.google.com/drive/folders/1AbCdEfGhIjKlMn  →  ID = 1AbCdEfGhIjKlMn
var CV_FOLDER_ID = 'YOUR_DRIVE_FOLDER_ID';

// ── HEADERS ─────────────────────────────────────────────────────────────────
var HEADERS = [
  'Submitted At', 'Job Title', 'Job Type', 'Department',
  'Full Name', 'Email', 'Phone', 'Portfolio URL',
  'Cover Letter', 'CV File Name', 'CV File (Drive Link)',
];

// ── ENTRY POINT ─────────────────────────────────────────────────────────────
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    var ss    = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Auto-create sheet + header row on first run
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      formatHeaderRow(sheet);
    }

    // Save CV to Google Drive and get a shareable link
    var cvLink = '';
    if (data.cvFileBase64 && data.cvFileName) {
      cvLink = saveCvToDrive(data.cvFileBase64, data.cvFileName, data.cvMimeType);
    }

    // Append the application row
    sheet.appendRow([
      data.submittedAt   || '',
      data.jobTitle      || '',
      data.jobType       || '',
      data.department    || '',
      data.fullName      || '',
      data.email         || '',
      data.phone         || '',
      data.portfolio     || '',
      data.coverLetter   || '',
      data.cvFileName    || '',
      cvLink,
    ]);

    // Auto-resize columns for readability
    sheet.autoResizeColumns(1, HEADERS.length);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ── SAVE CV FILE TO DRIVE ────────────────────────────────────────────────────
function saveCvToDrive(base64Data, fileName, mimeType) {
  try {
    var folder   = DriveApp.getFolderById(CV_FOLDER_ID);
    var decoded  = Utilities.base64Decode(base64Data);
    var blob     = Utilities.newBlob(decoded, mimeType || 'application/octet-stream', fileName);
    var file     = folder.createFile(blob);

    // Make the file viewable by anyone with the link
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    // If Drive save fails, return empty string — row still saves
    return 'Drive save failed: ' + err.message;
  }
}

// ── FORMAT HEADER ROW ────────────────────────────────────────────────────────
function formatHeaderRow(sheet) {
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setBackground('#1e3a8a');   // dark blue
  headerRange.setFontColor('#ffffff');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(11);
}

// ── HANDLE GET (health-check) ────────────────────────────────────────────────
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'Fidelsya Career Sheet is live ✓' }))
    .setMimeType(ContentService.MimeType.JSON);
}
