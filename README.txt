TAIF Ai - ربط محرك الذكاء الاصطناعي (Groq)

محتويات الحزمة:
- ملفات الواجهة المحدثة: index.html / styles.css / app.js / store.js / config.js / sw.js / manifest.webmanifest
- worker.js: وسيط آمن بين الواجهة وGroq. مفتاح Groq لا يوضع في GitHub.

الجزء الذي تم تجهيزه:
الواجهة أصبحت ترسل سجل المحادثة إلى Worker وتعرض رد الموديل وتحفظ الردود محليًا.

الخطوات اللازمة لتشغيل الردود الحقيقية:
1) أنشئ API key من https://console.groq.com/keys
2) افتح Cloudflare Dashboard > Workers & Pages > Create > Worker.
3) انشر محتوى worker.js كـ Worker.
4) من Worker > Settings > Variables and Secrets أضف Secret باسم GROQ_API_KEY وضع المفتاح. لا تضعه في ملفات GitHub ولا ترسله في الشات.
5) انسخ رابط Worker الذي ينتهي بـ workers.dev.
6) افتح config.js وعدّل قيمة apiUrl وضع رابط Worker بدل النص PUT-YOUR-WORKER-URL-HERE.
7) ارفع ملفات الواجهة كلها إلى جذر مستودع GitHub واستبدل القديمة. لا ترفع worker.js إلى GitHub Pages باعتباره ملف تشغيل؛ انشره داخل Cloudflare Worker.

الموديل الافتراضي: openai/gpt-oss-20b. يمكن تغييره بإضافة متغير عادي GROQ_MODEL في إعدادات Worker.

تنبيه دقيق:
- الردود الحقيقية لن تعمل قبل إنشاء Groq key ونشر Worker وإضافة رابطه في config.js.
- هذه الحزمة لا تنشئ حسابًا سحابيًا أو مزامنة بين الأجهزة بعد.
- حدود الخطة المجانية وسياسات مزود النموذج قد تتغير. لا توجد ضمانة استخدام غير محدود.
- لا تشارك مفتاح Groq مع أي شخص.
