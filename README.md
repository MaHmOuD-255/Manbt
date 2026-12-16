# منبت (Manbit): منصة التعليم الزراعي والبحث العلمي

نموذج أولي ثابت (HTML / CSS / JavaScript) باللغة العربية، دون خادم أو قاعدة بيانات أو خطوة بناء.
"منبت" اسم مؤقت ويمكن تغييره (انظر "تغيير الاسم").

## التشغيل
فك الضغط وافتح `index.html`. يلزم اتصال بالإنترنت لأن Tailwind وThree.js وFont Awesome وخطوط Google تُحمّل من CDN.

## النشر على GitHub Pages
1. أنشئ مستودعاً جديداً على GitHub (مثلاً `agriculture-platform`).
2. ارفع **محتويات** مجلد `AgriculturePlatform` إلى جذر المستودع (يجب أن يكون `index.html` في الجذر):
   ```bash
   cd AgriculturePlatform
   git init
   git add .
   git commit -m "Initial prototype"
   git branch -M main
   git remote add origin https://github.com/USERNAME/agriculture-platform.git
   git push -u origin main
   ```
   أو من الموقع: Add file ثم Upload files واسحب المحتويات كلها.
3. من المستودع: **Settings ← Pages**.
4. في **Build and deployment** اختر **Deploy from a branch**، ثم الفرع `main` والمجلد `/ (root)` واضغط **Save**.
5. بعد دقائق يظهر الرابط: `https://USERNAME.github.io/agriculture-platform/`.

الملف `.nojekyll` يمنع معالجة Jekyll.

## البنية
| المسار | الوظيفة |
|---|---|
| `*.html` | 13 صفحة |
| `css/style.css`, `css/responsive.css` | نظام التصميم والوضع الداكن والتجاوب |
| `js/data.js` | كل المحتوى (الأمراض، المحاصيل، الموسوعة، المواد، الأبحاث) |
| `js/main.js` | السمة، الإشعارات، النوافذ، البحث والتصفية |
| `js/components.js` | الشريط العلوي والتذييل |
| `js/interactions.js` | عرض الصفحات والتحقق من النماذج |
| `js/quiz.js` | الاختبار والبطاقات والملاحظات والتقدم |
| `js/three-scene.js` | المختبر ثلاثي الأبعاد وبديله ثنائي الأبعاد |
| `assets/images`, `assets/icons` | رسوم SVG محلية |
| `assets/models` | فارغ: النموذج ثلاثي الأبعاد يُبنى بالكود |

## تعديل المحتوى
أضف عنصراً في `js/data.js` فيظهر تلقائياً في القوائم والبحث. أسئلة الاختبار في `js/quiz.js`.

## تغيير الاسم
ابحث عن "منبت" واستبدله في ملفات HTML و`js/components.js` و`js/interactions.js` و`js/main.js`.

## حدود النموذج الأولي (قبل أي إطلاق حقيقي)
- المحتوى العلمي **تجريبي ولم يراجعه متخصص**، ولا يُعد توصية زراعية.
- سجلات الأبحاث والأرقام الإحصائية وبيانات التواصل **مختلقة للعرض**.
- الدخول والتسجيل ونموذج التواصل واجهات فقط: لا تُرسل ولا تُحفظ أي بيانات.
- الملاحظات والتقدم تُحفظ في `localStorage` بالمتصفح فقط.
- الصور رسوم توضيحية وليست صوراً فوتوغرافية تشخيصية.
- `cdn.tailwindcss.com` مناسب للنماذج الأولية؛ للإنتاج يُستحسن توليد CSS ثابت.
