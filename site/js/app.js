/* App shell: week strip, day view, finish-session card, menu (week overview, export). */
(function () {
  const { el, fmt, parse, today } = WO.util;
  const week = WO.data.week;

  function pickDefaultDate() {
    const h = location.hash.slice(1);
    if (week.days.some((d) => d.date === h)) return h;
    const t = today();
    if (t < week.start) return week.start;
    if (t > week.end) return week.end;
    return t;
  }

  const dayStatus = (date) => WO.statusOf(WO.store.get(date));
  const STATUS_MARK = { done: "✓", other: "+", skipped: "–", started: "…" };

  function drawStrip(sel) {
    const t = today();
    document.getElementById("dayStrip").replaceChildren(...week.days.map((d) => {
      const dt = parse(d.date);
      return el("a", {
        class: ["day", d.date === sel ? "on" : "", d.date === t ? "today" : "", dayStatus(d.date)].join(" "),
        href: "#" + d.date, title: d.title
      },
        el("span", { class: "dow" }, dt.toLocaleDateString(undefined, { weekday: "narrow" })),
        el("span", { class: "dnum" }, dt.getDate()),
        el("span", { class: "dot" }));
    }));
  }

  function drawBanner(date) {
    const act = WO.restrict.active(date).filter((r) => r.show_banner !== false);
    document.getElementById("banner").replaceChildren(...act.map((r) =>
      el("button", {
        class: "banner", type: "button",
        onclick: () => WO.ui.showSheet(
          el("h2", { class: "sheet-title" }, r.title),
          el("p", {}, r.summary || ""),
          el("dl", { class: "facts" }, el("dt", {}, "From"), el("dd", {}, r.source || "–"),
            el("dt", {}, "Dates"), el("dd", {}, `${fmt(r.start)} – ${fmt(r.end)}`)),
          el("p", { class: "note" }, "Exercises it affects are tagged Restricted or Caution. Tap any exercise for details and substitutes."))
      }, el("span", { class: "banner-icon" }, "!"), el("span", {}, `${r.title} · until ${fmt(r.end)}`))));
  }

  // "From your coach": planner messages from the last 7 days that haven't been dismissed.
  function coachMessages() {
    const K = "wo.msg.dismissed";
    let gone = [];
    try { gone = JSON.parse(localStorage.getItem(K)) || []; } catch (e) { /* ignore */ }
    const cutoff = WO.util.iso(new Date(Date.now() - 7 * 864e5));
    const list = (WO.data.messages || []).filter((m) => m.date >= cutoff && !gone.includes(m.id));
    if (!list.length) return null;
    const card = el("section", { class: "card coach" },
      el("div", { class: "card-head" }, el("h3", {}, "From your coach")),
      ...list.map((m) => el("div", { class: "coach-msg" },
        el("div", { class: "coach-date" }, fmt(m.date, { weekday: "short", month: "short", day: "numeric" })),
        el("p", {}, m.text),
        el("button", {
          class: "mini-btn", type: "button", onclick: (ev) => {
            gone.push(m.id);
            try { localStorage.setItem(K, JSON.stringify(gone)); } catch (e) { /* ignore */ }
            ev.target.closest(".coach-msg").remove();
            if (!card.querySelector(".coach-msg")) card.remove();
          }
        }, "Got it"))));
    return card;
  }

  function finishCard(date, log, day) {
    log.session = log.session || {};
    const S = log.session;
    const save = () => WO.store.save(date, log);
    const status = el("span", { class: "saved" }, S.saved ? `Saved ${new Date(S.saved_at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} ✓` : "");
    return el("section", { class: "card finish" },
      el("div", { class: "card-head" }, el("h3", {}, "Finish session"), status),
      el("div", { class: "rpe-label" }, "How hard was the whole session? (0–10)"),
      WO.ui.chips(["0","1","2","3","4","5","6","7","8","9","10"], S.rpe, (v) => { S.rpe = Number(v); save(); }, "rpe"),
      el("div", { class: "finish-row" },
        el("label", {}, "Minutes", WO.ui.numInput(S.minutes ?? null, String(day.est_minutes || ""), (v) => { S.minutes = v; save(); }))),
      el("textarea", {
        class: "notes", rows: "3",
        placeholder: "Notes: pain, sleep, how it felt, PT instructions, equipment issues…",
        oninput: (e) => { S.note = e.target.value; save(); }
      }, S.note || ""),
      el("button", {
        class: "btn btn-primary", type: "button",
        onclick: () => {
          S.saved = true; S.saved_at = new Date().toISOString(); save();
          status.textContent = "Saved ✓";
          drawStrip(date);
        }
      }, S.saved ? "Update report" : "Save report"));
  }

  function drawDay(date) {
    const day = week.days.find((d) => d.date === date);
    const main = document.getElementById("day");
    drawStrip(date);
    drawBanner(date);
    if (!day) { WO.util.set(main, el("p", { class: "empty" }, "No workout planned for this day.")); return; }

    const log = WO.store.get(date);
    log.blocks = log.blocks || {};
    const nodes = day.blocks.map((b, bi) => {
      const render = WO.blocks[b.type];
      if (!render) return el("section", { class: "card" }, el("p", { class: "note" }, `Unknown block type "${b.type}".`));
      log.blocks[bi] = log.blocks[bi] || {};
      return render(b, { date, bi, log: log.blocks[bi], save: () => { WO.store.save(date, log); drawStrip(date); } });
    });

    const redraw = () => drawDay(date);
    WO.util.set(main,
      el("div", { class: "day-head" },
        el("div", {},
          el("div", { class: "day-date" }, parse(date).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })),
          el("h1", {}, day.title)),
        el("div", { class: "day-meta" }, `~${day.est_minutes} min`)),
      day.focus ? el("p", { class: "focus" }, day.focus) : null,
      coachMessages(),
      WO.activity.actions(date, log, redraw),
      ...WO.activity.cards(date, log, redraw),
      el("div", { class: log.skip ? "plan skipped-plan" : "plan" }, ...nodes),
      day.blocks.some((b) => b.type !== "rest") && !log.skip ? finishCard(date, log, day) : null,
      WO.sync.statusEl(date));
    window.scrollTo(0, 0);
  }

  function exportLogs() {
    const data = { exported_at: new Date().toISOString(), week: week.id, logs: WO.store.all() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `workout-log-${today()}.json` });
    document.body.append(a); a.click(); a.remove();
  }


  function soundSettings() {
    const S = WO.sound.settings;
    const vol = el("input", { type: "range", min: "0.2", max: "2", step: "0.1", "aria-label": "Timer volume" });
    vol.value = S.volume;
    vol.addEventListener("input", () => WO.sound.setVolume(Number(vol.value)));
    const radio = (val, label, hint) => el("label", { class: "radio" },
      el("input", { type: "radio", name: "sndmode", value: val, checked: S.mode === val ? true : null, onchange: () => WO.sound.setMode(val) }),
      el("span", {}, label, el("small", {}, hint)));
    return el("div", {},
      el("div", { class: "settings-h" }, "Timer sound"),
      el("div", { class: "sound-row" }, el("span", {}, "🔈"), vol, el("span", {}, "🔊"),
        el("button", { class: "btn", type: "button", onclick: () => WO.sound.test() }, "Test")),
      radio("mix", "Play over my audio", "Beeps mix with your music or audiobook; nothing pauses."),
      radio("duck", "Lower my audio during beeps", "Briefly turns your audio down so beeps stand out. Some audiobook apps pause instead; switch back if that happens."),
      el("p", { class: "note" }, (WO.sound.sessionSupported() ? "" : "This browser ignores the choice above and always plays over your audio. ")
        + "On iPhone, the ring/silent switch must be on ring to hear the beeps. Phone volume buttons set the level for both your audio and the beeps; use the slider to make the beeps louder relative to your audio."));
  }

  function openMenu() {
    const cur = pickDefaultDate();
    WO.ui.showSheet(
      el("h2", { class: "sheet-title" }, week.title),
      el("p", { class: "sheet-desc" }, week.purpose),
      el("ul", { class: "week-list" }, ...week.days.map((d) =>
        el("li", {}, el("a", { href: "#" + d.date, onclick: () => (document.getElementById("sheet").hidden = true) },
          el("span", { class: "wl-date" }, parse(d.date).toLocaleDateString(undefined, { weekday: "short", day: "numeric" })),
          el("span", { class: "wl-title" }, d.title),
          el("span", { class: "wl-status " + dayStatus(d.date) }, STATUS_MARK[dayStatus(d.date)] || ""))))),
      el("div", { class: "settings-h" }, "Tools"),
      el("div", { class: "menu-actions" },
        el("button", { class: "btn", type: "button", onclick: () => WO.plates.open(null, "Olympic Barbell") }, "Plate calculator")),
      soundSettings(),
      WO.sync.settingsPanel(),
      el("div", { class: "settings-h" }, "Log"),
      el("div", { class: "menu-actions" },
        el("button", { class: "btn", type: "button", onclick: exportLogs }, "Export log (JSON)"),
        el("button", {
          class: "btn btn-quiet", type: "button",
          onclick: () => { if (confirm(`Clear everything logged for ${fmt(cur)}?`)) { WO.store.clear(cur); document.getElementById("sheet").hidden = true; drawDay(cur); } }
        }, "Clear this day's log")));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("weekTitle").textContent = week.title;
    document.getElementById("menuBtn").addEventListener("click", openMenu);
    window.addEventListener("hashchange", () => { document.getElementById("sheet").hidden = true; drawDay(pickDefaultDate()); });
    drawDay(pickDefaultDate());
  });
})();
