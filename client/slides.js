Template.slides.list = function() {
	// console.log("slide list called");
	var slides = Slide.find({channel_id: Session.get('currentChannelId')}, {sort: {slide_number: 0}});
	return slides;
};

Template.slides.questions = function(id) {
	// console.log("slid", id)
	var qnum = Question.find({about: id});
	var cnt = 0;
	qnum.forEach(function() {cnt++;})
	return cnt > 0 ? cnt : "";
};

Template.slides.short_title = function(title) {
	return title.size < 40 ? title : title.substring(0,36) + "...";
};