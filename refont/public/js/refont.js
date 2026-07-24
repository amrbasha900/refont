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
        // لا تستدعي API إلا إذا كان المستخدم مسجّل دخوله
        if (typeof frappe === 'undefined' || !frappe.session || !frappe.session.user) return;
        if (frappe.session.user === 'Guest') return;

        if (frappe.call) {
            frappe.call({
                method: 'refont.refont.doctype.refont_settings.refont_settings.get_font',
                callback: function (r) {
                    if (r && r.message) {
                        applyReFont(r.message.font_family, r.message.base_font_size);
                    }
                }
            });
        }
    }

    // ننتظر حتى يتحمّل frappe بالكامل
    function init() {
        if (typeof frappe === 'undefined' || !frappe.session) {
            setTimeout(init, 300);
            return;
        }
        loadReFont();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 300); });
    } else {
        setTimeout(init, 300);
    }
})();