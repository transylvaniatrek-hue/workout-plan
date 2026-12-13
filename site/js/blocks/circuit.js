/* Circuit: set up every station, then rotate through them for N rounds. */
(function () {
  const { el, fmtTime } = WO.util;

  WO.blocks.circuit = function (block, ctx) {
    const log = ctx.log;
    const R = block.rounds || 3;
    log.st = log.st || block.stations.map(() => ({ rounds: [] }));
    if (log.round == null) log.round = 0;

    const card = el("section", { class: "card" });

    function stationDone(si, ri) { return !!(log.st[si].rounds[ri] || {}).done; }
    const inRound = (s, ri) => ri < (s.rounds || R);
    function roundDone(ri) { return block.stations.every((s, si) => !inRound(s, ri) || stationDone(si, ri)); }

    function draw() {
      const ri = log.round;
      const allDone = Array.from({ length: R }, (_, i) => roundDone(i)).every(Boolean);
      const anyDone = log.st.some((x) => x.rounds.some((r) => r && r.done));
      const roundChips = el("div", { class: "rounds" },
        el("span", { class: "rounds-label" }, "Round"),
        ...Array.from({ length: R }, (_, i) =>
          el("button", {
            class: "round" + (i === ri ? " on" : "") + (roundDone(i) ? " done" : ""), type: "button",
            onclick: () => { log.round = i; ctx.save(); draw(); }
          }, i + 1)));

      const rows = block.stations.map((s, si) => {
        if (!inRound(s, ri)) return el("div", { class: "station skip" },
          el("span", { class: "st-num" }, si + 1),
          el("div", { class: "st-main" }, el("span", { class: "ex-off" }, WO.ex(s.exercise).name), el("div", { class: "sub-line" }, `Not in round ${ri + 1}`)),
          el("span", {}), el("span", {}), el("span", {}));
        const S = log.st[si];
        const L = (S.rounds[ri] = S.rounds[ri] || {});
        const prev = ri > 0 ? (S.rounds[ri - 1] || {}).w : undefined;
        const hasW = "weight" in s;
        const wVal = L.w ?? prev ?? s.weight ?? null;
        if (L.w == null && wVal != null && hasW) L.w = wVal;
        const isTime = !!s.time_sec && !s.reps;
        return el("div", { class: "station" + (L.done ? " done" : "") },
          el("span", { class: "st-num" }, si + 1),
          el("div", { class: "st-main" },
            WO.ui.exName(s.exercise, ctx.date),
            el("div", { class: "sub-line" }, WO.ui.target(s), s.reps ? ` · ${s.work_sec || block.work_sec || 40}s` : "",
              WO.runner.sidesOf(s) > 1 && s.side_labels ? ` (${s.side_labels.join(" / ")})` : "", s.note ? el("span", { class: "st-note" }, " · " + s.note) : null)),
          hasW ? WO.ui.numInput(L.w, s.weight === null && prev == null ? "find" : "lb", (v) => { L.w = v; ctx.save(); }, "w")
               : el("span", { class: "num-spacer" }, "BW"),
          WO.ui.numInput(L.r, isTime ? `${s.time_sec}s` : String(s.reps || "").split("–").pop(), (v) => { L.r = v; ctx.save(); }, "r"),
          WO.ui.check(!!L.done, (v) => {
            L.done = v;
            if (v && L.r == null) L.r = isTime ? s.time_sec : Number(String(s.reps).split("–").pop()) || null;
            if (v && roundDone(ri) && ri < R - 1) log.round = ri + 1;
            ctx.save();
            draw();
          }, `Station ${si + 1} done`));
      });

      WO.util.set(card, 
        el("div", { class: "card-head" },
          el("h3", {}, block.title || "Circuit"),
          el("span", { class: "meta" }, `${R} ${block.order === "stations" ? "sets each" : "rounds"} · ${block.work_sec || 40}s work · ${block.transition_sec || 0}s between · ${fmtTime(block.round_rest_sec || 0)} rest · ≈${Math.round(WO.runner.estimate(block) / 60)} min`)),
        block.note ? el("p", { class: "note" }, block.note) : null,
        el("button", {
          class: "btn btn-start", type: "button",
          onclick: () => WO.runner.start(block, ctx, allDone ? 0 : ri, draw)
        }, allDone ? "▶ Run circuit again" : ri > 0 ? `▶ Start from round ${ri + 1}` : "▶ Start circuit"),
        roundChips,
        el("div", { class: "set-head station-head" }, el("span", {}, ""), el("span", {}, "Exercise"), el("span", {}, "lb"), el("span", {}, "Reps"), el("span", {}, "")),
        ...rows,
        allDone ? el("p", { class: "done-msg" }, "Circuit complete ✓") : null,
        anyDone ? el("div", { class: "feel-section" },
          el("div", { class: "rpe-label" }, "How did each one feel? Easy = 4+ reps left · Right = 1–3 · Hard = 0 or missed reps"),
          ...block.stations.map((s, si) => el("div", { class: "feel-row" },
            el("span", { class: "feel-name" }, WO.ex(s.exercise).name),
            WO.ui.feel(log.st[si].feel, (v) => { log.st[si].feel = v; ctx.save(); }, "small")))) : null);
    }

    draw();
    return card;
  };
})();
