خطوات التشغيل:

1. شغل XAMPP وفعل خدمة MySQL.
2. افتح phpMyAdmin وقم باستيراد ملف schema.sql (يقوم بإنشاء قاعدة البيانات borj_sayd والجداول).
3. افتح Terminal داخل مجلد المشروع ونفذ:
   npm install
4. افتح ملف .env وتأكد من القيم:
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=houcine123456
   DB_NAME=borj_sayd
   SESSION_SECRET=غير هاد القيمة لسلسلة عشوائية طويلة
   PORT=3000
   NODE_ENV=development
5. صاوب hash لكلمة سر الإدارة:
   node hash-password.js كلمةالسرديالك
   نسخ النتيجة (بحال $2b$12$...) وبدلها فـ schema.sql مكان REPLACE_WITH_BCRYPT_HASH قبل الاستيراد،
   أو بدلها مباشرة فـ phpMyAdmin فـ عمود password ديال جدول admins بعد الاستيراد.
6. شغل المشروع:
   npm start
7. افتح المتصفح على:
   http://localhost:3000

ملاحظات أمنية:
- ملف .env ماخصوش يتصيفط أو يتشارك، فيه بيانات حساسة (كلمة سر الداتابيز والـ session secret).
- فـ production خاص NODE_ENV=production و HTTPS مفعل باش تخدم secure cookies.
