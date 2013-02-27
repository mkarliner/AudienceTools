Template.polls.list = function() {
	console.log("poll list called");
	var polls = Poll.find({channel_id: Session.get('currentChannelId')});
	return polls;
}


Template.poll.poll =  function() {
	var id = Session.get('currentPollId');
 	p = Poll.findOne({_id: id});
	return (Poll.findOne({_id: id}));
};

Template.poll.vote_cnt = function(option) {
	var id = Session.get('currentPollId');
 	p = Poll.findOne({_id: id});
	var i =0;
	/*
	while(p.options[i] != option && i < p.options.length) {
		i++;
	}
	return(p.votes[i]);

	*/
	var votes = Vote.find({poll_id: id, option: option}).fetch();
	console.log("votes", votes);
	return votes.length;
}

Template.poll.votes = function() {
	var id = Session.get('currentPollId');
	var votes = Vote.find({poll_id: p._id})
	return votes;
}

Template.poll.voted = function() {
	var id = Session.get('currentPollId');
	if(Vote.findOne({poll_id: id, user_id: Meteor.userId()})) {
		return true;
	} else {
		return false;
	}
}

Template.poll.owner = function() {
	var id = Session.get('currentPollId');
	p = Poll.findOne({_id: id});
	if(p == undefined) {
		return false;
	}
	c = Channel.findOne({_id: p.channel_id});
	console.log("Channel: ", c);
	// console.log('Poll ', p.owner_id, 'user', Meteor.userId() );
	if(c.owner_id == Meteor.userId() || Meteor.user().emails[0].address == "mike@minus1.com") {
		return true;
	} else {
		return false;
	}
}


Template.poll.events = {
	'click .btn': function(ev) {
		var option = ev.target.id.replace(/(\n|\r)+$/, '');
		var id = Session.get('currentPollId');
	 	var p = Poll.findOne({_id: id});
		console.log(p);
		var i =0;
		while(p.options[i] != option && i < p.options.length) {
			i++;
		}
		console.log(i);
		p.votes[i]++;
		Poll.update(id, {$set: {votes: p.votes}});
		Vote.insert({poll_id: id, user_email: Meteor.user().emails[0].address, user_id: Meteor.userId(), channel_id: p.channel_id, option: option});
	}
}
