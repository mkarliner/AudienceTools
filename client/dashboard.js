Template.dashboard.channel =  function() {
	var id = Session.get('currentChannelId');
 	p = Channel.findOne({_id: id});
	return (p);
};

Template.dashboard.open_questions = function() {
	var id = Session.get('currentChannelId');
 	var q = Question.find({channel_id: id, status: 'open'}).fetch();
	// console.log(q);
	return q.length;
};


Template.dashboard.closed_questions = function() {
	var id = Session.get('currentChannelId');
 	var q = Question.find({channel_id: id, status: 'closed'}).fetch();
	console.log(q);
	return q.length;
};

Template.dashboard.latest_question = function() {
	var id = Session.get('currentChannelId');
 	var q = Question.find({channel_id: id}).fetch();
	var i = q.reverse()[0];
	
	// console.log(q);
	return i ==undefined ? "No questions yet " : i.question;
};

Template.dashboard.latest_comment = function() {
	var id = Session.get('currentChannelId');
 	var q = Comment.find({channel_id: id}).fetch();
	var i = q.reverse()[0];
	
	// console.log(q);
	return i ==undefined ? "No comments yet " : i.body;
};

Template.dashboard.polls = function() {
	var polls = Poll.find({channel_id: Session.get('currentChannelId')});
	return polls;
};

Template.dashboard.short = function(str) {
	return str.substring(0,80);
};

Template.dashboard.total_comments = function() {
	var c =Comment.find({channel_id: Session.get('currentChannelId')}).fetch();
	return c.length; 
};

Template.dashboard.total_votes = function() {
	var v =Vote.find({channel_id: Session.get('currentChannelId')}).fetch();
	return v.length; 
};