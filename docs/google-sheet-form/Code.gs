/*
  Moonlit Homestay website → Google Sheet
  Saves every "Notify me" / newsletter sign-up from the website into this sheet,
  and sends an email alert to the homestay.
  Paste this whole file into Extensions → Apps Script of the Google Sheet, then Deploy → New deployment → Web app.
*/
const ALERT_EMAIL = 'MoonlitHomestay@gmail.com';

function doPost(e) {
  const p = (e && e.parameter) || {};
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(['Date & time', 'Email', 'Form', 'Page']);
  const email = String(p.email || '').trim().slice(0, 200);
  const form = String(p.form || '').slice(0, 80);
  const page = String(p.page || '').slice(0, 300);
  if (!email) return ContentService.createTextOutput('missing email');
  sheet.appendRow([new Date(), email, form, page]);
  try {
    MailApp.sendEmail(ALERT_EMAIL, 'New website sign-up: ' + form,
      'Someone signed up on the Moonlit Homestay website.\n\nEmail: ' + email + '\nForm: ' + form + '\nPage: ' + page +
      '\n\nAll sign-ups are saved in the Google Sheet.');
  } catch (err) {}
  return ContentService.createTextOutput('ok');
}
