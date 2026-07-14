# Copyright (c) 2026, IT Unit and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class ReFontSettings(Document):
    pass


@frappe.whitelist()
def get_font():
    """يرجع الخط المختار وحجمه — يُستدعى من الواجهة لتطبيق الخط."""
    settings = frappe.get_single("ReFont Settings")
    return {
        "font_family": settings.font_family or "IBM Plex Sans Arabic",
        "base_font_size": settings.base_font_size or 14,
    }


def apply_font(doc, method=None):
    """يُستدعى عند حفظ الإعدادات — يمسح الكاش لتُحمّل القيمة الجديدة."""
    frappe.clear_cache()
