Meteor.subscribe("polls");
Meteor.subscribe("channels");
Meteor.subscribe("slides");
Meteor.subscribe("votes");
Meteor.subscribe("questions");

Poll.find().observe({
	added: function(doc, idx) {
		if(doc.channel_id == Session.get('currentChannelId')) {
			Session.set("currentAlert", true);
			Session.set("alertBody", "New Poll: " + doc.question);
			Meteor.setTimeout(function() {
				Session.set("currentAlert", false);
			}, 5000);
			console.log("Poll added", doc, idx);
		}
	}
});


