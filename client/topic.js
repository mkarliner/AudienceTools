Template.topics.list = function() {
	console.log("Called topic list")
	var ts = Topic.find({channel_id: Session.get('currentChannelId')});
	console.log("Topics:", ts);
	return ts;
}


Template.topics.comments = function(id) {
	console.log("topics", id)
	var t = Comment.find({topic_id: id});
	var cnt = 0;
	t.forEach(function() {cnt++;})
	return cnt > 0 ? cnt : "";
};

Template.topics.events = {
	'click .btn': function(ev) {
		console.log("New topic");
		Meteor.Router.to('/topics/new');
	}
},

Regulate.topicForm.onSubmit(function (error, data) {
	console.log("Topic Form Submitted", data);
	cid = Session.get("currentChannelId");
    if (error) {
      	console.log('Client-side validation failed.');
    } else {
      	console.log('Client-side validation passed!');
		tid = Topic.insert({
		channel_id: cid,
		subject: data[0].value
		});
		$("#myTopic").modal("hide");
		Session.set("currentTopicId", tid);
		Meteor.Router.to("/topics/" + tid);
    }
  });

Template.topic.events = {
	'click .btn': function(ev) {
		console.log("comment comming");
		var body = document.getElementById("comment").value;
		Comment.insert(
			{topic_id: Session.get('currentTopicId'),
			channel_id: Session.get('currentChannelId'),
			body: body,
			user_id: Meteor.userId(), 
			name: Session.get('currentUserName')	});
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