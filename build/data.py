# -*- coding: utf-8 -*-
"""DA3WA content model. Phase 1: static data file standing in for the
occasions / templates tables that arrive with the backend in phase 2.
Every template below is a real, live DA3WA design."""

BASE = ""  # paths are absolute on the domain

# ---------------------------------------------------------------- occasions
OCCASIONS = [
    dict(slug="weddings", family="love",
         ar="الزفاف", en="Weddings",
         short_ar="دعوة الفرح، الحنة، عقد القران.", short_en="The wedding day, henna night, the contract.",
         desc_ar="من أول ظرف مقفول بختم شمع لحد ليلة فانوس وكأنها بتولّع في إيد ضيفك. كل تصميم بيتفتح بتفاعل، وبعدين الأسماء والمواعيد وسجل تهاني الضيوف.",
         desc_en="From a wax-sealed envelope to a lantern night that lights up in your guest's hand. Each design opens with a small interaction, then your names, the dates and a guest wishes log.",
         cover="/assets/da3wa/img/cov-weddings.jpg",
         subs=[("wedding-invitations", "دعوات الزفاف", "Wedding invitations"),
               ("henna", "ليلة الحنة", "Henna night"),
               ("marriage-contract", "عقد القران", "Marriage contract"),
               ("engagement", "الخطوبة", "Engagement"),
               ("bridal-shower", "حفلة العروسة", "Bridal shower"),
               ("anniversary", "الذكرى السنوية", "Anniversary")]),
    dict(slug="engagements", family="love",
         ar="الخطوبة", en="Engagements",
         short_ar="لحظة السؤال، والقبول، والحلقة.", short_en="The question, the yes, the ring.",
         desc_ar="دعوة هادية بلمسة ذهب، بتقدّم الخبر قبل أي تفاصيل. جاهزة لاستقبال تصميمك الأول قريب.",
         desc_en="A quiet invitation with a touch of gold that announces the news before anything else. Ready for the first designs soon.",
         cover="/assets/da3wa/img/cov-engagements.jpg",
         subs=[("engagement-invitations", "دعوات الخطوبة", "Engagement invitations"),
               ("ring-ceremony", "حفل الشبكة", "Ring ceremony")]),
    dict(slug="christmas", family="season",
         ar="الكريسمس", en="Christmas",
         short_ar="عشاء، شموع، هدايا، وتهاني.", short_en="Dinner, candles, gifts, wishes.",
         desc_ar="مجموعة الميلاد الأولى: ست تصاميم بنفس البنية والترتيب — ظرف يتفتح، أسماء وموعد، ألبوم صور، وسجل تهاني. اللي بيتغيّر هو الإحساس.",
         desc_en="The first Christmas collection: six designs with the same structure — an envelope that opens, names and a date, a photo album, a wishes log. What changes is the feeling.",
         cover="/assets/da3wa/img/cov-christmas.jpg",
         subs=[("christmas-invitations", "دعوات الكريسمس", "Christmas invitations"),
               ("christmas-dinner", "عشاء الميلاد", "Christmas dinner"),
               ("christmas-party", "حفلة الميلاد", "Christmas party"),
               ("secret-santa", "سيكرت سانتا", "Secret Santa")]),
    dict(slug="new-year", family="season",
         ar="رأس السنة", en="New Year",
         short_ar="ليلة واحدة، بداية سنة.", short_en="One night, a new year.",
         desc_ar="دعوة ليلة رأس السنة بإحساس المدينة: كحلي، ذهب، وساعة قرب نص الليل. التصميم الأول في الطريق.",
         desc_en="A New Year's Eve invitation with a city feel: midnight blue, gold, and a clock near twelve. The first design is on its way.",
         cover="/assets/da3wa/img/cov-newyear.jpg",
         subs=[("new-year-invitations", "دعوات رأس السنة", "New Year invitations"),
               ("new-year-cards", "كروت رأس السنة", "New Year cards")]),
    dict(slug="birthdays", family="family",
         ar="أعياد الميلاد", en="Birthdays",
         short_ar="كيكة، شمع، وناس بتحبك.", short_en="Cake, candles, people who love you.",
         desc_ar="من عيد ميلاد طفل صغير لعشاء كبير. التصاميم بتوصل قريب، والقسم جاهز يستقبلها.",
         desc_en="From a small kid's birthday to a grown-up dinner. Designs arrive soon; the section is ready for them.",
         cover="/assets/da3wa/img/cov-birthday.jpg",
         subs=[("kids-birthday", "عيد ميلاد أطفال", "Kids birthday"),
               ("adult-birthday", "عيد ميلاد كبار", "Adult birthday"),
               ("birthday-party", "حفلة عيد ميلاد", "Birthday party"),
               ("birthday-cards", "كروت عيد ميلاد", "Birthday cards")]),
    dict(slug="graduation", family="family",
         ar="التخرج", en="Graduation",
         short_ar="سنين تعب، ولحظة واحدة.", short_en="Years of work, one moment.",
         desc_ar="دعوة تخرج تحتفل باللي خلص فعلاً. تصميمات القسم بتتجهز.",
         desc_en="A graduation invitation that celebrates what was actually finished. Designs are being prepared.",
         cover="/assets/da3wa/img/cov-graduation.jpg",
         subs=[("graduation-invitations", "دعوات التخرج", "Graduation invitations"),
               ("graduation-party", "حفلة التخرج", "Graduation party")]),
    dict(slug="baby-shower", family="family",
         ar="استقبال مولود", en="Baby shower",
         short_ar="قبل ما نوصل، بنحتفل.", short_en="Before the arrival, we celebrate.",
         desc_ar="دعوة ناعمة لاستقبال المولود أو الكشف عن النوع. التصميمات في الطريق.",
         desc_en="A soft invitation for a baby shower or a gender reveal. Designs on their way.",
         cover="/assets/da3wa/img/cov-babyshower.jpg",
         subs=[("baby-shower-invitations", "دعوات استقبال مولود", "Baby shower invitations"),
               ("gender-reveal", "الكشف عن النوع", "Gender reveal"),
               ("welcome-baby", "أهلاً بالمولود", "Welcome baby")]),
    dict(slug="anniversaries", family="love",
         ar="الذكريات", en="Anniversaries",
         short_ar="كل سنة وانتوا مع بعض.", short_en="Another year, still together.",
         desc_ar="دعوة صغيرة لسنة عدّت، أو لعشاء في نفس المكان. التصميمات بتتجهز.",
         desc_en="A small invitation for a year that passed, or dinner in the same place. Designs are being prepared.",
         cover="/assets/da3wa/img/cov-anniversary.jpg",
         subs=[("anniversary-invitations", "دعوات الذكرى", "Anniversary invitations")]),
    dict(slug="special", family="family",
         ar="مناسبات خاصة", en="Special celebrations",
         short_ar="أي حاجة تستحق تجمع الناس.", short_en="Anything worth gathering people for.",
         desc_ar="عزومات، بيت جديد، نجاح، أو مناسبة مالهاش اسم جاهز. قول لنا الفكرة وإحنا نعملها.",
         desc_en="Dinners, a new home, a success, or an occasion with no ready name. Tell us the idea and we make it.",
         cover="/assets/da3wa/img/cov-special.jpg",
         subs=[("family-gatherings", "لمة العيلة", "Family gatherings"),
               ("housewarming", "بيت جديد", "Housewarming"),
               ("congratulations", "تهاني", "Congratulations")]),
    dict(slug="greeting-cards", family="cards",
         ar="كروت المعايدة", en="Greeting cards",
         short_ar="كلمة صغيرة توصل بدل رسالة طويلة.", short_en="A small note instead of a long message.",
         desc_ar="كروت مكتوبة باسم صاحبها: شكر، تهنئة، سلام، ونوعية كويسة من الكلام. المجموعة بتتجهز.",
         desc_en="Cards written in your name: thanks, congratulations, get well, good luck. The collection is being prepared.",
         cover="/assets/da3wa/img/cov-greetingcards.jpg",
         subs=[("thank-you", "شكر", "Thank you"),
               ("congratulations-cards", "تهنئة", "Congratulations"),
               ("best-wishes", "أطيب التمنيات", "Best wishes"),
               ("get-well", "سلامتك", "Get well soon")]),
]

