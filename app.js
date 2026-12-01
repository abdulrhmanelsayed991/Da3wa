/* دعوة · استوديو الدعوات */
const BASE = "https://files.instinct.com/";

const CATS = [
  { key: "all", label: "الكل" },
  { key: "lux", label: "فخم" },
  { key: "warm", label: "دافئ" },
  { key: "night", label: "ليل" },
  { key: "print", label: "مطبوعات" },
  { key: "pattern", label: "زخارف" },
  { key: "nature", label: "طبيعة" },
  { key: "journey", label: "حكاية" },
  {
    slug: "d9vcwtz4ss0k",
    name: "ظرف الدعوة الأزرق",
    cat: "lux",
    desc: "ظرف أزرق هادي بختم ذهبي مكتوب عليه «فتح»، على خلفية سماوية ناعمة.",
    palette: ["#8fabc9", "#c9a96a", "#e4ecf5"],
  },
  {
    slug: "ypvv2po8wcgr",
    name: "زجاج بنفسجي",
    cat: "lux",
    desc: "كارت زجاجي شفاف على خلفية بنفسجي غامق وبقع ضوء ملونة، وزرار «فتح الدعوة» بتدرج دافي.",
    palette: ["#2a1650", "#f2b366", "#f4aed0"],
  },
  {
    slug: "4ttwou3ax9ws",
    name: "قوس الورد",
    cat: "lux",
    desc: "ورد كبير برتقالي وأصفر على خلفية كريمي، والدعوة بتنفتح من النص زي باب.",
    palette: ["#e07a5f", "#efc56a", "#fbe6d3"],
  },
  {
    slug: "21vg49mup7ku",
    name: "قلب الروز جولد",
    cat: "lux",
    desc: "قلب وردي متدرج بالاسمين جواه على خلفية داكنة، وقلوب صغيرة بتطير.",
    palette: ["#c44a63", "#e0aa96", "#1c1417"],
  },
];

