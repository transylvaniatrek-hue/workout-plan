/*
  Timer sounds, synthesized with the Web Audio API (no sound files).

  Playing alongside music or an audiobook:
  - Web Audio is used instead of an <audio> element, because media elements can take over
    the phone's audio and pause other apps.
  - Where the browser supports navigator.audioSession (Safari on iPhone), the type is set to
    "ambient" (mix with other audio, never interrupt) or, if chosen in settings,
    "transient" (briefly lower the other audio while a sound plays).
  - Spoken announcements are deliberately not used: speech synthesis ducks or pauses
    other audio on iPhone.

  Sounds are scheduled on the audio clock, so beeps stay on time even if the page is busy.
*/
(function () {
  const KEY = "wo.settings.sound";
  const S = Object.assign({ volume: 1.0, mode: "mix" }, (() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  })());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

  let ctx = null, master = null;
  let pending = []; // {node, t}

  function applySession() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = S.mode === "duck" ? "transient" : "ambient";
    } catch (e) { /* not supported */ }
  }

  function ensure() {
    applySession();
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();     // lets the volume go loud without clipping
      comp.threshold.value = -16; comp.knee.value = 6; comp.ratio.value = 10;
      comp.attack.value = 0.002; comp.release.value = 0.12;
      master = ctx.createGain();
      master.gain.value = S.volume;
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function track(node, t) {
    pending.push({ node, t });
    node.onended = () => { pending = pending.filter((p) => p.node !== node); };
  }

  function tone(t, freq, dur, type, peak) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.005);
    g.gain.setValueAtTime(peak, t + dur - 0.03);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
    track(o, t);
  }

  // Short, bright countdown beep. The final one (1 second left) is higher.
  function beep(t, final) {
    const f = final ? 1568 : 1175;
    tone(t, f, 0.14, "square", 0.22);
    tone(t, f, 0.14, "sine", 0.45);
  }

  // Bell: a few inharmonic partials with a long decay. Pitch tells you what is starting.
  const BELL_BASE = { go: 1046, rest: 698, finish: 880 };
  function bellStrike(t, base, peak) {
    [[1, 1], [2.0, 0.55], [2.76, 0.4], [5.4, 0.25], [8.93, 0.12]].forEach(([ratio, amp], i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      const decay = 1.8 / (1 + i * 0.6);
      o.type = "sine"; o.frequency.value = base * ratio;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak * amp, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + decay + 0.05);
      track(o, t);
    });
  }
  function bell(t, kind) {
    const base = BELL_BASE[kind] || 880;
    if (kind === "go") { bellStrike(t, base, 0.8); bellStrike(t + 0.18, base, 0.6); }   // double strike: work
    else if (kind === "finish") { [0, 0.3, 0.6].forEach((d, i) => bellStrike(t + d, base * [1, 1.26, 1.5][i], 0.75)); }
    else bellStrike(t, base, 0.8);                                                       // single low strike: rest
  }

  const WO_SOUND = {
    settings: S,
    unlock() { return !!ensure(); },
    now() { return ctx ? ctx.currentTime : 0; },

    // Schedule the last-5-seconds beeps and the bell at the end of a phase.
    countdown(remaining, nextKind) {
      if (!ensure()) return;
      const t0 = ctx.currentTime;
      for (let k = 5; k >= 1; k--) if (remaining - k > 0.05) beep(t0 + remaining - k, k === 1);
      if (remaining > 0.02) bell(t0 + remaining, nextKind);
    },

    bellNow(kind) { if (ensure()) bell(ctx.currentTime + 0.02, kind); },

    // Cancel sounds that have not started yet (a bell that is already ringing keeps ringing).
    cancel() {
      if (!ctx) return;
      const now = ctx.currentTime + 0.01;
      pending.filter((p) => p.t > now).forEach((p) => { try { p.node.stop(); } catch (e) { /* ignore */ } });
      pending = pending.filter((p) => p.t <= now);
    },

    test() {
      if (!ensure()) return;
      this.cancel();
      const t = ctx.currentTime + 0.15;
      for (let k = 0; k < 5; k++) beep(t + k, k === 4);
      bell(t + 5, "go");
      bell(t + 7.5, "rest");
      bell(t + 9.5, "finish");
    },

    setVolume(v) { S.volume = v; if (master) master.gain.value = v; save(); },
    setMode(m) { S.mode = m; applySession(); save(); },
    sessionSupported: () => !!navigator.audioSession
  };

  window.WO = window.WO || {};
  WO.sound = WO_SOUND;
})();
