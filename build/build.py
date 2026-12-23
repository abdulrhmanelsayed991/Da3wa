# -*- coding: utf-8 -*-
"""DA3WA phase 1 static builder.

Renders every page twice: Arabic (RTL) at the canonical path and English
(LTR) under /en. Output goes straight into /workspace/prod, next to the
existing invitation routes, which are never touched.
"""
import os, io, json, html, shutil, sys
sys.path.insert(0, os.path.dirname(__file__))
import data as D

PROD = '/workspace/prod'
SITE = 'https://www.congratulations.site'
ASSET = '/assets/da3wa'

# ------------------------------------------------------------------ i18n
S = {
    # nav / chrome
    'home': ('الرئيسية', 'Home'),
    'occasions': ('المناسبات', 'Explore Occasions'),
    'templates': ('الدعوات', 'Invitations'),
    'cards': ('كروت المعايدة', 'Greeting Cards'),
    'how': ('إزاي بنشتغل', 'How It Works'),
    'about': ('عننا', 'About Us'),
    'login': ('دخول', 'Log in'),
    'cta_create': ('اعمل دعوتك', 'Create an Invitation'),
    'menu': ('القائمة', 'Menu'),
    'close': ('إغلاق', 'Close'),
    'lang_other': ('English', 'العربية'),
    'skip': ('تخطَّ إلى المحتوى', 'Skip to content'),
    # brand
    'tagline': ('لكل لحظة حكاية تستحق أن تُروى.', 'Every moment deserves an invitation.'),
    'brand_desc': ('استوديو دعوات وكروت معايدة. بنصمّم، بنخصّص، وبنوصّل الدعوة لضيوفك في لينك واحد.',
                   'An invitation and greeting-card studio. We design it, personalise it, and put it in one link for your guests.'),
    # home hero
    'hero_eyebrow': ('استوديو دعوات ومناسبات', 'Invitation studio'),
    'hero_h1': ('خلّي لكل مناسبة دعوة تليق بيها.', 'Make every moment unforgettable.'),
    'hero_lede': ('دعوات وكروت معايدة بتصميم مدروس، تتخصّص على مناسبتك، وتوصل لضيوفك في ثانية على واتساب.',
                  'Beautifully designed invitations and greeting cards, personalised for your moment and sent to your guests in one link.'),
    'hero_cta1': ('استكشف القوالب', 'Explore Templates'),
    'hero_meta1': ('{n} تصميم جاهز', '{n} ready designs'),
    'hero_meta2': ('معاينة لايف قبل الطلب', 'Live preview before you order'),
    'hero_meta3': ('تخصيص على مقاس مناسبتك', 'Personalised to your occasion'),
    'hero_tag': ('مجموعة الكريسمس', 'Christmas collection'),
    'hero_tag_sub': ('٧ تصاميم · جاهزة الآن', 'Seven designs · ready now'),
    # sections
    'occ_eyebrow': ('المناسبات', 'Occasions'),
    'occ_h2': ('لكل مناسبة، اختيارها.', 'A design for every occasion.'),
    'occ_lede': ('ابدأ من المناسبة اللي في دماغك، وشوف كل التصاميم اللي تناسبها.',
                 'Start from the occasion on your mind and see every design that fits it.'),
    'see_all': ('شوف الكل', 'See all'),
    'tpl_eyebrow': ('مختارات', 'Selected'),
    'tpl_h2': ('قوالب مختارة بعناية.', 'A few we are proud of.'),
    'tpl_lede': ('كل تصميم بيتفتح بتفاعل صغير، وبعدها الأسماء والمواعيد وسجل تهاني الضيوف.',
                 'Each design opens with a small interaction, then the names, the dates and a guest wishes log.'),
    'christmas_eyebrow': ('مجموعة الموسم', 'Seasonal collection'),
    'christmas_h2': ('مجموعة الكريسمس.', 'The Christmas collection.'),
    'christmas_lede': ('خمس كروت معايدة شخصية وصفحة هدية وقالب دعوة حفلة — كلهم بنفس البنية: ظرف مشمّع يتفتح، رسالة من القلب، صور وذكريات، وكلمة «كل سنة واحنا سوا». اللي بيتغيّر هو التصميم.',
                       'Five personal greeting cards, a gift page and one party invitation — all the same structure: a wax-sealed envelope that opens, a letter from the heart, photos and memories, and one line: same again next year. What changes is the design.'),
    'spec_kind': ('النوع', 'Type'),
    'kind_card': ('كارت معايدة', 'Greeting card'),
    'kind_invite': ('دعوة حفلة', 'Party invitation'),
    'cards_more': ('باقي المناسبات (عيد ميلاد، تخرج، مولود، ذكريات) لسه بنجهزلها كروت. قول لنا المناسبة وإحنا نرشّحلك أو نعمل تصميم مخصوص.',
                   'Cards for the other occasions (birthdays, graduation, new baby, anniversaries) are still being made. Tell us the occasion and we will suggest one or design it for you.'),
    'cards_lede': ('خمس كروت معايدة شخصية جاهزة دلوقتي، وكلهم بنفس البنية: ظرف مشمّع، رسالة، صور، وسطر «كل سنة واحنا سوا».',
                   'Five personal greeting cards are ready now, all with the same structure: a wax-sealed envelope, a letter, photos, and one line — same again next year.'),
    'how_eyebrow': ('إزاي بنشتغل', 'How it works'),
    'how_h2': ('ثلاث خطوات، ودعوتك جاهزة.', 'Three steps, and your invitation is ready.'),
    'step1_t': ('اختار المناسبة', 'Choose your occasion'),
    'step1_d': ('ابدأ من المناسبة، وشوف كل التصاميم اللي تناسبها — من الفرح للكريسمس لعيد الميلاد.',
                'Start from the occasion and see every design that fits it — weddings, Christmas, birthdays.'),
    'step2_t': ('اختار التصميم', 'Pick your design'),
    'step2_d': ('افتح القالب وشوفه لايف على الموبايل والديسكتوب، واقرأ تفاصيله قبل ما تقرر.',
                'Open the template, see it live on mobile and desktop, and read the details before you decide.'),
    'step3_t': ('خصّصه أو خلّينا نعملهولك', 'Personalise it, or let us make it'),
    'step3_d': ('عدّل بياناتك بنفسك لما التخصيص الذاتي يفتح، أو ابعتلنا التفاصيل ونجهزلك معاينة كاملة.',
                'Edit it yourself once self-service opens, or send us the details and we prepare a full preview.'),
    'why_eyebrow': ('ليه دعوة', 'Why DA3WA'),
    'why_h2': ('شغل استوديو، مش قوالب جاهزة.', 'Studio work, not stock templates.'),
    'why1_t': ('تصاميم أصلية', 'Original designs'),
    'why1_d': ('كل تصميم مرسوم ومكتوب من الأول، مش قالب متكرر.', 'Every design is drawn and written from scratch.'),
    'why2_t': ('معاينة حقيقية', 'A real preview'),
    'why2_d': ('تشوف الدعوة شغالة قبل ما تطلب، على الموبايل والديسكتوب.', 'See the invitation working before you order, on mobile and desktop.'),
    'why3_t': ('عربي من الأساس', 'Arabic first'),
    'why3_d': ('RTL مظبوط من أول سطر، مش ترجمة على قالب إنجليزي.', 'Proper RTL from the first line, not a translation on top of an English layout.'),
    'why4_t': ('تخصيص كامل', 'Full personalisation'),
    'why4_d': ('الأسماء، المواعيد، المكان، الصور، وسجل التهاني — كله على مناسبتك.', 'Names, dates, place, photos and the wishes log — all yours.'),
    'why5_t': ('مشاركة تليق', 'Sharing that looks right'),
    'why5_d': ('لينك واحد، ومعاينة صح على واتساب قبل ما حد يفتح.', 'One link, with a proper WhatsApp preview before anyone opens it.'),
    'why6_t': ('تسليم في وقته', 'Delivered on time'),
    'why6_d': ('بنشتغل على ميعاد، وبنبعت المعاينة قبل النشر.', 'We work to a date, and send the preview before publishing.'),
    'cta_h2': ('لحظتك الجاية تبدأ من هنا.', 'Your next special moment starts here.'),
    'cta_lede': ('قول لنا المناسبة، وإحنا نوصلك للتصميم اللي يليق بيها.',
                 'Tell us the occasion. We will get you to the design that suits it.'),
    'cta_btn': ('استكشف كل التصاميم', 'Explore all designs'),
    # footer
    'foot_explore': ('استكشف', 'Explore'),
    'foot_platform': ('المنصة', 'Platform'),
    'foot_legal': ('قانوني', 'Legal'),
    'foot_contact': ('تواصل', 'Contact'),
    'terms': ('الشروط والأحكام', 'Terms & Conditions'),
    'privacy': ('الخصوصية', 'Privacy Policy'),
    'account': ('حسابي', 'My account'),
    'rights': ('كل الحقوق محفوظة.', 'All rights reserved.'),
    'foot_note': ('دعوة — استوديو دعوات ومناسبات.', 'DA3WA — invitation and celebration studio.'),
    # gallery
    'gal_h1': ('الدعوات', 'Invitations'),
    'gal_lede': ('{n} تصميم جاهز. فلتر بالمناسبة أو الستايل، وافتح أي قالب تشوفه لايف.',
                 '{n} ready designs. Filter by occasion or style, and open any template to see it live.'),
    'search_ph': ('دوّر باسم التصميم', 'Search designs'),
    'filter_style': ('الستايل', 'Style'),
    'filter_lang': ('اللغة', 'Language'),
    'filter_custom': ('التخصيص', 'Customisation'),
    'sort_featured': ('المختارة الأول', 'Featured first'),
    'sort_newest': ('الأحدث', 'Newest'),
    'sort_az': ('أبجديًا', 'A–Z'),
    'custom_request': ('تخصيص مُدار', 'Managed customisation'),
    'custom_self': ('تخصيص ذاتي', 'Self-service'),
    'reset': ('امسح الفلاتر', 'Clear filters'),
    'count': ('{n} تصميم', '{n} designs'),
    'empty_t': ('مفيش تصميم بالفلتر ده', 'Nothing matches that filter'),
    'empty_d': ('جرّب تشيل فلتر، أو ابعتلنا المناسبة وإحنا نرشّحلك.',
                'Try removing a filter, or tell us the occasion and we will suggest designs.'),
    # template page
    'live_preview': ('معاينة لايف', 'Live preview'),
    'desktop': ('ديسكتوب', 'Desktop'),
    'mobile': ('موبايل', 'Mobile'),
    'open_new': ('افتح في تاب جديد', 'Open in a new tab'),
    'copy_link': ('انسخ اللينك', 'Copy link'),
    'copied': ('اتنسخ', 'Copied'),
    'spec_occ': ('المناسبة', 'Occasion'),
    'spec_style': ('الستايل', 'Style'),
    'spec_lang': ('اللغة', 'Language'),
    'spec_custom': ('التخصيص', 'Customisation'),
    'spec_status': ('الحالة', 'Status'),
    'status_live': ('جاهز ومتاح', 'Ready and available'),
    'lang_ar': ('عربي', 'Arabic'),
    'lang_en': ('إنجليزي', 'English'),
    'cta_request': ('اطلب تخصيص التصميم', 'Request customisation'),
    'cta_all': ('شوف كل القوالب', 'See all templates'),
    'req_note': ('التخصيص المُدار: ابعتلنا تفاصيل مناسبتك، ونجهزلك الدعوة ببياناتك ونبعتلك معاينة كاملة قبل النشر.',
                 'Managed customisation: send us your event details and we build the invitation with them, then send you a full preview before publishing.'),
    'features': ('التفاصيل', 'What is inside'),
    'f1': ('ظرف بيتفتح بتفاعل في أول الدعوة', 'An envelope that opens with a small interaction'),
    'f2': ('أسماء العروسين أو صاحب المناسبة والمواعيد', 'Names and dates, laid out properly'),
    'f3': ('ألبوم صور يتنقل بلمسة', 'A photo album you move through with a touch'),
    'f4': ('سجل تهاني الضيوف', 'A guest wishes log'),
    'f5': ('موسيقى خلفية اختيارية', 'Optional background music'),
    'f6': ('معاينة صح على واتساب', 'A correct WhatsApp preview'),
    'more_from': ('تصاميم تانية من نفس المناسبة', 'More from this occasion'),
    # occasions page
    'occ_page_h1': ('المناسبات', 'Occasions'),
    'occ_page_lede': ('عشر مناسبات، وكل واحدة ليها تصاميمها. ابدأ من اللي في دماغك.',
                      'Ten occasions, each with its own designs. Start with the one on your mind.'),
    'subs': ('الأنواع', 'Types'),
    'templates_in': ('تصاميم {name}', '{name} designs'),
    'soon': ('قريبًا', 'Soon'),
    'soon_t': ('القسم ده لسه بيتجهز', 'This section is being prepared'),
    'soon_d': ('مفيش تصاميم منشورة هنا لحد دلوقتي. قول لنا المناسبة وإحنا نرشّحلك من الموجود أو نعمل تصميم مخصوص.',
               'No published designs here yet. Tell us the occasion and we will suggest from what exists, or design something for it.'),
    'ask_us': ('كلّمنا على المناسبة', 'Tell us about your occasion'),
    # account
    'acc_h1': ('الحساب', 'Your account'),
    'acc_d': ('الحسابات بتفتح مع نظام الطلبات — وقتها هتقدر تتابع طلبك، تشوف المعاينات، وتوصل للينك النهائي من مكان واحد.',
              'Accounts open with the request system — then you can follow your request, see previews and reach the final link in one place.'),
    'acc_now': ('لحد ساعتها، الطلبات بتيجي على الإيميل وبنرد خلال ٢٤ ساعة.',
                'Until then, requests come by email and we reply within 24 hours.'),
    # misc
    'whatsapp': ('واتساب', 'WhatsApp'),
    'email': ('الإيميل', 'Email'),
    'back_home': ('ارجع للرئيسية', 'Back to the homepage'),
    'notfound_h1': ('الصفحة مش موجودة', 'This page is not here'),
    'notfound_d': ('يمكن اللينك قديم أو مكتوب غلط. من هنا تقدر توصل لكل حاجة.',
                   'The link may be old or mistyped. Everything is reachable from here.'),
    'skip_styleguide': ('نظام التصميم', 'Design system'),
    'updated': ('آخر تحديث: ديسمبر ٢٠٢٦', 'Last updated: December 2026'),
}

