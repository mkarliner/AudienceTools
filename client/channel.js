Template.channels.list = function() {
	console.log("channel list called");
	var channels = Channel.find({},{sort: {last_run: -1}});
	console.log("Found channels ", channels);
	return channels;
},

Template.channels.last_date = function() {
	var d =new Date(this.last_run);
	return d.toDateString() + " - " + d.getHours() + ":" + d.getMinutes();
}