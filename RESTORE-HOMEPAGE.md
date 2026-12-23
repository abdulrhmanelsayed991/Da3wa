# الصفحة الرئيسية: النسخة القديمة والرجوع ليها

## اللي حصل

- الصفحة الرئيسية القديمة (معرض التصاميم الثلاثين) **اتشالت من الجذر بس، ولسه موجودة بالكامل**.
- الجذر `/` بقى صفحة «الموقع تحت التعديل».
- صفحة `/amany25` و `/amany` و `/wishes` و `/admin` وكل التصاميم `amany1…amany30` زي ما هي، متغيّرش فيها حاجة.

## النسخة القديمة موجودة فين

1. **نسخة طبق الأصل في الريبو:** `home-old.html` في جذر الريبو، بنفس بايتات `index.html` القديم بالظبط.
   - البصمة (SHA-256): `8f00cef6ad81a7785b223ad1321997efcbb9f7dfb6b3ac5f4b71a57efab907dd`
   - بتفتح على: https://www.congratulations.site/home-old.html
   - كل لينكاتها نسبية (`styles.css`، `app.js`، `img/…`) عشان كده بتشتغل من الجذر بنفس شكلها القديم بالظبط.
2. **نسخة في تاريخ الريبو:** آخر كوميت كان فيه الصفحة القديمة هو
   `f0451d60d4a320c4a543a3768529b4197663cef4` (3 ديسمبر 2026).
3. **لو عايز فرع محفوظ منه:** افتح الكوميت `f0451d6` على GitHub → من قائمة الفرع اختار **Create branch from this commit** وسمّيه `homepage-before-maintenance`.

مفيش أي ملف من ملفات الصفحة القديمة اتشال أو اتغيّر: `styles.css`، `app.js`، `digits.js`، `img/`، `og/` كلها زي ما هي.

## خطوات الرجوع (أي طريقة منهم)

### أ) من GitHub من غير ما تنزّل حاجة
1. افتح https://github.com/abdulrhmanelsayed991/Da3wa/blob/main/home-old.html
2. دوس **Copy raw contents** (أو `Ctrl+A` ثم `Ctrl+C`).
3. افتح https://github.com/abdulrhmanelsayed991/Da3wa/edit/main/index.html
4. امسح اللي فيه كله (`Ctrl+A` ثم `Delete`) والصق النسخة القديمة.
5. **Commit changes** على `main`.
6. Vercel هيعمل نشر لوحده خلال دقيقة تقريبًا. اتأكد إن https://www.congratulations.site/ رجعت المعرض.

### ب) من على جهاز فيه الريبو (أسرع وأضمن)
```bash
git clone https://github.com/abdulrhmanelsayed991/Da3wa.git
cd Da3wa
git checkout f0451d6 -- index.html     # يرجّع الصفحة القديمة بالبايت
git commit -m "Restore the original homepage"
git push origin main
```

### ج) لو مش عايز تشيل صفحة التعديل خالص
سيبها في ملف تاني بدل ما تتمسح:
```bash
mv index.html maintenance.html
mv home-old.html index.html
git add -A && git commit -m "Homepage back; keep maintenance page at /maintenance.html" && git push
```

بعد أي طريقة: اتأكد إن `/amany25` لسه شغالة، وإن `index.html` رجع بنفس بصمة SHA-256 اللي فوق.