def t(key, lang):
    v = S[key]
    return v[0] if lang == 'ar' else v[1]

def esc(x):
    return html.escape(x, quote=True)

def url(lang, path):
    """path always starts with /"""
    return path if lang == 'ar' else '/en' + (path if path != '/' else '/')

def other(lang):
    return 'en' if lang == 'ar' else 'ar'

# ------------------------------------------------------------------ icons
I = {
    'arrow': '<svg class="arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
    'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    'seal': '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="24" cy="24" r="21" opacity=".45"/><path d="M24 11c3.9 3.4 3.9 9 0 12.4C20.1 20 20.1 14.4 24 11Z"/><path d="M24 37c-3.9-3.4-3.9-9 0-12.4 3.9 3.4 3.9 9 0 12.4Z"/><path d="M11 24c3.4-3.9 9-3.9 12.4 0-3.4 3.9-9 3.9-12.4 0Z"/><path d="M37 24c-3.4 3.9-9 3.9-12.4 0 3.4-3.9 9-3.9 12.4 0Z"/></svg>',
    'search': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
    'info': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.4"/></svg>',
    'spark': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/></svg>',
    'pen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 013 3L8 18.5 4 20Z"/></svg>',
    'link': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 13.5a3.5 3.5 0 005 0l3-3a3.5 3.5 0 00-5-5l-1 1"/><path d="M14 10.5a3.5 3.5 0 00-5 0l-3 3a3.5 3.5 0 005 5l1-1"/></svg>',
    'clock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
    'check2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 6.5L9.5 17 4 11.5"/></svg>',
}

