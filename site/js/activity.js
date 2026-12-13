/*
  Unplanned activity and skipped days.
  log.activities = [{ type, minutes, rpe, load_lb, miles, climb_ft, note, logged_at }]
  log.skip       = { reason, note, at }   (planned workout not done)
*/
(function () {
  const { el } = WO.util;
  const TYPES = ["Rescue call", "Hike / carry", "Run", "Ride", "Other training", "Physical work"];
  const SKIP_REASONS = ["Rescue call", "Work / schedule", "Sick", "Sore or hurt", "Weather", "Other"];
  const close = () => (document.getElementById("sheet").hidden = true);

  function summary(a) {
    return [a.type, a.minutes ? `${a.minutes} min` : null, a.rpe != null ? `effort ${a.rpe}/10` : null,
      a.load_lb ? `${a.load_lb} lb carried` : null, a.miles ? `${a.miles} mi` : null, a.climb_ft ? `${a.climb_ft} ft climb` : null]
      .filter(Boolean).join(" · ");
  }

  function openForm(date, log, idx, redraw) {
    log.activities = log.activities || [];
    const editing = idx != null;
    const a = Object.assign({ type: "Rescue call" }, editing ? log.activities[idx] : {});
    const field = (label, key, ph) => el("label", { class: "act-field" }, label,
      WO.ui.numInput(a[key] ?? null, ph || "", (v) => { a[key] = v; }));
    WO.ui.showSheet(
      el("h2", { class: "sheet-title" }, editing ? "Edit activity" : "Log other activity"),
      el("p", { class: "note" }, "Anything physical that wasn't the planned workout, like a rescue call or carry-out. It counts toward your training load."),
      WO.ui.chips(TYPES, a.type, (v) => { a.type = v; }, "act-types"),
      el("div", { class: "act-grid" },
        field("Minutes", "minutes"),
        field("Load carried (lb)", "load_lb", "0"),
        field("Miles", "miles"),
        field("Climb (ft)", "climb_ft")),
      el("div", { class: "rpe-label" }, "How hard was it? (0–10)"),
      WO.ui.chips(["0","1","2","3","4","5","6","7","8","9","10"], a.rpe, (v) => { a.rpe = Number(v); }, "rpe"),
      el("textarea", { class: "notes", rows: "3", placeholder: "What you did: litter carry, distance, terrain, any pain…", oninput: (e) => { a.note = e.target.value; } }, a.note || ""),
      el("div", { class: "menu-actions" },
        el("button", {
          class: "btn btn-primary", type: "button", onclick: () => {
            a.logged_at = new Date().toISOString();
            if (editing) log.activities[idx] = a; else log.activities.push(a);
            WO.store.save(date, log); close(); redraw();
          }
        }, editing ? "Save changes" : "Save activity"),
        editing ? el("button", {
          class: "btn btn-quiet", type: "button", onclick: () => {
            if (!confirm("Delete this activity?")) return;
            log.activities.splice(idx, 1); WO.store.save(date, log); close(); redraw();
          }
        }, "Delete") : null));
  }

  function openSkip(date, log, redraw) {
    const s = { reason: SKIP_REASONS[0], note: "" };
    WO.ui.showSheet(
      el("h2", { class: "sheet-title" }, "Skip planned workout"),
      el("p", { class: "note" }, "The planner will move or drop this session tonight. If you did something else instead, log it as another activity too."),
      el("div", { class: "rpe-label" }, "Why?"),
      WO.ui.chips(SKIP_REASONS, s.reason, (v) => { s.reason = v; }, "act-types"),
      el("textarea", { class: "notes", rows: "2", placeholder: "Optional note", oninput: (e) => { s.note = e.target.value; } }),
      el("button", {
        class: "btn btn-primary", type: "button", onclick: () => {
          s.at = new Date().toISOString();
          log.skip = s; WO.store.save(date, log); close(); redraw();
        }
      }, "Mark as skipped"));
  }

  // Row of actions under the day title
  function actions(date, log, redraw) {
    return el("div", { class: "day-actions" },
      el("button", { class: "mini-btn", type: "button", onclick: () => openForm(date, log, null, redraw) }, "+ Other activity"),
      log.skip ? null : el("button", { class: "mini-btn", type: "button", onclick: () => openSkip(date, log, redraw) }, "Skip workout"));
  }

  // Status cards: skipped notice and logged activities
  function cards(date, log, redraw) {
    const out = [];
    if (log.skip) out.push(el("section", { class: "card status-card skipped" },
      el("div", { class: "card-head" }, el("h3", {}, "Planned workout skipped"),
        el("button", { class: "mini-btn", type: "button", onclick: () => { delete log.skip; WO.store.save(date, log); redraw(); } }, "Undo")),
      el("div", {}, log.skip.reason, log.skip.note ? ` · ${log.skip.note}` : "")));
    if ((log.activities || []).length) out.push(el("section", { class: "card status-card other" },
      el("div", { class: "card-head" }, el("h3", {}, "Other activity")),
      ...log.activities.map((a, i) => el("button", { class: "act-row", type: "button", onclick: () => openForm(date, log, i, redraw) },
        el("span", {}, summary(a)), a.note ? el("small", {}, a.note) : null))));
    return out;
  }

  WO.activity = { actions, cards, openForm, openSkip, summary };
})();
