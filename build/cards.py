# -*- coding: utf-8 -*-
"""DA3WA — 15 Christmas greeting cards. Generates /christmas/<slug>/ pages + a hub page."""
import io, os, html

PROD = '/workspace/prod'
SITE = 'https://www.congratulations.site'
IMG = '/assets/img'

CARDS = [
    dict(slug='velvet-letter', mood='رومانسي دافي', kicker='Velvet & Wax',
         title='إلى اللي <em>بيخلي الشتا دافي</em>',
         msg='في ليلة زي دي، مش عايز أقول كلام كبير.\nعايز أقول إن وجودك جنبي بيخلي أبرد يوم في السنة يبقى دافي.\nكل سنة وإنت السبب.',
         photos=['p-woman-cocoa', 'p-couple-gift'], mode='seal',
         bg='#17231C', ink='#F3E7D3', accent='#C9A05C', display='Amiri'),
    dict(slug='snow-window', mood='شتوي هادي', kicker='Quiet Window',
         title='الشباك ده <em>عليه اسمك</em>',
         msg='الدنيا برّه ساكتة والثلج بينزل على خفيف.\nوأنا قاعد جوه، بدفّي إيدي، وبفكر فيك.\nنفسي الشتا كلها تعدي وإحنا سوا.',
         photos=['p-elderly-man', 'p-man'], mode='wipe',
         bg='#17242E', ink='#EAF1F5', accent='#9FC3D6', display='Tajawal'),
    dict(soft='rgba(42,33,24,.72)', slug='snow-globe', mood='مرح وخفيف', kicker='Shake It',
         title='كورة الثلج دي <em>بتاعك</em>',
         msg='حرّكها كده… شوف الثلج بيرقص.\nده بالظبط اللي بيحصل فيا لما بتضحك.\nكل سنة وإنت أحلى حاجة في السنة.',
         photos=['p-boy', 'p-couple-gift'], mode='drag',
         bg='#F7F1E7', ink='#2A2118', accent='#D0574B', display='Alexandria'),
    dict(slug='film-memories', mood='حنين', kicker='35mm',
         title='فيلم <em>سنتنا</em>',
         msg='كل صورة هنا وراها حكاية.\nاليوم اللي ضحكنا فيه لحد ما بطننا وجعنا، واليوم اللي قعدنا ساكتين ومحستناش.\nأنا مش عايز سنة جديدة… أنا عايز سنة زيادة معاك.',
         photos=['p-couple-gift', 'p-family-dinner', 'p-woman-cocoa'], mode='strip',
         bg='#241A14', ink='#F2E3CE', accent='#D9A15B', display='Amiri'),
    dict(slug='kahk-night', mood='لمسة مصرية', kicker='Kahk & Kanaka',
         title='كل سنة وإنت <em>بالسكر البودرة</em>',
         msg='الكحك خلص، والباقي سكر على وش الدنيا.\nخدتلك قطعة وحطيتها على جنب… عشان بحب أشاركك الحلو.\nكل سنة وإنت في بيتنا ونورنا.',
         photos=['p-family-dinner', 'p-elderly-man'], mode='click',
         bg='#3B1F16', ink='#FBEEDC', accent='#E0B45C', display='Tajawal'),
    dict(slug='fireplace', mood='دفء البيت', kicker='By The Fire',
         title='اقعد جنبي <em>شوية</em>',
         msg='مش عايز هدايا.\nعايز الشتا ده يعدي وأنا سامع صوتك جانبري، والنار بتولّع، وإحنا مش بنعمل حاجة.\nده كل اللي بطلبه.',
         photos=['p-woman-cocoa', 'p-man'], mode='click',
         bg='#2A140F', ink='#F6E2CC', accent='#E08A3C', display='Amiri'),
    dict(slug='star-map', mood='رومانسي فلكي', kicker='Star Map',
         title='نجمة واحدة <em>في السما</em>',
         msg='بصّيت في السما كتير الأيام اللي فاتت.\nكل النجوم بتلمع، ومفيش واحدة زي التانية.\nبس أنا دايمًا بعرف ألاقيك.',
         photos=['p-elderly-man', 'p-boy'], mode='click',
         bg='#0E1A2B', ink='#E7EEF7', accent='#C9B37E', display='Alexandria'),
    dict(soft='rgba(59,46,34,.72)', slug='postcard', mood='بريد قديم', kicker='Postmarked',
         title='كارت <em>من زمان</em>',
         msg='لو كان ليا أن أبعتلك حاجة بالبريد القديم، كنت بعتّلك كارت مكتوب بإيدي.\nمفيش كلام كبير… بس فيه اسمك، وسنة كاملة من الامتنان.',
         photos=['p-woman-cocoa', 'p-family-dinner'], mode='flip',
         bg='#EFE3CE', ink='#3B2E22', accent='#A8433C', display='Amiri'),
    dict(slug='papercut', mood='فني ورقي', kicker='Paper Cut',
         title='مدينة ورق <em>ونور</em>',
         msg='قصّيت لك مدينة كاملة من الورق.\nكل شباك فيها منوّر، وكل نور فيها اسمه اسمك.\nعشان إنت البيت اللي برجعله.',
         photos=['p-couple-gift', 'p-boy'], mode='click',
         bg='#10261F', ink='#F1E9D8', accent='#E3A857', display='Tajawal'),
    dict(slug='vinyl-song', mood='موسيقى وذكريات', kicker='Side A',
         title='أغنية <em>بتفكّرني بيك</em>',
         msg='فيه أغنية كل ما تيجي، بفتكر أول مرة قلتلك فيها إنك فارقة معايا.\nشغّلها… واقعد جنبي لحد ما تخلص.',
         photos=['p-man', 'p-woman-cocoa'], mode='play',
         bg='#1B1512', ink='#F1E4D3', accent='#C98B3F', display='Alexandria'),
    dict(slug='stained-glass', mood='فخم داكن', kicker='Stained Light',
         title='نور <em>بيعدّي منك</em>',
         msg='زي الزجاج الملوّن: النور بيدخل من مكان، وبيطلع منه ألوان.\nإنت النور اللي بيعدّي مني ويطلّع أحلى ما فيا.\nكل سنة وإنت أجمل ضوء.',
         photos=['p-elderly-man', 'p-couple-gift'], mode='click',
         bg='#101C18', ink='#F4EAD7', accent='#C6A46A', display='Amiri'),
    dict(slug='polaroid-line', mood='ذكريات معلّقة', kicker='Polaroids',
         title='حبل <em>صورنا</em>',
         msg='علّقت صورنا كلها على حبل.\nكل واحدة فيها ضحكة، وفيها يوم كامل.\nنفسي أعلّق كمان وكمان.',
         photos=['p-couple-gift', 'p-woman-cocoa', 'p-family-dinner'], mode='photos',
         bg='#22303A', ink='#F2EDE4', accent='#E2B7A0', display='Tajawal'),
    dict(soft='rgba(43,38,32,.72)', slug='ticket', mood='مرح رومانسي', kicker='One Way',
         title='تذكرة <em>لينا</em>',
         msg='تذكرة اتجاه واحد.\nمن: أي مكان. إلى: جنبك.\nالرحلة مفتوحة، والمقعد اللي جنبي محجوز باسمك.',
         photos=['p-man', 'p-boy'], mode='tear',
         bg='#F2E8D8', ink='#2B2620', accent='#B4462F', display='Alexandria'),
    dict(soft='rgba(47,58,44,.72)', slug='herbarium', mood='هادي أنيق', kicker='Pressed & Kept',
         title='ورق <em>محفوظ</em>',
         msg='في ناس بتعمل هيرباريوم ورق، وأنا بحفظ أيامي معاك.\nكل يوم ورقاية، وكل ورقاية ليها ريحة.\nوأحلى ريحة فيهم السنة دي.',
         photos=['p-elderly-man', 'p-woman-cocoa'], mode='page',
         bg='#F4EFE6', ink='#2F3A2C', accent='#7C8C5A', display='Amiri'),
    dict(slug='lantern-night', mood='ليلة فانوس', kicker='Lantern Night',
         title='ولّعت فانوس <em>عشانك</em>',
         msg='في الليالي اللي الدنيا بتبقى فيها ساكتة، بنوّر فانوس.\nده الفانوس بتاعك.\nكل سنة وإنت منوّر مكانك.',
         photos=['p-woman-cocoa', 'p-boy'], mode='lantern',
         bg='#101A22', ink='#F3E9D6', accent='#E7B85C', display='Tajawal'),
]

