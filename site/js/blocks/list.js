/* Simple list blocks: warm-up, mobility, tests, rest days. */
(function () {
  const { el } = WO.util;

  function listBlock(block, ctx) {
    ctx.log.done = ctx.log.done || {};
    return el("section", { class: "card card-light" },
      el("div", { class: "card-head" }, el("h3", {}, block.title || "Warm-up")),
      block.note ? el("p", { class: "note" }, block.note) : null,
      el("ul", { class: "list" },
        ...block.items.map((it, i) =>
          el("li", { class: "list-row" },
            WO.ui.exName(it.exercise, ctx.date),
            el("span", { class: "dose" }, it.dose || ""),
            WO.ui.check(!!ctx.log.done[i], (v) => { ctx.log.done[i] = v; ctx.save(); })))));
  }

  WO.blocks.warmup = listBlock;
  WO.blocks.mobility = listBlock;

  WO.blocks.test = function (block, ctx) {
    ctx.log.results = ctx.log.results || {};
    return el("section", { class: "card" },
      el("div", { class: "card-head" }, el("h3", {}, block.title || "Tests")),
      block.note ? el("p", { class: "note" }, block.note) : null,
      el("ul", { class: "list" },
        ...block.items.map((it, i) =>
          el("li", { class: "list-row" },
            el("div", { class: "grow" }, WO.ui.exName(it.exercise, ctx.date), el("div", { class: "sub-line" }, it.measure)),
            WO.ui.numInput(ctx.log.results[i], it.unit || "", (v) => { ctx.log.results[i] = v; ctx.save(); }),
            el("span", { class: "unit" }, it.unit || "")))));
  };

  WO.blocks.rest = function (block) {
    return el("section", { class: "card card-light" }, el("p", { class: "rest-note" }, block.note || "Rest day."));
  };
})();