WHY_ICONS = ['spark', 'check2', 'pen', 'link', 'clock', 'seal']

# ------------------------------------------------------------------ chrome
def head(lang, title, desc, path, extra_head='', og_image=None, noindex=False):
    d = 'rtl' if lang == 'ar' else 'ltr'
    canon = SITE + url(lang, path)
    alt = SITE + url(other(lang), path)
    og = og_image or (ASSET + '/img/og-da3wa.jpg')
    return f'''<!doctype html>
<html lang="{lang}" dir="{d}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#172A35">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="ar" href="{SITE}{url('ar', path)}">
<link rel="alternate" hreflang="en" href="{SITE}{url('en', path)}">
<link rel="alternate" hreflang="x-default" href="{SITE}{url('ar', path)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DA3WA · دعوة">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{SITE}{og}">
<meta property="og:locale" content="{'ar_EG' if lang == 'ar' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
{'<meta name="robots" content="noindex">' if noindex else ''}
<link rel="icon" href="{ASSET}/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="{ASSET}/img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="{ASSET}/img/favicon-192.png">
<link rel="stylesheet" href="{ASSET}/css/site.css">
{extra_head}
</head>'''

def brand(lang, cls=''):
    return (f'<a class="brand {cls}" href="{url(lang, "/")}" aria-label="DA3WA">'
            f'<span class="brand-en">DA3WA</span><span class="brand-ar">دعوة</span></a>')

