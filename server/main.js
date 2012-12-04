Meteor.startup(function () {

	Meteor.publish("polls", function() {
		return Poll.find({});
	});
	Meteor.publish("channels", function() {
		return Channel.find({});
	});
	Meteor.publish("slides", function() {
		return Slide.find({});
	});
	
	console.log("Started");
	
	
 });

Meteor.setInterval(function(){
	Poll.update({time_left: {$gt: 0}},{$inc: {time_left: -1}},{multi: true})
},1000);

Meteor.methods({
	test_method: function(arg1, arg2) {
		console.log("I've  been called!", arg1, arg2);
		return "boo!";
		
	},
	
	start_channel: function(ch) {
		console.log("Channel started ", ch);
		var channel = Channel.findOne({name: ch});
		console.log("Channel found ", channel)
		if(channel === undefined) {
			var channel_id = Channel.insert({name: ch, last_run: new Date()});
		} else {
			channel_id = channel._id;
			Channel.update(channel_id, {$set: {last_run: new Date()}});
			Slide.remove({channel_id: channel_id});
			Poll.remove({channel_id: channel_id});
		}
		return channel_id;
	},
	
	info: function(channel_id, slide_number, notes, text_frames) {
		console.log("Slide ", channel_id, slide_number);
		var slide = Slide.findOne({channel_id: channel_id, slide_number: slide_number});
		console.log("Finding slide ", slide);
		if(slide===undefined) {
			console.log("Inserting new slide ", slide_number, text_frames);
			Slide.insert({
				channel_id: channel_id,
				title: text_frames[0],
				slide_number: slide_number,
				notes: notes,
				text_frames: text_frames });
		}
		
	},
	
	poll: function(channel_id, slide_number, question, options, timeout) {
		console.log("Poll ", question);
		console.log("Options", options);
		var poll = Poll.findOne({channel_id: channel_id, slide_number: slide_number, 	question: question});
		if(poll === undefined) {
			console.log("Inserting new poll", question);
			Poll.insert({
				channel_id: channel_id,
				question: question, 
				options: options,
				timeout: timeout,
				time_left: timeout
			});
		}
	}
});

