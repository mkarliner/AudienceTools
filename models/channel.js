Channel = new Meteor.Collection("channels");
Channel.allow({
	insert: function() {
		return true;
	},
	remove: function(userId, docs) {
		// console.log("Remove ch",  docs[0].owner_id, Meteor.userId);
		return true;
		if(userId == docs[0].owner_id) {
			return true;
		} else {
			return false;
		}
	},
	fetch: ['name', 'description'],
})