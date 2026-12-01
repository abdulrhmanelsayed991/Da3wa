/* Da3wa invitation music: random by default, admin can pick per invitation. */
(function () {
  var SB = "https://czwtwqoqdoskrbpxrqsm.supabase.co";
  var KEY = "sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J";
  var m = location.pathname.match(/amany(\d+)/);
  var n = m ? m[1] : "";
  var audio = null, tracks = [], started = false, muted = false, btn = null, chosen = null;

  function get(url, ms) {
    var ctl = new AbortController();
    var t = setTimeout(function () { ctl.abort(); }, ms);
    return fetch(url, { signal: ctl.signal }).then(function (r) { clearTimeout(t); return r.json(); });
  }
  function getCfg() {
    var ctl = new AbortController();
    var t = setTimeout(function () { ctl.abort(); }, 2500);
    return fetch(SB + "/rest/v1/rpc/get_site_config", {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: "{}", signal: ctl.signal
    }).then(function (r) { clearTimeout(t); return r.json(); }).catch(function () { return {}; });
  }
  function pick(cfg) {
    var d = (cfg && cfg.designs && cfg.designs[n]) || {};
    var want = d.audio || (cfg && cfg.defaultAudio) || "random";
    if (want === "off") return null;
    var t = tracks.filter(function (x) { return x.id === want; })[0];
    if (t) return t;
    return tracks[Math.floor(Math.random() * tracks.length)] || null;
  }
  function icon(on) {
    return on
      ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
      : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  }
  function makeBtn() {
    btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "الصوت");
    btn.style.cssText = "position:fixed;top:12px;left:12px;z-index:2147483000;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(20,20,20,.38);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:.75";
    btn.innerHTML = icon(false);
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!audio) return;
      if (!started) { start(); return; }
      muted = !muted; audio.muted = muted; btn.innerHTML = icon(!muted);
    });
    document.body.appendChild(btn);
  }
  function start() {
    if (!audio || started) return;
    var p = audio.play();
    if (p && p.then) p.then(function () { started = true; btn.innerHTML = icon(true); removeGesture(); }).catch(function () {});
    else { started = true; removeGesture(); }
  }
  function onGesture() { start(); }
  function addGesture() { ["pointerdown", "touchend", "click", "keydown"].forEach(function (ev) { window.addEventListener(ev, onGesture, true); }); }
  function removeGesture() { ["pointerdown", "touchend", "click", "keydown"].forEach(function (ev) { window.removeEventListener(ev, onGesture, true); }); }

  window.__da3wa = { state: function () { return { track: chosen && chosen.id, started: started, paused: audio ? audio.paused : null, t: audio ? audio.currentTime : null, muted: muted }; } };
  function init() {
    Promise.all([get("/audio/tracks.json", 4000).catch(function () { return []; }), getCfg()]).then(function (r) {
      tracks = r[0] || [];
      chosen = pick(r[1]);
      if (!chosen) return;
      audio = new Audio(chosen.file);
      audio.loop = true; audio.preload = "auto"; audio.volume = 0.8;
      makeBtn();
      addGesture();
      start();
      document.addEventListener("visibilitychange", function () {
        if (!audio || !started) return;
        if (document.hidden) audio.pause(); else if (!muted) audio.play().catch(function () {});
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
