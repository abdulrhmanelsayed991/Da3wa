# -*- coding: utf-8 -*-
import os, io, sys
sys.path.insert(0, os.path.dirname(__file__))
import data as D
from build import (S, t, esc, url, other, header, footer, page, write, tcard, occ_card,
                   empty_state, mailto, brand, I, ASSET, SITE, PROD)

LANGS = ('ar', 'en')

def home_body(lang):
    feat = [tp for tp in D.TEMPLATES if tp['featured']][:6]
    chris = [tp for tp in D.TEMPLATES if tp['occasion'] == 'christmas']
    n = len(D.TEMPLATES)
    hero_cards = ('t-25.jpg', 'x-northern-night.jpg', 't-9.jpg')
    why = [(t('why%d_t' % i, lang), t('why%d_d' % i, lang), I[ic]) for i, ic in
           zip(range(1, 7), ['spark', 'check2', 'pen', 'link', 'clock', 'seal'])]
    return f'''
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <span class="eyebrow" data-reveal>{t('hero_eyebrow', lang)}</span>
      <h1 class="h1" data-reveal style="--d:40ms">{t('hero_h1', lang)}</h1>
      <p class="lede" data-reveal style="--d:80ms">{t('hero_lede', lang)}</p>
      <div class="hero-cta" data-reveal style="--d:120ms">
        <a class="btn btn--gold" href="{url(lang, '/templates/')}">{t('hero_cta1', lang)} {I['arrow']}</a>
        <a class="btn btn--ghost" href="{url(lang, '/how-it-works/')}">{t('how', lang)}</a>
      </div>
      <div class="hero-meta" data-reveal style="--d:160ms">
        <span><i></i>{t('hero_meta1', lang).replace('{n}', str(n))}</span>
        <span><i></i>{t('hero_meta2', lang)}</span>
        <span><i></i>{t('hero_meta3', lang)}</span>
      </div>
    </div>
    <div class="hero-art" data-reveal style="--d:100ms">
      <div class="frame" aria-hidden="true"></div>
      <div class="hero-card hero-card--a"><img src="{ASSET}/img/{hero_cards[0]}" alt="" width="760" height="950"></div>
      <div class="hero-card hero-card--b"><img src="{ASSET}/img/{hero_cards[1]}" alt="" width="760" height="950"></div>
      <div class="hero-card hero-card--c"><img src="{ASSET}/img/{hero_cards[2]}" alt="" width="760" height="950"></div>
      <a class="hero-tag" href="{url(lang, '/collections/christmas/')}">
        <b>{t('hero_tag', lang)}</b>{t('hero_tag_sub', lang)}
      </a>
    </div>
  </div>
</section>

<section class="section" id="occasions">
  <div class="wrap">
    <div class="sec-head">
      <div class="sec-head__t">
        <span class="eyebrow">{t('occ_eyebrow', lang)}</span>
        <h2 class="h2">{t('occ_h2', lang)}</h2>
        <p class="lede">{t('occ_lede', lang)}</p>
      </div>
      <a class="link-arrow" href="{url(lang, '/occasions/')}">{t('see_all', lang)} {I['arrow']}</a>
    </div>
    <div class="occ-grid">
      {occ_card(lang, D.OCCASIONS[0], wide=True)}
      {occ_card(lang, D.OCCASIONS[2], wide=True)}
      {''.join(occ_card(lang, o) for o in D.OCCASIONS[1:2] + D.OCCASIONS[3:])}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="sec-head">
      <div class="sec-head__t">
        <span class="eyebrow">{t('tpl_eyebrow', lang)}</span>
        <h2 class="h2">{t('tpl_h2', lang)}</h2>
        <p class="lede">{t('tpl_lede', lang)}</p>
      </div>
      <a class="link-arrow" href="{url(lang, '/templates/')}">{t('see_all', lang)} {I['arrow']}</a>
    </div>
    <div class="tgrid tgrid--3">
      {''.join(tcard(lang, tp) for tp in feat)}
    </div>
  </div>
</section>

<section class="band band__grain section">
  <div class="wrap" style="position:relative;z-index:1">
    <div class="sec-head">
      <div class="sec-head__t">
        <span class="eyebrow">{t('christmas_eyebrow', lang)}</span>
        <h2 class="h2">{t('christmas_h2', lang)}</h2>
        <p class="lede">{t('christmas_lede', lang)}</p>
      </div>
      <a class="btn btn--light btn--sm" href="{url(lang, '/collections/christmas/')}">{t('see_all', lang)}</a>
    </div>
    <div class="tgrid tgrid--4">
      {''.join(tcard(lang, tp) for tp in chris[:4])}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      <div class="sec-head__t">
        <span class="eyebrow">{t('how_eyebrow', lang)}</span>
        <h2 class="h2">{t('how_h2', lang)}</h2>
      </div>
    </div>
    <div class="steps">
      {''.join(f'<div class="step" data-reveal><div class="step__n">0{i}</div><h3>{t("step%d_t" % i, lang)}</h3><p>{t("step%d_d" % i, lang)}</p></div>' for i in (1, 2, 3))}
    </div>
  </div>
</section>

<section class="section" style="background:var(--ivory-2);border-block:1px solid var(--line-soft)">
  <div class="wrap">
    <div class="sec-head">
      <div class="sec-head__t">
        <span class="eyebrow">{t('why_eyebrow', lang)}</span>
        <h2 class="h2">{t('why_h2', lang)}</h2>
      </div>
    </div>
    <div class="why">
      {''.join(f'<div class="why__i"><div class="why__g">{ic}</div><h3>{h}</h3><p>{d}</p></div>' for h, d, ic in why)}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap cta">
    <span class="eyebrow">{t('foot_note', lang)}</span>
    <h2 class="h1">{t('cta_h2', lang)}</h2>
    <p class="lede" style="text-align:center">{t('cta_lede', lang)}</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">
      <a class="btn btn--gold" href="{url(lang, '/templates/')}">{t('cta_btn', lang)} {I['arrow']}</a>
      <a class="btn btn--ghost" href="{mailto(lang, 'استفسار عن دعوة', 'Invitation enquiry')}">{t('email', lang)}</a>
    </div>
  </div>
</section>
'''

