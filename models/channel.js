Channel = new Meteor.Collection("channels");
Channel.allow({
	insert: function() {
		return true;
	},
	fetch: ['name'],
	remove: function(userId, doc) {
		console.log("Remove ch ", userId, doc);
		if(userId == doc.owner_id) {
			return true;
		} else {
			return false;
		}
	},

})