EXTRA_CSS = {
    'seal': '''[data-open="seal"] .cover::after{content:"";position:absolute;inset:0;
  background:radial-gradient(60% 45% at 50% 78%,rgba(201,160,92,.16),transparent 70%);pointer-events:none}''',
    'wipe': '''[data-open="wipe"] .cover__veil::after{content:"";position:absolute;inset:0;
  background:radial-gradient(45% 30% at 50% 62%,rgba(255,255,255,.10),transparent 70%)}''',
    'drag': '''[data-open="drag"] .cover__meta{background:rgba(255,255,255,.55);color:#2A2118;
  border-radius:20px;padding:26px 22px;box-shadow:0 20px 50px rgba(0,0,0,.12)}
[data-open="drag"] .cover__veil{background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,.75))}
[data-open="drag"] .cover h1,[data-open="drag"] .cover p{color:#2A2118}
[data-open="drag"] .kicker{background:rgba(255,255,255,.7);border-color:rgba(0,0,0,.12);color:#B4462F}''',
    'strip': '''#strip{position:absolute;inset-block-end:0;inset-inline:0;display:flex;gap:12px;overflow-x:auto;
  padding:14px 14px 22px;scroll-snap-type:x mandatory;background:linear-gradient(180deg,transparent,rgba(0,0,0,.72))}
#strip img{height:150px;width:auto;aspect-ratio:3/4;object-fit:cover;border-radius:6px;
  scroll-snap-align:center;border:2px solid rgba(255,255,255,.25);filter:sepia(.15)}
@media (min-width:760px){#strip img{height:200px}}''',
    'flip': '''[data-open="flip"] .cover__meta{background:#FBF4E6;color:#3B2E22;border:1px dashed rgba(168,67,60,.5);
  border-radius:8px;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:34px 28px;max-width:520px}
[data-open="flip"] .cover h1,[data-open="flip"] .cover p{color:#3B2E22}
[data-open="flip"] .cover__veil{background:linear-gradient(180deg,rgba(239,227,206,.75),rgba(239,227,206,.92))}
[data-open="flip"] .kicker{color:#A8433C;border-color:rgba(168,67,60,.4);background:transparent}
[data-open="flip"] .openbtn{background:#A8433C;color:#fff}''',
    'tear': '''[data-open="tear"] .cover__meta{background:#FBF3E4;color:#2B2620;border-radius:10px;padding:30px;
  box-shadow:0 22px 50px rgba(0,0,0,.18);border:1px solid rgba(0,0,0,.08)}
[data-open="tear"] .cover h1,[data-open="tear"] .cover p{color:#2B2620}
[data-open="tear"] .cover__veil{background:linear-gradient(180deg,rgba(242,232,216,.8),rgba(242,232,216,.94))}
[data-open="tear"] .kicker{color:#B4462F;border-color:rgba(180,70,47,.35);background:transparent}
[data-open="tear"] .openbtn{background:#B4462F;color:#fff;box-shadow:none}''',
    'page': '''[data-open="page"] .cover__meta{background:#FBF7EF;color:#2F3A2C;border-radius:4px;padding:34px;
  box-shadow:0 24px 50px rgba(0,0,0,.16);border:1px solid rgba(47,58,44,.12)}
[data-open="page"] .cover h1,[data-open="page"] .cover p{color:#2F3A2C}
[data-open="page"] .cover__veil{background:linear-gradient(180deg,rgba(244,239,230,.85),rgba(244,239,230,.95))}
[data-open="page"] .kicker{color:#7C8C5A;border-color:rgba(124,140,90,.4);background:transparent}''',
    'lantern': '''[data-open="lantern"] .cover::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 26% at 50% 66%,rgba(231,184,92,.35),transparent 70%);
  animation:glow 4s ease-in-out infinite alternate}
@keyframes glow{from{opacity:.6}to{opacity:1}}''',
    'play': '''[data-open="play"] .cover__meta{max-width:560px}
[data-open="play"] .cover__veil{background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.8))}''',
    'photos': '''[data-open="photos"] .cover__veil{background:linear-gradient(180deg,rgba(20,30,38,.55),rgba(20,30,38,.85))}''',
}


