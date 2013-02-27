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
}

Template.channels.last_date = function() {
	var d =new Date(this.last_run);
	return d.format("hh:MM TT");
},

Template.channels.owner = function(channel) {
	if(Meteor.userId() == channel.owner_id || Meteor.user().emails[0].address == "mike@minus1.com") {
		return true;
	} else {
		return false;
	}
}
