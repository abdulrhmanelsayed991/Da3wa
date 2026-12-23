#!/usr/bin/env python3
"""DA3WA invitations — locked greeting pages.

Builds /invitations/<slug>/index.html for each invitation plus the
/invitations/ hub. Shared CSS/JS live in /invitations/_kit/.
Run: cd /workspace/build && python3 invites.py
"""
import os
import shutil

from PIL import Image

PROD = "/workspace/prod"
OUT = os.path.join(PROD, "invitations")
KIT = os.path.join(OUT, "_kit")
IMG_DIR = os.path.join(PROD, "assets", "img")
DL = "/downloads"

PASSWORD = "1111"

# ---------------------------------------------------------------- content

INVITES = [
    dict(
        slug="wedding-night",
        occasion="فرح",
        mood="ليلي فخم",
        title="ليلة العمر",
        names="محمد &amp; سارة",
        date="الجمعة ١٢ يونيو ٢٠٢٦ · ٨ مساءً",
        place="فيلا النيل، الجيزة",
        gate_line="الدعوة مقفولة بكلمة سر. اكتبها تفتح.",
        msg=[
            "في ليلة واحدة، بنبدأ حكاية عمر كامل.",
            "بنحب نحتفل معاكم بأول ليلة في بيتنا، وسط اللي بيحبونا من كل قلبهم.",
            "وجودكم هو أحلى هدية، وذكرى الليلة دي هتفضل معانا سنين.",
        ],
        photos=[("إيدينا", "m1"), ("الممر", "m2"), ("نخب ليك", "m3")],
        secret=[
            "«لو رجع بيا الزمن ألف مرة، هختارك في كل مرة.»",
            "وانتِ هتفضلي أحلى حاجة حصلتلي من غير ما أطلبها.",
        ],
        sign="دايمًا ليك ❤️",
        label="لـ سارة",
        deco="stars",
        theme=dict(bg="#0E1620", ink="#F3E7D0", accent="#C9A45F",
                   paper="#F8F0E0", paperink="#22303A",
                   soft="rgba(243,231,208,.66)"),
        art="rings",
    ),
    dict(
        slug="engagement-garden",
        occasion="خطوبة",
        mood="حديقة نهارية",
        title="خطوبة في الجنينة",
        names="أحمد &amp; مريم",
        date="السبت ٤ أبريل ٢٠٢٦ · ٥ العصر",
        place="حديقة القصر، المعادي",
        gate_line="الدعوة لسه مقفولة. اكتب كلمة السر تفتح.",
        msg=[
            "من أول قعدة، وأنا عارف إن الحكاية دي مش هتخلص عند قهوة.",
            "النهاردة بنقولها قدام الناس كلها: إحنا لبعض.",
            "تعالوا تفرحوا معانا، والخضرة والنور والضحك علينا.",
        ],
        photos=[("قهوتنا الأولى", "m1"), ("الجنينة", "m2"), ("الخاتم", "m3")],
        secret=[
            "«انتِ أكتر حد بيخليني مبسوط من غير ما تعملي حاجة.»",
            "خلّي الجنينة شاهدة على أول وعد من وعود كتير.",
        ],
        sign="لـ مريم، دايمًا",
        label="لـ مريم",
        deco="petals",
        theme=dict(bg="#EFF1E6", ink="#26332B", accent="#6F8568",
                   paper="#FCFCF6", paperink="#2A3830",
                   soft="rgba(38,51,43,.6)"),
        art="ringbox",
    ),
    dict(
        slug="birthday-confetti",
        occasion="عيد ميلاد",
        mood="مرح وملون",
        title="سنة أحلى",
        names="نور",
        date="الجمعة ٢٠ مارس ٢٠٢٦ · ٧ مساءً",
        place="بيتنا، مدينة نصر",
        gate_line="في مفاجأة مستنياك. اكتب الباسورد.",
        msg=[
            "سنة كمان وانتِ بتكبري، وبتزيدي حلاوة كل سنة.",
            "عملتلك ليلة صغيرة، بس كل حاجة فيها على قد ما انتِ كبيرة عندي.",
            "هات هديتك، وهات ضحكتك، وسيب الباقي عليّا.",
        ],
        photos=[("الكونفيتي", "m1"), ("الكيكة", "m2"), ("الحفلة", "m3")],
        secret=[
            "«كل سنة وانتِ أسعد واحدة في الأوضة، وأنا أسعد واحد جانبك.»",
            "اطلبي أمنية واحدة، وأنا هحاول أحققها كلها.",
        ],
        sign="بحبك 🤍",
        label="لـ نور",
        deco="confetti",
        theme=dict(bg="#FFF3E9", ink="#2B2233", accent="#D2606A",
                   paper="#FFFFFF", paperink="#2B2233",
                   soft="rgba(43,34,51,.58)"),
        art="cake",
    ),
    dict(
        slug="sebuaa-moon",
        occasion="سبوع",
        mood="حنين وناعم",
        title="سبوع يوسف",
        names="يوسف",
        date="السبت ١٤ فبراير ٢٠٢٦ · ٦ مساءً",
        place="بيت الجدة، شبرا",
        gate_line="دعوة السبوع مقفولة. اكتب الباسورد تفتح.",
        msg=[
            "سبع ليالٍ، وبيتنا بقى له قلب جديد.",
            "تعالوا تشوفوا يوسف، وتدعوا له بطول العمر والستر.",
            "الحلو في السبوع إن كل اللي بيحبوه بيبقوا في أوضة واحدة.",
        ],
        photos=[("أول هدوم", "m1"), ("القمر", "m2"), ("إيده في إيدي", "m3")],
        secret=[
            "«يا رب يخليه لنا، ويكون سبب فرحة لكل اللي هيشوفه.»",
            "سبع ليالٍ عدّوا، وكل ليلة فيهم كانت أحلى من اللي قبلها.",
        ],
        sign="ماما وبابا",
        label="لـ يوسف",
        deco="moon",
        theme=dict(bg="#121A2A", ink="#EAE5F3", accent="#B9A7D6",
                   paper="#FBF6EE", paperink="#2A2438",
                   soft="rgba(234,229,243,.68)"),
        art="moon",
    ),
    dict(
        slug="graduation-paper",
        occasion="تخرج",
        mood="ورقي أنيق",
        title="تخرج هندسة",
        names="هندسة ٢٠٢٦",
        date="الخميس ٩ يوليو ٢٠٢٦ · ٧ مساءً",
        place="قاعة الجامعة، القاهرة",
        gate_line="دعوة التخرج مقفولة. اكتب الباسورد تفتح.",
        msg=[
            "خمس سنين، ورق كتير، وقهوة أكتر… ووصلنا.",
            "النهاردة بنقفل فصل، وبفتح واحد جديد.",
            "تعالوا نحتفل بآخر يوم طالب، وأول يوم مهندس.",
        ],
        photos=[("الطاقية", "m1"), ("الشهادة", "m2"), ("الكتب", "m3")],
        secret=[
            "«التعب كله كان يستاهل، بس الفرحة الحقيقية إنكم كنتوا معايا.»",
            "شكرًا لكل واحد سأل، وشجع، أو حتى فضل ساكت وصدّق.",
        ],
        sign="دفعة ٢٠٢٦",
        label="لـ دفعة ٢٠٢٦",
        deco="laurel",
        theme=dict(bg="#EFE7DA", ink="#2A2622", accent="#8C6A3F",
                   paper="#FBF7F0", paperink="#2A2622",
                   soft="rgba(42,38,34,.6)"),
        art="cap",
    ),
]

