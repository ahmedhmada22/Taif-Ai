TAIF Ai — حزمة v1.1 المصححة
================================

دي حزمة مشروع واحدة: واجهة PWA + Cloudflare Worker + مخطط Supabase.
النسخة دي تصلح عيوب الربط في الحزمة السابقة: إعداد الخدمات من داخل التطبيق بدل تعديل config.js يدويًا، فحص Worker قبل الحفظ، رفع المحادثات المحلية للسحابة عند أول تسجيل دخول، مزامنة تعديلات الرسائل، ومزامنة إعدادات المستخدم.

قبل الاستخدام
--------------
لا يمكن لأي تطبيق ويب إرسال إجابات AI من غير مزود نموذج ومفتاح API. لذلك يلزم إعداد حسابات مجانية مرة واحدة. لا تضف بطاقة ولا تفعّل Billing.

1) Supabase
-----------
1. افتح https://supabase.com وأنشئ مشروعًا مجانيًا.
2. افتح SQL Editor وشغّل الملف schema.sql كاملًا.
3. من Project Settings > API انسخ Project URL و anon/public key (أو publishable key إذا كان مشروعك يعرضه).
4. من Authentication > URL Configuration أضف رابط GitHub Pages في Site URL و Redirect URLs.
5. لا تضع service_role key في التطبيق إطلاقًا.

2) Cloudflare Worker
--------------------
1. افتح https://dash.cloudflare.com > Workers & Pages > Create > Worker.
2. سمّه taif-ai-api، ثم Edit code، والصق محتوى worker.js، ثم Deploy.
3. من Settings > Variables and Secrets أضف القيم التالية كـ Secrets: 
   SUPABASE_URL = Project URL
   SUPABASE_ANON_KEY = anon/public key
   GROQ_API_KEY = مفتاح Groq من https://console.groq.com/keys
   GEMINI_API_KEY = اختياري من Google AI Studio كبديل عند تعطل Groq
   BRAVE_SEARCH_API_KEY = اختياري للبحث على الويب
4. أضف متغيرات عادية اختيارية: GROQ_MODEL=openai/gpt-oss-20b و GEMINI_MODEL=gemini-2.5-flash
5. بعد Deploy افتح https://اسم-worker.workers.dev/health. لازم يرجع JSON فيه ok:true.
6. Worker مقيد بأصل GitHub Pages الحالي: https://ahmedhmada22.github.io. لو غيرت اسم حساب GitHub لازم تعدّل ORIGIN في worker.js قبل النشر.

3) واجهة TAIF Ai
----------------
1. ارفع كل ملفات الحزمة إلى جذر مستودع Taif-Ai واستبدل النسخة السابقة. ارفع الأيقونتين كمان.
2. افتح رابط التطبيق في Chrome على الموبايل.
3. أول مرة هتظهر نافذة «توصيل طيف بالخدمات». الصق Supabase Project URL والمفتاح العام ورابط Worker، واضغط حفظ وتجربة الاتصال. التطبيق يفحص /health للـ Worker.
4. سجّل حسابًا ببريدك وكلمة مرورك. لو تأكيد البريد مفعّل، افتح رسالة التأكيد أولًا.
5. بعد تسجيل الدخول، ابعت رسالة اختبار.

مهم عن الأمان والتكلفة
----------------------
- لا تضع GROQ_API_KEY أو GEMINI_API_KEY أو service_role في GitHub أو داخل التطبيق. ضعها كـ Secrets في Cloudflare فقط.
- الخطط المجانية وحدود الاستخدام قابلة للتغيير، ولا يوجد ضمان استخدام غير محدود. لا تفعّل Billing ولا تدخل بطاقة.
- الطلبات والذاكرة المرسلة تصل إلى مزود النموذج الخارجي. لا ترسل أسرارًا أو بيانات حساسة.
- Worker يتحقق من جلسة Supabase قبل تمرير طلب AI.

الموجود حاليًا
--------------
- واجهة عربية RTL، PWA، تثبيت على Android، ثيمات.
- محادثات محلية متعددة، بحث، تثبيت/أرشفة/حذف، تعديل وإعادة إرسال، نسخ.
- إعدادات شخصية قابلة للتعديل، ذاكرة يدوية، وضع لعب أدوار، بحث ويب اختياري.
- ملفات نصية وMarkdown وCSV وJSON تدخل محتوياتها للسياق. PDF وDOCX والصور غير مستخرجة تلقائيًا في هذه الحزمة.
- حساب Supabase ومزامنة المحادثات والرسائل والذاكرة والإعدادات بعد إعداد الخدمة.
- Groq أساسي وGemini احتياطي إذا أضفت المفتاحين.

ما لم يكتمل بعد
---------------
- الذاكرة التلقائية واستخراج الأرشيف الطويل واسترجاعه دلاليًا.
- استخراج PDF وDOCX وفهم الصور، ورفع المرفقات إلى تخزين سحابي.
- Streaming، ونظام نقل جلسة/قصة متقدم، وتصدير كامل، وسجل أحداث متقدم.
- البحث على الويب يحتاج BRAVE_SEARCH_API_KEY.
- لم يتم نشر Worker أو إنشاء مشروع Supabase داخل حساب المستخدم؛ لا يمكن تنفيذ ذلك دون تسجيل دخول المستخدم بنفسه.

ملفات المشروع
-------------
index.html, styles.css, app.js, store.js, config.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, worker.js, schema.sql, README.txt
