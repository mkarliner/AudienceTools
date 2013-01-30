Meteor.subscribe("polls");
Meteor.subscribe("channels");
Meteor.subscribe("slides");
Meteor.subscribe("votes");
Meteor.subscribe("questions");
Meteor.subscribe("topics");
Meteor.subscribe("comments");


Poll.find().observe({
	added: function(doc, idx) {
		if(Meteor.user() != null && doc.channel_id == Session.get('currentChannelId')) {
			Session.set("currentAlert", true);
			Session.set("alertBody", "<a href=/polls/" + doc._id + ">" + "New Poll: " + doc.question + "</a>" );
			Meteor.setTimeout(function() {
				Session.set("currentAlert", false);
			}, 10000);
			console.log("Poll added", doc, idx);
		}
	}
});


