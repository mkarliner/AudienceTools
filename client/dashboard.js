Template.dashboard.channel =  function() {
	var id = Session.get('currentChannelId');
 	p = Channel.findOne({_id: id});
	return (p);
};

Template.dashboard.isOwner = function(chan) {
	if(Meteor.user()) {
		console.log("CHAN ", chan);
		var id = Session.get('currentChannelId');
		console.log("ID ", id);
		p = Channel.findOne({_id: id});
		console.log("DeL:", Meteor.userId(), p.owner_id);
		return( Meteor.userId() == p.owner_id);
	} else {
		return false;
	}
	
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
	return q.length;
};

Template.dashboard.latest_question = function() {
	var id = Session.get('currentChannelId');
 	var q = Question.find({channel_id: id}).fetch();
	var i = q.reverse()[0];
	
	// console.log(q);
	return i ==undefined ? "No questions yet " : i.question;
};

Template.dashboard.vote_totals = function() {
	var poll = this;
	var totals = [];
	console.log("Vote total for ", poll);
	for(var i=0; i< poll.options.length; i++) {
	 totals[i] = Vote.find({poll_id: poll._id, option: poll.options[i]}).fetch().length;
	}
	console.log("Totals~: ", totals);
	return totals;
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