const DESIGNS = [
  {
    slug: "dt9lwjuxsnqo",
    name: "الأخضر والذهب",
    cat: "lux",
    desc: "باروك أخضر غامق وذهبي، زخرفة محفورة، وزرار «فتح» بينفجر ورق ويشغّل الزفة.",
    palette: ["#0f3d2e", "#c9a24a", "#f4ead2"],
  },
  {
    slug: "j7otl4p993x4",
    name: "طيني دافئ",
    cat: "warm",
    desc: "طيني ولبني فاتح، أرك كبير على الأسماء وشريط أسماء متحرك. أول ما تدوس، الورق ينفجر من مكان إيدك.",
    palette: ["#e8b49a", "#c85a2e", "#2f2a26"],
  },
  {
    slug: "9cvl92tarttw",
    name: "ليلة الفانوس",
    cat: "night",
    desc: "سما ليل ونجوم وقمر وفانوس مطفّي. تلمسه يولّع، السما تنوّر، والأسماء تطلع دهبي.",
    palette: ["#16233f", "#f2c66d", "#e8e3d5"],
  },
  {
    slug: "w8zb2iaxvumv",
    name: "فانوس بنفسجي",
    cat: "night",
    desc: "سما بنفسجي وهلال، فانوس بيطير لفوق، والمدينة تحت بتولّع شبابيكها واحدة واحدة.",
    palette: ["#2b1f4d", "#f0b27a", "#c9a7e0"],
  },
  {
    slug: "elsjy1hko0h0",
    name: "خطاب الفرح",
    cat: "print",
    desc: "ظرف مقفول بختم شمع. تفك الختم، الخطاب يطلع، وكل حاجة جوه طوابع بريد — ولمسة إيدك بتحطّ ختم.",
    palette: ["#e8dcc0", "#9b1c3c", "#caa86a"],
  },
  {
    slug: "dstobymlktwk",
    name: "نجمة الفسيفساء",
    cat: "pattern",
    desc: "أربع بلاطات متلخبطة. لفّهم بإيدك لحد ما النجمة تكتمل، وساعتها الأسماء والزرار يظهروا.",
    palette: ["#1f5fb0", "#e9eef6", "#f2a83b"],
  },
  {
    slug: "bsz0g3vz66kl",
    name: "حديقة الفرح",
    cat: "nature",
    desc: "بذرة في تربة. كل لمسة نقطة مية والنبتة تكبر لحد ما وردة تتفتح، والأسماء تطلع.",
    palette: ["#f7d9e3", "#d96b8a", "#6b8f4e"],
  },
  {
    slug: "jxzjqoa3w4zo",
    name: "الباب الأزرق",
    cat: "nature",
    desc: "باب أزرق على قرية بحرية وقت الغروب. تدوس عليه يتفتح، والأسماء تظهر في لوح زجاجي.",
    palette: ["#2f6fd0", "#f7e6c4", "#ffffff"],
  },
  {
    slug: "q88u6pb75693",
    name: "تذكرة الفرح",
    cat: "print",
    desc: "بوستر تذكرة قديمة. تقطع الباركود بإيدك، التذكرة تنزل، وزرار الدخول يظهر.",
    palette: ["#f4b41a", "#e4572e", "#1b8a8f"],
  },
  {
    slug: "vr82v47gjkj5",
    name: "رحلة الفرح",
    cat: "journey",
    desc: "لعبة توصيل النجوم الأول: توصّل النجوم ببعض بالترتيب، وبعدها تبدأ رحلة مرسومة بين ليل ونهار.",
    palette: ["#1d2a5c", "#f3d27a", "#eef1f7"],
  },
  {
    slug: "vwae25wtmd1o",
    name: "ليلة النيل",
    cat: "night",
    desc: "ليل على النيل وفانوسين: اسحب أي فانوس ناحية التاني لحد ما يتقابلوا، وبعدها تبدأ الرحلة.",
    palette: ["#1a1b4b", "#f2c66d", "#e8604c"],
  },
  {
    slug: "kmcollvj9whk",
    name: "ورد أبيض على أخضر",
    cat: "nature",
    desc: "كارت كريمي بورد أبيض على خلفية خضرا هادية، وزرار «فتح» بيفتح الدعوة.",
    palette: ["#2f5a3e", "#c9a24a", "#f4ead2"],
  },
  {
    slug: "pm0sow0nnss9",
    name: "عنّابي بسيط",
    cat: "lux",
    desc: "عنّابي غامق بورد وردي وإطار ذهبي رفيع، بسيط وفخم، وزرار «فتح» بيفتح الدعوة.",
    palette: ["#6b1428", "#c9a275", "#f3e6e0"],
  },
  {
    slug: "iygrt4303d4s",
    name: "سانتوريني أزرق",
    cat: "nature",
    desc: "غلاف قوس أبيض على أزرق بحري متدرج، وورد ديزي أبيض وأزرق بيتمايل، وبعد «فتح» الدعوة كاملة.",
    palette: ["#1d3f7a", "#c9a24a", "#ffffff"],
  },
  {
    slug: "8a9yens0umiy",
    name: "ذهبي دافئ",
    cat: "warm",
    desc: "كارت كريمي دافي بورد أبيض وورق ذهبي على خلفية بني غامق، وزرار «فتح» يفتح الدعوة.",
    palette: ["#4a2f12", "#c9a24a", "#f6e7c4"],
  },
  {
    slug: "0kpqajr3ypfy",
    name: "وردي ناعم",
    cat: "nature",
    desc: "كارت زجاجي شفاف على تدرج وردي، بورد أبيض وأخضر، وزرار «فتح» بلون العنّابي.",
    palette: ["#d9729a", "#7b2d4a", "#ffffff"],
  },
  {
    slug: "n8r3ydz3ycq0",
    name: "أخضر هادي",
    cat: "nature",
    desc: "كارت أبيض على خلفية أخضر رمادي هادية، وزهور الكالا البيضا في الركنين.",
    palette: ["#a9b8a6", "#3d4a42", "#ffffff"],
  },
  {
    slug: "dz6tgvcww875",
    name: "دايرة زرقا",
    cat: "nature",
    desc: "كارت دايري أبيض على أزرق ملكي، وورد ديزي أبيض وأزرق، وزرار «فتح» كحلي.",
    palette: ["#1d3f8a", "#c9a24a", "#ffffff"],
  },
  {
    slug: "ln6hrota8ejl",
    name: "قوس بنفسجي",
    cat: "lux",
    desc: "قوس كريمي على بنفسجي غامق، وورد أبيض وفوشيا، وزرار «فتح» بنفسجي.",
    palette: ["#4a1459", "#c9a24a", "#f6e7c4"],
  },
  {
    slug: "iceulgmyh2b6",
    name: "لافندر",
    cat: "nature",
    desc: "كارت زجاجي على تدرج لافندر، وورد ديزي أبيض كبير، وزرار «فتح» بنفسجي.",
    palette: ["#b58ad0", "#5b3a82", "#ffffff"],
  },
  {
    slug: "8en78uxlwzny",
    name: "كحلي كريمي",
    cat: "lux",
    desc: "كارت كريمي على كحلي غامق، وورد أبيض بأوراق رمادي أزرق، وزرار «فتح» كحلي.",
    palette: ["#17274f", "#a8935c", "#f4efe0"],
  },
  {
    slug: "e0om2pmnyc9j",
    name: "كراميل دايري",
    cat: "warm",
    desc: "كارت دايري كريمي على كراميل ودهبي، وورد ديزي أبيض، وزرار «فتح» بني.",
    palette: ["#b57d48", "#5a3a22", "#f6e9d2"],
  },
  {
    slug: "y4zx7hrlp9es",
    name: "ياسمين أخضر",
    cat: "nature",
    desc: "كارت كريمي على أخضر غامق، وورد ياسمين أبيض وبتلات بتنزل، وزرار «فتح» أخضر.",
    palette: ["#2a5a3a", "#c4953a", "#f6efdc"],
  },
  {
    slug: "q9acv59yzrx3",
    name: "فانوس بورجندي",
    cat: "lux",
    desc: "ستاير بورجندي وورد أحمر على ورق كريمي، وإطار قبة دهبي، وزرار «افتح دعوتنا».",
    palette: ["#6b1230", "#b8893a", "#f2ece0"],
  },
  {
    slug: "w9y9wseov58n",
    name: "وردة القصر",
    cat: "lux",
    desc: "رخام أبيض وورد بورجندي ودهبي، ودايرة كريمي بالأسماء، وزرار «اضغط لفتح الدعوة».",
    palette: ["#5a1226", "#b08a4a", "#f4f0ea"],
  },
  {
    slug: "eihyq83d9se1",
    name: "حديقة زجاجية",
    cat: "lux",
    desc: "كارت زجاجي شفاف على خلفية ورد أبيض ووردي مغبشة، وبراعم صغيرة في الأركان، وزرار «فتح».",
    palette: ["#4a6a45", "#e9b9c0", "#f3f1e8"],
  },
];

