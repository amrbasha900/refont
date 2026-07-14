# تعليمات تنصيب تطبيق ReFont

تطبيق لتغيير خط نظام ERPNext/Frappe (لوحة التحكم + الموقع) من قائمة خطوط عربية من Google Fonts.

## المتطلبات
- Frappe/ERPNext v15
- وصول للسيرفر (bench / Terminal)

## خطوات التنصيب

ضع مجلد `refont` داخل مجلد `apps` في الـ bench، أو استخدم الأمر التالي:

```bash
cd frappe-bench

# إذا كان المجلد جاهزاً في apps:
bench --site اسم-الموقع install-app refont

# ابنِ الأصول
bench build --app refont

# امسح الكاش وأعد التشغيل
bench --site اسم-الموقع clear-cache
bench restart
```

## الاستخدام

1. سجّل الدخول كـ System Manager.
2. في شريط البحث اكتب: **ReFont Settings**
3. اختر الخط من القائمة المنسدلة (تظهر معاينة حية).
4. (اختياري) اضبط حجم الخط الأساسي.
5. احفظ (Ctrl+S).
6. حدّث الصفحة بـ Ctrl+Shift+R — يُطبَّق الخط على كامل النظام.

## الخطوط المتوفّرة (Google Fonts عربية)
IBM Plex Sans Arabic · Tajawal · Cairo · Almarai · Changa · El Messiri · Readex Pro · Noto Kufi Arabic · Amiri · Reem Kufi · Markazi Text · Lateef

## إضافة خط جديد لاحقاً
1. أضف اسمه في خيارات حقل `font_family` داخل ReFont Settings (Customize Form).
2. أضف رابط استيراده في أعلى ملف: `apps/refont/refont/public/css/refont.css`
3. `bench build --app refont` ثم امسح الكاش.

## إلغاء التنصيب
```bash
bench --site اسم-الموقع uninstall-app refont
```
