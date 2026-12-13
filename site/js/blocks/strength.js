/* Straight sets of one exercise with full rest (e.g. the main lift). */
(function () {
  const { el, fmtTime } = WO.util;

  function normalize(block) {
    if (Array.isArray(block.sets)) return block.sets;
    return Array.from({ length: block.sets || 3 }, (_, i) => ({
      label: `Set ${i + 1}`, reps: block.reps, weight: block.weight, rir: block.rir, key: i === (block.sets || 3) - 1
    }));
  }

  WO.blocks.strength = function (block, ctx) {
    const sets = normalize(block);
    const log = ctx.log;
    log.sets = log.sets || [];
    const name = WO.ex(block.exercise).name;
    const keyIdx = Math.max(0, sets.findIndex((s) => s.key));
    const top = sets[keyIdx] || sets[sets.length - 1];

    const bar = WO.plates.barFor(block.exercise);
    const rows = sets.map((s, i) => {
      const L = (log.sets[i] = log.sets[i] || {});
      // carry the weight forward from the set above if this one was not entered yet
      const prevW = i > 0 && log.sets[i - 1] ? log.sets[i - 1].w : null;
      const wVal = L.w ?? s.weight ?? null;
      const pl = el("button", { class: "plate-line", type: "button", hidden: true, onclick: () => WO.plates.open(L.w ?? s.weight, bar) });
      const upd = (w) => { const t = bar ? WO.plates.line(w, bar) : null; pl.hidden = !t; pl.textContent = t ? `${t} ›` : ""; };
      upd(wVal);
      const row = el("div", { class: "set-row" + (s.key ? " key" : "") },
        el("span", { class: "set-label" }, s.label || `Set ${i + 1}`),
        el("span", { class: "set-target" }, `${s.reps}`, s.rir ? el("small", {}, ` RIR ${s.rir}`) : null),
        WO.ui.numInput(wVal, s.weight === null ? (prevW ? String(prevW) : "find") : "lb", (v) => { L.w = v; ctx.save(); upd(v); }, "w"),
        WO.ui.numInput(L.r, String(s.reps).split("–").pop(), (v) => { L.r = v; ctx.save(); }, "r"),
        WO.ui.check(!!L.done, (v) => {
          L.done = v;
          if (v && L.r == null) L.r = Number(String(s.reps).split("–").pop()) || null;
          ctx.save();
          if (v && i < sets.length - 1) WO.timer.start(block.rest_sec || 120, `Rest · ${name}`);
        }, `Set ${i + 1} done`));
      return [row, pl];
    });

    return el("section", { class: "card" },
      el("div", { class: "card-head" },
        el("h3", {}, block.title || "Strength"),
        el("span", { class: "meta" }, `Rest ${fmtTime(block.rest_sec || 120)}`,
          bar ? el("button", { class: "mini-btn", type: "button", onclick: () => WO.plates.open(null, bar) }, "Plates") : null)),
      WO.ui.exName(block.exercise, ctx.date, "big"),
      el("div", { class: "summary" }, `Top set ${top.reps} reps`, top.rir ? ` @ ${top.rir} RIR` : "",
        " · ", el("b", {}, WO.ui.weightLabel(top.weight))),
      block.note ? el("p", { class: "note" }, block.note) : null,
      el("div", { class: "set-head" }, el("span", {}, ""), el("span", {}, "Target"), el("span", {}, "lb"), el("span", {}, "Reps"), el("span", {}, "")),
      ...rows,
      el("div", { class: "rir-row" },
        el("span", { class: "rir-label" }, "Reps left in the tank on the top set"),
        WO.ui.chips(["0", "1", "2", "3", "4+"], log.rir, (v) => { log.rir = v; ctx.save(); })));
  };
})();
