Template.alerts.currentAlert = function() {
	return Session.get("currentAlert");
},

Template.alerts.alertBody = function() {
	return Session.get("alertBody");
}