# ---------------------------------------------------------------- art

ART = {
    "rings": """<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
<circle cx="40" cy="60" r="21"/><circle cx="62" cy="60" r="21"/>
<path d="M62 36l-6-10h12l-6 10z" stroke-width="2.5"/></svg>""",
    "ringbox": """<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
<path d="M20 52h60v30a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V52z"/>
<path d="M18 40h64v12H18z"/><circle cx="50" cy="34" r="9"/>
<path d="M50 25v-6"/></svg>""",
    "cake": """<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
<path d="M22 62h56v22a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V62z"/>
<path d="M22 62c6-8 12-8 18 0 6-8 12-8 18 0 6-8 12-8 20 0"/>
<path d="M50 40v10M44 40v10M56 40v10"/><circle cx="50" cy="34" r="4"/>
<circle cx="44" cy="34" r="3"/><circle cx="56" cy="34" r="3"/></svg>""",
    "moon": """<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
<path d="M62 22a30 30 0 1 0 18 42A26 26 0 0 1 62 22z"/><path d="M74 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>""",
    "cap": """<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
<path d="M14 44l36-16 36 16-36 16-36-16z"/><path d="M30 52v14c0 6 9 10 20 10s20-4 20-10V52"/>
<path d="M86 44v20"/><circle cx="86" cy="68" r="4"/></svg>""",
}

