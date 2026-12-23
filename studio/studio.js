/* DA3WA studio — phase 2 admin (static SPA, Supabase Auth + RLS) */
(function () {
  'use strict';
  var SB_URL = 'https://czwtwqoqdoskrbpxrqsm.supabase.co';
  var SB_KEY = 'sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J';
  var sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true } });

  var $ = function (id) { return document.getElementById(id); };
  var state = { profile: null, templates: [], occasions: [], content: [], media: [], selTpl: null, selOcc: null };
  var STYLES = [['minimal', 'بسيط'], ['luxury', 'فاخر'], ['modern', 'عصري'], ['classic', 'كلاسيكي'],
    ['floral', 'زهري'], ['romantic', 'رومانسي'], ['artistic', 'فني'], ['festive', 'احتفالي'], ['playful', 'مرح']];
  var STATUS = [['published', 'منشور'], ['draft', 'مسودة'], ['archived', 'مؤرشف']];
  var KINDS = [['invite', 'دعوة حفلة'], ['card', 'كارت معايدة']];

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast is-on'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.remove('is-on'); }, 1800);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] === true) n.setAttribute(k, '');
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function opt(list, val) {
    return list.map(function (x) { return el('option', { value: x[0], selected: x[0] === val, text: x[1] }); });
  }
  function trName(tpl, locale) {
    var t = (tpl.template_translations || []).find(function (x) { return x.locale === locale; });
    return t ? t.name : '';
  }
  function trDesc(tpl, locale) {
    var t = (tpl.template_translations || []).find(function (x) { return x.locale === locale; });
    return t ? (t.description || '') : '';
  }
  function pill(status) {
    var label = { published: 'منشور', draft: 'مسودة', archived: 'مؤرشف' }[status] || status;
    return el('span', { class: 'pill pill--' + status, text: label });
  }
  function audit(action, entity, id, payload) {
    if (!state.profile) return;
    sb.from('audit_log').insert({
      actor: state.profile.id, actor_email: state.profile.email,
      action: action, entity: entity, entity_id: String(id || ''), payload: payload || null
    }).then(function () {});
  }

  /* ---------- auth ---------- */
  function showLogin() { $('login').hidden = false; $('app').hidden = true; }
  function showApp() { $('login').hidden = true; $('app').hidden = false; }

  async function boot() {
    var res = await sb.auth.getSession();
    if (!res.data.session) { showLogin(); return; }
    await loadProfile();
  }
  async function loadProfile() {
    var u = (await sb.auth.getUser()).data.user;
    if (!u) { showLogin(); return; }
    var r = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
    if (r.error) { toast('خطأ في قراءة الحساب: ' + r.error.message); showLogin(); return; }
    state.profile = r.data || { id: u.id, email: u.email, role: 'none', active: false };
    if (!state.profile.active) {
      showLogin();
      $('login-msg').textContent = 'الحساب ده مش مفعّل. اطلب من صاحب الحساب يفعّله من الاستوديو.';
      return;
    }
    $('who').textContent = (state.profile.email || '') + ' · ' + state.profile.role;
    showApp();
    await loadAll();
  }

  $('login-form').addEventListener('submit', async function (e) {
    e.preventDefault();
    var email = $('email').value.trim(), pw = $('password').value;
    $('login-msg').textContent = '';
    if (!pw) { $('login-msg').textContent = 'اكتب كلمة السر، أو ابعتلنك لينك دخول على الإيميل.'; return; }
    var r = await sb.auth.signInWithPassword({ email: email, password: pw });
    if (r.error) { $('login-msg').textContent = r.error.message; return; }
    await loadProfile();
  });
  $('magic-btn').addEventListener('click', async function () {
    var email = $('email').value.trim();
    if (!email) { $('login-msg').textContent = 'اكتب الإيميل الأول.'; return; }
    var r = await sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.origin + '/studio/' } });
    $('login-msg').style.color = r.error ? 'var(--bad)' : 'var(--ok)';
    $('login-msg').textContent = r.error ? r.error.message : 'بعتنالك لينك دخول على الإيميل. افتحه من نفس الجهاز.';
  });
  $('logout').addEventListener('click', async function () { await sb.auth.signOut(); showLogin(); });

  /* ---------- data ---------- */
  async function loadAll() {
    var t = await sb.from('templates').select('*, template_translations(*), occasions(slug, occasion_translations(locale,title))').order('sort');
    if (t.error) toast('خطأ القوالب: ' + t.error.message);
    state.templates = t.data || [];
    var o = await sb.from('occasions').select('*, occasion_translations(*)').order('sort');
    state.occasions = o.data || [];
    var c = await sb.from('site_content').select('*').order('key');
    state.content = c.data || [];
    var m = await sb.from('media').select('*').order('created_at', { ascending: false }).limit(60);
    state.media = m.data || [];
    renderTemplates(); renderOccasions(); renderContent(); renderMedia(); loadAudit();
  }

  /* ---------- tabs ---------- */
  $('tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-tab]'); if (!b) return;
    [].forEach.call($('tabs').children, function (x) { x.classList.toggle('is-on', x === b); });
    ['templates', 'occasions', 'content', 'media', 'audit'].forEach(function (k) {
      $('panel-' + k).classList.toggle('is-on', k === b.dataset.tab);
    });
  });

  /* ---------- templates ---------- */
  function renderTemplates() {
    var tb = $('tpl-table').querySelector('tbody');
    tb.innerHTML = '';
    var q = ($('tpl-search').value || '').toLowerCase().trim();
    var occ = $('tpl-filter').value, st = $('tpl-status').value;
    var list = state.templates.filter(function (t) {
      var name = (trName(t, 'ar') + ' ' + trName(t, 'en') + ' ' + t.slug).toLowerCase();
      if (q && name.indexOf(q) === -1) return false;
      if (occ && (t.occasions || {}).slug !== occ) return false;
      if (st && t.status !== st) return false;
      return true;
    });
    $('tpl-count').textContent = '(' + list.length + ' من ' + state.templates.length + ')';
    list.forEach(function (t) {
      var tr = el('tr', {
        class: state.selTpl && state.selTpl.id === t.id ? 'is-on' : '',
        onclick: function () { state.selTpl = t; renderTemplates(); renderTplEditor(); }
      }, [
        el('td', {}, [el('div', { class: 'cellname' }, [
          t.thumb_path ? el('img', { src: t.thumb_path, alt: '' }) : el('span', { class: 'pill', text: '—' }),
          el('div', {}, [el('b', { text: trName(t, 'ar') || t.slug }), el('small', { text: t.slug })])
        ])]),
        el('td', { text: ((t.occasions || {}).slug) || '—' }),
        el('td', { text: t.kind === 'card' ? 'كارت معايدة' : 'دعوة حفلة' }),
        el('td', {}, [pill(t.status)]),
        el('td', { text: t.featured ? '★' : '' }),
        el('td', { text: String(t.sort) })
      ]);
      tb.appendChild(tr);
    });
    var sel = $('tpl-filter');
    if (sel.options.length <= 1) {
      state.occasions.forEach(function (o) {
        var t = (o.occasion_translations || []).find(function (x) { return x.locale === 'ar'; });
        sel.appendChild(el('option', { value: o.slug, text: t ? t.title : o.slug }));
      });
    }
  }

  function renderTplEditor() {
    var box = $('tpl-editor'), t = state.selTpl;
    box.innerHTML = '';
    if (!t) { box.hidden = true; return; }
    box.hidden = false;
    var f = {};
    function field(label, key, value, kind) {
      var input;
      if (kind === 'area') input = el('textarea', { value: value || '' });
      else if (kind === 'select') input = el('select', {}, opt(arguments[4], value));
      else input = el('input', { value: value == null ? '' : String(value), dir: kind === 'ltr' ? 'ltr' : null });
      f[key] = input;
      return el('label', {}, [document.createTextNode(label), input]);
    }
    box.appendChild(el('h3', { text: trName(t, 'ar') || t.slug }));
    box.appendChild(el('p', { class: 'hint', text: 'slug: ' + t.slug + ' · id: ' + t.id }));
    if (t.thumb_path) box.appendChild(el('img', { class: 'thumb', src: t.thumb_path, alt: '' }));
    box.appendChild(el('div', { class: 'row' }, [
      field('الاسم عربي', 'name_ar', trName(t, 'ar')),
      field('Name (EN)', 'name_en', trName(t, 'en'), 'ltr')
    ]));
    box.appendChild(field('الوصف عربي', 'desc_ar', trDesc(t, 'ar'), 'area'));
    box.appendChild(field('Description (EN)', 'desc_en', trDesc(t, 'en'), 'area'));
    box.appendChild(el('div', { class: 'row3' }, [
      field('المناسبة', 'occasion', (t.occasions || {}).slug, 'select',
        state.occasions.map(function (o) { return [o.slug, o.slug]; })),
      field('النوع', 'kind', t.kind, 'select', KINDS),
      field('الستايل', 'style', t.style, 'select', STYLES)
    ]));
    box.appendChild(el('div', { class: 'row3' }, [
      field('الحالة', 'status', t.status, 'select', STATUS),
      field('ترتيب', 'sort', t.sort),
      field('مميز', 'featured', t.featured, 'select', [['true', 'أيوه'], ['false', 'لأ']])
    ]));
    box.appendChild(el('div', { class: 'row' }, [
      field('مسار المعاينة', 'preview_path', t.preview_path, 'ltr'),
      field('مسار المصغّرة', 'thumb_path', t.thumb_path, 'ltr')
    ]));
    box.appendChild(el('p', { class: 'hint', text: 'المعاينة بتفتح المسار ده في iframe على صفحة القالب.' }));

    var file = el('input', { type: 'file', accept: 'image/*', hidden: true });
    file.addEventListener('change', async function () {
      var up = file.files && file.files[0]; if (!up) return;
      var ext = (up.name.split('.').pop() || 'jpg').toLowerCase();
      var path = 'thumbs/' + t.slug + '-' + Date.now() + '.' + ext;
      var r = await sb.storage.from('media').upload(path, up, { upsert: true, contentType: up.type });
      if (r.error) { toast('فشل الرفع: ' + r.error.message); return; }
      var pub = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
      await sb.from('media').insert({ bucket: 'media', path: path, mime: up.type, bytes: up.size, created_by: state.profile.id });
      f.thumb_path.value = pub; toast('اترفعت — اضغط حفظ');
    });
    box.appendChild(file);

    var msg = el('span', { class: 'saved' });
    box.appendChild(el('div', { class: 'actions' }, [
      el('button', {
        class: 'btn btn--gold btn--sm', text: 'حفظ', onclick: async function () {
          var upd = {
            occasion_id: (state.occasions.find(function (o) { return o.slug === f.occasion.value; }) || {}).id || null,
            kind: f.kind.value, style: f.style.value, status: f.status.value,
            sort: parseInt(f.sort.value, 10) || 0, featured: f.featured.value === 'true',
            preview_path: f.preview_path.value.trim() || null,
            thumb_path: f.thumb_path.value.trim() || null
          };
          var r1 = await sb.from('templates').update(upd).eq('id', t.id);
          if (r1.error) { toast('فشل الحفظ: ' + r1.error.message); return; }
          var rows = [
            { template_id: t.id, locale: 'ar', name: f.name_ar.value.trim(), description: f.desc_ar.value.trim() },
            { template_id: t.id, locale: 'en', name: f.name_en.value.trim(), description: f.desc_en.value.trim() }
          ];
          var r2 = await sb.from('template_translations').upsert(rows, { onConflict: 'template_id,locale' });
          if (r2.error) { toast('فشل حفظ الترجمات: ' + r2.error.message); return; }
          audit('update', 'template', t.id, upd);
          msg.textContent = 'اتحفظ ✓';
          toast('اتحفظ');
          await loadAll();
        }
      }),
      el('button', {
        class: 'btn btn--ghost btn--sm', text: 'نشر / مسودة', onclick: async function () {
          var next = t.status === 'published' ? 'draft' : 'published';
          var r = await sb.from('templates').update({ status: next }).eq('id', t.id);
          if (r.error) { toast('فشل: ' + r.error.message); return; }
          audit('status', 'template', t.id, { status: next });
          toast(next === 'published' ? 'اتنشر' : 'رجع مسودة');
          await loadAll(); state.selTpl = state.templates.find(function (x) { return x.id === t.id; }); renderTemplates(); renderTplEditor();
        }
      }),
      el('button', {
        class: 'btn btn--ghost btn--sm', text: 'معاينة', onclick: function () {
          window.open('/template/' + t.slug + '/', '_blank', 'noopener');
        }
      }),
      msg
    ]));
  }

  /* ---------- occasions ---------- */
  function renderOccasions() {
    var tb = $('occ-table').querySelector('tbody'); tb.innerHTML = '';
    state.occasions.forEach(function (o) {
      var t = (o.occasion_translations || []).find(function (x) { return x.locale === 'ar'; });
      tb.appendChild(el('tr', {
        class: state.selOcc && state.selOcc.id === o.id ? 'is-on' : '',
        onclick: function () { state.selOcc = o; renderOccasions(); renderOccEditor(); }
      }, [
        el('td', {}, [el('div', { class: 'cellname' }, [
          o.cover_path ? el('img', { src: o.cover_path, alt: '' }) : el('span', { class: 'pill', text: '—' }),
          el('div', {}, [el('b', { text: t ? t.title : o.slug })])
        ])]),
        el('td', { text: o.slug, dir: 'ltr' }),
        el('td', {}, [pill(o.status)]),
        el('td', { text: String(o.sort) })
      ]));
    });
  }
  function renderOccEditor() {
    var box = $('occ-editor'), o = state.selOcc;
    box.innerHTML = '';
    if (!o) { box.hidden = true; return; }
    box.hidden = false;
    var ar = (o.occasion_translations || []).find(function (x) { return x.locale === 'ar'; }) || {};
    var en = (o.occasion_translations || []).find(function (x) { return x.locale === 'en'; }) || {};
    var f = {};
    function field(label, key, value, kind) {
      var input = kind === 'area' ? el('textarea', { value: value || '' })
        : kind === 'select' ? el('select', {}, opt(STATUS, value))
          : el('input', { value: value == null ? '' : String(value) });
      f[key] = input;
      return el('label', {}, [document.createTextNode(label), input]);
    }
    box.appendChild(el('h3', { text: ar.title || o.slug }));
    box.appendChild(el('p', { class: 'hint', text: 'slug: ' + o.slug }));
    box.appendChild(el('div', { class: 'row' }, [
      field('العنوان عربي', 'title_ar', ar.title), field('Title (EN)', 'title_en', en.title)
    ]));
    box.appendChild(el('div', { class: 'row' }, [
      field('السطر القصير عربي', 'sub_ar', ar.subtitle), field('Short (EN)', 'sub_en', en.subtitle)
    ]));
    box.appendChild(field('الوصف عربي', 'desc_ar', ar.description, 'area'));
    box.appendChild(field('Description (EN)', 'desc_en', en.description, 'area'));
    box.appendChild(el('div', { class: 'row' }, [
      field('الحالة', 'status', o.status, 'select'), field('ترتيب', 'sort', o.sort)
    ]));
    var msg = el('span', { class: 'saved' });
    box.appendChild(el('div', { class: 'actions' }, [
      el('button', {
        class: 'btn btn--gold btn--sm', text: 'حفظ', onclick: async function () {
          var r1 = await sb.from('occasions').update({
            status: f.status.value, sort: parseInt(f.sort.value, 10) || 0
          }).eq('id', o.id);
          if (r1.error) { toast('فشل: ' + r1.error.message); return; }
          var rows = [
            { occasion_id: o.id, locale: 'ar', title: f.title_ar.value.trim(), subtitle: f.sub_ar.value.trim(), description: f.desc_ar.value.trim() },
            { occasion_id: o.id, locale: 'en', title: f.title_en.value.trim(), subtitle: f.sub_en.value.trim(), description: f.desc_en.value.trim() }
          ];
          var r2 = await sb.from('occasion_translations').upsert(rows, { onConflict: 'occasion_id,locale' });
          if (r2.error) { toast('فشل الترجمات: ' + r2.error.message); return; }
          audit('update', 'occasion', o.id, { status: f.status.value });
          msg.textContent = 'اتحفظ ✓'; toast('اتحفظ'); await loadAll();
        }
      }),
      msg
    ]));
  }

  /* ---------- site content ---------- */
  function renderContent() {
    var box = $('content-list'); box.innerHTML = '';
    var keys = {};
    state.content.forEach(function (r) { (keys[r.key] = keys[r.key] || {})[r.locale] = r; });
    Object.keys(keys).sort().forEach(function (k) {
      var ar = keys[k].ar || {}, en = keys[k].en || {};
      var ta = el('textarea', { value: ar.value || '' });
      var te = el('textarea', { value: en.value || '' });
      box.appendChild(el('div', { class: 'card' }, [
        el('div', { class: 'card__k', text: k }),
        el('label', {}, [document.createTextNode('عربي'), ta]),
        el('label', {}, [document.createTextNode('English'), te]),
        el('div', { class: 'actions' }, [el('button', {
          class: 'btn btn--gold btn--sm', text: 'حفظ', onclick: async function () {
            var rows = [
              { key: k, locale: 'ar', value: ta.value },
              { key: k, locale: 'en', value: te.value }
            ];
            var r = await sb.from('site_content').upsert(rows, { onConflict: 'key,locale' });
            if (r.error) { toast('فشل: ' + r.error.message); return; }
            audit('update', 'site_content', k, null); toast('اتحفظ');
          }
        })])
      ]));
    });
  }

  /* ---------- media ---------- */
  function renderMedia() {
    var box = $('media-list'); box.innerHTML = '';
    if (!state.media.length) { box.appendChild(el('p', { class: 'muted', text: 'مفيش صور مرفوعة بعد.' })); return; }
    state.media.forEach(function (m) {
      var url = sb.storage.from(m.bucket).getPublicUrl(m.path).data.publicUrl;
      box.appendChild(el('figure', {}, [
        el('img', { src: url, alt: m.alt_ar || '', loading: 'lazy' }),
        el('figcaption', { text: m.path })
      ]));
    });
  }
  $('media-file').addEventListener('change', async function () {
    var up = this.files && this.files[0]; if (!up) return;
    var ext = (up.name.split('.').pop() || 'jpg').toLowerCase();
    var path = 'library/' + Date.now() + '.' + ext;
    var r = await sb.storage.from('media').upload(path, up, { contentType: up.type });
    if (r.error) { toast('فشل الرفع: ' + r.error.message); return; }
    await sb.from('media').insert({ bucket: 'media', path: path, mime: up.type, bytes: up.size, created_by: state.profile.id });
    audit('upload', 'media', path, null);
    toast('اترفعت'); await loadAll();
  });

  /* ---------- audit ---------- */
  async function loadAudit() {
    var r = await sb.from('audit_log').select('*').order('created_at', { ascending: false }).limit(60);
    var tb = $('audit-table').querySelector('tbody'); tb.innerHTML = '';
    (r.data || []).forEach(function (a) {
      tb.appendChild(el('tr', {}, [
        el('td', { text: new Date(a.created_at).toLocaleString('ar-EG') }),
        el('td', { text: a.actor_email || '' }),
        el('td', { text: a.action }),
        el('td', { text: (a.entity || '') + ' ' + (a.entity_id || ''), dir: 'ltr' })
      ]));
    });
  }

  /* ---------- wire ---------- */
  $('tpl-search').addEventListener('input', renderTemplates);
  $('tpl-filter').addEventListener('change', renderTemplates);
  $('tpl-status').addEventListener('change', renderTemplates);
  sb.auth.onAuthStateChange(function (evt) {
    if (evt === 'SIGNED_OUT') showLogin();
    if (evt === 'SIGNED_IN' && state.profile === null) loadProfile();
  });
  boot();
})();
