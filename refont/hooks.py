app_name = "refont"
app_title = "ReFont"
app_publisher = "IT Unit"
app_description = "Custom font switcher for Frappe/ERPNext (Arabic Google Fonts)"
app_email = "it@example.com"
app_license = "MIT"
app_version = "0.0.1"

# ملفات تُحقن في لوحة التحكم (Desk)
app_include_css = "/assets/refont/css/refont.css"
app_include_js = "/assets/refont/js/refont.js"

# ملفات تُحقن في الموقع (Website)
web_include_css = "/assets/refont/css/refont.css"
web_include_js = "/assets/refont/js/refont.js"

# عند حفظ الإعدادات، أعد توليد ملف الخط
doc_events = {
    "ReFont Settings": {
        "on_update": "refont.refont.doctype.refont_settings.refont_settings.apply_font"
    }
}
