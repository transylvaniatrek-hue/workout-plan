/* Rest / transition timer shown as a bar at the bottom. One timer at a time. */
(function () {
  const bar = () => document.getElementById("timer");
  let end = 0, tick = null, label = "", wakeLock = null;

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25].forEach((t) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; g.gain.value = 0.15;
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.15);
      });
    } catch (e) { /* audio unavailable */ }
    try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ }
  }

  function draw() {
    const left = Math.ceil((end - Date.now()) / 1000);
    document.getElementById("timerTime").textContent = WO.util.fmtTime(Math.max(0, left));
    document.getElementById("timerLabel").textContent = label;
    bar().classList.toggle("ending", left <= 5);
    if (left <= 0) { stop(); beep(); }
  }

  async function keepAwake() {
    try { if ("wakeLock" in navigator && !wakeLock) wakeLock = await navigator.wakeLock.request("screen"); } catch (e) { /* ignore */ }
  }

  function start(seconds, text) {
    if (!seconds) return;
    label = text || "Rest";
    end = Date.now() + seconds * 1000;
    bar().hidden = false;
    clearInterval(tick);
    tick = setInterval(draw, 250);
    draw();
    keepAwake();
  }

  function stop() {
    clearInterval(tick); tick = null;
    bar().hidden = true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("timerAdd").addEventListener("click", () => { end += 15000; draw(); });
    document.getElementById("timerSkip").addEventListener("click", stop);
  });

  WO.timer = { start, stop };
})();
