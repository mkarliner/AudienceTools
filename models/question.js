Question = new Meteor.Collection("questions");
Question.allow({
	insert: function() {
		return true;
	},

	fetch: ['question']

});