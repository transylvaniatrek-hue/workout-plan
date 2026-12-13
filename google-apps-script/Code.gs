/**
 * Workout log receiver (Google Apps Script, bound to the "Workout log" Google Sheet).
 *
 * The workout site POSTs one day's log at a time. This script writes it to the first sheet,
 * one row per date: a new date adds a row, the same date again replaces that row.
 *
 * Setup: see google-apps-script/SETUP.md in the workout-plan repository.
 * Change SYNC_KEY below to your own secret, and enter the same key in the site's settings.
 */
const SYNC_KEY = "CHANGE-ME-to-a-long-random-phrase";

const HEADERS = ["date", "updated_at", "status", "session_rpe", "session_minutes",
                 "session_note", "skip_reason", "other_activities", "week", "log_json"];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.key !== SYNC_KEY) return reply({ ok: false, error: "bad key" });
    const log = body.log;
    if (!log || !/^\d{4}-\d{2}-\d{2}$/.test(log.date)) return reply({ ok: false, error: "bad log" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
      const row = toRow(log, body.status || "", body.week || "");
      const dates = sheet.getLastRow() > 1
        ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getDisplayValues().map(function (r) { return r[0]; })
        : [];
      const i = dates.indexOf(log.date);
      if (i >= 0) sheet.getRange(i + 2, 1, 1, row.length).setValues([row]);
      else sheet.appendRow(row);
      // keep rows in date order
      if (sheet.getLastRow() > 2) sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).sort(1);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true, date: log.date });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Lets you check the address in a browser: it should say "Workout log receiver is running".
function doGet() {
  return ContentService.createTextOutput("Workout log receiver is running.");
}

function toRow(log, status, week) {
  const s = log.session || {};
  const acts = (log.activities || []).map(function (a) {
    return [a.type, a.minutes ? a.minutes + " min" : "", a.rpe != null ? "effort " + a.rpe : "",
            a.load_lb ? a.load_lb + " lb" : ""].filter(String).join(" ");
  }).join("; ");
  return [
    "'" + log.date,                       // leading quote keeps it as text, not a date
    log.updated_at || new Date().toISOString(),
    status,
    s.rpe != null ? s.rpe : "",
    s.minutes != null ? s.minutes : "",
    s.note || "",
    log.skip ? log.skip.reason + (log.skip.note ? " · " + log.skip.note : "") : "",
    acts,
    week,
    JSON.stringify(log)
  ];
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
