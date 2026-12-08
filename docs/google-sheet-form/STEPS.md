# Connect the website sign-ups to a Google Sheet (about 5 minutes, free)

Every "Notify me" (coffee powder) and newsletter sign-up will be saved in a Google Sheet,
and an email alert goes to MoonlitHomestay@gmail.com.

1. Open **sheets.google.com** (signed in to any Google account) and create a **Blank spreadsheet**.
   Name it **Moonlit Homestay – website sign-ups**.
2. In the sheet, click **Extensions → Apps Script**. A code editor opens.
3. Delete everything in the editor, then paste the whole of **Code.gs** (in this folder). Click the **Save** icon.
4. Click **Deploy → New deployment**.
   - Click the gear next to "Select type" and choose **Web app**.
   - Description: `website sign-ups`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**.
5. Google asks for permission: click **Authorize access**, choose the account,
   then **Advanced → Go to (project name) (unsafe) → Allow**.
   (This is normal for your own script. It only lets the script add rows to this sheet and send the alert email.)
6. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/` and ends with `/exec`).
   Send it to Claude, or paste it into `googleSheetUrl` in `site.config.js`.
7. Share the sheet with **MoonlitHomestay@gmail.com** (Share button, top right) so Sachin can see the list.

To test: open the website's Coffee page, enter an email in "Notify me" and press it.
A new row appears in the sheet within a few seconds, and an alert email arrives.