# ---------------------------------------------------------------- styles
STYLES = [
    ("minimal", "بسيط", "Minimal"),
    ("luxury", "فاخر", "Luxury"),
    ("modern", "عصري", "Modern"),
    ("classic", "كلاسيكي", "Classic"),
    ("floral", "زهري", "Floral"),
    ("romantic", "رومانسي", "Romantic"),
    ("artistic", "فني", "Artistic"),
    ("festive", "احتفالي", "Festive"),
    ("playful", "مرح", "Playful"),
]

# ---------------------------------------------------------------- templates
# slug, ar, en, occasion, style, preview path, thumb, desc_ar, desc_en, featured
_W = [
    ("d9vcwtz4ss0k", "ظرف الدعوة الأزرق", "The Blue Envelope", "classic",
     "دعوة في ظرف أزرق بختم، بتتفتح على الأسماء والمواعيد.",
     "An invitation inside a sealed blue envelope that opens onto the names and dates."),
    ("ypvv2po8wcgr", "زجاج بنفسجي", "Violet Glass", "artistic",
     "زجاج ملوّن بنفسجي، والنور بيدخل من بين السطور.",
     "Violet stained glass with light falling between the lines."),
    ("4ttwou3ax9ws", "قوس الورد", "Rose Arch", "floral",
     "قوس ورد كبير على الأسماء، وأوراق بتتحرك مع التمرير.",
     "A wide rose arch over the names, with leaves that move as you scroll."),
    ("21vg49mup7ku", "قلب الروز جولد", "Rose Gold Heart", "romantic",
     "قلب روز جولد في النص، ونبض خفيف أول ما الدعوة تفتح.",
     "A rose-gold heart at the centre, with a quiet pulse as the invitation opens."),
    ("dt9lwjuxsnqo", "الأخضر والذهب", "Green & Gold", "luxury",
     "أخضر غامق وذهبي، زخرفة محفورة، وزرار «فتح» بينفجر ورق.",
     "Deep green and gold, engraved ornament, and an open button that bursts into paper."),
    ("j7otl4p993x4", "طيني دافئ", "Warm Terracotta", "romantic",
     "طيني ولبني فاتح، وقوس كبير على الأسماء وشريط أسماء متحرك.",
     "Terracotta and cream, a large arch over the names and a moving names band."),
    ("9cvl92tarttw", "ليلة الفانوس", "Lantern Night", "festive",
     "سما ليل ونجوم وفانوس مطفّي؛ تلمسه يولّع والأسماء تطلع دهبي.",
     "Night sky, stars and a lantern at rest; touch it and the names glow gold."),
    ("w8zb2iaxvumv", "فانوس بنفسجي", "Violet Lantern", "festive",
     "سما بنفسجية وهلال، وفانوس بيطير لفوق والمدينة بتولّع تحت.",
     "A violet sky and crescent, a lantern rising while the city lights up below."),
    ("elsjy1hko0h0", "خطاب الفرح", "The Wedding Letter", "classic",
     "ظرف مقفول بختم شمع، وخطاب بيطلع، وطوابع بريد على كل حاجة.",
     "A wax-sealed envelope, a letter that slides out, and postage stamps throughout."),
    ("dstobymlktwk", "نجمة الفسيفساء", "Mosaic Star", "artistic",
     "أربع بلاطات متلخبطة؛ لفّهم بإيدك لحد ما النجمة تكتمل.",
     "Four shuffled tiles; turn them with your hand until the star completes."),
    ("bsz0g3vz66kl", "حديقة الفرح", "Garden of Joy", "floral",
     "بذرة في تربة، وكل لمسة مية والنبتة بتكبر لحد ما وردة تتفتح.",
     "A seed in soil; every touch is water until a rose opens."),
    ("jxzjqoa3w4zo", "الباب الأزرق", "The Blue Door", "minimal",
     "باب أزرق بسيط بيتفتح على الدعوة، وبعده كله هادي.",
     "A plain blue door that opens onto the invitation, calm from there on."),
    ("q88u6pb75693", "تذكرة الفرح", "The Wedding Ticket", "playful",
     "الدعوة في شكل تذكرة سفر، بأسماء الرحلة والموعد.",
     "The invitation as a travel ticket, with the journey, the names and the date."),
    ("vr82v47gjkj5", "رحلة الفرح", "The Journey", "modern",
     "خط سير من أول يوم لحد الفرح، بيتحرك مع التمرير.",
     "A route from the first day to the wedding, moving as you scroll."),
    ("vwae25wtmd1o", "ليلة النيل", "Nile Night", "classic",
     "ليل على النيل، ونور على المية، وأسماء بتلمع في النص.",
     "Night on the Nile, light on the water, names shining at the centre."),
    ("kmcollvj9whk", "ورد أبيض على أخضر", "White Roses on Green", "floral",
     "أبيض على أخضر غامق، وورد مرسوم باليد حوالين الأسماء.",
     "White on deep green, hand-drawn roses around the names."),
    ("pm0sow0nnss9", "عنّابي بسيط", "Simple Burgundy", "minimal",
     "عنّابي غامق وخط رفيع؛ كل حاجة في مكانها.",
     "Deep burgundy and a thin line; everything exactly where it belongs."),
    ("iygrt4303d4s", "سانتوريني أزرق", "Santorini Blue", "modern",
     "أزرق وأبيض، وقباب، وإحساس بحر.",
     "Blue and white, domes, and a sea feeling."),
    ("8a9yens0umiy", "ذهبي دافئ", "Warm Gold", "luxury",
     "ذهبي على عاجي، ونقشة خفيفة على الأطراف.",
     "Gold on ivory with a light pattern along the edges."),
    ("0kpqajr3ypfy", "وردي ناعم", "Soft Pink", "romantic",
     "وردي هادي وبودرة، وخط مكتوب بإيد.",
     "Quiet pink and powder, with handwriting in the margins."),
    ("n8r3ydz3ycq0", "أخضر هادي", "Quiet Green", "minimal",
     "أخضر فاتح وسطور مرتبة، من غير أي زحمة.",
     "Pale green and tidy lines, with nothing crowding it."),
    ("dz6tgvcww875", "دايرة زرقا", "Blue Circle", "modern",
     "دايرة زرقا كبيرة هي الإطار، والأسماء جواها.",
     "One large blue circle as the frame, the names inside it."),
    ("ln6hrota8ejl", "قوس بنفسجي", "Violet Arch", "artistic",
     "قوس بنفسجي طويل، وخطوط هندسية ورا الأسماء.",
     "A tall violet arch with geometric lines behind the names."),
    ("iceulgmyh2b6", "لافندر", "Lavender", "floral",
     "لافندر وفروع صغيرة، وإحساس حديقة في الصيف.",
     "Lavender and small sprigs, like a garden in summer."),
    ("8en78uxlwzny", "كحلي كريمي", "Navy & Cream", "luxury",
     "كحلي غامق وكريمي، وحروف دهبية رفيعة.",
     "Deep navy and cream with thin gold lettering."),
    ("e0om2pmnyc9j", "كراميل دايري", "Caramel Round", "playful",
     "كراميل دافئ وشكل دايرة، وحركة خفيفة على الأسماء.",
     "Warm caramel in a round layout, with a light motion on the names."),
    ("y4zx7hrlp9es", "ياسمين أخضر", "Green Jasmine", "floral",
     "ياسمين أبيض على أخضر، وريحة حديقة.",
     "White jasmine on green, a garden in the air."),
    ("q9acv59yzrx3", "فانوس بورجندي", "Burgundy Lantern", "festive",
     "بورجندي غامق وفانوس، ونور دافي في النص.",
     "Deep burgundy, a lantern, and a warm light at the centre."),
    ("w9y9wseov58n", "وردة القصر", "Palace Rose", "luxury",
     "وردة كبيرة وحواف دهبية، وإحساس قصر قديم.",
     "A large rose, gilded edges, and the feel of an old palace."),
    ("eihyq83d9se1", "حديقة زجاجية", "Glass Garden", "artistic",
     "أوراق تحت الزجاج، وخطوط شفافة حوالين الأسماء.",
     "Leaves under glass, translucent lines around the names."),
]

