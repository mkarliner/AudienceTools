Question = new Meteor.Collection("questions");
Question.allow({
	insert: function() {
		return true;
	},
	update: function() {
		return true;
	},

	fetch: ['question']

});