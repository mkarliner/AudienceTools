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


// Template.newchannel.events = {
// 	'click .btn': function(ev) {
// 		var name = document.getElementById("channelname").value;
// 		console.log("Channel Name: ", name);
// 		c = Channel.insert({
// 			name: name,
// 			owner_id: Meteor.userId(), 
// 			owner_email: Meteor.user().emails[0].address,
// 			last_run: new Date(),
// 			});
// 		Session.set("currentChannelId", c);
// 		Meteor.Router.to('/channels/' + c);
// 	}

//}



Regulate.channelForm.onSubmit(function (error, data) {
    if (error) {
      console.log('Client-side validation failed.');
    } else {
      console.log('Client-side validation passed!');
     var name = document.getElementById("channelname").value;
	console.log("Channel Name: ", name);
	c = Channel.insert({
		options: [],
		name: name,
		owner_id: Meteor.userId(), 
		owner_email: Meteor.user().emails[0].address,
		last_run: new Date(),
		});
	Session.set("currentChannelId", c._id);
	$("#myModal").modal("hide");
	Meteor.Router.to('/channels');
    }
  });
