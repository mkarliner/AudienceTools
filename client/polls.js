Template.polls.list = function() {
	console.log("poll list called");
	var polls = Poll.find({channel_id: Session.get('currentChannelId')});
	return polls;
}

Template.polls.voted = function(poll) {
	if(Vote.findOne({poll_id: poll._id, name: Session.get('currentUserName')})) {
		return true;
	} else {
		return false;
	}
},


Template.polls.events = {
	'click .btn': function(ev) {
		console.log("New poll");
		Meteor.Router.to('/polls/new');
	}
},

Regulate.pollForm.onSubmit(function (error, data) {
	console.log("Poll Form Submitted");
	cid = Session.get("currentChannelId");
    if (error) {
      	console.log('Client-side validation failed.');
    } else {
      	console.log('Client-side validation passed!');
    	var question = document.getElementById("pollquestion").value;
		console.log("Poll Question: ", question);
		pid = Poll.insert({
		channel_id: cid,
		question: question,
		options: new Array(),
		});
		$("#myPoll").modal("hide");
		console.log("/poll/" + pid);
		Session.set("currentPollId", pid);
		Meteor.Router.to("/polls/" + pid);
    }
  });

Regulate.optionForm.onSubmit(function (error, data) {
	console.log("Options Form Submitted");
	var id = Session.get('currentPollId');
	var p = Poll.findOne({_id: id});
	console.log("P: ", p);
	cid = Session.get("currentChannelId");
    if (error) {
      	console.log('Client-side validation failed.');
    } else {
      	console.log('Client-side validation passed!');
    	var option = document.getElementById("option").value;
		console.log("Option: ", p._id, option);
		p.options.push(option);
		console.log("P2: ", p)
		Poll.update(p._id, {$set: {options: p.options}});
		console.log("Options: ", p.options);
		console.log("/poll/" + p._id);
		Session.set("currentPollId", p._id);
		Meteor.Router.to("/polls/" + p._id);
    }
  });



Template.poll.poll =  function() {
	var id = Session.get('currentPollId');
 	var p = Poll.findOne({_id: id});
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
	var votes = Vote.find({poll_id: id}).fetch();
	return votes;
}

Template.poll.voted = function() {
	var id = Session.get('currentPollId');
	if(Vote.findOne({poll_id: id, name: Session.get('currentUserName')})) {
		return true;
	} else {
		return false;
	}
}

Template.poll.userName = function() {
	u = Session.get('currentUserName');
	return u;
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
	if(Meteor.user() && (c.owner_id == Meteor.userId() || Meteor.user().emails[0].address == "mike@minus1.com")) {
		return true;
	} else {
		return false;
	}
}


Template.poll.destroyed = function() {
	console.log("DESTROYED");
}




Regulate.voteForm.onSubmit(function(error, data) {
	if (error) {
      	console.log('Client-side validation failed.');
    } else {
      	console.log('Client-side validation passed!');
		var id = Session.get('currentPollId');
		console.log("DATA: ", data, "Cp: ", id);

		var p = Poll.findOne({_id: id});
		// for(var i = 0; i < 1000; i++) {
		// 	Vote.insert({poll_id: id, channel_id: p.channel_id, option: data[1].value, name: data[0].value});	
		// }
		Vote.insert({poll_id: id, channel_id: p.channel_id, option: data[0].value, name: Session.get("currentUserName")});
	}
}) ;


// Template.poll.events = {
// 	'click #delete-btn': function(ev) {
// 		console.log("Delete Poll");
// 		var id = Session.get('currentPollId');
// 		var p = Poll.remove({_id: id});
// 		Meteor.Router.to("/channels/" + Session.get("currentChannelId"));
// 	},
// 	'click #vote-btn': function(ev) {
// 
// 		console.log("EV: >", ev.target.id);
// 		var option = ev.target.id;
// 		console.log("EV: >", option);
// 		// var option = ev.target.id.replace(/(\n|\r)+$/, '');
// 		var id = Session.get('currentPollId');
// 	 	var p = Poll.findOne({_id: id});
// 		console.log(p);
// 		var i =0;
// 			
// 		while(p.options[i] != option && i < p.options.length) {
// 			i++;
// 		}
// 		console.log(i);
// 		//Meteor.Router.to("/polls/" + id );
// 		// p.votes[i]++;
// 		// Poll.update(id, {$set: {votes: p.votes}});
// 		//Vote.insert({poll_id: id, user_email: Meteor.user().emails[0].address, user_id: Meteor.userId(), channel_id: p.channel_id, option: option});
// 		Vote.insert({poll_id: id, channel_id: p.channel_id, option: data[1].value, name: data[0].value});
// 	}
// }
