app_name = "reports_override"
app_title = "Reports Override"
app_publisher = "AmrBasha"
app_description = "override standard reports"
app_email = "amrbasha9000@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []
app_include_js = "/assets/reports_override/js/erpnext/accounts_report/profit_and_loss_statement.js?9.11.0"

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "reports_override",
# 		"logo": "/assets/reports_override/logo.png",
# 		"title": "Reports Override",
# 		"route": "/reports_override",
# 		"has_permission": "reports_override.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/reports_override/css/reports_override.css"
# app_include_js = "/assets/reports_override/js/reports_override.js"

# include js, css files in header of web template
# web_include_css = "/assets/reports_override/css/reports_override.css"
# web_include_js = "/assets/reports_override/js/reports_override.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "reports_override/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "reports_override/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "reports_override.utils.jinja_methods",
# 	"filters": "reports_override.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "reports_override.install.before_install"
# after_install = "reports_override.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "reports_override.uninstall.before_uninstall"
# after_uninstall = "reports_override.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "reports_override.utils.before_app_install"
# after_app_install = "reports_override.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "reports_override.utils.before_app_uninstall"
# after_app_uninstall = "reports_override.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "reports_override.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"reports_override.tasks.all"
# 	],
# 	"daily": [
# 		"reports_override.tasks.daily"
# 	],
# 	"hourly": [
# 		"reports_override.tasks.hourly"
# 	],
# 	"weekly": [
# 		"reports_override.tasks.weekly"
# 	],
# 	"monthly": [
# 		"reports_override.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "reports_override.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "reports_override.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "reports_override.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["reports_override.utils.before_request"]
# after_request = ["reports_override.utils.after_request"]

# Job Events
# ----------
# before_job = ["reports_override.utils.before_job"]
# after_job = ["reports_override.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"reports_override.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

