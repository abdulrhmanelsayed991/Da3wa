/* DA3WA — Christmas cards kit (shared behaviour) */
(function () {
  'use strict';
  var body = document.body;
  var mode = body.getAttribute('data-open') || 'click';
  var cover = document.getElementById('cover');
  var letter = document.getElementById('letter');
  var openBtn = document.getElementById('openBtn');
  var typedEl = document.getElementById('typed');
  var rest = document.getElementById('rest');
  var opened = false;

  function typeOut() {
    if (!typedEl) return;
    var full = typedEl.getAttribute('data-text') || typedEl.textContent || '';
    typedEl.textContent = '';
    var i = 0;
    var speed = 24;
    (function step() {
      typedEl.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(step, speed);
      else typedEl.classList.add('is-done');
    })();
  }

  function reveal() {
    if (opened) return;
    opened = true;
    body.classList.add('is-open');
    cover.classList.add('is-gone');
    letter.hidden = false;
    requestAnimationFrame(function () { letter.classList.add('is-in'); });
    setTimeout(typeOut, 420);
    setTimeout(function () { if (rest) rest.classList.add('is-in'); }, 1100);
    var audio = document.getElementById('song');
    if (audio) { audio.play().catch(function () {}); }
    if (window.__cardFlourish) { try { window.__cardFlourish(); } catch (e) {} }
  }

  if (openBtn) {
    openBtn.addEventListener('click', function (e) {
      reveal();
    });
  }

  /* drag family: shake / pull */
  if (mode === 'drag' || mode === 'tear') {
    var startX = null, startY = null;
    var zone = cover;
    zone.addEventListener('pointerdown', function (e) { startX = e.clientX; startY = e.clientY; });
    zone.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
      if (dx > 60 || dy > 60) reveal();
      startX = startY = null;
    });
  }

  /* strip family: reveal once the film strip is scrolled to the end */
  if (mode === 'strip') {
    var strip = document.getElementById('strip');
    if (strip) {
      strip.addEventListener('scroll', function () {
        if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 12) reveal();
      }, { passive: true });
      var go = document.getElementById('openBtn');
      if (go) go.addEventListener('click', reveal);
    }
  }

  /* keyboard */
  document.addEventListener('keydown', function (e) {
    if (!opened && (e.key === 'Enter' || e.key === ' ')) { reveal(); }
  });

  /* replay */
  var again = document.getElementById('again');
  if (again) again.addEventListener('click', function () {
    opened = false;
    body.classList.remove('is-open');
    letter.classList.remove('is-in');
    letter.hidden = true;
    if (rest) rest.classList.remove('is-in');
    if (typedEl) { typedEl.classList.remove('is-done'); typedEl.textContent = ''; }
    cover.classList.remove('is-gone');
  });

  /* share */
  var share = document.getElementById('share');
  if (share) share.addEventListener('click', function () {
    var data = { title: document.title, url: location.href };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () {
      share.textContent = 'اتنسخ اللينك ✓';
      setTimeout(function () { share.textContent = 'شارك الكارت'; }, 1800);
    });
  });
})();
