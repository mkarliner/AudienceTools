Template.dashboard.channel =  function() {
	var id = Session.get('currentChannelId');
 	p = Channel.findOne({_id: id});
	return (p);
};