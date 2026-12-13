/* One endurance session (run, ride, ruck), with an optional alternative (rain plan). */
(function () {
  const { el } = WO.util;

  WO.blocks.cardio = function (block, ctx) {
    const log = ctx.log;
    const card = el("section", { class: "card" });

    function draw() {
      const useAlt = !!log.alt && block.alternative;
      const cur = useAlt ? block.alternative : block;
      WO.util.set(card, 
        el("div", { class: "card-head" }, el("h3", {}, block.title || "Cardio"), el("span", { class: "meta" }, `${cur.duration_min} min`)),
        WO.ui.exName(cur.exercise, ctx.date, "big"),
        !useAlt && block.intensity ? el("div", { class: "summary" }, block.intensity) : null,
        !useAlt && block.note ? el("p", { class: "note" }, block.note) : null,
        block.alternative ? el("label", { class: "alt" },
          el("input", { type: "checkbox", checked: useAlt ? true : null, onchange: (e) => { log.alt = e.target.checked; ctx.save(); draw(); } }),
          el("span", {}, `Do the alternative instead: ${WO.ex(block.alternative.exercise).name}, ${block.alternative.duration_min} min`),
          el("small", {}, ` (${block.alternative.when})`)) : null,
        el("div", { class: "cardio-log" },
          el("label", {}, "Minutes", WO.ui.numInput(log.minutes ?? null, String(cur.duration_min), (v) => { log.minutes = v; ctx.save(); })),
          el("label", {}, "Miles", WO.ui.numInput(log.miles ?? null, "", (v) => { log.miles = v; ctx.save(); })),
          el("label", {}, "Avg HR", WO.ui.numInput(log.hr ?? null, "bpm", (v) => { log.hr = v; ctx.save(); })),
          el("label", {}, "Done", WO.ui.check(!!log.done, (v) => { log.done = v; ctx.save(); }))));
    }

    draw();
    return card;
  };
})();
