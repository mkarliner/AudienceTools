Template.channels.list = function() {
	var channels = Channel.find({},{sort: {last_run: -1}});
	return channels;
},

Template.channels.logged_in = function() {
	if(Meteor.user() != null) {
		return true;
	}else{
		return false;
	}
},

Template.channels.last_date = function() {
	var d =new Date(this.last_run);
	// return d.format("hh:MM TT");
	return this.last_run;
},

Template.channels.owner = function(channel) {
	if(Meteor.user() && (Meteor.userId() == channel.owner_id || Meteor.user().emails[0].address == "mike@minus1.com")) {
		return true;
	} else {
		return false;
	}
},

Template.channels.new_channel_active = function() {
	Session.get("new_channel_active");
},

Template.channels.events = {
	'click .btn': function(ev) {
		// Meteor.Router.to('/channels/new');
		Session.set("new_channel_active", true);
	}
},


Template.channel.polls = function() {
	var polls = Poll.find({channel_id: Session.get('currentChannelId')}).fetch();
	console.log("POLLS: ", polls);
	return polls;
};

Template.channel.channel = function() {
	var channel = Channel.findOne(Session.get('currentChannelId'));
	console.log("CHANNEL: ", channel);
	return channel;
}

Template.channel.voted = function(poll) {
	console.log("Voted");
	if(Vote.findOne({poll_id: poll._id, name: Session.get('currentUserName')})) {
			console.log("Voted", poll.question);
		return true;
	} else {
			console.log("Vdoted", poll.question);
		return false;
	}
};

Template.channel.topics = function() {
	var topics = Topic.find({channel_id: Session.get('currentChannelId')}).fetch();
	return topics;
};

Template.channel.num_comments = function(topic) {
	var comments = Comment.find({topic_id: topic._id}).fetch();
	return comments.length;
};

Template.channel.questions = function() {
	var questions = Question.find({channel_id: Session.get('currentChannelId')}).fetch();
	return questions;
};

Template.channel.currentUserName = function() {
	return Session.get("currentUserName");
};

Template.channel.owner = function() {
	var channel = Channel.findOne(Session.get('currentChannelId'));
	console.log("OWNER: ", channel, Meteor.user());
	if(Meteor.user() && (Meteor.userId() == channel.owner_id || Meteor.user().emails[0].address == "mike@minus1.com")) {
		return true;
	} else {
		return false;
	}
},

Template.channel.events = {
	'click #delete-btn': function(ev) {
		console.log("Delete Channel");
		var id = Session.get('currentChannelId');
		var c = Channel.remove({_id: id});
		Meteor.Router.to("/channels/");
	},

}


Regulate.userForm.onSubmit(function(error, data) {
	if (error) {
      	console.log('Client-side validation failed.');
    } else {
      	console.log('User Form Client-side validation passed!');
		Session.set("currentUserName", data[0].value);
	}
}) ;



Regulate.channelForm.onSubmit(function (error, data) {
    if (error) {
      console.log('Client-side validation failed.');
    } else {
      console.log('Client-side validation passed!');
     var name = document.getElementById("channelname").value;
	var description = document.getElementById("description").value;
	
	console.log("Channel Name: ", name, " description ", description);
	c = Channel.insert({
		options: [],
		name: name,
		description: description,
		owner_id: Meteor.userId(), 
		owner_email: Meteor.user().emails[0].address,
		last_run: new Date(),
		});
	Session.set("currentChannelId", c._id);
	$("#myModal").modal("hide");
	Meteor.Router.to('/channels');
    }
  });
