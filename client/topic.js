Template.topics.list = function() {
	console.log("Called topic list")
	var ts = Topic.find({channel_id: Session.get('currentChannelId')});
	console.log("Topics:", ts);
	return ts;
}

Template.topic.events = {
	'click .btn': function(ev) {
		console.log("comment comming");
		var body = document.getElementById("comment").value;
		Comment.insert(
			{topic_id: Session.get('currentTopicId'),
			body: body,
			user_id: Meteor.userId(), 
			user_email: Meteor.user().emails[0].address	});
		},
}


Template.topic.topic =  function() {
	var id = Session.get('currentTopicId');
 	p = Topic.findOne({_id: id});
	return (Topic.findOne({_id: id}));
};

Template.topic.comments = function() {
	var id = Session.get('currentTopicId');
	var c = Comment.find({topic_id: id});
	return c;
};