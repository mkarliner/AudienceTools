Template.slide.slide =  function() {
		var c  = Channel.find({});
		var id = Session.get('currentSlideId');
		console.log("slide called", id , c);
	 	s = Slide.findOne({_id: id});
		console.log("Slide found ", s);
		return (Slide.findOne({_id: id}));
	};


Template.slide.escaped_text = function(str) {
	console.log(str.replace("\r\n", "<br />"));
	return str.replace(/\r\n/g, "<br />");
};

