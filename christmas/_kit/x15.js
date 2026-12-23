/* DA3WA Christmas cards — gate, music, secret letter, snow. */
(function () {
  var body = document.body;
  var slug = body.getAttribute("data-slug") || "inv";
  var gate = document.getElementById("gate");
  var main = document.getElementById("invite");
  var form = document.getElementById("gateForm");
  var input = document.getElementById("pw");
  var err = document.getElementById("err");
  var audio = document.getElementById("audio");
  var vinyl = document.getElementById("vinyl");
  var gift = document.getElementById("gift");
  var letter = document.getElementById("letter");
  var key = "da3wa-x15-" + slug;

  /* ---------- unlock ---------- */
  function openInvite(remember) {
    gate.classList.add("is-gone");
    body.classList.remove("is-locked");
    main.hidden = false;
    window.setTimeout(function () { gate.style.display = "none"; }, 620);
    if (remember) {
      try { sessionStorage.setItem(key, "1"); } catch (e) {}
    }
    startDeco();
    revealOnScroll();
    if (audio) {
      var p = audio.play();
      if (p && p.catch) { p.catch(function () {}); }
    }
    if (vinyl) { vinyl.classList.add("is-playing"); }
    window.setTimeout(function () { window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" }); }, 60);
  }

  var already = false;
  try { already = sessionStorage.getItem(key) === "1"; } catch (e) {}
  if (already) {
    openInvite(false);
  } else {
    body.classList.add("is-locked");
    if (input) { window.setTimeout(function () { input.focus(); }, 400); }
  }

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var want = form.getAttribute("data-pw") || "";
      var got = (input.value || "").trim();
      if (got === want) {
        if (err) { err.hidden = true; }
        openInvite(true);
      } else {
        if (err) { err.hidden = false; }
        gate.classList.remove("shake");
        void gate.offsetWidth;
        gate.classList.add("shake");
        input.select();
      }
    });
  }

  /* ---------- music ---------- */
  if (vinyl && audio) {
    vinyl.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () { vinyl.classList.add("is-playing"); }).catch(function () {});
      } else {
        audio.pause();
        vinyl.classList.remove("is-playing");
      }
    });
    audio.addEventListener("play", function () { vinyl.classList.add("is-playing"); });
    audio.addEventListener("pause", function () { vinyl.classList.remove("is-playing"); });
  }

  /* ---------- secret letter ---------- */
  if (gift && letter) {
    gift.addEventListener("click", function () {
      letter.hidden = false;
      gift.setAttribute("aria-expanded", "true");
      var hint = gift.querySelector(".gift__hint");
      if (hint) { hint.textContent = "اتفتحت"; }
      window.setTimeout(function () {
        letter.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    });
  }

  /* ---------- reveal ---------- */
  function revealOnScroll() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) { items[i].classList.add("in"); }
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var j = 0; j < items.length; j++) { io.observe(items[j]); }
  }

  /* ---------- falling decoration ---------- */
  var decoDone = false;
  function startDeco() {
    if (decoDone) { return; }
    decoDone = true;
    var kind = body.getAttribute("data-deco") || "stars";
    var glyphs = {
      snow: ["❄", "✦", "•", "❅"],
      stars: ["✦", "•", "✧", "❋"],
      petals: ["🌸", "❀", "✿"],
      confetti: ["", "", "", ""],
      moon: ["☾", "✦", "·"],
      laurel: ["❧", "✦", "•"]
    }[kind] || ["✦"];
    var colors = ["#C9A45F", "#E4767A", "#9FB79A", "#B9A7D6", "#F3E7D0"];
    var box = document.createElement("div");
    box.className = "deco";
    box.setAttribute("aria-hidden", "true");
    var n = kind === "confetti" ? 26 : (kind === "snow" ? 22 : 16);
    for (var i = 0; i < n; i++) {
      var s = document.createElement("span");
      var g = glyphs[i % glyphs.length];
      s.textContent = g;
      s.style.left = (Math.random() * 100).toFixed(2) + "vw";
      s.style.fontSize = (11 + Math.random() * 12).toFixed(1) + "px";
      s.style.animationDuration = (9 + Math.random() * 9).toFixed(2) + "s";
      s.style.animationDelay = (-Math.random() * 12).toFixed(2) + "s";
      if (!g) {
        s.style.width = "7px";
        s.style.height = "11px";
        s.style.background = colors[i % colors.length];
        s.style.borderRadius = "1px";
      } else {
        s.style.color = colors[i % colors.length];
      }
      box.appendChild(s);
    }
    body.appendChild(box);
  }
})();
