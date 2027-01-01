/**
 * DigitalHub360 lead webhook — paste this into Apps Script attached to the leads sheet:
 * https://docs.google.com/spreadsheets/d/1_aIrppCgmjeecFPfrawPe7Rm9kYQEZvgjeg6fiNe4p8/
 *
 * Setup (one time, ~3 minutes):
 * 1. Open the sheet → Extensions → Apps Script
 * 2. Delete any starter code, paste this whole file, hit Save
 * 3. Click Deploy → New deployment → type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Click Deploy, authorize when prompted, and copy the Web app URL (ends in /exec)
 * 5. That URL is your SHEET_WEBHOOK_URL — give it to Claude / put it in Vercel env vars
 *
 * To change this script later: save, run sendTestAlert once (Google may ask for permission),
 * then Deploy → Manage deployments → edit → New version. The URL stays the same.
 */

var SHEET_NAME = "Leads";

/** Who gets an email for each enquiry. Leave blank for the owner of the sheet; separate several with commas. */
var ALERT_TO = "";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Submitted At", "Name", "Phone", "Email", "Service / Goal", "Budget", "Message"]);
      sheet.getRange(1, 1, 1, 7).setFontWeight("bold");
    }

    var data = JSON.parse(e.postData.contents);
    var sentAt = data.submittedAt ? new Date(data.submittedAt) : new Date();
    if (isNaN(sentAt.getTime())) sentAt = new Date();

    // A real date shows in the sheet's own time zone (India) and can be sorted.
    sheet.appendRow([
      sentAt,
      data.name || "",
      data.phone || "",
      data.email || "",
      data.goal || "",
      data.budget || "",
      data.message || ""
    ]);

    // The lead is saved by now, so nothing below may turn into an error for the visitor.
    try {
      sheet.getRange(sheet.getLastRow(), 1).setNumberFormat("dd mmm yyyy, h:mm am/pm");
    } catch (formatError) {
      console.error("Date format failed: " + formatError);
    }
    try {
      saveExtra(sheet, "Came from", data.source);
      saveExtra(sheet, "First page", data.firstPage);
    } catch (extraError) {
      console.error("Source columns failed: " + extraError);
    }
    try {
      sendAlert(data, sentAt);
    } catch (mailError) {
      console.error("Alert email failed: " + mailError);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(
      ContentService.MimeType.JSON
    );
  } finally {
    lock.releaseLock();
  }
}

/** Finds the column by its heading, so "Status" and any other columns added by hand stay untouched. */
function saveExtra(sheet, heading, value) {
  var headings = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var column = headings.indexOf(heading) + 1;
  if (!column) {
    column = headings.length + 1;
    sheet.getRange(1, column).setValue(heading).setFontWeight("bold");
  }
  sheet.getRange(sheet.getLastRow(), column).setValue(value || "");
}

function sendAlert(data, sentAt) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = plain(data.name).replace(/\s+/g, " ").slice(0, 80);
  var phone = plain(data.phone);
  var email = plain(data.email);
  var digits = phone.replace(/\D/g, "");

  var lines = [
    "Name: " + name,
    "Phone: " + (phone || "not given"),
    "Email: " + email,
    "Service: " + (plain(data.goal) || "not chosen")
  ];
  if (data.budget) lines.push("Budget: " + plain(data.budget));
  if (data.message) lines.push("Message: " + plain(data.message));
  if (data.source) lines.push("Came from: " + plain(data.source) + (data.firstPage ? ", first page " + plain(data.firstPage) : ""));
  lines.push("Time: " + Utilities.formatDate(sentAt, "Asia/Kolkata", "dd MMM yyyy, h:mm a"));
  lines.push("");
  if (digits) lines.push("WhatsApp: https://wa.me/" + digits);
  lines.push("All leads: " + ss.getUrl());

  var mail = {
    to: ALERT_TO || ss.getOwner().getEmail(),
    subject: "New website enquiry: " + name,
    body: lines.join("\n"),
    name: "DigitalHub360 website"
  };
  // Pressing Reply writes to the visitor.
  if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) mail.replyTo = email;
  MailApp.sendEmail(mail);
}

/** The website adds an apostrophe before "+91 ..." to protect the sheet. Emails do not need it. */
function plain(value) {
  return String(value || "").replace(/^'(?=\s*[=+\-@])/, "").trim();
}

/** Run this from the editor to check that alerts arrive. It does not touch the sheet. */
function sendTestAlert() {
  sendAlert(
    { name: "TEST, please ignore", phone: "'+91 00000 00000", email: "test@example.com", goal: "Test alert" },
    new Date()
  );
}