def occasions_body(lang):
    cards = ''.join(occ_card(lang, o, wide=(o['slug'] in ('weddings', 'christmas'))) for o in D.OCCASIONS)
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('occasions', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3.2rem)">{t('occ_page_h1', lang)}</h1>
    <p class="lede">{t('occ_page_lede', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <div class="occ-grid">{cards}</div>
  </div>
</section>
'''

def occasion_body(lang, o):
    tps = [tp for tp in D.TEMPLATES if tp['occasion'] == o['slug']]
    subs = ''.join(f'<span class="chip">{esc(s[1] if lang == "ar" else s[2])}</span>' for s in o['subs'])
    if tps:
        grid = f'<div class="tgrid tgrid--4">{"".join(tcard(lang, tp) for tp in tps)}</div>'
    else:
        grid = empty_state(lang, t('soon_t', lang), t('soon_d', lang), t('ask_us', lang),
                           mailto(lang, 'استفسار عن ' + o['ar'], 'Enquiry about ' + o['en']))
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><a href="{url(lang, '/occasions/')}">{t('occasions', lang)}</a><span>/</span><span>{esc(o[lang])}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3.2rem)">{esc(o[lang])}</h1>
    <p class="lede">{esc(o['desc_' + lang])}</p>
    <div class="chips" style="margin-top:6px">{subs}</div>
    <p class="small">{t('templates_in', lang).replace('{name}', esc(o[lang]))} · {len(tps)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">{grid}</div>
</section>
'''

def gallery_body(lang):
    n = len(D.TEMPLATES)
    occs = ''.join(f'<span class="chip" data-filter="occ" data-value="{o["slug"]}">{esc(o[lang])}</span>'
                   for o in D.OCCASIONS if D.count(o['slug']))
    styles = ''.join(f'<span class="chip" data-filter="style" data-value="{s[0]}">{esc(s[1] if lang == "ar" else s[2])}</span>' for s in D.STYLES)
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('templates', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3.2rem)">{t('gal_h1', lang)}</h1>
    <p class="lede">{t('gal_lede', lang).replace('{n}', str(n))}</p>
    <div class="chips" style="margin-top:8px">{occs}</div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap gal">
    <aside class="filters" aria-label="{t('filter_style', lang)}">
      <div class="fgroup">
        <h4>{t('filter_style', lang)}</h4>
        <div class="chips" style="margin:0">{styles}</div>
      </div>
      <div class="fgroup">
        <h4>{t('filter_lang', lang)}</h4>
        <div class="chips" style="margin:0">
          <span class="chip" data-filter="lang" data-value="ar">{t('lang_ar', lang)}</span>
          <span class="chip" data-filter="lang" data-value="en">{t('lang_en', lang)}</span>
        </div>
      </div>
      <div class="fgroup">
        <h4>{t('filter_custom', lang)}</h4>
        <div class="chips" style="margin:0">
          <span class="chip is-on" data-filter="custom" data-value="request">{t('custom_request', lang)}</span>
        </div>
      </div>
      <button class="link-arrow" type="button" data-reset>{t('reset', lang)}</button>
    </aside>
    <div>
      <div class="gal-toolbar">
        <div class="search">
          <input type="search" placeholder="{t('search_ph', lang)}" data-search aria-label="{t('search_ph', lang)}">
          {I['search']}
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span class="gal-count" data-count data-template="{t('count', lang)}">{t('count', lang).replace('{n}', str(n))}</span>
          <div class="select">
            <select data-sort aria-label="sort">
              <option value="featured">{t('sort_featured', lang)}</option>
              <option value="newest">{t('sort_newest', lang)}</option>
              <option value="az">{t('sort_az', lang)}</option>
            </select>
          </div>
        </div>
      </div>
      <div class="tgrid tgrid--4" data-gallery>
        {''.join(tcard(lang, tp) for tp in D.TEMPLATES)}
      </div>
      <div data-gallery-empty style="display:none;margin-top:20px">
        {empty_state(lang, t('empty_t', lang), t('empty_d', lang), t('ask_us', lang), mailto(lang, 'استفسار عن دعوة', 'Invitation enquiry'))}
      </div>
    </div>
  </div>
</section>
'''

def template_body(lang, tp):
    occ = next(o for o in D.OCCASIONS if o['slug'] == tp['occasion'])
    style = next(s for s in D.STYLES if s[0] == tp['style'])
    more = [x for x in D.TEMPLATES if x['occasion'] == tp['occasion'] and x['slug'] != tp['slug']][:4]
    live = SITE + tp['preview']
    feats = ''.join(f'<li>{I["check"]}<span>{t("f%d" % i, lang)}</span></li>' for i in range(1, 7))
    return f'''
<section class="wrap">
  <nav class="crumbs" style="padding-top:18px">
    <a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span>
    <a href="{url(lang, '/templates/')}">{t('templates', lang)}</a><span>/</span>
    <a href="{url(lang, '/occasions/' + occ['slug'] + '/')}">{esc(occ[lang])}</a><span>/</span>
    <span>{esc(tp[lang])}</span>
  </nav>
</section>
<section class="wrap tpl">
  <div class="tpl-preview">
    <div class="device" data-device="desktop">
      <div class="device-bar">
        <div class="device-dots"><i></i><i></i><i></i></div>
        <div class="seg">
          <button type="button" class="is-on" data-device-set="desktop">{t('desktop', lang)}</button>
          <button type="button" data-device-set="mobile">{t('mobile', lang)}</button>
        </div>
      </div>
      <iframe src="{live}" title="{esc(tp[lang])}" loading="lazy" referrerpolicy="no-referrer"></iframe>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <a class="btn btn--ghost btn--sm" href="{live}" target="_blank" rel="noopener">{t('open_new', lang)} {I['arrow']}</a>
      <button class="btn btn--ghost btn--sm" type="button" data-copy="{live}" data-copy-msg="{t('copied', lang)}">{t('copy_link', lang)}</button>
    </div>
  </div>
  <div class="tpl-info">
    <div>
      <span class="eyebrow">{esc(occ[lang])}</span>
      <h1 style="margin-top:10px">{esc(tp[lang])}</h1>
      <p class="lede" style="margin-top:10px">{esc(tp['desc_' + lang])}</p>
    </div>
    <dl class="spec">
      <div class="spec__r"><dt>{t('spec_occ', lang)}</dt><dd><a href="{url(lang, '/occasions/' + occ['slug'] + '/')}">{esc(occ[lang])}</a></dd></div>
      <div class="spec__r"><dt>{t('spec_kind', lang)}</dt><dd>{t('kind_card' if tp.get('kind') == 'card' else 'kind_invite', lang)}</dd></div>
      <div class="spec__r"><dt>{t('spec_style', lang)}</dt><dd>{esc(style[1] if lang == 'ar' else style[2])}</dd></div>
      <div class="spec__r"><dt>{t('spec_lang', lang)}</dt><dd>{t('lang_ar', lang)}</dd></div>
      <div class="spec__r"><dt>{t('spec_custom', lang)}</dt><dd>{t('custom_request', lang)}</dd></div>
      <div class="spec__r"><dt>{t('spec_status', lang)}</dt><dd>{t('status_live', lang)}</dd></div>
    </dl>
    <div class="tpl-cta">
      <a class="btn btn--gold btn--block" href="{mailto(lang, 'تخصيص تصميم: ' + tp['ar'], 'Customisation request: ' + tp['en'])}">{t('cta_request', lang)} {I['arrow']}</a>
      <a class="btn btn--ghost btn--block" href="{url(lang, '/templates/')}">{t('cta_all', lang)}</a>
    </div>
    <div class="note">{I['info']}<span>{t('req_note', lang)}</span></div>
    <div>
      <h2 class="h3">{t('features', lang)}</h2>
      <ul class="features">{feats}</ul>
    </div>
  </div>
</section>
<section class="section section--tight" style="border-top:1px solid var(--line-soft)">
  <div class="wrap">
    <div class="sec-head"><div class="sec-head__t"><h2 class="h2" style="font-size:1.5rem">{t('more_from', lang)}</h2></div>
      <a class="link-arrow" href="{url(lang, '/occasions/' + occ['slug'] + '/')}">{t('see_all', lang)} {I['arrow']}</a></div>
    <div class="tgrid tgrid--4">{''.join(tcard(lang, x) for x in more)}</div>
  </div>
</section>
'''

def christmas_collection_body(lang):
    tps = [tp for tp in D.TEMPLATES if tp['occasion'] == 'christmas']
    return f'''
<section class="band band__grain" style="padding-block:clamp(40px,6vw,80px)">
  <div class="wrap" style="position:relative;z-index:1">
    <nav class="crumbs" style="color:rgba(244,233,215,.6)">
      <a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('christmas_h2', lang)}</span>
    </nav>
    <span class="eyebrow" style="margin-top:14px">{t('christmas_eyebrow', lang)}</span>
    <h1 class="h1" style="color:#fff;font-size:clamp(1.9rem,4.4vw,3.4rem);margin-top:10px">{t('christmas_h2', lang)}</h1>
    <p class="lede" style="color:rgba(244,233,215,.75);margin-top:12px">{t('christmas_lede', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    <div class="tgrid tgrid--4">{''.join(tcard(lang, tp) for tp in tps)}</div>
  </div>
</section>
'''

def how_body(lang):
    steps = ''.join(f'''<div class="step"><div class="step__n">0{i}</div><h3>{t('step%d_t' % i, lang)}</h3><p>{t('step%d_d' % i, lang)}</p></div>''' for i in (1, 2, 3))
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('how', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3.2vw)">{t('how_h2', lang)}</h1>
    <p class="lede">{t('occ_lede', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap"><div class="steps">{steps}</div></div>
</section>
<section class="section section--tight">
  <div class="wrap prose">
    <h2>{t('why_h2', lang)}</h2>
    <div class="why" style="margin-top:20px">
      {''.join(f'<div class="why__i"><h3>{t("why%d_t" % i, lang)}</h3><p>{t("why%d_d" % i, lang)}</p></div>' for i in range(1, 7))}
    </div>
    <div class="cta" style="margin-top:44px">
      <a class="btn btn--gold" href="{url(lang, '/templates/')}">{t('cta_btn', lang)} {I['arrow']}</a>
    </div>
  </div>
</section>
'''

ABOUT_AR = [
    ('دعوة إيه؟', 'دعوة استوديو بيعمل دعوات وكروت معايدة للمناسبات المصرية: الفرح، الحنة، الكريسمس، أعياد الميلاد، والتخرج. بنصمم الدعوة كتجربة كاملة — ظرف بيتفتح، أسماء، مواعيد، صور، وسجل تهاني — مش صورة مبعوتة على واتساب.'),
    ('بنشتغل إزاي', 'كل تصميم بنعمله من الأول: الفكرة، الخط، الحركة، والكلام. بعدين بنخصّصه على بياناتك انت: الأسماء، المواعيد، المكان، والصور. وبنبعتلك معاينة كاملة قبل النشر.'),
    ('ليه اسم دعوة', 'لأن الدعوة أول حاجة ضيفك يشوفها عن مناسبتك. لو وصلت بشكل حلو، المناسبة بتبدأ صح من أول ثانية.'),
]
ABOUT_EN = [
    ('What DA3WA is', 'DA3WA is a studio making invitations and greeting cards for the occasions people actually celebrate: weddings, henna nights, Christmas, birthdays and graduations. We design the invitation as a whole experience — an envelope that opens, names, dates, photos and a wishes log — not a flat image sent on WhatsApp.'),
    ('How we work', 'Every design is made from scratch: the idea, the lettering, the motion and the words. Then we personalise it with your details — names, dates, place and photos — and send you a full preview before anything is published.'),
    ('Why the name', 'Because an invitation is the first thing your guest sees about your occasion. When it arrives beautifully, the occasion starts well.'),
]

def about_body(lang):
    blocks = ABOUT_AR if lang == 'ar' else ABOUT_EN
    prose = ''.join(f'<h2>{esc(h)}</h2><p>{esc(p)}</p>' for h, p in blocks)
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('about', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3.2rem)">{t('about', lang)}</h1>
    <p class="lede">{t('brand_desc', lang)}</p>
    <p style="font-family:var(--display-ar);font-size:1.1rem;color:var(--gold-deep)">{t('tagline', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap prose">{prose}
    <h2>{t('foot_contact', lang)}</h2>
    <p><a href="mailto:info@congratulations.site" style="border-bottom:1px solid var(--line-gold)">info@congratulations.site</a></p>
    <div class="cta" style="margin-top:34px"><a class="btn btn--gold" href="{url(lang, '/templates/')}">{t('cta_btn', lang)} {I['arrow']}</a></div>
  </div>
</section>
'''

TERMS_AR = [
    ('استخدام الموقع', 'الموقع لعرض تصاميم الدعوات والكروت وطلب تخصيصها. استخدمه بشكل شخصي، ومتستخدمش التصاميم أو الكود أو الصور في منتج تاني أو تعيد بيعها.'),
    ('التصاميم والحقوق', 'كل التصاميم والأسماء والنصوص على الموقع ملك استوديو دعوة. لما تطلب تخصيص تصميم، بتاخد حق استخدام الدعوة النهائية لمناسبتك انت، مش حق ملكية التصميم نفسه.'),
    ('الطلبات والتعديلات', 'الطلب بيبدأ بمراجعة مننا. بنبعت معاينة قبل النشر، وبنعدّل لحد ما توافق على النسخة النهائية. أي تعديل بعد النشر بيتحسب كطلب جديد إلا لو كان خطأ مننا.'),
    ('المواعيد', 'بنشتغل على الميعاد المتفق عليه في الطلب. الطلبات المستعجلة بتتأكد قبل ما نبدأ، ومش بنضمن ميعاد قبل الاتفاق عليه.'),
    ('الدفع', 'الشغل بيبدأ بعد تأكيد الطلب. تفاصيل الدفع بتتحدد في المحادثة قبل التنفيذ، ومفيش أي مبلغ بيتحصّل من غير موافقة صريحة منك.'),
    ('إيقاف الاستخدام', 'من حقنا نرفض أو نوقف طلب فيه محتوى مسيء أو مخالف للقانون.'),
]
TERMS_EN = [
    ('Using the site', 'This site shows invitation and card designs and takes customisation requests. Use it personally; do not resell the designs, the code or the images, or use them in another product.'),
    ('Designs and rights', 'Every design, name and text on this site belongs to the DA3WA studio. When you request a customisation you receive the right to use the finished invitation for your own occasion, not ownership of the design itself.'),
    ('Requests and revisions', 'A request starts with a review on our side. We send a preview before publishing and revise until you approve the final version. Changes after publishing count as a new request unless the mistake was ours.'),
    ('Timing', 'We work to the date agreed in the request. Rush requests are confirmed before we start, and no date is guaranteed before it is agreed.'),
    ('Payment', 'Work starts after the request is confirmed. Payment details are agreed in the conversation before work begins, and nothing is charged without your explicit approval.'),
    ('Stopping a request', 'We may decline or stop a request that contains abusive or unlawful content.'),
]
PRIVACY_AR = [
    ('إيه اللي بنجمعه', 'الموقع ده مش بيعمل حسابات لحد دلوقتي، ومفيش فيه تسجيل دخول. لما تكلّمنا على الإيميل، بنشوف الاسم والإيميل والتفاصيل اللي بتبعتها انت.'),
    ('سجل التهاني', 'الدعوات اللي فيها سجل تهاني بتحفظ اللي الضيف بيكتبه (الاسم والرسالة) في قاعدة بياناتنا، عشان يظهر لكل الضيوف. صاحب الدعوة يقدر يخفي أو يمسح أي تهاني من صفحة الإدارة.'),
    ('العدّاد والتحليلات', 'بنعدّ زيارات الدعوات بشكل مجمّع (عدد الزوار والزيارات لكل دعوة) عشان نعرف إيه اللي شغال. الأرقام دي مش بتربطها بهويتك.'),
    ('الإيميل', 'لو كلّمتنا على info@congratulations.site، بنستخدم الإيميل للرد على طلبك بس. مش بنبيع ولا بنشارك بياناتك مع حد.'),
    ('ملفات الكوكيز', 'الموقع بيستخدم تخزين محلي بسيط في المتصفح لحاجات زي الصوت أو التصميم المفضّل. مفيش كوكيز إعلانات.'),
    ('حقوقك', 'تقدر تطلب مننا في أي وقت نمسح بياناتك أو تهاني معينة. ابعتلنا على الإيميل وإحنا ننفذ.'),
]
PRIVACY_EN = [
    ('What we collect', 'This site does not create accounts yet and has no sign-in. When you contact us by email we see the name, address and details you choose to send.'),
    ('The wishes log', 'Invitations with a wishes log store what a guest writes (name and message) in our database so every guest can see it. The invitation owner can hide or delete any wish from the admin page.'),
    ('Counters and analytics', 'We count invitation visits in aggregate (visitors and visits per invitation) to see what works. Those numbers are not tied to your identity.'),
    ('Email', 'If you write to info@congratulations.site we use your address only to answer you. We do not sell or share your data.'),
    ('Cookies', 'The site uses small browser storage for things like sound preference or a favourite design. There are no advertising cookies.'),
    ('Your rights', 'You can ask us at any time to delete your data or a specific wish. Email us and we will do it.'),
]

def legal_body(lang, kind):
    if kind == 'terms':
        title = t('terms', lang)
        blocks = TERMS_AR if lang == 'ar' else TERMS_EN
        intro = ('الشروط دي بتنظم استخدام موقع دعوة وطلب التصاميم.' if lang == 'ar'
                 else 'These terms govern use of the DA3WA site and the ordering of designs.')
    else:
        title = t('privacy', lang)
        blocks = PRIVACY_AR if lang == 'ar' else PRIVACY_EN
        intro = ('الصفحة دي بتوضح إيه البيانات اللي بتتجمع، وفين بتتحفظ، وإزاي تطلب مسحها.' if lang == 'ar'
                 else 'This page explains what data is collected, where it is stored, and how to have it removed.')
    prose = ''.join(f'<h2>{esc(h)}</h2><p>{esc(p)}</p>' for h, p in blocks)
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{esc(title)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.8rem,3.6vw,2.6rem)">{esc(title)}</h1>
    <p class="lede">{esc(intro)}</p>
    <p class="small">{t('updated', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap prose">{prose}
    <p style="margin-top:2em"><a href="mailto:info@congratulations.site" style="border-bottom:1px solid var(--line-gold)">info@congratulations.site</a></p>
  </div>
</section>
'''

def account_body(lang):
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('account', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.8rem,3.6vw,2.6rem)">{t('acc_h1', lang)}</h1>
    <p class="lede">{t('acc_d', lang)}</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    {empty_state(lang, t('acc_h1', lang), t('acc_now', lang), t('cta_request', lang), mailto(lang, 'طلب دعوة', 'Invitation request'))}
  </div>
</section>
'''

def greeting_body(lang):
    o = next(x for x in D.OCCASIONS if x['slug'] == 'greeting-cards')
    cards = [tp for tp in D.TEMPLATES if tp.get('kind') == 'card']
    grid = f'<div class="tgrid tgrid--3">{"".join(tcard(lang, tp) for tp in cards)}</div>' if cards else empty_state(lang, t('soon_t', lang), t('soon_d', lang), t('ask_us', lang), mailto(lang, 'طلب كارت معايدة', 'Greeting card request'))
    return f'''
<section class="page-hero">
  <div class="wrap page-hero__in">
    <nav class="crumbs"><a href="{url(lang, '/')}">{t('home', lang)}</a><span>/</span><span>{t('cards', lang)}</span></nav>
    <h1 class="h1" style="font-size:clamp(1.9rem,4.2vw,3rem)">{esc(o[lang])}</h1>
    <p class="lede">{t('cards_lede', lang)}</p>
    <div class="chips" style="margin-top:6px">{''.join(f'<span class="chip">{esc(s[1] if lang == "ar" else s[2])}</span>' for s in o['subs'])}</div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    {grid}
    <div class="note" style="margin-top:26px">{I['info']}<span>{t('cards_more', lang)}</span></div>
  </div>
</section>
'''

def notfound_body(lang):
    return f'''
<section class="section" style="min-height:52vh;display:grid;place-items:center;text-align:center">
  <div class="wrap" style="display:grid;gap:16px;justify-items:center">
    <div class="empty__seal">{I['seal']}</div>
    <h1 class="h1" style="font-size:clamp(1.8rem,4vw,2.8rem)">{t('notfound_h1', lang)}</h1>
    <p class="lede" style="text-align:center">{t('notfound_d', lang)}</p>
    <a class="btn btn--gold" href="{url(lang, '/')}">{t('back_home', lang)}</a>
  </div>
</section>
'''

# ------------------------------------------------------------------ styleguide
def styleguide_body(lang):
    sw = [('Midnight', '#172A35', 'var(--midnight)'), ('Champagne', '#C6A46A', 'var(--gold)'),
          ('Ivory', '#F4E9D7', 'var(--ivory)'), ('Sage', '#A7B8AE', 'var(--sage)'),
          ('Charcoal', '#252525', 'var(--charcoal)'), ('White', '#FFFFFF', 'var(--white)')]
    colors = ''.join(f'<div style="border:1px solid var(--line);border-radius:6px;overflow:hidden"><div style="height:74px;background:{c}"></div><div style="padding:10px 12px;font-size:.8rem"><b>{n}</b><br><span class="small">{c}</span></div></div>' for n, c, _ in sw)
    return f'''
<section class="page-hero"><div class="wrap page-hero__in">
  <span class="eyebrow">{t('skip_styleguide', lang)}</span>
  <h1 class="h1" style="font-size:clamp(1.8rem,3.6vw,2.6rem)">{t('skip_styleguide', lang)} — DA3WA</h1>
  <p class="lede">{'الهوية، الألوان، الخطوط، والمكونات اللي الموقع مبني عليها.' if lang == 'ar' else 'Identity, colour, type and the components the site is built from.'}</p>
</div></section>
<section class="section section--tight"><div class="wrap">
  <h2 class="h3">1 · {'الألوان' if lang == 'ar' else 'Colour'}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:16px">{colors}</div>

  <h2 class="h3" style="margin-top:44px">2 · {'الخطوط' if lang == 'ar' else 'Typography'}</h2>
  <div style="margin-top:16px;display:grid;gap:14px">
    <div style="font-family:var(--display-ar);font-size:2.4rem">خلّي لكل مناسبة دعوة تليق بيها</div>
    <div style="font-family:var(--display-en);font-size:2.4rem">Make every moment unforgettable</div>
    <div style="font-family:var(--body-ar);font-size:1rem">IBM Plex Sans Arabic — نص عربي للنصوص الطويلة، RTL، من غير letter-spacing.</div>
    <div style="font-family:var(--body-en);font-size:1rem">Inter — body copy for Latin text, 16px base, 1.7 line height.</div>
    <p class="small">Arabic display: Alexandria · Arabic body: IBM Plex Sans Arabic · English display: Playfair Display · English body: Inter</p>
  </div>

  <h2 class="h3" style="margin-top:44px">3 · {'الأزرار' if lang == 'ar' else 'Buttons'}</h2>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
    <a class="btn btn--gold" href="#">{t('cta_create', lang)} {I['arrow']}</a>
    <a class="btn" href="#">{t('hero_cta1', lang)}</a>
    <a class="btn btn--ghost" href="#">{t('how', lang)}</a>
    <a class="btn btn--ghost btn--sm" href="#">Small</a>
  </div>

  <h2 class="h3" style="margin-top:44px">4 · {'المكونات' if lang == 'ar' else 'Components'}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:16px">
    {tcard(lang, D.BY_SLUG['amany-25'])}
    <div style="display:grid;gap:12px">
      <div class="chips" style="margin:0"><span class="chip is-on">فاخر</span><span class="chip">زهري</span><span class="chip">مرح</span></div>
      <div class="search"><input type="search" placeholder="{t('search_ph', lang)}">{I['search']}</div>
      <div class="note">{I['info']}<span>{t('req_note', lang)}</span></div>
      <div class="toast" style="position:static;opacity:1;transform:none"><div class="toast__in">{I['check2']}<span>{t('copied', lang)}</span></div></div>
    </div>
  </div>
  <div style="margin-top:20px">{empty_state(lang, t('soon_t', lang), t('soon_d', lang), t('ask_us', lang), mailto(lang, 'استفسار', 'Enquiry'))}</div>
</div></section>
'''

# ------------------------------------------------------------------ build
def build():
    # home
    for lang in LANGS:
        write(lang, '/', page(lang, '/', 'DA3WA · دعوة — ' + t('tagline', lang),
                             t('brand_desc', lang), home_body(lang), active='home'))
    # occasions index + detail
    for lang in LANGS:
        write(lang, '/occasions/', page(lang, '/occasions/', f'{t("occ_page_h1", lang)} — DA3WA',
                                        t('occ_page_lede', lang), occasions_body(lang), active='occasions'))
        for o in D.OCCASIONS:
            write(lang, f'/occasions/{o["slug"]}/',
                  page(lang, f'/occasions/{o["slug"]}/', f'{o[lang]} — DA3WA', o['desc_' + lang],
                       occasion_body(lang, o), active='occasions'))
    # gallery
    for lang in LANGS:
        write(lang, '/templates/', page(lang, '/templates/', f'{t("gal_h1", lang)} — DA3WA',
                                        t('gal_lede', lang).replace('{n}', str(len(D.TEMPLATES))),
                                        gallery_body(lang), active='templates'))
    # template detail
    for lang in LANGS:
        for tp in D.TEMPLATES:
            write(lang, f'/template/{tp["slug"]}/',
                  page(lang, f'/template/{tp["slug"]}/', f'{tp[lang]} — DA3WA', tp['desc_' + lang],
                       template_body(lang, tp), active='templates', og_image=tp['thumb']))
    # christmas collection
    for lang in LANGS:
        write(lang, '/collections/christmas/',
              page(lang, '/collections/christmas/', f'{t("christmas_h2", lang)} — DA3WA',
                   t('christmas_lede', lang), christmas_collection_body(lang), active='templates'))
    # greeting cards
    for lang in LANGS:
        write(lang, '/greeting-cards/', page(lang, '/greeting-cards/', f'{t("cards", lang)} — DA3WA',
                                             t('cards_lede', lang), greeting_body(lang), active='cards'))
    # how / about
    for lang in LANGS:
        write(lang, '/how-it-works/', page(lang, '/how-it-works/', f'{t("how", lang)} — DA3WA',
                                           t('occ_lede', lang), how_body(lang), active='how'))
        write(lang, '/about/', page(lang, '/about/', f'{t("about", lang)} — DA3WA',
                                    t('brand_desc', lang), about_body(lang), active='about'))
    # legal + account
    for lang in LANGS:
        for kind in ('terms', 'privacy'):
            write(lang, f'/{kind}/', page(lang, f'/{kind}/', f'{t(kind, lang)} — DA3WA',
                                          t(kind, lang), legal_body(lang, kind)))
        write(lang, '/account/', page(lang, '/account/', f'{t("account", lang)} — DA3WA',
                                      t('acc_d', lang), account_body(lang)))
    # styleguide (internal, noindex)
    for lang in LANGS:
        write(lang, '/styleguide/', page(lang, '/styleguide/', 'DA3WA — design system',
                                         'Design system', styleguide_body(lang), noindex=True))
    # 404
    for lang in LANGS:
        doc = page(lang, '/404.html', f'{t("notfound_h1", lang)} — DA3WA', t('notfound_d', lang), notfound_body(lang), noindex=True)
        write(lang, '/404.html', doc)
    # robots + sitemap
    io.open(os.path.join(PROD, 'robots.txt'), 'w', encoding='utf-8').write(
        'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /wishes\nDisallow: /styleguide\n'
        'Disallow: /en/styleguide\nSitemap: %s/sitemap.xml\n' % SITE)
    urls = []
    for lang in LANGS:
        urls.append(url(lang, '/'))
        urls.append(url(lang, '/occasions/'))
        for o in D.OCCASIONS:
            urls.append(url(lang, f'/occasions/{o["slug"]}/'))
        urls.append(url(lang, '/templates/'))
        for tp in D.TEMPLATES:
            urls.append(url(lang, f'/template/{tp["slug"]}/'))
        urls.append(url(lang, '/collections/christmas/'))
        urls.append(url(lang, '/greeting-cards/'))
        urls.append(url(lang, '/how-it-works/'))
        urls.append(url(lang, '/about/'))
        urls.append(url(lang, '/terms/'))
        urls.append(url(lang, '/privacy/'))
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in urls:
        sm.append(f'  <url><loc>{SITE}{u}</loc><changefreq>monthly</changefreq></url>')
    sm.append('</urlset>')
    io.open(os.path.join(PROD, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(sm))
    print('built', len(urls), 'urls')

if __name__ == '__main__':
    build()
