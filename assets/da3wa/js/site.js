/* DA3WA — phase 1 site behaviour (no dependencies) */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------- sticky header */
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () {
      if (window.scrollY > 8) head.classList.add('is-stuck');
      else head.classList.remove('is-stuck');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------------------------------------------------- drawer */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    var close = drawer.querySelector('[data-close]');
    burger.addEventListener('click', function () {
      drawer.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
    var shut = function () {
      drawer.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    if (close) close.addEventListener('click', shut);
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', shut); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  }

  /* ---------------------------------------------------------- reveal */
  var targets = document.querySelectorAll('[data-reveal]');
  if (targets.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      targets.forEach(function (t) { io.observe(t); });
    }
  }

  /* ---------------------------------------------------------- toast */
  var toastEl = document.querySelector('.toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.querySelector('[data-toast-msg]').textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy');
      var done = function () { toast(btn.getAttribute('data-copy-msg') || 'Copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var i = document.createElement('input');
        i.value = url; document.body.appendChild(i); i.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(i); done();
      }
    });
  });

  /* ---------------------------------------------------------- device toggle */
  document.querySelectorAll('[data-device-set]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var device = document.querySelector('.device');
      if (!device) return;
      device.setAttribute('data-device', btn.getAttribute('data-device-set'));
      btn.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
    });
  });

  /* ---------------------------------------------------------- gallery */
  var gal = document.querySelector('[data-gallery]');
  if (gal) {
    var cards = Array.prototype.slice.call(gal.querySelectorAll('[data-tpl]'));
    var search = document.querySelector('[data-search]');
    var sortSel = document.querySelector('[data-sort]');
    var countEl = document.querySelector('[data-count]');
    var emptyEl = document.querySelector('[data-gallery-empty]');
    var state = { q: '', styles: [], langs: [], custom: [], sort: 'featured' };

    var readChips = function (group) {
      return Array.prototype.slice.call(document.querySelectorAll('[data-filter="' + group + '"]'))
        .filter(function (c) { return c.classList.contains('is-on'); })
        .map(function (c) { return c.getAttribute('data-value'); });
    };

    function apply() {
      state.styles = readChips('style');
      state.langs = readChips('lang');
      state.custom = readChips('custom');
      if (sortSel) state.sort = sortSel.value;
      if (search) state.q = search.value.trim().toLowerCase();

      var shown = 0;
      cards.forEach(function (card) {
        var name = (card.getAttribute('data-name') || '').toLowerCase();
        var desc = (card.getAttribute('data-desc') || '').toLowerCase();
        var okQ = !state.q || name.indexOf(state.q) > -1 || desc.indexOf(state.q) > -1;
        var okS = !state.styles.length || state.styles.indexOf(card.getAttribute('data-style')) > -1;
        var okL = !state.langs.length || state.langs.some(function (l) {
          return (card.getAttribute('data-langs') || '').split(',').indexOf(l) > -1;
        });
        var okC = !state.custom.length || state.custom.indexOf(card.getAttribute('data-custom')) > -1;
        var show = okQ && okS && okL && okC;
        card.style.display = show ? '' : 'none';
        if (show) shown++;
      });

      /* sort */
      var order = cards.slice().sort(function (a, b) {
        if (state.sort === 'newest') return (+b.getAttribute('data-order')) - (+a.getAttribute('data-order'));
        if (state.sort === 'az') return (a.getAttribute('data-name') || '').localeCompare(b.getAttribute('data-name') || '', document.documentElement.lang);
        /* featured: featured first, then order */
        var fa = a.getAttribute('data-featured') === '1' ? 1 : 0;
        var fb = b.getAttribute('data-featured') === '1' ? 1 : 0;
        if (fa !== fb) return fb - fa;
        return (+a.getAttribute('data-order')) - (+b.getAttribute('data-order'));
      });
      order.forEach(function (c) { gal.appendChild(c); });

      if (countEl) countEl.textContent = countEl.getAttribute('data-template').replace('{n}', shown);
      if (emptyEl) emptyEl.style.display = shown ? 'none' : 'grid';
    }

    document.querySelectorAll('[data-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        chip.classList.toggle('is-on');
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    if (sortSel) sortSel.addEventListener('change', apply);
    var reset = document.querySelector('[data-reset]');
    if (reset) reset.addEventListener('click', function () {
      document.querySelectorAll('[data-filter]').forEach(function (c) { c.classList.remove('is-on'); });
      if (search) search.value = '';
      apply();
    });
    apply();
  }
})();