def page(c):
    css_extra = EXTRA_CSS.get(c['mode'], '')
    photos = ''.join(
        f'<img src="{IMG}/{p}.webp" alt="" loading="lazy" width="1100" height="1375">' for p in c['photos'])
    strip = ''
    if c['mode'] == 'strip':
        strip = '<div id="strip">' + ''.join(
            f'<img src="{IMG}/{p}.webp" alt="" loading="lazy" width="1100" height="1375">' for p in c['photos']) + '</div>'
    audio = ''
    if c['mode'] == 'play':
        audio = '<audio id="song" src="/christmas/gift/assets/song.mp3" loop preload="none"></audio>'
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="{c['bg']}">
<title>{html.escape(c['title'].replace('<em>','').replace('</em>',''))} · كارت معايدة كريسمس — دعوة</title>
<meta name="description" content="{html.escape(c['msg'].splitlines()[0])}">
<meta property="og:type" content="website">
<meta property="og:title" content="{html.escape(c['title'].replace('<em>','').replace('</em>',''))}">
<meta property="og:description" content="{html.escape(c['msg'].splitlines()[0])}">
<meta property="og:image" content="{SITE}{IMG}/x15-{c['slug']}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="/assets/da3wa/fonts/fonts.css">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<link rel="stylesheet" href="/christmas/_kit/kit.css">
<style>
body{{--bg:{c['bg']};--ink:{c['ink']};--accent:{c['accent']};--soft:{c.get('soft','rgba(243,231,211,.62)')};--display:"{c['display']}";--backdrop:url('{IMG}/x15-{c['slug']}.jpg')}}
{css_extra}
</style>
</head>
<body data-open="{c['mode']}">
<a class="back" href="/christmas/cards/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>الكروت</span></a>