def header(lang, active=''):
    n = lambda k, p: f'<a href="{url(lang, p)}"' + (' aria-current="page"' if active == k else '') + f'>{t(k, lang)}</a>'
    return f'''<a class="skip" href="#main">{t('skip', lang)}</a>
<header class="site-head">
  <div class="wrap head-in">
    {brand(lang)}
    <nav class="nav" aria-label="{t('menu', lang)}">
      {n('home', '/')}
      {n('occasions', '/occasions/')}
      {n('templates', '/templates/')}
      {n('cards', '/greeting-cards/')}
      {n('how', '/how-it-works/')}
      {n('about', '/about/')}
    </nav>
    <div class="head-actions">
      <div class="lang" role="group" aria-label="Language">
        <span class="is-on">{'AR' if lang == 'ar' else 'EN'}</span>
        <a href="{url(other(lang), active_path)}" hreflang="{other(lang)}" rel="alternate">{'EN' if lang == 'ar' else 'AR'}</a>
      </div>
      <a class="btn btn--ghost btn--sm" href="{url(lang, '/account/')}">{t('login', lang)}</a>
      <a class="btn btn--gold btn--sm btn--nav" href="{url(lang, '/templates/')}">{t('cta_create', lang)}</a>
      <button class="burger" type="button" aria-label="{t('menu', lang)}"><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" role="dialog" aria-modal="true">
  <div class="drawer-top">
    {brand(lang)}
    <button class="burger" type="button" data-close aria-label="{t('close', lang)}"><span></span></button>
  </div>
  <nav>
    <a href="{url(lang, '/')}">{t('home', lang)}</a>
    <a href="{url(lang, '/occasions/')}">{t('occasions', lang)}</a>
    <a href="{url(lang, '/templates/')}">{t('templates', lang)}</a>
    <a href="{url(lang, '/greeting-cards/')}">{t('cards', lang)}</a>
    <a href="{url(lang, '/how-it-works/')}">{t('how', lang)}</a>
    <a href="{url(lang, '/about/')}">{t('about', lang)}</a>
  </nav>
  <div class="drawer-foot">
    <a class="btn btn--gold btn--block" href="{url(lang, '/templates/')}">{t('cta_create', lang)}</a>
    <a class="btn btn--ghost btn--block" href="{url(lang, '/account/')}">{t('login', lang)}</a>
    <a class="btn btn--ghost btn--block" href="{url(other(lang), active_path)}" hreflang="{other(lang)}">{t('lang_other', lang)}</a>
  </div>
</div>'''