BOW = """<svg class="card__bow" viewBox="0 0 160 90" aria-hidden="true">
<path d="M80 44C62 16 22 14 22 34s38 26 58 10z" fill="currentColor"/>
<path d="M80 44c18-28 58-30 58-10s-38 26-58 10z" fill="currentColor"/>
<path d="M72 50 50 88l19-6 9-26z" fill="currentColor" opacity=".82"/>
<path d="M88 50 110 88l-19-6-9-26z" fill="currentColor" opacity=".82"/>
<ellipse cx="80" cy="45" rx="10" ry="9" fill="currentColor"/>
<ellipse cx="80" cy="45" rx="4" ry="3.4" fill="rgba(0,0,0,.22)"/>
</svg>"""

GIFT = """<svg viewBox="0 0 200 200" aria-hidden="true">
<rect x="30" y="76" width="140" height="106" rx="8" fill="currentColor" opacity=".9"/>
<rect x="22" y="56" width="156" height="26" rx="6" fill="currentColor"/>
<rect x="90" y="56" width="20" height="126" fill="#F6E9D2" opacity=".85"/>
<rect x="30" y="116" width="140" height="14" fill="#F6E9D2" opacity=".35"/>
<path d="M100 56C70 22 46 44 82 56c-36 10-16 26 18 4 34 22 54 6 18-4 36-12 12-34-18 0z" fill="#F6E9D2" opacity=".9"/>
<circle cx="100" cy="56" r="8" fill="#F6E9D2"/></svg>"""

# ---------------------------------------------------------------- helpers


def prep_images():
    os.makedirs(IMG_DIR, exist_ok=True)
    made = []
    for inv in INVITES:
        for kind in ["hero", "m1", "m2", "m3"]:
            src = os.path.join(DL, "inv-%s-%s.png" % (inv["slug"], kind))
            dst = os.path.join(IMG_DIR, "inv-%s-%s.jpg" % (inv["slug"], kind))
            if not os.path.exists(src):
                print("MISSING", src)
                continue
            im = Image.open(src).convert("RGB")
            im = im.resize((1200, 1500), Image.LANCZOS)
            im.save(dst, "JPEG", quality=84, optimize=True, progressive=True)
            made.append(dst)
    print("images:", len(made))
    return made


def kit():
    os.makedirs(KIT, exist_ok=True)
    for f in ("inv.css", "inv.js"):
        shutil.copyfile(os.path.join("/workspace/build/invkit", f),
                        os.path.join(KIT, f))


def theme_css(t):
    return (":root{--bg:%s;--ink:%s;--accent:%s;--paper:%s;--paperink:%s;"
            "--soft:%s}" % (t["bg"], t["ink"], t["accent"], t["paper"],
                            t["paperink"], t["soft"]))


