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
	Meteor.publish("questions", function() {
		return Question.find({});
	});
	Meteor.publish("topics", function() {
		return Topic.find({});
	});
	Meteor.publish("comments", function() {
		return Comment.find({});
	});
	Meteor.publish("votes", function() {
		if( true) {
			return Vote.find({});
		} else {
			return Vote.find({user_id: this.userId})
		}
		
	});
	
	console.log("Started");
	
	
 });

Meteor.setInterval(function(){
	Poll.update({time_left: {$gt: 0}},{$inc: {time_left: -1}},{multi: true})
},1000);

Meteor.methods({
	test_method: function(arg1, arg2) {
		console.log("Connection test", arg1, arg2);
		return "boo!";
		
	},
	
	start_channel: function(ch, name) {
		// console.log("Dropping channels - REMOVE");
		// 		Channel.remove({});
		console.log("Channel started ", ch, name);
		var owner = Meteor.users.findOne({'emails.0.address': name});
		var channel = Channel.findOne({name: ch, owner_id: owner._id});
		//console.log("Owner: ", owner, name)
		if(owner === null) {
			console.log("Bad Owner:", name);
			return;
		} 
		console.log("Channel ", channel)
		if(channel === undefined) {
			var channel_id = Channel.insert({name: ch, owner_email: owner.emails[0].address, owner_id: owner._id, last_run: new Date()});
		} else {
			channel_id = channel._id;
			Channel.update(channel_id, {$set: {last_run: new Date()}});
			Slide.remove({channel_id: channel_id});
			Poll.remove({channel_id: channel_id});
			Question.remove({channel_id: channel_id});
			Topic.remove({channel_id: channel_id});
		}
		return channel_id;
	},
	
	info: function(channel_id, slide_number, notes, text_frames) {
		// console.log("Slide ", channel_id, slide_number);
		var slide = Slide.findOne({channel_id: channel_id, slide_number: slide_number});
		// console.log("Finding slide ", slide);
		if(slide===undefined) {
			// console.log("Inserting new slide ", slide_number, text_frames);
			Slide.insert({
				channel_id: channel_id,
				title: text_frames[0],
				slide_number: slide_number,
				notes: notes,
				text_frames: text_frames });
		}
		
	},
	
	poll: function(channel_id, slide_number, question, options, timeout) {
		// console.log("Poll ", question);
		// console.log("Options", options);
		var poll = Poll.findOne({channel_id: channel_id, slide_number: slide_number, 	question: question});
		var votes = [];
		for(var i=0; i<options.length; i++) {
			votes[i] = 0;
		}
		if(poll === undefined) {
			// console.log("Inserting new poll", question);
			Poll.insert({
				channel_id: channel_id,
				question: question, 
				options: options,
				votes: votes, 
				slide_number: slide_number,
				slide_id: Slide.findOne({channel_id: channel_id, slide_number: slide_number})._id,
				timeout: timeout,
				time_left: timeout
			});
		}
	},
	
	topic: function(channel_id, slide_number, subject) {
		Topic.insert({
			channel_id: channel_id,
			subject: subject,
			slide_number: slide_number,
			slide_id: Slide.findOne({channel_id: channel_id, slide_number: slide_number})._id
		});
		
	},
	
	register_vote: function(poll_id, option) {
		console.log("Vote", poll_id, options);
		var p = Poll.find({_id: poll_id});
		var i =0;
		while(p.options[i] != option) {
			i++;
		}
		p.votes[i]++;
		p.save();
	}
});