def footer(lang):
    occ_links = ''.join(f'<a href="{url(lang, "/occasions/" + o["slug"] + "/")}">{esc(o[lang])}</a>'
                        for o in D.OCCASIONS[:5])
    return f'''<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        {brand(lang)}
        <p>{t('brand_desc', lang)}</p>
        <p style="margin-top:10px;color:var(--gold-soft);font-family:var(--display-ar)">{t('tagline', lang)}</p>
      </div>
      <div class="foot-col">
        <h4>{t('foot_explore', lang)}</h4>
        <a href="{url(lang, '/occasions/')}">{t('occasions', lang)}</a>
        {occ_links}
        <a href="{url(lang, '/templates/')}">{t('templates', lang)}</a>
      </div>
      <div class="foot-col">
        <h4>{t('foot_platform', lang)}</h4>
        <a href="{url(lang, '/how-it-works/')}">{t('how', lang)}</a>
        <a href="{url(lang, '/about/')}">{t('about', lang)}</a>
        <a href="{url(lang, '/greeting-cards/')}">{t('cards', lang)}</a>
        <a href="{url(lang, '/account/')}">{t('account', lang)}</a>
      </div>
      <div class="foot-col">
        <h4>{t('foot_contact', lang)}</h4>
        <a href="mailto:info@congratulations.site">info@congratulations.site</a>
        <h4 style="margin-top:18px">{t('foot_legal', lang)}</h4>
        <a href="{url(lang, '/terms/')}">{t('terms', lang)}</a>
        <a href="{url(lang, '/privacy/')}">{t('privacy', lang)}</a>
      </div>
    </div>
    <div class="foot-base">
      <span>© 2026 DA3WA · دعوة — {t('rights', lang)}</span>
      <span>{t('foot_note', lang)}</span>
    </div>
  </div>
</footer>
<div class="toast" aria-live="polite"><div class="toast__in">{I['check2']}<span data-toast-msg></span></div></div>
<script src="{ASSET}/js/site.js" defer></script>'''

