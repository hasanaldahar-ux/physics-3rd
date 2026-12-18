# ملزمة الفيزياء التفاعلية – الثالث المتوسط

مبنية على قالب الملزمة التفاعلية (sharh/app) دون تعديل القالب الأصلي.

- `index.html` الصفحة الرئيسية، `part1/index.html` الفصل الأول (الكهربائية الساكنة).
- `part1/static.js` مختبر الكهربائية الساكنة (الدلك، التجاذب والتنافر، التماس، الحث، الكشاف، الموصلات والعوازل، قانون كولوم، المجال، مانعة الصواعق).
- `part1/phys.js` إطار المحاكاة، `book.js` و `sabora-book.js` من القالب كما هي.
- محتوى الفصل مكتوب بطريقة الملزمة (طريقة-الملزمة.txt) في `content/ch1.src.html`، والمسائل في `tools/make_src.py`.
- البناء: `python3 tools/make_src.py && node tools/build.mjs content/ch1.html <مجلد القالب المستخرج>` (يحتاج playwright و segno).
- رمز QR أعلى كل صفحة يفتح الصفحة نفسها على `https://hasanaldahar-ux.github.io/physics-3rd/part1/` بعد تفعيل GitHub Pages.
- يعمل دون إنترنت بعد أول فتح (`sw.js`).
