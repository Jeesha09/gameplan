import frappe

CHOICES = {
	"everyone_mention_role": {
		"Community admins and up": "Moderators and admins",
		"Community staff and up": "Moderators and admins",
	},
	"direct_message_role": {
		"Level 1 and up": "Trust level 1 and up",
		"Level 2 and up": "Trust level 2 and up",
		"Community staff and up": "Moderators and admins",
	},
}


def execute():
	"""Rename the "Mention everyone" and "Who can start a conversation" choices."""
	for field, names in CHOICES.items():
		value = frappe.db.get_single_value("GP Settings", field)
		if value in names:
			frappe.db.set_single_value("GP Settings", field, names[value])
	frappe.clear_cache(doctype="GP Settings")
