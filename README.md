# ReFont

تطبيق مخصّص لـ Frappe/ERPNext v15 لتغيير خط النظام (Desk + Website) من قائمة خطوط عربية من Google Fonts، عبر إعداد واحد بدون تعديل الكود.

## التنصيب

```bash
cd frappe-bench
bench get-app refont /path/to/refont   # أو ضع المجلد في apps/
bench --site SITE install-app refont
bench build --app refont
bench --site SITE clear-cache
bench restart
```

## الاستخدام

1. افتح البحث واكتب: **ReFont Settings**
2. اختر الخط من القائمة، واضبط حجم الخط الأساسي (اختياري).
3. احفظ، ثم حدّث الصفحة (Ctrl+Shift+R).

الخط يُطبَّق على كامل النظام (لوحة التحكم والموقع).
