Comment = new Meteor.Collection("comments");
Comment.allow({
	insert: function() {
		return true;
	},
	update: function() {
		return true;
	},

	fetch: ['comments']

});