TEMPLATES = []
for i, (slug, ar, en, style, da, de) in enumerate(_W, start=1):
    TEMPLATES.append(dict(
        slug="amany-%d" % i, n=i, ar=ar, en=en, occasion="weddings", style=style,
        preview="/amany%d/" % i, thumb="/assets/da3wa/img/t-%d.jpg" % i,
        desc_ar=da, desc_en=de, langs=["ar"], featured=(i in (5, 7, 9, 25)),
        custom="request", kind="invite",
    ))

_X = [
    ("christmas-eve", "ليلة الميلاد", "Christmas Eve", "classic", "invite",
     "قالب دعوة حفلة: ظرف مشمّع، برنامج الليلة، وألبوم صور.",
     "A party invitation: wax-sealed envelope, the night's programme, and a photo album.",
     "/christmas/laylat/", "/assets/da3wa/img/x-christmas-eve.jpg", True),
    ("gift-box", "هدية", "A Gift for You", "festive", "card",
     "صندوق هدية يتفتح، شجرة بصور الشهور الاثني عشر، أغنيتكما، ورسالة رأس السنة.",
     "A gift box that opens, a tree of the twelve months, your song, and a new-year letter.",
     "/christmas/gift/", "/assets/da3wa/img/x-gift.jpg", True),
    ("northern-night", "ليل الشمال", "Northern Night", "modern", "card",
     "كحلي ليلي وفضة — رسالة وصور من قلبك لقلبه.",
     "Night navy and silver — a letter and photos from your heart to theirs.",
     "/christmas/layl-shamal/", "/assets/da3wa/img/x-northern-night.jpg", True),
    ("ink-and-gold", "حبر وذهب", "Ink & Gold", "luxury", "card",
     "ورق عاجي وخط عربي ذهبي — كارت معايدة شخصي.",
     "Ivory paper and a gold Arabic line — a personal greeting card.",
     "/christmas/hebr-dahab/", "/assets/da3wa/img/x-ink-and-gold.jpg", False),
    ("paper-and-snow", "ورق وثلج", "Paper & Snow", "playful", "card",
     "أبيض ناصع وصنوبر وتوت — كارت نهاري دافي.",
     "Bright white, pine and berries — a warm daylight card.",
     "/christmas/waraq-talj/", "/assets/da3wa/img/x-paper-and-snow.jpg", True),
    ("warm-candles", "شموع دافئة", "Warm Candles", "romantic", "card",
     "طين ونحاس وكريم — إحساس بيت دافي ورسالة طويلة.",
     "Clay, copper and cream — a warm home feeling and a longer letter.",
     "/christmas/shumu-dafya/", "/assets/da3wa/img/x-warm-candles.jpg", True),
    ("stained-glass", "زجاج ملوّن", "Stained Glass", "artistic", "card",
     "زمرد وياقوت وذهب — كارت داكن فخم.",
     "Emerald, ruby and gold — a dark, luxurious card.",
     "/christmas/zujaj-mulawwan/", "/assets/da3wa/img/x-stained-glass.jpg", False),
]
for slug, ar, en, style, kind, da, de, prev, thumb, feat in _X:
    TEMPLATES.append(dict(slug=slug, n=0, ar=ar, en=en, occasion="christmas", style=style,
                          kind=kind, preview=prev, thumb=thumb, desc_ar=da, desc_en=de,
                          langs=["ar"], featured=feat, custom="request"))

