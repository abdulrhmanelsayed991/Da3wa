import os, re, urllib.request, urllib.parse, io
BASE='https://www.congratulations.site'
OUT='/workspace/prod'
PAGES=['/christmas/','/christmas/gift/','/christmas/laylat/','/christmas/layl-shamal/',
       '/christmas/hebr-dahab/','/christmas/waraq-talj/','/christmas/shumu-dafya/','/christmas/zujaj-mulawwan/']
def get(u):
    r=urllib.request.Request(u, headers={'User-Agent':'Mozilla/5.0'})
    with urllib.request.urlopen(r, timeout=25) as f:
        return f.status, f.read()
def save(path, data):
    dst=os.path.join(OUT, path.lstrip('/'))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    io.open(dst,'wb').write(data)
seen=set(); stats={'pages':0,'assets':0,'miss':[]}
def mirror_page(p):
    url=BASE+p
    try: st,data=get(url)
    except Exception as e: stats['miss'].append((p,str(e))); return
    save(p+'index.html' if p.endswith('/') else p, data)
    stats['pages']+=1
    html=data.decode('utf-8','ignore')
    refs=set(re.findall(r'(?:src|href)="([^"#?]+)"', html)) | set(re.findall(r'url\((["\']?)([^)"\']+)\1\)', html) and [m[1] for m in re.findall(r'url\((["\']?)([^)"\']+)\1\)', html)])
    for r in refs:
        if r.startswith(('http','//','data:','mailto:','#')): continue
        full=urllib.parse.urljoin(url, r)
        if not full.startswith(BASE): continue
        rel=urllib.parse.urlparse(full).path
        if rel.endswith('/') or rel.endswith('.html'): continue
        if rel in seen: continue
        seen.add(rel)
        try:
            st,ad=get(full); save(rel, ad); stats['assets']+=1
        except Exception as e:
            stats['miss'].append((rel,str(e)))
for p in PAGES: mirror_page(p)
print(stats['pages'],'pages',stats['assets'],'assets')
print('misses:'); [print(' ',m) for m in stats['miss'][:20]]
