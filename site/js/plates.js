/*
  Plate calculator. Bar weights and plate inventory are editable (saved on this device).
  Plate counts are per side. The calculator finds the exact load with the fewest plates,
  or the closest loads above and below when exact is not possible.
*/
(function () {
  const { el } = WO.util;
  const KEY = "wo.settings.plates";
  const DEFAULTS = {
    bars: { "Olympic Barbell": 45, "Hex/Trap Bar": 45, "Curl Bar": 20 },
    plates: { "45": 3, "35": 1, "25": 2, "15": 1, "10": 2, "5": 2, "2.5": 2 }
  };
  const load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.bars && s.plates) return s; } catch (e) { /* ignore */ }
    return JSON.parse(JSON.stringify(DEFAULTS));
  };
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

  // Which bar an exercise uses (from its equipment list), or null if not a loaded bar.
  function barFor(exerciseId) {
    const eq = WO.ex(exerciseId).equipment || [];
    return Object.keys(S.bars).find((b) => eq.includes(b)) || null;
  }

  // All achievable per-side loads -> fewest-plate combination for each.
  function combos() {
    const sizes = Object.keys(S.plates).map(Number).filter((x) => x > 0).sort((a, b) => b - a);
    const best = new Map();
    (function walk(i, sum, used) {
      if (i === sizes.length) {
        const k = Math.round(sum * 100) / 100;
        if (!best.has(k) || best.get(k).length > used.length) best.set(k, used.slice());
        return;
      }
      const n = S.plates[String(sizes[i])] || 0;
      for (let c = 0; c <= n; c++) {
        walk(i + 1, sum + c * sizes[i], used.concat(Array(c).fill(sizes[i])));
      }
    })(0, 0, []);
    return best;
  }

  function calc(total, barName) {
    const bar = S.bars[barName] ?? 45;
    if (total == null || isNaN(total)) return { bar, error: "Enter a weight." };
    if (total < bar) return { bar, error: `Less than the bar (${bar} lb).` };
    const side = (total - bar) / 2;
    const all = combos();
    const k = Math.round(side * 100) / 100;
    if (all.has(k)) return { bar, exact: true, total, side: all.get(k) };
    const keys = [...all.keys()].sort((a, b) => a - b);
    const lo = keys.filter((x) => x < k).pop(), hi = keys.find((x) => x > k);
    return {
      bar, exact: false, total,
      below: lo != null ? { total: bar + 2 * lo, side: all.get(lo) } : null,
      above: hi != null ? { total: bar + 2 * hi, side: all.get(hi) } : null
    };
  }

  const sideText = (plates) => (plates.length ? plates.join(" + ") : "empty bar");

  // One-line summary used under set rows and on the timer: "Each side: 45 + 10"
  function line(total, barName) {
    if (!barName || total == null) return null;
    const r = calc(Number(total), barName);
    if (r.error) return null;
    if (r.exact) return `Each side: ${sideText(r.side)}`;
    return r.below ? `Closest: ${r.below.total} lb (each side ${sideText(r.below.side)})` : null;
  }

  function plateViz(plates) {
    const max = 45;
    return el("div", { class: "pv" },
      el("div", { class: "pv-sleeve" }),
      ...plates.map((p) => el("div", {
        class: "pv-plate", title: `${p} lb`,
        style: `height:${Math.round(34 + 66 * Math.sqrt(p / max))}%; width:${p >= 25 ? 22 : p >= 10 ? 16 : 11}px`
      }, el("span", {}, p))),
      el("div", { class: "pv-collar" }));
  }

  function open(total, barName) {
    let bar = barName && S.bars[barName] != null ? barName : "Olympic Barbell";
    let w = total != null && !isNaN(total) ? Number(total) : S.bars[bar] + 90;
    let settingsOpen = false;
    const box = el("div");

    function draw() {
      const r = calc(w, bar);
      const input = WO.ui.numInput(w, "lb", (v) => { w = v; draw(); }, "calc-in");
      let result;
      if (r.error) result = el("p", { class: "note" }, r.error);
      else if (r.exact) result = el("div", {},
        plateViz(r.side),
        el("div", { class: "calc-side" }, "Each side: ", el("b", {}, sideText(r.side))),
        el("div", { class: "note" }, `Bar ${r.bar} + 2 × ${(w - r.bar) / 2} = ${w} lb`));
      else result = el("div", {},
        el("p", { class: "note note-warn" }, `Can't make ${w} lb exactly with your plates.`),
        ...[r.below, r.above].filter(Boolean).map((o) => el("button", { class: "calc-alt", type: "button", onclick: () => { w = o.total; draw(); } },
          el("b", {}, `${o.total} lb`), ` · each side ${sideText(o.side)}`)));

      WO.util.set(box,
        el("h2", { class: "sheet-title" }, "Plate calculator"),
        WO.ui.chips(Object.keys(S.bars).map((b) => b), bar, (b) => { bar = b; draw(); }, "bars"),
        el("div", { class: "note" }, `${bar}: ${S.bars[bar]} lb`),
        el("div", { class: "calc-row" },
          el("button", { class: "run-step dark", type: "button", onclick: () => { w = Math.max(0, (w || 0) - 5); draw(); } }, "−"),
          input, el("span", { class: "unit" }, "lb total"),
          el("button", { class: "run-step dark", type: "button", onclick: () => { w = (w || 0) + 5; draw(); } }, "+")),
        result,
        settings());
    }

    function settings() {
      const d = el("details", { class: "calc-settings" }, el("summary", {}, "My bars and plates"));
      d.open = settingsOpen;
      d.addEventListener("toggle", () => { settingsOpen = d.open; });
      d.append(el("div", { class: "settings-h" }, "Bar weights (lb)"));
      Object.keys(S.bars).forEach((b) => d.append(el("label", { class: "calc-set" }, el("span", {}, b),
        WO.ui.numInput(S.bars[b], "lb", (v) => { S.bars[b] = v || 0; save(); draw(); }))));
      d.append(el("div", { class: "settings-h" }, "Plates per side"));
      Object.keys(S.plates).sort((a, b) => b - a).forEach((p) => d.append(el("label", { class: "calc-set" }, el("span", {}, `${p} lb`),
        WO.ui.numInput(S.plates[p], "0", (v) => { S.plates[p] = Math.max(0, Math.floor(v || 0)); save(); draw(); }))));
      d.append(el("button", { class: "btn btn-quiet", type: "button", onclick: () => { S = JSON.parse(JSON.stringify(DEFAULTS)); save(); draw(); } }, "Reset to defaults"));
      return d;
    }

    draw();
    WO.ui.showSheet(box);
  }

  WO.plates = { barFor, calc, line, open, settings: () => S };
})();
