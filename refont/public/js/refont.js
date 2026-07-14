/* ============================================================
   ReFont — يطبّق الخط المختار من ReFont Settings
   يقرأ الإعداد ويحقن متغيّر CSS على مستوى الصفحة
   ============================================================ */

(function () {
    function applyReFont(family, size) {
        if (family) {
            document.documentElement.style.setProperty('--refont-family', "'" + family + "'");
        }
        if (size) {
            document.documentElement.style.setProperty('--refont-size', size + 'px');
        }
    }

    function loadReFont() {
        // يعمل في الـ Desk (frappe متاح) والموقع
        if (typeof frappe !== 'undefined' && frappe.call) {
            frappe.call({
                method: 'refont.refont.doctype.refont_settings.refont_settings.get_font',
                callback: function (r) {
                    if (r && r.message) {
                        applyReFont(r.message.font_family, r.message.base_font_size);
                    }
                }
            });
        } else {
            // الموقع بدون frappe.call — نجلب عبر API
            fetch('/api/method/refont.refont.doctype.refont_settings.refont_settings.get_font')
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    if (data && data.message) {
                        applyReFont(data.message.font_family, data.message.base_font_size);
                    }
                })
                .catch(function () {});
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadReFont);
    } else {
        loadReFont();
    }
})();
