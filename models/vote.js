Vote = new Meteor.Collection("votes");
Vote.allow({
	insert: function() {
		return true;
	},

	fetch: ['option']

});