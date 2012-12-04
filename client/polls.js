Template.polls.list = function() {
	console.log("polllist called");
	var polls = Poll.find({channel_id: Session.get('currentChannelId')});
	return polls;
}


Template.poll.poll =  function() {
		var id = Session.get('currentPollId');
		console.log("poll called", id );
	 	p = Poll.findOne({_id: id});
		console.log("Poll found ", p);
		return (Poll.findOne({_id: id}));
	};
