Template.dashboard.channel =  function() {
	var id = Session.get('currentChannelId');
 	p = Channel.findOne({_id: id});
	return (p);
};

Template.dashboard.open_questions = function() {
	var id = Session.get('currentChannelId');
 	q = Question.find({channel_id: id}).fetch();
	console.log(q);
	return q.length;
}