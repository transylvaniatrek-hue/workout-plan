/*
  Messages from the planner to Jim, shown as a "From your coach" card at the top of the site.
  The nightly adjuster and weekly planner add one entry per run when there is something to say
  (questions, a weekly summary, an important change). Newest first; keep each under ~60 words.
  Messages older than 7 days are not shown. Fields: id (unique), date (YYYY-MM-DD), text.
*/
window.WO_DATA = window.WO_DATA || {};
window.WO_DATA.messages = [
  {
    "id": "2026-12-13-welcome",
    "date": "2026-12-13",
    "text": "Welcome to week 1. Each night I'll review your log and adjust the rest of the week. Answer any questions I ask here in the Notes box of your next session report."
  }
];
