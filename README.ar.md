# دليل سريع — صفحة المشاريع

الملفات دي صفحة موقع جاهزة. مش محتاجة أي تركيب أو برامج — تفتح `index.html` في المتصفح وتشتغل.

اللينك النهائي بعد النشر: `https://mahmoudbashirdata.github.io/projects/`

---

## إيه اللي تلمسه وإيه اللي تسيبه

الملف الوحيد اللي بتعدل فيه: **`data/site.js`**.

فيه كل حاجة: اسمك، الإيميل، اللينكات، المهارات، المشاريع، الفيديوهات.
التصميم في `assets/css/style.css` — مش محتاج تفتحه غير لو عايز تغيّر الألوان.

---

## إضافة مشروع جديد

افتح `data/site.js` وانسخ بلوك من جوه `projects` وحطه فوق (الجديد الأول):

```js
{
  id: "sales-dashboard",
  title: "Sales Dashboard",
  tagline: "Dashboard",
  description: "سطرين عن المشكلة اللي حلتها والنتيجة.",
  category: "Analytics",
  stack: ["Power BI", "SQL"],
  image: "assets/img/art-superstore.svg",
  metric: { value: "12%", label: "cost cut" },
  year: "2026",
  links: { github: "", demo: "", report: "", video: "" },
},
```

- أول مشروع في اللستة بيظهر كبير (featured).
- `links.githubHidden: true` بيخفي زرار واحد ويسيب اللينك محفوظ (مش مستخدم دلوقتي؛ استخدمه لو ريبو مشروع لسه خاص).
- `active: false` بيخلي المشروع في الملف بس مش بيظهر على الصفحة. شيلها أو خليها `true` عشان يرجع.
- `category` بتعمل فلتر جديد تلقائي.
- أي لينك تسيبه `""` مش هيظهر.
- لو عندك صورة سكرين شوت، حطها في `assets/img/` واكتب مسارها في `image`.

## إضافة فيديو

```js
{
  id: "heartai-video",
  title: "شرح HeartAI",
  description: "سطر عن الفيديو.",
  provider: "youtube",      // youtube أو vimeo أو file
  src: "dQw4w9WgXcQ",       // الآي دي بس، مش اللينك كامل
  poster: "assets/img/art-heartai.svg",
},
```

الفيديو اللي موجود دلوقتي (`assets/video/demo.mp4`) مجرد مكان فاضي — استبدله بتسجيلك،
أو امسح البلوك بتاعه من `videos` لما تحط الفيديو الحقيقي.

---

التقارير التلاتة (Global Superstore وHealthcare وHR Employee Attrition) موجودة في `data/site.js`
بس متعطّلة بـ`active: false` فمش بتظهر. وصفها جاهز — خليها `active: true` وترجع تظهر.

## النشر على GitHub

1. اعمل ريبو جديد اسمه **`projects`** تحت حسابك `MahmoudBashirData` ويكون Public.
2. ارفع كل الملفات اللي في الفولدر ده في الروت بتاع الريبو.
3. من الريبو: **Settings ← Pages ← Deploy from a branch ← main / (root) ← Save**.
4. استنى دقيقة أو دقيقتين. اللينك: `https://mahmoudbashirdata.github.io/projects/`

بعد كده تحط اللينك في: موقعك الأساسي، بروفايل GitHub، ولينكد إن
(في قسم Website، وكمان Featured ← Add a link).

---

## حاجتين لازم تتظبط قبل النشر

1. **لينك HeartAI على GitHub** — الريبو `heart-disease-prediction` دلوقتي مش عام (بيدي 404).
   لازم يتحول Public أو نحط اللينك الصح.
2. **التقارير التلاتة** — مفيش لينك ليها لسه. حط ملفات HTML في `assets/reports/`
   واكتب في `report` مسارها، مثال: `"assets/reports/global-superstore-2016.html"`.

وكمان راجع قايمة المهارات (`owner.skills`) والفقرة بتاعة "عني" — دي مكتوبة من بروفايلك
على GitHub، فأي تعديل فيها بيظهر على طول.
