frappe.ui.form.on('ReFont Settings', {
    refresh(frm) { render_preview(frm); },
    font_family(frm) { render_preview(frm); },
    base_font_size(frm) { render_preview(frm); }
});

function render_preview(frm) {
    let fam = frm.doc.font_family || 'IBM Plex Sans Arabic';
    let size = frm.doc.base_font_size || 14;
    let url = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(fam).replace(/%20/g,'+') + ':wght@400;600;700&display=swap';
    if (!document.getElementById('refont-preview-link-' + fam.replace(/\s/g,''))) {
        let link = document.createElement('link');
        link.id = 'refont-preview-link-' + fam.replace(/\s/g,'');
        link.rel = 'stylesheet';
        link.href = url;
        document.head.appendChild(link);
    }
    let html = `
        <div style="border:1px solid #e6e9ef;border-radius:12px;padding:18px 20px;background:#fff;font-family:'${fam}',sans-serif;">
            <div style="font-size:11px;color:#8b94a3;margin-bottom:10px;font-weight:600;">معاينة الخط: ${fam} — ${size}px</div>
            <div style="font-size:${Math.max(size+6,20)}px;font-weight:700;color:#0d1117;margin-bottom:6px;">نظام تخطيط موارد المؤسسة</div>
            <div style="font-size:${size}px;color:#374151;line-height:1.9;">
                هذا نص تجريبي لمعاينة شكل الخط في النظام. الأرقام: 0123456789.<br>
                تصميم واجهات المستخدم وتجربة الاستخدام في ERPNext.
            </div>
            <div style="margin-top:12px;display:flex;gap:8px;">
                <span style="font-size:${size}px;font-weight:300;">خفيف</span> ·
                <span style="font-size:${size}px;font-weight:400;">عادي</span> ·
                <span style="font-size:${size}px;font-weight:600;">شبه عريض</span> ·
                <span style="font-size:${size}px;font-weight:700;">عريض</span>
            </div>
        </div>`;
    if (frm.fields_dict.preview_html) {
        frm.fields_dict.preview_html.$wrapper.html(html);
    }
}
