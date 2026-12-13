/*
  Full-screen circuit player.
  Builds a list of timed phases (get ready -> work -> rest -> work ...), then runs them
  on a wall-clock schedule. Colors: green = work, blue = rest / get ready, yellow = last 5 s.
  Sounds (js/sound.js): beeps on the last 5 s of every phase, a bell when the next phase starts.
*/
(function () {
  const { el, fmtTime } = WO.util;
  const READY_SEC = 10;
  const WARN_SEC = 5;

  /*
    Timer fields (all optional except stations):
      block:   rounds, work_sec, transition_sec, round_rest_sec, ready_sec,
               order ("circuit" = rotate stations each round | "stations" = all rounds of
               station 1, then station 2 ...), set_rest_sec (rest between rounds of the
               same station in "stations" order)
      station: time_sec / work_sec (work length), rounds (do this station in fewer rounds),
               sides (1, 2 ...) or per_side (= 2 sides), side_labels (["Left","Right"]),
               switch_sec (rest while switching sides), rest_after_sec (rest after this station)
  */
  function sidesOf(st) { return st.sides || (st.per_side ? 2 : 1); }
  function sideLabel(st, side) {
    const n = sidesOf(st);
    return (st.side_labels && st.side_labels[side - 1]) || (n > 1 ? `side ${side} of ${n}` : "");
  }

  function buildPhases(block, startRound) {
    const R = block.rounds || 3, W = block.work_sec || 40, S = block.stations;
    const order = block.order || "circuit";
    const inRound = (st, ri) => ri < (st.rounds || R);
    const slots = [];
    if (order === "stations") {
      S.forEach((st, si) => { for (let ri = startRound; ri < R; ri++) if (inRound(st, ri)) slots.push({ si, ri }); });
    } else {
      for (let ri = startRound; ri < R; ri++) S.forEach((st, si) => { if (inRound(st, ri)) slots.push({ si, ri }); });
    }
    const out = [];
    if (!slots.length) return out;
    const ready = block.ready_sec ?? 10;
    if (ready > 0) out.push({ kind: "ready", dur: ready, si: slots[0].si, ri: slots[0].ri });
    slots.forEach((sl, k) => {
      const st = S[sl.si], dur = st.time_sec || st.work_sec || W, n = sidesOf(st);
      for (let side = 1; side <= n; side++) {
        out.push({ kind: "work", dur, si: sl.si, ri: sl.ri, side, sides: n });
        if (side < n && st.switch_sec) out.push({ kind: "rest", dur: st.switch_sec, si: sl.si, ri: sl.ri, switchTo: side + 1 });
      }
      const nx = slots[k + 1];
      if (!nx) return;
      let rest, roundBreak = false;
      if (st.rest_after_sec != null) rest = st.rest_after_sec;
      else if (order === "stations") rest = nx.si === sl.si ? (block.set_rest_sec ?? block.round_rest_sec) : block.transition_sec;
      else if (nx.ri !== sl.ri) { rest = block.round_rest_sec; roundBreak = true; }
      else rest = block.transition_sec;
      if (order === "circuit" && nx.ri !== sl.ri) roundBreak = true;
      if (rest > 0) out.push({ kind: "rest", dur: rest, si: nx.si, ri: nx.ri, roundBreak });
    });
    return out;
  }

  function estimate(block) {
    return buildPhases(block, 0).reduce((a, p) => a + p.dur, 0);
  }

  const bellFor = (phase) => (!phase ? "finish" : phase.kind === "work" ? "go" : "rest");

  function start(block, ctx, startRound, onClose) {
    const R = block.rounds || 3;
    const log = ctx.log;
    const phases = buildPhases(block, startRound);
    if (!phases.length) { alert("Nothing left to run in this circuit."); return; }
    let idx = 0, t0 = 0, paused = false, pausedLeft = 0, timer = null, finished = false, wakeLock = null;

    /* ---- log helpers ---- */
    const L = (si, ri) => (log.st[si].rounds[ri] = log.st[si].rounds[ri] || {});
    function weightFor(si, ri) {
      for (let r = ri; r >= 0; r--) { const w = (log.st[si].rounds[r] || {}).w; if (w != null) return w; }
      const s = block.stations[si];
      return "weight" in s ? s.weight : undefined;
    }
    function setWeight(si, ri, w) {
      for (let r = ri; r < R; r++) { const x = L(si, r); if (!x.done || r === ri) x.w = w; }
      ctx.save();
    }

    /* ---- screen ---- */
    const ui = {
      root: el("div", { class: "run", role: "dialog", "aria-label": "Circuit timer" }),
    };
    document.body.append(ui.root);
    document.body.classList.add("running");
    try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (e) { /* ignore */ }

    async function keepAwake() {
      try { if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen"); } catch (e) { /* ignore */ }
    }
    const onVis = () => { if (document.visibilityState === "visible" && !finished) keepAwake(); };
    document.addEventListener("visibilitychange", onVis);
    keepAwake();

    function left() { return paused ? pausedLeft : phases[idx].dur - (performance.now() - t0) / 1000; }

    function beginPhase(remaining) {
      t0 = performance.now() - (phases[idx].dur - remaining) * 1000;
      WO.sound.cancel();
      if (!paused) WO.sound.countdown(remaining, bellFor(phases[idx + 1]));
      if (navigator.vibrate) try { navigator.vibrate(phases[idx].kind === "work" ? [250] : [120, 80, 120]); } catch (e) { /* ignore */ }
      draw(true);
    }

    function completeWork(p) {
      if (p && p.kind === "work" && p.side === p.sides) { L(p.si, p.ri).done = true; ctx.save(); }
    }

    function advance(carry) {
      completeWork(phases[idx]);
      idx++;
      if (idx >= phases.length) return finish();
      beginPhase(phases[idx].dur + carry);  // carry is <= 0: time already spent past the boundary
    }

    function tick() {
      if (paused || finished) return;
      let rem = left();
      // catch up if the page was in the background for a while
      while (rem <= 0 && !finished) { advance(rem); if (finished) return; rem = left(); }
      draw(false);
    }

    function finish() {
      finished = true;
      clearInterval(timer);
      log.round = R - 1;
      ctx.save();
      draw(true);
    }

    function close() {
      finished = true;
      clearInterval(timer);
      WO.sound.cancel();
      document.removeEventListener("visibilitychange", onVis);
      try { wakeLock && wakeLock.release(); } catch (e) { /* ignore */ }
      try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { /* ignore */ }
      ui.root.remove();
      document.body.classList.remove("running");
      onClose && onClose();
    }

    /* ---- controls ---- */
    function togglePause() {
      if (finished) return;
      if (!paused) { pausedLeft = left(); paused = true; WO.sound.cancel(); }
      else { paused = false; beginPhase(pausedLeft); }
      draw(true);
    }
    function skip() {
      if (finished) return;
      WO.sound.cancel();
      const next = phases[idx + 1];
      WO.sound.bellNow(bellFor(next));
      paused = false;
      advance(0);
    }
    function back() {
      if (finished) return;
      WO.sound.cancel();
      // first press restarts the current phase; press again within 2 s to go to the previous one
      const elapsed = phases[idx].dur - left();
      if (elapsed < 2 && idx > 0) idx--;
      paused = false;
      beginPhase(phases[idx].dur);
    }
    function exit() {
      if (finished || confirm("End the circuit now? Stations you finished stay logged.")) close();
    }

    /* ---- drawing ---- */
    function stationInfo(si, ri) {
      const s = block.stations[si], e = WO.ex(s.exercise);
      const w = weightFor(si, ri);
      return { s, e, w, target: WO.ui.target(s) };
    }

    function weightControl(si, ri) {
      const { s, w } = stationInfo(si, ri);
      if (!("weight" in s)) return null;
      const step = 5;
      const shown = w == null ? "set weight" : `${w} lb`;
      const bar = WO.plates.barFor(s.exercise);
      const pl = bar && w != null ? WO.plates.line(w, bar) : null;
      return el("div", { class: "run-weight-wrap" }, el("div", { class: "run-weight" },
        el("button", { type: "button", class: "run-step", "aria-label": "Less weight", onclick: () => { setWeight(si, ri, Math.max(0, (w || 0) - step)); draw(true); } }, "−"),
        el("span", { class: "run-weight-val" }, shown),
        el("button", { type: "button", class: "run-step", "aria-label": "More weight", onclick: () => { setWeight(si, ri, (w || 0) + step); draw(true); } }, "+")),
        pl ? el("div", { class: "run-plates" }, pl) : null);
    }

    let lastStatic = "";
    function draw(full) {
      const p = phases[Math.min(idx, phases.length - 1)];
      const rem = finished ? 0 : left();
      const mode = finished ? "done" : rem <= WARN_SEC ? "warn" : p.kind === "work" ? "work" : "rest";
      ui.root.dataset.mode = mode;
      ui.root.dataset.paused = paused ? "1" : "";

      if (finished) {
        if (lastStatic === "done") return;
        lastStatic = "done";
        WO.util.set(ui.root,
          el("div", { class: "run-top" }, el("span", {}, "Circuit"), el("button", { class: "run-x", type: "button", onclick: close, "aria-label": "Close" }, "✕")),
          el("div", { class: "run-center run-rate" },
            el("div", { class: "run-phase" }, "Circuit complete ✓"),
            el("div", { class: "run-detail" }, "How did each one feel?"),
            el("div", { class: "run-next" }, "Easy = 4+ reps left · Right = 1–3 · Hard = 0 or missed reps"),
            ...block.stations.map((s, si) => el("div", { class: "rate-row" },
              el("span", { class: "rate-name" }, WO.ex(s.exercise).name),
              WO.ui.feel(log.st[si].feel, (v) => { log.st[si].feel = v; ctx.save(); }, "big")))),
          el("div", { class: "run-controls" }, el("button", { class: "run-btn wide", type: "button", onclick: close }, "Done")));
        return;
      }

      const key = `${idx}|${paused}|${mode}|${JSON.stringify(log.st.map((x) => (x.rounds[p.ri] || {}).w))}`;
      if (full || key !== lastStatic) {
        lastStatic = key;
        const info = stationInfo(p.si, p.ri);
        const total = phases.length - 1;
        const pos = Math.max(0, idx);
        let phaseText, nameLine, detail, extra = null;
        if (p.kind === "work") {
          const sl = sideLabel(info.s, p.side);
          phaseText = sl ? `Work · ${sl}` : "Work";
          nameLine = info.e.name;
          detail = [info.s.reps ? `${info.s.reps} reps` : null, info.w != null ? `${info.w} lb` : info.w === null ? "weight: find" : null].filter(Boolean).join(" · ");
          const nextP = phases[idx + 1];
          extra = el("div", { class: "run-next" }, nextP && nextP.si === p.si && nextP.ri === p.ri && (nextP.kind === "work" || nextP.switchTo) ? "Switch sides next"
            : nextP ? `Then: ${nextP.kind === "rest" ? "rest" : WO.ex(block.stations[nextP.si].exercise).name}` : "Last one!");
        } else {
          phaseText = p.kind === "ready" ? "Get ready" : p.switchTo ? "Switch sides"
            : p.roundBreak ? `Rest · round ${p.ri + 1} of ${R} next` : "Rest";
          nameLine = el("span", {}, el("span", { class: "run-upnext" }, p.switchTo ? `Next: ${sideLabel(info.s, p.switchTo)}` : "Up next "), p.switchTo ? null : info.e.name);
          detail = [info.target, info.s.note].filter(Boolean).join(" · ");
          extra = weightControl(p.si, p.ri);
        }
        WO.util.set(ui.root,
          el("div", { class: "run-top" },
            el("span", {}, block.order === "stations"
              ? `Exercise ${p.si + 1}/${block.stations.length} · Set ${p.ri + 1}/${block.stations[p.si].rounds || R}`
              : `Round ${p.ri + 1}/${R} · Station ${p.si + 1}/${block.stations.length}`),
            el("button", { class: "run-x", type: "button", onclick: exit, "aria-label": "End circuit" }, "✕")),
          el("div", { class: "run-progress" }, el("div", { class: "run-bar", style: `width:${(pos / total) * 100}%` })),
          el("div", { class: "run-center" },
            el("div", { class: "run-phase" }, paused ? "Paused" : phaseText),
            el("div", { class: "run-time", id: "runTime" }, fmtTime(Math.ceil(rem))),
            el("div", { class: "run-name" }, nameLine),
            detail ? el("div", { class: "run-detail" }, detail) : null,
            extra),
          el("div", { class: "run-controls" },
            el("button", { class: "run-btn", type: "button", onclick: back, "aria-label": "Back" }, "⏮"),
            el("button", { class: "run-btn big", type: "button", onclick: togglePause, "aria-label": paused ? "Resume" : "Pause" }, paused ? "▶" : "❚❚"),
            el("button", { class: "run-btn", type: "button", onclick: skip, "aria-label": "Skip" }, "⏭")));
      } else {
        const t = ui.root.querySelector("#runTime");
        if (t) t.textContent = fmtTime(Math.ceil(rem));
      }
    }

    /* ---- go ---- */
    WO.sound.unlock();        // must happen inside the Start tap so phones allow sound
    WO.timer && WO.timer.stop();
    beginPhase(phases[0].dur);
    timer = setInterval(tick, 100);
  }

  WO.runner = { start, buildPhases, estimate, sideLabel, sidesOf };
})();
