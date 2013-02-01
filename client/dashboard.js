Template.dashboard.channel =  function() {
	var id = Session.get('currentChannelId');
 	p = Channel.findOne({_id: id});
	return (p);
};

Template.dashboard.open_questions = function() {
	var id = Session.get('currentChannelId');
 	q = Question.find({channel_id: id, status: 'open'}).fetch();
	// console.log(q);
	return q.length;
};


Template.dashboard.closed_questions = function() {
	var id = Session.get('currentChannelId');
 	q = Question.find({channel_id: id, status: 'closed'}).fetch();
	console.log(q);
	return q.length;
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