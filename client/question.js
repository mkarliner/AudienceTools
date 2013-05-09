Template.question.events = {
	'click .answer-btn': function(ev) {
		Question.update(
			{_id: Session.get('currentQuestionId')},
			{$set: {answer: document.getElementById("answer").value, status: "closed" }}
			);
		Meteor.Router.to('/questions');
	},
	
	"click .delete-btn": function(ev) {
		Question.remove(Session.get('currentQuestionId'));
		Meteor.Router.to('/questions');
	}
}
Template.question.question =  function() {
		var id = Session.get('currentQuestionId');
		console.log("question called", id );
	 	s = Question.findOne({_id: id});
		console.log("Question found ", s);
		return (Question.findOne({_id: id}));
	};
	
Template.question.open = function(){
	var id = Session.get('currentQuestionId');
 	var q = Question.findOne({_id: id});
	if(q.status == "open") {
		return true;
	} else {
		return false;
	}
};
	
Template.question.about = function(id) {
	return "Nothing much";
	if(id == 'general') {
		return 'General Question';
	} else {
		var slide = Slide.findOne({_id: id});
		return slide.title;
	}
}