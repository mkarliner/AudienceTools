Topic = new Meteor.Collection("topics");
Topic.allow({
	insert: function() {
		return true;
	},
	update: function() {
		return true;
	},

	fetch: ['topics']

});