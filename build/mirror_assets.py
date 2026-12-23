import os,re,io,urllib.request,urllib.parse
BASE='https://www.congratulations.site'; OUT='/workspace/prod'
seed=['/assets/css/base.css','/assets/css/category.css','/assets/css/home.css',
      '/assets/js/common.js','/assets/fonts/fonts.css','/assets/fonts/variants.css']
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
    with urllib.request.urlopen(r,timeout=25) as f: return f.read()
def save(p,d):
    dst=os.path.join(OUT,p.lstrip('/')); os.makedirs(os.path.dirname(dst),exist_ok=True); io.open(dst,'wb').write(d)
seen=set(); miss=[]
q=list(seed)
while q:
    p=q.pop(0)
    if p in seen: continue
    seen.add(p)
    try: d=get(BASE+p)
    except Exception as e: miss.append((p,str(e))); continue
    save(p,d)
    if p.endswith('.css'):
        txt=d.decode('utf-8','ignore')
        for r in re.findall(r'url\((["\']?)([^)"\']+)\1\)',txt):
            u=r[1]
            if u.startswith(('http','//','data:')): continue
            full=urllib.parse.urljoin(BASE+p,u); path=urllib.parse.urlparse(full).path
            if path not in seen: q.append(path)
print('fetched',len(seen)-len(miss),'misses',len(miss))
for m in miss[:10]: print(' ',m)
