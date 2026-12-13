/* Core: shared helpers, data access, local log storage, restriction checks, exercise sheet. */
(function () {
  const D = window.WO_DATA || {};
  const WO = (window.WO = { data: D, blocks: {} });

  /* ---------- DOM helper ---------- */
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "html") n.innerHTML = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) {
      if (c === null || c === undefined || c === false) continue;
      n.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return n;
  }

  /* ---------- dates ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (s, opts) => parse(s).toLocaleDateString(undefined, opts || { month: "short", day: "numeric" });
  const fmtTime = (sec) => `${Math.floor(sec / 60)}:${pad(Math.max(0, Math.round(sec % 60)))}`;

  const set = (n, ...kids) => n.replaceChildren(...kids.flat().filter((c) => c !== null && c !== undefined && c !== false));
  WO.util = { el, set, iso, parse, fmt, fmtTime, today: () => iso(new Date()) };

  /* ---------- exercises ---------- */
  WO.ex = (id) => (D.exercises || {})[id] || { exercise_id: id, name: id, description: "Not in the exercise library.", primary_muscles: [], secondary_muscles: [], equipment: [], substitutes: [] };

  /* ---------- restrictions ---------- */
  WO.restrict = {
    active(date) {
      return (D.restrictions || []).filter((r) => r.start <= date && date <= r.end);
    },
    check(id, date) {
      const e = WO.ex(id), out = { level: null, notes: [], titles: [], tags: [] };
      for (const r of this.active(date)) {
        for (const rule of r.rules || []) {
          const byId = (rule.exercises || []).includes(id);
          const byCol = Object.entries(rule.where || {}).some(([c, vals]) => vals.includes(e[c]));
          if (!byId && !byCol) continue;
          if (rule.action === "exclude") out.level = "exclude";
          else if (out.level !== "exclude") out.level = "caution";
          out.titles.push(r.title);
          if (rule.tag) out.tags.push(rule.tag);
          if (rule.note) out.notes.push(rule.note);
        }
      }
      return out;
    }
  };

  /* ---------- local log storage ---------- */
  const KEY = "wo.log.";
  WO.store = {
    get(date) {
      try { return JSON.parse(localStorage.getItem(KEY + date)) || { date, blocks: {}, session: {} }; }
      catch (e) { return { date, blocks: {}, session: {} }; }
    },
    save(date, log) {
      log.updated_at = new Date().toISOString();
      try { localStorage.setItem(KEY + date, JSON.stringify(log)); } catch (e) { /* storage unavailable */ }
      if (WO.sync) WO.sync.queue(date);
    },
    all() {
      const out = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k.startsWith(KEY)) out.push(JSON.parse(localStorage.getItem(k)));
        }
      } catch (e) { /* ignore */ }
      return out.sort((a, b) => a.date.localeCompare(b.date));
    },
    clear(date) { try { localStorage.removeItem(KEY + date); } catch (e) { /* ignore */ } }
  };

  /* ---------- day status ----------
     done = report saved; other = a different activity logged; skipped; started = something checked off */
  WO.statusOf = function (log) {
    if (log.session && log.session.saved) return "done";
    if ((log.activities || []).length) return "other";
    if (log.skip) return "skipped";
    const b = JSON.stringify(log.blocks || {});
    if (b.includes('"done":true') || /"results":\{"\d/.test(b) || /"minutes":\d/.test(b)) return "started";
    return "";
  };

  /* ---------- small UI pieces shared by blocks ---------- */
  WO.ui = {};

  // Exercise name as a button that opens the info sheet, with a restriction tag if any.
  WO.ui.exName = function (id, date, extraClass) {
    const e = WO.ex(id), r = WO.restrict.check(id, date);
    return el("button", { class: "ex-name " + (extraClass || ""), type: "button", onclick: () => WO.ui.showExercise(id, date) },
      el("span", {}, e.name),
      r.level === "exclude" ? el("span", { class: "tag tag-bad" }, "Restricted") : null,
      r.level === "caution" ? el("span", { class: "tag tag-warn" }, r.tags[0] || "Caution") : null);
  };

  WO.ui.numInput = function (value, placeholder, onchange, cls) {
    const i = el("input", { class: "num " + (cls || ""), type: "number", inputmode: "decimal", step: "any", placeholder: placeholder || "" });
    if (value !== null && value !== undefined && value !== "") i.value = value;
    i.addEventListener("change", () => onchange(i.value === "" ? null : Number(i.value)));
    i.addEventListener("focus", () => i.select());
    return i;
  };

  WO.ui.check = function (on, onchange, label) {
    const b = el("button", { class: "check" + (on ? " on" : ""), type: "button", "aria-pressed": on ? "true" : "false", "aria-label": label || "Done" }, "✓");
    b.addEventListener("click", () => {
      const now = !b.classList.contains("on");
      b.classList.toggle("on", now);
      b.setAttribute("aria-pressed", now ? "true" : "false");
      onchange(now);
    });
    return b;
  };

  WO.ui.chips = function (values, current, onpick, cls) {
    const wrap = el("div", { class: "chips " + (cls || "") });
    values.forEach((v) => {
      const c = el("button", { class: "chip" + (String(v) === String(current) ? " on" : ""), type: "button" }, v);
      c.addEventListener("click", () => {
        wrap.querySelectorAll(".chip").forEach((x) => x.classList.remove("on"));
        c.classList.add("on");
        onpick(v);
      });
      wrap.append(c);
    });
    return wrap;
  };

  WO.ui.target = function (s) {
    // "10–12 reps · each side" or "30 s · each side"
    const bits = [];
    if (s.reps) bits.push(`${s.reps} reps`);
    if (s.time_sec) bits.push(`${s.time_sec} s`);
    if (s.per_side) bits.push("each side");
    return bits.join(" · ");
  };

  // Per-exercise effort after a circuit: easy = 4+ reps left, right = 1–3 left, hard = 0 left or missed reps.
  WO.FEELS = [["easy", "Easy"], ["right", "Right"], ["hard", "Hard"]];
  WO.ui.feel = function (current, onpick, cls) {
    const wrap = el("div", { class: "feel " + (cls || "") });
    WO.FEELS.forEach(([v, label]) => {
      const b = el("button", { type: "button", class: "feel-btn feel-" + v + (current === v ? " on" : "") }, label);
      b.addEventListener("click", () => {
        wrap.querySelectorAll(".feel-btn").forEach((x) => x.classList.remove("on"));
        b.classList.add("on"); onpick(v);
      });
      wrap.append(b);
    });
    return wrap;
  };

  WO.ui.weightLabel = (w) => (w === null ? "find" : w === undefined ? "" : `${w} lb`);

  /* ---------- exercise info sheet ---------- */
  WO.ui.showExercise = function (id, date) {
    const e = WO.ex(id), r = WO.restrict.check(id, date);
    const body = document.getElementById("sheetBody");
    WO.util.set(body, 
      el("h2", { class: "sheet-title" }, e.name),
      r.level ? el("div", { class: "note " + (r.level === "exclude" ? "note-bad" : "note-warn") },
        el("strong", {}, r.titles.join(", ") + ": "),
        r.level === "exclude" ? "not allowed right now. Use a substitute below." : (r.notes.join(" ") || "use caution.")) : null,
      el("p", { class: "sheet-desc" }, e.description),
      e.video_url ? el("a", { class: "btn btn-video", href: e.video_url, target: "_blank", rel: "noopener" }, "▶ Watch technique video") : null,
      el("dl", { class: "facts" },
        el("dt", {}, "Main muscles"), el("dd", {}, (e.primary_muscles || []).join(", ") || "–"),
        el("dt", {}, "Also works"), el("dd", {}, (e.secondary_muscles || []).join(", ") || "–"),
        el("dt", {}, "Equipment"), el("dd", {}, (e.equipment || []).join(", ") || "–"),
        el("dt", {}, "Deep knee bend"), el("dd", {}, e.deep_knee_flexion || "–"),
        e.goal_notes ? el("dt", {}, "Why it's here") : null, e.goal_notes ? el("dd", {}, e.goal_notes) : null),
      (e.substitutes || []).length ? el("div", { class: "subs" },
        el("div", { class: "subs-label" }, "Substitutes"),
        ...(e.substitutes || []).map((s) => WO.ui.exName(s, date, "sub"))) : null
    );
    document.getElementById("sheet").hidden = false;
  };

  WO.ui.showSheet = function (...nodes) {
    WO.util.set(document.getElementById("sheetBody"), ...nodes);
    document.getElementById("sheet").hidden = false;
  };

  document.addEventListener("click", (ev) => {
    if (ev.target.id === "sheet" || ev.target.id === "sheetClose") document.getElementById("sheet").hidden = true;
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") document.getElementById("sheet").hidden = true;
  });
})();