BY_SLUG = {t["slug"]: t for t in TEMPLATES}

def count(occ):
    return sum(1 for t in TEMPLATES if t["occasion"] == occ)

# ---- live catalog (Supabase) overrides the hand-written defaults ----
STRINGS = {}
try:
    import catalog as _catalog
    _cat, _cat_src = _catalog.load()
except Exception as _e:  # pragma: no cover
    _cat, _cat_src = None, 'none'
if _cat:
    _static = {o['slug']: o for o in OCCASIONS}
    _order = [o['slug'] for o in _cat['occasions']]
    _merged = []
    for o in _cat['occasions']:
        base = _static.get(o['slug'])
        if base:
            for k, v in o.items():
                if v not in (None, '', [], 0) or k in ('sort',):
                    base[k] = v
            _merged.append(base)
        else:
            o.setdefault('family', '')
            o.setdefault('subs', [])
            _merged.append(o)
    for slug, o in _static.items():
        if slug not in _order:
            _merged.append(o)
    OCCASIONS = _merged
    if _cat.get('templates'):
        TEMPLATES = _cat['templates']
    STRINGS = _cat.get('strings') or {}
    print('catalog: %s — %d occasions, %d templates' % (_cat_src, len(OCCASIONS), len(TEMPLATES)))

BY_SLUG = {t['slug']: t for t in TEMPLATES}