DESIGNS.forEach((d, i) => (d.n = i + 1));
const link = (slug) => location.origin + "/amany" + (DESIGNS.find((d) => d.slug === slug) || {}).n;
const catLabel = (key) => (CATS.find((c) => c.key === key) || {}).label || "";
const $ = (sel) => document.querySelector(sel);

const grid = $("#designs");
const filters = $("#filters");
const toastEl = $("#toast");
const sheet = $("#sheet");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let activeCat = "all";
let toastTimer;

/* ---------- build filters ---------- */
function buildFilters() {
  const counts = DESIGNS.reduce((acc, d) => ((acc[d.cat] = (acc[d.cat] || 0) + 1), acc), {});
  filters.innerHTML = CATS.filter((c) => c.key === "all" || counts[c.key])
    .map(
      (c) =>
        `<button class="chip" type="button" data-cat="${c.key}" aria-pressed="${c.key === activeCat}">${c.label}<span class="n">${c.key === "all" ? DESIGNS.length : counts[c.key]}</span></button>`
    )
    .join("");
}

filters.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeCat = chip.dataset.cat;
  filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === activeCat)));
  render();
});

/* ---------- build cards ---------- */
const shareIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/></svg>`;
const copyIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M15 5.2A2.2 2.2 0 0 0 12.8 3H6.2A2.2 2.2 0 0 0 4 5.2v6.6A2.2 2.2 0 0 0 6.2 14"/></svg>`;

function cardHTML(d, i) {
  return `
  <article class="card reveal" data-slug="${d.slug}" style="--i:${i}">
    <a class="card-media" href="#d/${d.slug}" aria-label="تفاصيل ${d.name}">
      <img src="img/d-${d.slug}.jpg" alt="لقطة من دعوة ${d.name}" loading="${i < 4 ? "eager" : "lazy"}" decoding="async">
    </a>
    <div class="card-body">
      <p class="card-cat">${catLabel(d.cat)}</p>
      <h3 class="card-title">${d.name}</h3>
      <p class="card-desc">${d.desc}</p>
      <div class="card-actions">
        <a class="btn btn-primary" href="${link(d.slug)}" target="_blank" rel="noopener">افتح</a>
        <button class="btn btn-ghost btn-icon" type="button" data-copy="${d.slug}" aria-label="انسخ لينك ${d.name}">${copyIcon}</button>
        <button class="btn btn-ghost btn-icon" type="button" data-share="${d.slug}" aria-label="شارك ${d.name}">${shareIcon}</button>
      </div>
    </div>
  </article>`;
}

let observer;
function render() {
  const list = DESIGNS.filter((d) => activeCat === "all" || d.cat === activeCat);
  grid.innerHTML = list.map(cardHTML).join("");
  if (reduceMotion) {
    grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
    return;
  }
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
  }
  grid.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  // safety net: never leave content invisible if the observer never fires
  clearTimeout(window.__revealFallback);
  window.__revealFallback = setTimeout(() => {
    grid.querySelectorAll(".reveal:not(.is-in)").forEach((el) => el.classList.add("is-in"));
  }, 1200);
}

