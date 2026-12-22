/**
 * Internship Offer Letter Automation
 * Developer: Hemkumar Reddy
 * Project Date: 22 December 2026
 *
 * Public portfolio version.
 * Private identifiers and intern records are excluded.
 */

const CONFIG = {
  TEMPLATE_ID: "YOUR_GOOGLE_DOCS_TEMPLATE_ID",
  SHEET_NAME: "Sheet1",
  FOLDER_NAME: "Internship Offer Letters",
  COMPANY_NAME: "Your Company Name",
  SENDER_NAME: "HR Team"
};

// Create custom automation menu
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Offer Letter Automation")
    .addItem("Send Test Email", "sendTestEmail")
    .addSeparator()
    .addItem("Send All Offer Letters", "sendAllOfferLetters")
    .addToUi();
}

// Get internship data sheet
function getSheet() {
  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Sheet not found.");
  }

  return sheet;
}

// Get or create PDF storage folder
function getFolder() {
  const folders = DriveApp.getFoldersByName(
    CONFIG.FOLDER_NAME
  );

  return folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder(CONFIG.FOLDER_NAME);
}

// Generate personalized PDF
function createOfferLetter(name, domain) {
  const template = DriveApp.getFileById(
    CONFIG.TEMPLATE_ID
  );

  const copy = template.makeCopy(
    "Letter of Appointment - " + name
  );

  try {
    const doc = DocumentApp.openById(copy.getId());
    const body = doc.getBody();

    body.replaceText("\\{\\{Name\\}\\}", name);
    body.replaceText("\\{\\{Domain\\}\\}", domain);

    if (body.findText("\\{\\{(Name|Domain)\\}\\}")) {
      throw new Error("Unresolved template placeholders.");
    }

    doc.saveAndClose();

    return copy
      .getAs(MimeType.PDF)
      .setName("Letter of Appointment - " + name + ".pdf");

  } finally {
    copy.setTrashed(true);
  }
}

// Validate email address
function isValidEmail(email) {
  return /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email);
}

// Send personalized email
function sendEmail(email, name, domain, pdf, isTest) {
  const subject =
    (isTest ? "[TEST] " : "") +
    "Internship Offer Letter - " + name;

  const message =
    "Dear " + name + ",\n\n" +
    "Congratulations!\n\n" +
    "We are pleased to offer you an internship " +
    "opportunity for the role of " + domain +
    " Intern at " + CONFIG.COMPANY_NAME + ".\n\n" +
    "Please find your Letter of Appointment attached.\n\n" +
    "We look forward to welcoming you to our team.\n\n" +
    "Best Regards,\n" +
    CONFIG.SENDER_NAME + "\n" +
    CONFIG.COMPANY_NAME;

  MailApp.sendEmail({
    to: email,
    subject: subject,
    body: message,
    attachments: [pdf],
    name: CONFIG.SENDER_NAME
  });
}

// Send a test email before bulk distribution
function sendTestEmail() {
  const ui = SpreadsheetApp.getUi();

  const response = ui.prompt(
    "Test Email",
    "Enter your own email address:",
    ui.ButtonSet.OK_CANCEL
  );

  if (response.getSelectedButton() !== ui.Button.OK) {
    return;
  }

  const email = response.getResponseText().trim();

  if (!isValidEmail(email)) {
    ui.alert("Please enter a valid email address.");
    return;
  }

  const name = "Sample Intern";
  const domain = "Data Science";

  const pdf = createOfferLetter(name, domain);

  sendEmail(email, name, domain, pdf, true);

  ui.alert("Test email sent. Verify the PDF and email.");
}

// Bulk offer letter distribution
function sendAllOfferLetters() {
  const ui = SpreadsheetApp.getUi();

  const confirmation = ui.alert(
    "Confirm Bulk Sending",
    "Send offer letters to eligible pending interns?",
    ui.ButtonSet.YES_NO
  );

  if (confirmation !== ui.Button.YES) {
    return;
  }

  const lock = LockService.getScriptLock();

  if (!lock.tryLock(5000)) {
    ui.alert("Another automation process is running.");
    return;
  }

  let sent = 0;
  let skipped = 0;
  let failed = 0;
  let review = 0;
  let stopped = false;

  const startTime = Date.now();

  try {
    const sheet = getSheet();
    const lastRow = sheet.getLastRow();

    if (lastRow < 2) {
      ui.alert("No intern records found.");
      return;
    }

    const rows = sheet
      .getRange(2, 1, lastRow - 1, 6)
      .getDisplayValues();

    const folder = getFolder();

    // Identify duplicate email addresses
    const emailCounts = {};

    rows.forEach(row => {
      const email = row[1].trim().toLowerCase();

      if (email) {
        emailCounts[email] =
          (emailCounts[email] || 0) + 1;
      }
    });

    for (let i = 0; i < rows.length; i++) {

      // Execution time and email quota safeguards
      if (
        Date.now() - startTime > 240000 ||
        MailApp.getRemainingDailyQuota() < 1
      ) {
        stopped = true;
        break;
      }

      const rowNumber = i + 2;

      const name = rows[i][0].trim();
      const email = rows[i][1].trim();
      const domain = rows[i][2].trim();
      const status = rows[i][3].trim().toUpperCase();

      // Skip completed or uncertain deliveries
      if (
        ["SENT", "SENDING", "REVIEW"].includes(status)
      ) {
        skipped++;
        continue;
      }

      // Only process pending or failed rows
      if (!["", "PENDING", "FAILED"].includes(status)) {
        skipped++;
        continue;
      }

      // Skip empty rows
      if (!name && !email && !domain) {
        skipped++;
        continue;
      }

      // Validate intern details
      if (!name || !domain || !isValidEmail(email)) {
        sheet.getRange(rowNumber, 4).setValue("Failed");
        failed++;
        continue;
      }

      // Prevent sending to duplicate email records
      if (emailCounts[email.toLowerCase()] > 1) {
        sheet.getRange(rowNumber, 4).setValue("Review");
        review++;
        continue;
      }

      let sendingStarted = false;

      try {
        // Generate personalized offer letter
        const pdf = createOfferLetter(name, domain);

        // Store PDF in Google Drive
        const file = folder.createFile(pdf);

        sheet.getRange(rowNumber, 6)
          .setValue(file.getUrl());

        // Mark sending before email delivery
        sheet.getRange(rowNumber, 4)
          .setValue("Sending");

        SpreadsheetApp.flush();

        sendingStarted = true;

        // Send email with PDF attachment
        sendEmail(email, name, domain, pdf, false);

        // Update delivery status and timestamp
        sheet.getRange(rowNumber, 4, 1, 2)
          .setValues([["Sent", new Date()]]);

        SpreadsheetApp.flush();

        sent++;

      } catch (error) {

        // Uncertain deliveries require manual review
        sheet.getRange(rowNumber, 4).setValue(
          sendingStarted ? "Review" : "Failed"
        );

        if (sendingStarted) {
          review++;
        } else {
          failed++;
        }

        console.error(
          "Processing error at row " + rowNumber
        );
      }
    }

  } finally {
    lock.releaseLock();
  }

  // Display automation summary
  ui.alert(
    "Automation Summary\n\n" +
    "Sent: " + sent + "\n" +
    "Skipped: " + skipped + "\n" +
    "Failed: " + failed + "\n" +
    "Needs Review: " + review + "\n\n" +
    (stopped
      ? "Time or quota limit reached. Check statuses before continuing."
      : "Processing finished. Check the sheet for results.")
  );
}
