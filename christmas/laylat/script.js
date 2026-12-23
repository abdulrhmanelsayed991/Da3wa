/* ============================================================
   ليلة الميلاد — interactions
   ============================================================ */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. the opening gesture ---------- */
  var gate = document.getElementById('gate');
  var openBtn = document.getElementById('openBtn');
  var heroItems = [].slice.call(document.querySelectorAll('.hero [data-reveal]'));

  heroItems.forEach(function (el) { el.classList.remove('is-in'); });

  function openInvite() {
    if (document.body.classList.contains('is-open')) return;
    gate.classList.add('is-opening');
    document.body.classList.remove('locked');
    document.body.classList.add('is-open');

    var wait = reduce ? 0 : 760;
    window.setTimeout(function () {
      gate.style.display = 'none';
      heroItems.forEach(function (el, i) {
        window.setTimeout(function () { el.classList.add('is-in'); }, 90 * i + 100);
      });
      startSnow();
      window.scrollTo(0, 0);
    }, wait);
  }

  if (gate && openBtn) {
    openBtn.addEventListener('click', openInvite);
  }

  /* ---------- 2. snow ---------- */
  var snowStarted = false;
  function startSnow() {
    if (snowStarted || reduce) return;
    var canvas = document.getElementById('snow');
    if (!canvas) return;
    snowStarted = true;

    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, flakes = [];

    function size() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(90, Math.max(28, w / 16)));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.7 + 0.6,
          s: Math.random() * 0.55 + 0.22,
          a: Math.random() * 0.55 + 0.25,
          p: Math.random() * Math.PI * 2,
          d: Math.random() * 0.6 + 0.15
        });
      }
    }

    var last = 0;
    function frame(t) {
      if (t - last < 32) { requestAnimationFrame(frame); return; }
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s;
        f.p += 0.01;
        f.x += Math.sin(f.p) * f.d * 0.35;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,250,240,' + f.a + ')';
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    size();
    window.addEventListener('resize', size);
    requestAnimationFrame(frame);
  }

  /* ---------- 3. gallery lightbox ---------- */
  var items = [].slice.call(document.querySelectorAll('.gal__i'));
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var idx = 0;

  function show(i) {
    if (!items.length) return;
    idx = (i + items.length) % items.length;
    var btn = items[idx];
    lbImg.src = btn.getAttribute('data-full');
    lbImg.alt = btn.querySelector('img') ? btn.querySelector('img').alt : '';
    lbCap.textContent = btn.getAttribute('data-cap') || '';
  }
  function openLb(i) {
    show(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
  }
  items.forEach(function (btn, i) {
    btn.addEventListener('click', function () { openLb(i); });
  });
  if (lb) {
    document.getElementById('lbClose').addEventListener('click', closeLb);
    document.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
    document.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') show(idx - 1);
      if (e.key === 'ArrowLeft') show(idx + 1);
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 46) show(dx > 0 ? idx - 1 : idx + 1);
      tx = null;
    }, { passive: true });
  }

  /* ---------- 4. wishes ---------- */
  var KEY = 'da3wa.christmas.wishes.v1';
  var seed = [
    { n: 'منى وإيهاب', t: 'كل سنة وأنتم بخير وسعادة… بيتكم دايمًا مليان ضحك ونور.', ts: Date.now() - 86400000 * 2 },
    { n: 'كريم', t: 'أجمل ليلة في السنة، وأحلى ناس. ربنا يديم عليكم الفرحة.', ts: Date.now() - 86400000 },
    { n: 'يوسف', t: 'الشجرة السنة دي أحلى من كل سنة! مستني فتح الهدايا.', ts: Date.now() - 3600000 * 5 }
  ];
  var form = document.getElementById('wishForm');
  var list = document.getElementById('wishList');
  var countEl = document.getElementById('wishCount');
  var note = document.getElementById('wishNote');

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return seed.slice();
      var saved = JSON.parse(raw);
      return Array.isArray(saved) ? saved.concat(seed) : seed.slice();
    } catch (e) { return seed.slice(); }
  }
  function save(all) {
    try {
      var mine = all.filter(function (w) { return w.mine; });
      localStorage.setItem(KEY, JSON.stringify(mine));
    } catch (e) {}
  }
  function when(ts) {
    var diff = Date.now() - ts;
    var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
    if (diff < 60000) return 'الآن';
    if (diff < 3600000) return 'من ' + ar(Math.round(diff / 60000)) + ' دقيقة';
    if (diff < 86400000) return 'من ' + ar(Math.round(diff / 3600000)) + ' ساعة';
    if (diff < 172800000) return 'امبارح';
    try {
      return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(new Date(ts));
    } catch (e) { return ''; }
  }
  function render(fresh) {
    var all = load().sort(function (a, b) { return b.ts - a.ts; });
    list.innerHTML = '';
    all.forEach(function (w) {
      var li = document.createElement('li');
      li.className = 'wish' + (w === fresh ? ' wish--new' : '');
      var t = document.createElement('p');
      t.className = 'wish__t';
      t.textContent = w.t;
      var by = document.createElement('p');
      by.className = 'wish__by';
      by.textContent = '— ' + w.n;
      var wh = document.createElement('p');
      wh.className = 'wish__when';
      wh.textContent = when(w.ts);
      li.appendChild(t); li.appendChild(by); li.appendChild(wh);
      list.appendChild(li);
    });
    countEl.textContent = String(all.length).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('wName').value.trim();
      var text = document.getElementById('wText').value.trim();
      if (!name || !text) {
        note.textContent = 'اكتب اسمك وتهنئتك الأول.';
        return;
      }
      var wish = { n: name, t: text, ts: Date.now(), mine: true };
      var all = load();
      all.push(wish);
      save(all);
      render(wish);
      form.reset();
      note.textContent = 'تمت الإضافة — شكرًا لك.';
      window.setTimeout(function () { note.textContent = ''; }, 4200);
      list.firstElementChild.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
    render(null);
  }

  /* ---------- 5. add to calendar ---------- */
  var icsBtn = document.getElementById('icsBtn');
  if (icsBtn) {
    icsBtn.addEventListener('click', function () {
      var lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Da3wa//Laylat El Milad//AR',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:laylat-2026-1225@congratulations.site',
        'DTSTAMP:20261223T210000Z',
        'DTSTART:20261225T190000',
        'DTEND:20261226T000000',
        'SUMMARY:ليلة الميلاد — بيت نبيل وسارة',
        'LOCATION:فيلا ١٢، شارع النخيل، المعادي، القاهرة',
        'DESCRIPTION:عشاء وتهاني وشموع. أكّد الحضور قبل ٢٠ ديسمبر.',
        'END:VEVENT',
        'END:VCALENDAR'
      ];
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'laylat-el-milad.ics';
      document.body.appendChild(a);
      a.click();
      window.setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
  }

  /* ---------- 6. share / copy ---------- */
  var shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    var base = 'دعوة ليلة الميلاد — بيت نبيل وسارة · الجمعة ٢٥ ديسمبر ٢٠٢٦ · ٧ مساءً\n';
    shareBtn.href = 'https://wa.me/?text=' + encodeURIComponent(base + location.href);
  }
  var copyBtn = document.getElementById('copyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = location.href;
      var done = function () {
        copyBtn.textContent = 'تم النسخ';
        window.setTimeout(function () { copyBtn.textContent = 'انسخ الرابط'; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var t = document.createElement('textarea');
        t.value = url; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) {}
        t.remove(); done();
      }
    });
  }

  /* ---------- 7. gentle parallax on the hero photo ---------- */
  if (!reduce && window.matchMedia('(min-width: 760px)').matches) {
    var media = document.querySelector('.hero__media img');
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 900);
        if (media) media.style.transform = 'translate3d(0,' + (y * -0.045).toFixed(1) + 'px,0) scale(1.03)';
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
