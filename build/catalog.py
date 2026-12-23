"""Fetch the published catalog from Supabase (source of truth) for the static build.
Falls back to the local snapshot catalog.json if the network or the API fails."""
import json, os, urllib.request, urllib.error

SB = 'https://czwtwqoqdoskrbpxrqsm.supabase.co'
KEY = 'sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J'
HERE = os.path.dirname(os.path.abspath(__file__))
SNAP = os.path.join(HERE, 'catalog.json')

def _get(path):
    req = urllib.request.Request(SB + '/rest/v1/' + path, headers={'apikey': KEY, 'Authorization': 'Bearer ' + KEY})
    with urllib.request.urlopen(req, timeout=20) as f:
        return json.loads(f.read().decode('utf-8'))

def fetch():
    tpl = _get('templates?status=eq.published&select=*,template_translations(*),occasions(slug,occasion_translations(*))&order=sort')
    occ = _get('occasions?status=eq.published&select=*,occasion_translations(*)&order=sort')
    content = _get('site_content?select=*')
    return _shape(occ, tpl, content)

def _tr(rows, locale, field, default=''):
    for r in rows or []:
        if r.get('locale') == locale:
            return r.get(field) or default
    return default

def _shape(occ, tpl, content):
    occasions = []
    for o in occ:
        trs = o.get('occasion_translations') or []
        occasions.append(dict(
            slug=o['slug'], family=o.get('accent') or '', ar=_tr(trs, 'ar', 'title'),
            en=_tr(trs, 'en', 'title'), short_ar=_tr(trs, 'ar', 'subtitle'),
            short_en=_tr(trs, 'en', 'subtitle'), desc_ar=_tr(trs, 'ar', 'description'),
            desc_en=_tr(trs, 'en', 'description'), cover=o.get('cover_path') or '',
            subs=[], id=o['id']))
    templates = []
    for t in tpl:
        trs = t.get('template_translations') or []
        templates.append(dict(
            slug=t['slug'], n=t.get('sort') or 0,
            ar=_tr(trs, 'ar', 'name'), en=_tr(trs, 'en', 'name'),
            occasion=((t.get('occasions') or {}).get('slug') or ''),
            style=t.get('style') or 'classic', kind=t.get('kind') or 'invite',
            preview=t.get('preview_path') or '', thumb=t.get('thumb_path') or '',
            desc_ar=_tr(trs, 'ar', 'description'), desc_en=_tr(trs, 'en', 'description'),
            langs=t.get('langs') or ['ar'], featured=bool(t.get('featured')),
            custom=t.get('custom') or 'request', id=t['id']))
    strings = {}
    for c in content:
        strings.setdefault(c['key'], {})[c['locale']] = c['value']
    return dict(occasions=occasions, templates=templates, strings=strings)

def load():
    try:
        data = fetch()
        if data['templates'] and data['occasions']:
            try:
                with open(SNAP, 'w', encoding='utf-8') as f:
                    json.dump(data, f, ensure_ascii=False, indent=1)
            except Exception:
                pass
            return data, 'live'
    except Exception as e:
        print('catalog: live fetch failed (%s) — using snapshot' % e)
    if os.path.exists(SNAP):
        with open(SNAP, encoding='utf-8') as f:
            return json.load(f), 'snapshot'
    return None, 'none'

if __name__ == '__main__':
    d, src = load()
    print(src, len(d['occasions']), 'occasions', len(d['templates']), 'templates', len(d['strings']), 'content keys')
