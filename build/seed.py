import json, sys
sys.path.insert(0,'/workspace/build')
import data

def L(s):
    if s is None: return 'null'
    return "'" + str(s).replace("'","''") + "'"
def A(lst):
    return "'{" + ",".join('"%s"' % x.replace('"','\\"') for x in lst) + "}'"

out=[]
# occasions
for i,o in enumerate(data.OCCASIONS):
    out.append(f"""insert into public.occasions (slug,sort,status,accent,cover_path)
values ({L(o['slug'])},{i},'published',{L(o['family'])},{L(o['cover'])}) on conflict (slug) do nothing;""")
    for loc,(t,s,d) in (('ar',(o['ar'],o['short_ar'],o['desc_ar'])),('en',(o['en'],o['short_en'],o['desc_en']))):
        out.append(f"""insert into public.occasion_translations (occasion_id,locale,title,subtitle,description)
select id,{L(loc)},{L(t)},{L(s)},{L(d)} from public.occasions where slug={L(o['slug'])}
on conflict (occasion_id,locale) do update set title=excluded.title, subtitle=excluded.subtitle, description=excluded.description;""")

# templates
for tp in data.TEMPLATES:
    sort = tp['n'] if tp.get('n') else 100
    legacy = []
    if tp['occasion']=='weddings': legacy=[tp['preview']]
    out.append(f"""insert into public.templates (slug,occasion_id,style,kind,status,featured,sort,preview_path,thumb_path,langs,custom,legacy_paths,source)
select {L(tp['slug'])}, id, {L(tp['style'])}, {L(tp.get('kind','invite'))}, 'published', {'true' if tp['featured'] else 'false'}, {sort},
 {L(tp['preview'])}, {L(tp['thumb'])}, {A(tp['langs'])}, {L(tp['custom'])}, {A(legacy)}, 'seed'
from public.occasions where slug={L(tp['occasion'])}
on conflict (slug) do nothing;""")
    for loc,(nm,d) in (('ar',(tp['ar'],tp['desc_ar'])),('en',(tp['en'],tp['desc_en']))):
        out.append(f"""insert into public.template_translations (template_id,locale,name,description)
select id,{L(loc)},{L(nm)},{L(d)} from public.templates where slug={L(tp['slug'])}
on conflict (template_id,locale) do update set name=excluded.name, description=excluded.description;""")

# christmas collection
out.append("""insert into public.collections (slug,sort,status,cover_path) values ('christmas',0,'published','/assets/da3wa/img/cov-christmas.jpg') on conflict (slug) do nothing;""")
for loc,(t,d) in (('ar',('مجموعة الكريسمس','كروت معايدة ودعوات حفلة لموسم الكريسمس.')),
                  ('en',('The Christmas collection','Greeting cards and party invitations for the Christmas season.'))):
    out.append(f"""insert into public.collection_translations (collection_id,locale,title,description)
select id,{L(loc)},{L(t)},{L(d)} from public.collections where slug='christmas'
on conflict (collection_id,locale) do update set title=excluded.title, description=excluded.description;""")
out.append("""insert into public.collection_items (collection_id,template_id,sort)
select c.id, t.id, coalesce(t.sort,100) from public.collections c, public.templates t
where c.slug='christmas' and t.occasion_id=(select id from public.occasions where slug='christmas')
on conflict do nothing;""")

# site content (editable copy)
content = [
 ('home.christmas_h2','ar','مجموعة الكريسمس.','باند الكريسمس في الرئيسية'),
 ('home.christmas_h2','en','The Christmas collection.',''),
 ('home.christmas_lede','ar','خمس كروت معايدة شخصية وصفحة هدية وقالب دعوة حفلة — كلهم بنفس البنية: ظرف مشمّع يتفتح، رسالة من القلب، صور وذكريات، وكلمة «كل سنة واحنا سوا». اللي بيتغيّر هو التصميم.',''),
 ('home.christmas_lede','en','Five personal greeting cards, a gift page and one party invitation — all the same structure: a wax-sealed envelope that opens, a letter from the heart, photos and memories, and one line: same again next year. What changes is the design.',''),
 ('cards.lede','ar','خمس كروت معايدة شخصية جاهزة دلوقتي، وكلهم بنفس البنية: ظرف مشمّع، رسالة، صور، وسطر «كل سنة واحنا سوا».','صفحة كروت المعايدة'),
 ('cards.lede','en','Five personal greeting cards are ready now, all with the same structure: a wax-sealed envelope, a letter, photos, and one line — same again next year.',''),
 ('cards.more','ar','باقي المناسبات (عيد ميلاد، تخرج، مولود، ذكريات) لسه بنجهزلها كروت. قول لنا المناسبة وإحنا نرشّحلك أو نعمل تصميم مخصوص.',''),
 ('cards.more','en','Cards for the other occasions (birthdays, graduation, new baby, anniversaries) are still being made. Tell us the occasion and we will suggest one or design it for you.',''),
 ('templates.lede','ar','كل تصميم بيتفتح بتفاعل صغير، وبعدها الأسماء والمواعيد وسجل تهاني الضيوف.',''),
 ('templates.lede','en','Each design opens with a small interaction, then the names, the dates and a guest wishes log.',''),
]
for k,loc,v,note in content:
    out.append(f"""insert into public.site_content (key,locale,value,note) values ({L(k)},{L(loc)},{L(v)},{L(note)})
on conflict (key,locale) do update set value=excluded.value, note=excluded.note, updated_at=now();""")

open('/tmp/seed.sql','w',encoding='utf-8').write("\n".join(out))
print('statements',len(out))
