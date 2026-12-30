# Ibrahim Al-Buqairat, portfolio

Personal site in English and Arabic. Static pages built with [Astro](https://astro.build), about 100 KB on first load, a few very small scripts and no UI framework.

```
npm install
npm run dev
```

Needs Node.js 22.12 or newer.

---

<div dir="rtl">

## دليل الاستخدام بالعربية

### التشغيل على جهازك

1. افتح الطرفية داخل مجلد المشروع.
2. نفّذ `npm install` مرة واحدة فقط.
3. نفّذ `npm run dev` ثم افتح العنوان الذي يظهر (عادة `http://localhost:4321`). أي تعديل تحفظه يظهر مباشرة.

| الأمر | ماذا يفعل |
|---|---|
| `npm run dev` | تشغيل للتعديل |
| `npm run build` | فحص الأخطاء وبناء الموقع النهائي في مجلد `dist` |
| `npm run preview` | عرض النسخة النهائية قبل النشر |
| `npm run resume` | إعادة إنشاء ملفي السيرة PDF بعد تعديل أي معلومة |

### أين أعدّل؟

| أريد تغيير | الملف |
|---|---|
| الهاتف وروابط التواصل | `src/config.ts` |
| كل النصوص الإنجليزية | `src/i18n/en.ts` |
| كل النصوص العربية | `src/i18n/ar.ts` |
| الألوان والخط والأحجام | بداية `src/styles/global.css` |
| الصورة الشخصية | `src/assets/portrait.png` (خلفية شفافة، ‎1000×1400) |
| قوة حركة الصورة | الأرقام الثلاثة أول `src/scripts/hero.ts` |
| صور المشاريع | `src/assets/work/` و`src/assets/university/` (استبدل الملف بالاسم نفسه) |
| صورة المشاركة على الشبكات | `public/og.jpg` (‎1200×630) |
| ترتيب أقسام الصفحة الرئيسية | `src/pages/[...lang]/index.astro` |

- الملفان `en.ts` و`ar.ts` لهما البنية نفسها. إذا نسيت نصاً في إحدى اللغتين يتوقف `npm run build` ويخبرك باسمه.
- لإضافة دورة أو خبرة أو مهارة: أضف عنصراً إلى القائمة المناسبة في الملفين. أما إضافة مشروع جديد فتحتاج أيضاً إلى تعديل المكوّن `University.astro` أو `Work.astro` في `src/components`.
- بعد أي تعديل على المعلومات نفّذ `npm run resume` حتى تتطابق ملفات PDF مع الموقع. يحتاج الأمر إلى Edge أو Chrome على جهازك.

### رفع الموقع على GitHub دون المساس بالبورتفوليو القديم

النسخة الجديدة توضع في **مستودع جديد**. لا تنسخها فوق مستودع البورتفوليو القديم، ولا تغيّر فيه شيئاً.

1. افتح <https://github.com/new> وأنشئ مستودعاً عاماً باسم `abrahymalbqyrat77-sys.github.io` بالضبط، ولا تضف إليه README أو أي ملف.
2. (اختياري) لإخفاء بريدك من سجل Git، استخدم عنوان `noreply` الموجود في GitHub ضمن Settings ثم Emails.
3. نفّذ داخل مجلد `Ibrahim_New_Portfolio`، سطراً بعد سطر:

</div>

```
git init -b main
git add .
git status
git commit -m "New portfolio"
git remote add origin https://github.com/abrahymalbqyrat77-sys/abrahymalbqyrat77-sys.github.io.git
git push -u origin main
```

<div dir="rtl">

4. قبل `git commit` تأكد من نتيجة `git status`: يجب ألا تظهر صورك الأصلية ولا مجلد `cv` ولا مجلد `reports` ولا `node_modules`. كلها مستثناة مسبقاً في `.gitignore`.
5. في المستودع الجديد افتح Settings ثم Pages، واختر **GitHub Actions** في خانة Source.
6. افتح تبويب Actions، واختر Deploy to GitHub Pages، ثم Run workflow. بعد نجاحه يعمل الموقع على <https://abrahymalbqyrat77-sys.github.io/>.

بعد ذلك يُنشر أي تعديل تلقائياً عند كل `git push`.

**إذا اخترت اسماً آخر للمستودع** مثل `portfolio`، فعّل السطرين الخاصين بـ `BASE_PATH` في `.github/workflows/deploy.yml` واكتب اسم المستودع بين الشرطتين. **وإذا اشتريت نطاقاً خاصاً**، غيّر قيمة `site` في `astro.config.mjs`، ثم نفّذ `npm run resume` لأن العنوان مكتوب في السيرة.

### لماذا Astro؟

الموقع محتوى ثابت بلغتين، فلا يحتاج إلى خادم أو قاعدة بيانات أو React. يحوّل Astro المكونات إلى HTML جاهز، ويصغّر الصور تلقائياً، ويفحص الأنواع. النتيجة أسرع وأسهل صيانة، ويمكن استضافتها مجاناً.

### بنية المشروع

</div>

```
src/config.ts          contact details and links
src/i18n/              every sentence, one file per language
src/data/              recorded API responses for the role explorer
src/components/        page sections
src/pages/[...lang]/   one file per page, builds both languages
src/scripts/           theme switch, copy button, role explorer, hero movement
public/                files served as they are (resume, demo, icons)
scripts/resume-pdf.mjs prints the resume pages to PDF
```
