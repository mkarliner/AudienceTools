Template.question.question =  function() {
		var id = Session.get('currentQuestionId');
		console.log("question called", id );
	 	s = Question.findOne({_id: id});
		console.log("Question found ", s);
		return (Question.findOne({_id: id}));
	};
	
Template.question.about = function(id) {
	if(id == 'general') {
		return 'General Question';
	} else {
		var slide = Slide.findOne({_id: id});
		return slide.title;
	}
}