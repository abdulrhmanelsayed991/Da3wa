import os, re, io, json, urllib.request, shutil
from PIL import Image

PROD = '/workspace/prod'
A = os.path.join(PROD, 'assets/da3wa')
for d in ('img', 'fonts', 'css', 'js'):
    os.makedirs(os.path.join(A, d), exist_ok=True)

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36'

FAMS = [
    ('Playfair Display', 'ital,wght@0,400;0,500;0,600;0,700', 'playfair'),
    ('Inter', 'wght@300;400;500;600', 'inter'),
    ('Alexandria', 'wght@400;500;600;700', 'alexandria'),
    ('IBM Plex Sans Arabic', 'wght@300;400;500;600', 'plexar'),
]

css_out = []
for fam, spec, tag in FAMS:
    url = 'https://fonts.googleapis.com/css2?family=%s:%s&display=swap' % (fam.replace(' ', '+'), spec)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    css = urllib.request.urlopen(req, timeout=30).read().decode()
    # keep only latin + arabic subsets, download each woff2
    blocks = re.findall(r'/\*\s*([a-z0-9\-\[\]]+)\s*\*/\s*(@font-face\s*\{[^}]*\})', css)
    keep = []
    for subset, blk in blocks:
        if subset not in ('latin', 'arabic'):
            continue
        m = re.search(r'url\((https://[^)]+\.woff2)\)', blk)
        if not m:
            continue
        u = m.group(1)
        name = '%s-%s-%s.woff2' % (tag, subset, re.search(r'font-weight:\s*(\d+)', blk).group(1))
        path = os.path.join(A, 'fonts', name)
        if not os.path.exists(path):
            data = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30).read()
            open(path, 'wb').write(data)
        blk = blk.replace(u, name)
        keep.append(blk)
    css_out.append('/* %s */\n' % fam + '\n'.join(keep))
    print(fam, len(keep), 'faces')

open(os.path.join(A, 'fonts', 'fonts.css'), 'w', encoding='utf-8').write('\n'.join(css_out))

# ---------------------------------------------------------------- images
def save(im, path, size, quality=84):
    im = im.convert('RGB')
    w, h = size
    # cover-crop to target aspect
    tw, th = w, h
    sw, sh = im.size
    scale = max(tw / sw, th / sh)
    im = im.resize((max(1, round(sw * scale)), max(1, round(sh * scale))), Image.LANCZOS)
    sw, sh = im.size
    left = (sw - tw) // 2
    top = 0
    im = im.crop((left, top, left + tw, top + th))
    im.save(path, 'JPEG', quality=quality, optimize=True, progressive=True)

# occasion covers
for name in ('engagements', 'newyear', 'birthday', 'graduation', 'babyshower', 'anniversary', 'special', 'greetingcards'):
    src = '/downloads/cov-%s.png' % name
    save(Image.open(src), os.path.join(A, 'img', 'cov-%s.jpg' % name), (900, 1125))

# weddings cover = design 25 (navy & cream), christmas cover = christmas hero
save(Image.open('/workspace/da3wa/img/d-8en78uxlwzny.jpg'), os.path.join(A, 'img', 'cov-weddings.jpg'), (900, 1125))
save(Image.open(os.path.join(PROD, 'assets/img/variants/v2-hero.webp')), os.path.join(A, 'img', 'cov-christmas.jpg'), (900, 1125))

# template thumbs (weddings, in app.js order)
slugs = re.findall(r'slug:\s*"([^"]+)"', io.open('/workspace/da3wa/app.js', encoding='utf-8').read())
for i, s in enumerate(slugs, start=1):
    save(Image.open('/workspace/da3wa/img/d-%s.jpg' % s), os.path.join(A, 'img', 't-%d.jpg' % i), (760, 950), 80)

# christmas thumbs
xmap = {'x-christmas-eve': 'hero-cover.webp', 'x-northern-night': 'variants/v1-hero.webp',
        'x-ink-and-gold': 'variants/v2-hero.webp', 'x-paper-and-snow': 'variants/v3-hero.webp',
        'x-warm-candles': 'variants/v4-hero.webp', 'x-stained-glass': 'variants/v5-hero.webp'}
for out, src in xmap.items():
    save(Image.open(os.path.join(PROD, 'assets/img', src)), os.path.join(A, 'img', out.replace('.webp', '.jpg')), (760, 950), 82)

print('images ok')
for f in sorted(os.listdir(os.path.join(A, 'img'))):
    print(f, os.path.getsize(os.path.join(A, 'img', f)) // 1024, 'KB')
