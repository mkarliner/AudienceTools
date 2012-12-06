Poll = new Meteor.Collection("polls");
Poll.allow({
	insert: function() {
		return true;
	},
	update: function() {
		return true;
	},
	fetch: ['question']

})