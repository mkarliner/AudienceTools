Template.slides.list = function() {
	console.log("slide list called");
	var slides = Slide.find({channel_id: Session.get('currentChannelId')}, {sort: {slide_number: 0}});
	return slides;
}