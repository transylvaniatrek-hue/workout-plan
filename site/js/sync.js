/*
  Sends each day's log to the Google Sheet (through the Apps Script web app) so the nightly
  planner can read it. The address and key are entered once in the ⋯ menu and stay on this
  device only; they are never in the public repository.

  Every save queues that day. Queued days are sent a couple of seconds later, and retried when
  the phone comes back online, when the site opens, and every minute while anything is waiting.
*/
(function () {
  const { el } = WO.util;
  const K_SET = "wo.settings.sync", K_PEND = "wo.sync.pending", K_DONE = "wo.sync.done";
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };

  let timer = null, busy = false;
  const listeners = new Set();
  const notify = () => listeners.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });

  const settings = () => read(K_SET, { url: "", key: "" });
  const configured = () => { const s = settings(); return !!(s.url && s.key); };
  const pending = () => read(K_PEND, []);

  function queue(date) {
    const p = pending();
    if (!p.includes(date)) { p.push(date); write(K_PEND, p); }
    clearTimeout(timer);
    timer = setTimeout(flush, 2500);
    notify();
  }

  async function send(date) {
    const s = settings();
    const log = WO.store.get(date);
    const payload = { key: s.key, status: WO.statusOf(log), week: (WO.data.week || {}).id || "", log };
    const res = await fetch(s.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },   // avoids a CORS preflight
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error || "sync failed");
  }

  async function flush() {
    if (busy || !configured() || !navigator.onLine) return;
    busy = true;
    try {
      for (const date of pending()) {
        try {
          await send(date);
          write(K_PEND, pending().filter((d) => d !== date));
          const done = read(K_DONE, {}); done[date] = new Date().toISOString(); write(K_DONE, done);
          write("wo.sync.error", "");
        } catch (e) {
          write("wo.sync.error", String(e.message || e));
          break;   // try again later
        }
      }
    } finally {
      busy = false;
      notify();
    }
  }

  function statusText(date) {
    if (!configured()) return "Not syncing yet: set up Google Sheet sync in the ⋯ menu";
    if (pending().includes(date)) return navigator.onLine ? "Syncing…" : "Offline: will sync when you have signal";
    const t = read(K_DONE, {})[date];
    return t ? `Synced to Google Sheet ${new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} ✓` : "";
  }

  function statusEl(date) {
    const n = el("div", { class: "sync-status" });
    let shown = false;
    const upd = () => {
      if (shown && !n.isConnected) { listeners.delete(upd); return; }
      shown = shown || n.isConnected;
      n.textContent = statusText(date);
      const err = read("wo.sync.error", "");
      n.classList.toggle("warn", !configured() || (pending().includes(date) && !!err));
      if (err && pending().includes(date)) n.textContent = `Not synced yet, will retry (${err})`;
    };
    upd(); listeners.add(upd);
    return n;
  }

  function settingsPanel() {
    const s = settings();
    const url = el("input", { class: "text-in", type: "url", placeholder: "https://script.google.com/macros/s/…/exec", value: s.url || "" });
    const key = el("input", { class: "text-in", type: "password", placeholder: "Your sync key", value: s.key || "" });
    const msg = el("div", { class: "note" }, configured() ? `${pending().length} day(s) waiting to send.` : "Paste the web app address and key from the Apps Script setup.");
    const save = () => { write(K_SET, { url: url.value.trim(), key: key.value.trim() }); };
    return el("div", {},
      el("div", { class: "settings-h" }, "Google Sheet sync"),
      el("label", { class: "act-field" }, "Web app address", url),
      el("label", { class: "act-field" }, "Sync key", key),
      el("div", { class: "menu-actions" },
        el("button", {
          class: "btn", type: "button", onclick: async () => {
            save(); msg.textContent = "Checking…";
            try {
              const r = await fetch(url.value.trim());
              const t = await r.text();
              msg.textContent = t.includes("running") ? "Connected ✓ The address works." : "That address answered, but not like the workout script.";
            } catch (e) { msg.textContent = "Couldn't reach that address. Check it and your signal."; }
          }
        }, "Save and test"),
        el("button", {
          class: "btn", type: "button", onclick: async () => {
            save();
            WO.store.all().forEach((l) => queue(l.date));
            msg.textContent = "Sending all logs…";
            await flush();
            const err = read("wo.sync.error", "");
            msg.textContent = pending().length ? `Not sent yet: ${err || "offline"}` : "All logs sent ✓";
          }
        }, "Send all logs now")),
      msg);
  }

  window.addEventListener("online", flush);
  document.addEventListener("DOMContentLoaded", () => setTimeout(flush, 1500));
  setInterval(() => { if (pending().length) flush(); }, 60000);

  WO.sync = { queue, flush, statusEl, settingsPanel, configured, pending };
})();