def page(lang, path, title, desc, body, active='', extra_head='', noindex=False, og_image=None):
    global active_path
    active_path = path
    doc = head(lang, title, desc, path, extra_head, og_image, noindex)
    return doc + '\n<body>\n' + header(lang, active) + '\n<main id="main">\n' + body + '\n</main>\n' + footer(lang) + '\n</body>\n</html>\n'

def write(lang, path, doc):
    p = path if lang == 'ar' else '/en' + path
    if p.endswith('/'):
        p += 'index.html'
    full = os.path.join(PROD, p.lstrip('/'))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    io.open(full, 'w', encoding='utf-8').write(doc)

# ------------------------------------------------------------------ pieces
def tcard(lang, tp, badge=None):
    occ = next(o for o in D.OCCASIONS if o['slug'] == tp['occasion'])
    style = next(s for s in D.STYLES if s[0] == tp['style'])
    langs = ' · '.join(t('lang_ar' if l == 'ar' else 'lang_en', lang) for l in tp['langs'])
    return f'''<a class="tcard" href="{url(lang, '/template/' + tp['slug'] + '/')}" data-tpl
   data-name="{esc(tp[lang])}" data-desc="{esc(tp['desc_' + lang])}" data-style="{tp['style']}"
   data-langs="{','.join(tp['langs'])}" data-custom="{tp['custom']}"
   data-featured="{'1' if tp['featured'] else '0'}" data-order="{tp['n'] or 100}">
  <div class="tcard__media">
    <img src="{tp['thumb']}" alt="{esc(tp[lang])}" loading="lazy" decoding="async" width="760" height="950">
    {f'<span class="tcard__badge">{badge}</span>' if badge else ''}
    <span class="tcard__go">{I['arrow']}</span>
  </div>
  <div class="tcard__body">
    <h3>{esc(tp[lang])}</h3>
    <div class="tcard__meta">
      <span>{esc(occ[lang])}</span><i></i><span>{esc(style[1] if lang == 'ar' else style[2])}</span><i></i><span>{langs}</span>
    </div>
  </div>
</a>'''

def occ_card(lang, o, wide=False):
    c = D.count(o['slug'])
    badge = (f'<span class="occ-count">{c} ' + ('تصميم' if lang == 'ar' else ('design' if c == 1 else 'designs')) + '</span>') if c else f'<span class="occ-count occ-count--soon">{t("soon", lang)}</span>'
    return f'''<a class="occ{' occ--wide' if wide else ''}" href="{url(lang, '/occasions/' + o['slug'] + '/')}">
  <img src="{o['cover']}" alt="{esc(o[lang])}" loading="lazy" decoding="async" width="900" height="1125">
  {badge}
  <div class="occ-body">
    <h3>{esc(o[lang])}</h3>
    <p>{esc(o['short_' + lang])}</p>
  </div>
</a>'''

def empty_state(lang, title, desc, cta_label, cta_href):
    return f'''<div class="empty">
  <div class="empty__seal">{I['seal']}</div>
  <h3>{esc(title)}</h3>
  <p>{esc(desc)}</p>
  <a class="btn btn--ghost btn--sm" href="{cta_href}">{esc(cta_label)}</a>
</div>'''

MAIL = 'mailto:info@congratulations.site?subject='

def mailto(lang, subject_ar, subject_en):
    from urllib.parse import quote
    subj = subject_ar if lang == 'ar' else subject_en
    return MAIL + quote(subj)