/* ---------- copy + share ---------- */
async function copyLink(slug) {
  const url = link(slug);
  try {
    await navigator.clipboard.writeText(url);
    toast("اتنسخ اللينك ✓ ابعته لمعازيمك");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = url;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      toast("اتنسخ اللينك ✓ ابعته لمعازيمك");
    } catch {
      toast("انسخ اللينك من تحت: " + url);
    }
    ta.remove();
  }
}

async function shareDesign(d) {
  const url = link(d.slug);
  const payload = {
    title: `دعوة فرح إسلام وأماني — ${d.name}`,
    text: "يتشرفون بدعوتكم لحضور فرح إسلام وأماني 🤍",
    url,
  };
  if (navigator.share) {
    try {
      await navigator.share(payload);
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  copyLink(d.slug);
}

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2400);
}

grid.addEventListener("click", (e) => {
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) return copyLink(copyBtn.dataset.copy);
  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) {
    const d = DESIGNS.find((x) => x.slug === shareBtn.dataset.share);
    return shareDesign(d);
  }
});

/* ---------- sheet ---------- */
function openSheet(slug, push = true) {
  const d = DESIGNS.find((x) => x.slug === slug);
  if (!d) return;
  $("#sheet-img").src = `img/d-${d.slug}.jpg`;
  $("#sheet-img").alt = `لقطة من دعوة ${d.name}`;
  $("#sheet-cat").textContent = catLabel(d.cat);
  $("#sheet-title").textContent = d.name;
  $("#sheet-desc").textContent = d.desc;
  $("#sheet-palette").innerHTML = d.palette.map((c) => `<i style="background:${c}"></i>`).join("");
  $("#sheet-open").href = link(d.slug);
  $("#sheet-url").textContent = link(d.slug);
  $("#sheet-copy").onclick = () => copyLink(d.slug);
  $("#sheet-share").onclick = () => shareDesign(d);
  if (!sheet.open) sheet.showModal();
  document.body.style.overflow = "hidden";
  if (push && location.hash !== `#d/${slug}`) history.pushState(null, "", `#d/${slug}`);
}

function closeSheet() {
  if (sheet.open) sheet.close();
  document.body.style.overflow = "";
  if (location.hash.startsWith("#d/")) history.pushState(null, "", location.pathname + location.search);
}

$("#sheet-close").addEventListener("click", closeSheet);
sheet.addEventListener("click", (e) => {
  const inner = sheet.querySelector(".sheet-inner");
  if (!inner.contains(e.target)) closeSheet();
});
sheet.addEventListener("close", () => {
  document.body.style.overflow = "";
});

window.addEventListener("hashchange", () => {
  const m = location.hash.match(/^#d\/(.+)$/);
  if (m) openSheet(m[1], false);
  else if (sheet.open) closeSheet();
});

/* ---------- topbar shadow ---------- */
const topbar = document.querySelector(".topbar");
const onScroll = () => topbar.classList.toggle("is-stuck", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- boot ---------- */
const SB = "https://czwtwqoqdoskrbpxrqsm.supabase.co";
const SBKEY = "sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J";
async function loadConfig() {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 2500);
    const r = await fetch(SB + "/rest/v1/rpc/get_site_config", {
      method: "POST",
      headers: { apikey: SBKEY, Authorization: "Bearer " + SBKEY, "Content-Type": "application/json" },
      body: "{}",
      signal: ctl.signal,
    });
    clearTimeout(t);
    const cfg = await r.json();
    const ov = (cfg && cfg.designs) || {};
    for (let i = DESIGNS.length - 1; i >= 0; i--) {
      const o = ov[String(DESIGNS[i].n)];
      if (!o) continue;
      if (o.hidden) DESIGNS.splice(i, 1);
      else if (o.name && String(o.name).trim()) DESIGNS[i].name = String(o.name).trim();
    }
  } catch (e) {}
}
buildFilters();

/* automatic intro count */
(function () {
  const n = DESIGNS.length;
  const words = { 3: "تلات", 4: "أربع", 5: "خمس", 6: "ست", 7: "سبع", 8: "تمان", 9: "تسع", 10: "عشر", 11: "حداشر", 12: "اتناشر" };
  const el = document.getElementById("count-phrase");
  if (!el) return;
  const ar = String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  el.setAttribute("dir", "rtl");
  el.style.unicodeBidi = "isolate";
  el.textContent = `${ar} تصميم`;
})();
render();
loadConfig().then(() => {
  buildFilters();
  const el = document.getElementById("count-phrase");
  if (el) el.textContent = `${String(DESIGNS.length).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d])} تصميم`;
  render();
});

const initial = location.hash.match(/^#d\/(.+)$/);
if (initial) openSheet(initial[1], false);
