Template.questions.events = {
	'click .btn': function(ev) {
		// var option = ev.srcElement.id.replace(/(\n|\r)+$/, '');
			Meteor.Router.to('/questions/new');
	}
}

Template.questions.list = function() {
	var questions = Question.find({channel_id: Session.get('currentChannelId')});
	return questions;
}

Template.questions.about = function(question) {
	console.log("About ", question.about);
	if(question.about == 'general') {
		return 'General Question';
	} else {
		var slide = Slide.findOne({_id: question.about});
		return slide.title.size < 40 ? slide.title : slide.title.substring(0,36) + "...";
	}
}

Template.new_question.slides = function() {
	var channel = Channel.findOne(Session.get('currentChannelId'));
	return Slide.find({channel_id: channel._id});
}

Template.new_question.events = {
	'click .btn': function(ev) {
		console.log("CHANNEL: ", Session.get('currentChannelId'));
		var question = document.getElementById("question").value;
		// var about = document.getElementById("about").value;
		var about ="";
		console.log("Question: ", question, about);
		Question.insert({
			question: question,
			about: about, 
			user_id: Meteor.userId(), 
			user_email: "foo@bar.com",
			channel_id: Session.get('currentChannelId'),
			status: 'open',
			});
		Meteor.Router.to('/questions');
	}
}