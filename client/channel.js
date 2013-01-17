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
	return d.toDateString() + " - " + d.getHours() + ":" + d.getMinutes();
},

Template.channels.owner = function(channel) {
	if(Meteor.userId() == channel.owner_id) {
		return true;
	} else {
		return false;
	}
}