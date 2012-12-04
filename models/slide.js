Slide = new Meteor.Collection("slides");
Slide.allow({
	insert: function() {
		return true;
	},
	fetch: ['title', 'slide_number']

})