Channel = new Meteor.Collection("channels");
Channel.allow({
	insert: function() {
		return true;
	},
	fetch: ['name']

})