def page(inv, nxt):
    img = "/assets/img/inv-%s" % inv["slug"]
    body = "\n".join("        <p>%s</p>" % p for p in inv["msg"])
    photos = "\n".join(
        """      <figure class="memory reveal">
        <figcaption class="memory__cap">%s</figcaption>
        <div class="memory__frame" style="--tilt:%s">
          <img src="%s-%s.jpg" alt="%s" loading="lazy" width="1200" height="1500">
        </div>
      </figure>""" % (cap, ("-1.4deg" if i % 2 == 0 else "1.2deg"), img, k, cap)
        for i, (cap, k) in enumerate(inv["photos"]))
    secret = "\n".join("          <p>%s</p>" % p for p in inv["secret"])
    return """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {occasion} · دعوة</title>
<meta name="description" content="{title} — دعوة {occasion} مقفولة بكلمة سر: رسالة، صور، مزيكا ورسالة سرية.">
<meta name="theme-color" content="{bg}">
<link rel="stylesheet" href="/assets/da3wa/fonts/fonts.css">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<link rel="stylesheet" href="/invitations/_kit/inv.css">
<style>{theme}
.gate{{--hero:url('{img}-hero.jpg')}}
.card__bow{{color:{accent}}}
</style>
</head>
<body data-slug="{slug}" data-deco="{deco}" class="is-locked">

<!-- 1. GATE -->
<section class="gate" id="gate">
  <div class="gate__card">
    <div class="gate__art">{art}</div>
    <p class="kicker">{occasion} · دعوة</p>
    <h1>{title}</h1>
    <p class="gate__sub">{gate_line}</p>
    <form id="gateForm" data-pw="{pw}" autocomplete="off">
      <input id="pw" type="text" inputmode="numeric" placeholder="الباسورد" aria-label="كلمة السر" autocomplete="off" spellcheck="false">
      <button class="btn btn--solid" type="submit">افتح الدعوة</button>
    </form>
    <p class="gate__err" id="err" hidden>الباسورد غلط — جرّب تاني</p>
    <p class="gate__hint">باسورد التجربة: <b>{pw}</b></p>
  </div>
</section>

<!-- 2. INVITATION -->
<main id="invite" hidden>
  <div class="wrap">

    <section class="card reveal">
      {bow}
      <p class="kicker">{occasion}</p>
      <h1>{title}</h1>
      <p class="card__names">{names}</p>
      <p class="card__meta">{date} — {place}</p>
      <div class="card__body">
{body}
      </div>
    </section>

    <section class="music reveal">
      <h2>مزيكا الدعوة</h2>
      <button class="vinyl" id="vinyl" type="button" aria-label="تشغيل المزيكا">
        <span class="vinyl__label"><span>{label}</span></span>
      </button>
      <p class="music__hint">دوس على الأسطوانة تشغّل أو توقف</p>
      <audio id="audio" src="/assets/audio/inv-{slug}.mp3" loop preload="metadata"></audio>
    </section>

    <section class="album">
      <h2 class="reveal">صور وذكريات</h2>
{photos}
    </section>

    <section class="secret reveal">
      <h2>رسالة سرية</h2>
      <button class="gift" id="gift" type="button" aria-expanded="false">
        {gift}
        <span class="gift__hint">دوس تفتح</span>
      </button>
      <div class="letter" id="letter" hidden>
        <span class="letter__seal">♥</span>
{secret}
        <div class="letter__sign">{sign}</div>
      </div>
    </section>

    <footer class="foot">
      <a href="/invitations/">كل الدعوات</a>
      <a href="/invitations/{next}/">شوف كمان: {next_title}</a>
    </footer>
  </div>
</main>

<script src="/invitations/_kit/inv.js" defer></script>
</body>
</html>
""".format(
        title=inv["title"], occasion=inv["occasion"], slug=inv["slug"],
        deco=inv["deco"], bg=inv["theme"]["bg"], img=img,
        accent=inv["theme"]["accent"],
        theme=theme_css(inv["theme"]), art=ART[inv["art"]], pw=PASSWORD,
        gate_line=inv["gate_line"], bow=BOW, names=inv["names"],
        date=inv["date"], place=inv["place"], body=body,
        label=inv["label"], photos=photos, gift=GIFT, secret=secret,
        sign=inv["sign"], next=nxt["slug"], next_title=nxt["title"],
    )