<section class="cover" id="cover">
  <img class="cover__img" src="{IMG}/x15-{c['slug']}.jpg" alt="" width="1400" height="1750" fetchpriority="high">
  <div class="cover__veil"></div>
  <div class="cover__meta">
    <span class="kicker">{c['kicker']} · {c['mood']}</span>
    <h1 class="display">{c['title']}</h1>
    <p>كارت معايدة شخصي — افتحه على مهلك</p>
    <button class="openbtn" id="openBtn" aria-label="افتح الكارت">افتح</button>
  </div>
  {strip}
</section>

<main class="letter" id="letter" hidden>
  <div class="letter__inner">
    <div class="letter__rule"></div>
    <p class="letter__eyebrow">{c['mood']}</p>
    <h2 class="letter__title display">{c['title']}</h2>
    <p class="letter__body" id="typed" data-text="{html.escape(c['msg'])}"></p>
    <div class="rest" id="rest">
      <div class="photos">{photos}</div>
      <p class="sign display">كل سنة وإحنا سوا</p>
      <p class="from">من: <span>اسمك هنا</span> · إلى: <span>اللي بيحبك</span></p>
      <div class="foot">
        <button id="share">شارك الكارت</button>
        <button id="again">افتحه تاني</button>
        <a href="/christmas/cards/">باقي الكروت</a>
      </div>
    </div>
  </div>
</main>
{audio}
<button class="sound has-audio" id="soundBtn" aria-label="الصوت" hidden></button>
<script src="/christmas/_kit/kit.js"></script>
</body>
</html>
'''


HUB_HEAD = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>١٥ كارت معايدة كريسمس · دعوة</title>
<meta name="description" content="خمسة عشر كارت معايدة كريسمس، كل واحد إحساس مختلف: رومانسي، مرح، حنين، شتوي هادي، ولمسة مصرية.">
<link rel="stylesheet" href="/assets/da3wa/fonts/fonts.css">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>
:root{--bg:#0F1A20;--ink:#F3E9D6;--accent:#C6A46A;--soft:rgba(243,233,214,.62)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);
 font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:clamp(40px,7vw,90px) clamp(16px,4vw,32px)}
h1{font-family:Amiri,serif;font-weight:400;font-size:clamp(2rem,5vw,3.2rem);margin:0 0 10px}
.lede{color:rgba(243,233,214,.8);max-width:640px;line-height:1.9;margin:0 0 40px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px}
a.card{display:block;text-decoration:none;color:inherit;border-radius:14px;overflow:hidden;
 background:#152229;border:1px solid rgba(243,233,214,.1);transition:transform .35s ease,box-shadow .35s ease}
a.card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.4)}
.card__img{aspect-ratio:4/5;overflow:hidden}
.card__img img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
a.card:hover .card__img img{transform:scale(1.04)}
.card__b{padding:14px 16px 18px}
.card__b h2{font-size:1.02rem;margin:0;font-weight:500;line-height:1.75}
.card__b span{display:block;font-size:12px;color:var(--accent);letter-spacing:.06em;margin-bottom:6px}
</style>
</head>
<body><div class="wrap">
<h1>١٥ كارت معايدة كريسمس</h1>
<p class="lede">كل كارت إحساسه مختلف: رومانسي، مرح، حنين، شتوي هادي، ولمسة مصرية. كلهم بنفس الفكرة — ظرف، رسالة، صور، وكلمة «كل سنة وإحنا سوا» — واللي بيتغيّر هو المزاج.</p>
<div class="grid">
'''


def build():
    kit_dir = os.path.join(PROD, 'christmas/_kit')
    os.makedirs(kit_dir, exist_ok=True)
    for c in CARDS:
        d = os.path.join(PROD, 'christmas', c['slug'])
        os.makedirs(d, exist_ok=True)
        io.open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page(c))
    hub = [HUB_HEAD]
    for c in CARDS:
        title = c['title'].replace('<em>', '').replace('</em>', '')
        hub.append(f'''<a class="card" href="/christmas/{c['slug']}/">
  <div class="card__img"><img src="{IMG}/x15-{c['slug']}.jpg" alt="{html.escape(title)}" loading="lazy" width="1400" height="1750"></div>
  <div class="card__b"><span>{c['mood']}</span><h2 class="display">{title}</h2></div>
</a>''')
    hub.append('</div></div></body></html>')
    d = os.path.join(PROD, 'christmas/cards')
    os.makedirs(d, exist_ok=True)
    io.open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write('\n'.join(hub))
    print('built', len(CARDS), 'cards + hub')


if __name__ == '__main__':
    build()