HUB = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دعوات · دعوة مناسبات مقفولة بكلمة سر</title>
<meta name="description" content="خمس دعوات جاهزة لفرح، خطوبة، عيد ميلاد، سبوع وتخرج — كل واحدة مقفولة بكلمة سر، وبعد ما تتفتح تلاقي رسالة وصور ومزيكا ورسالة سرية.">
<link rel="stylesheet" href="/assets/da3wa/fonts/fonts.css">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>
:root{--bg:#0F1A20;--ink:#F3E9D6;--accent:#C6A46A;--soft:rgba(243,233,214,.68)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:clamp(40px,7vw,88px) clamp(16px,4vw,32px) 90px}
h1{font-family:Amiri,serif;font-weight:400;font-size:clamp(2rem,5vw,3.1rem);margin:0 0 12px;line-height:1.45}
.lede{color:var(--soft);max-width:660px;line-height:1.95;margin:0 0 14px;font-size:15.5px}
.note{display:inline-block;font-size:12.5px;color:var(--accent);border:1px solid rgba(198,164,106,.45);border-radius:999px;padding:6px 14px;margin:0 0 40px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:20px}
a.card{display:block;text-decoration:none;color:inherit;border-radius:16px;overflow:hidden;background:#152229;border:1px solid rgba(243,233,214,.1);transition:transform .35s ease,box-shadow .35s ease}
a.card:hover{transform:translateY(-4px);box-shadow:0 20px 44px rgba(0,0,0,.45)}
.card__img{position:relative;aspect-ratio:4/5;overflow:hidden}
.card__img img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
a.card:hover .card__img img{transform:scale(1.04)}
.lock{position:absolute;top:12px;inset-inline-start:12px;background:rgba(15,26,32,.82);color:#F3E9D6;font-size:11.5px;padding:5px 11px;border-radius:999px;letter-spacing:.04em}
.card__b{padding:16px 18px 20px}
.card__b h2{font-size:1.05rem;margin:0;font-weight:500;line-height:1.7}
.card__b span{display:block;font-size:12px;color:var(--accent);letter-spacing:.06em;margin-bottom:6px}
.card__b em{display:block;font-style:normal;font-size:12.5px;color:var(--soft);margin-top:6px}
</style>
</head>
<body><div class="wrap">
<p style="margin:0 0 10px;font-size:12.5px;letter-spacing:.18em;color:var(--accent)">دعوة · منصة مناسبات</p>
<h1>دعوات مقفولة بكلمة سر</h1>
<p class="lede">كل دعوة زي كارت بيتقفل بباسورد: اللي معاه الكلمة يفتحها، ويلاقي رسالة، صور وذكريات، مزيكا بتشتغل، ورسالة سرية في الآخر.</p>
<p class="note">باسورد كل الدعوات للتجربة: {pw}</p>
<div class="grid">
{cards}
</div>
</div></body></html>
"""


def hub():
    cards = "\n".join(
        """<a class="card" href="/invitations/{slug}/">
  <div class="card__img">
    <img src="/assets/img/inv-{slug}-hero.jpg" alt="{title}" loading="lazy" width="1200" height="1500">
    <span class="lock">🔒 مقفولة</span>
  </div>
  <div class="card__b">
    <span>{occasion}</span>
    <h2>{title}</h2>
    <em>{mood} · باسورد {pw}</em>
  </div>
</a>""".format(pw=PASSWORD, **inv)
        for inv in INVITES)
    return HUB.replace("{pw}", PASSWORD).replace("{cards}", cards)


def main():
    prep_images()
    kit()
    for i, inv in enumerate(INVITES):
        nxt = INVITES[(i + 1) % len(INVITES)]
        d = os.path.join(OUT, inv["slug"])
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
            f.write(page(inv, nxt))
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
        f.write(hub())
    print("built %d invitations + hub" % len(INVITES))


if __name__ == "__main__":
    main()
