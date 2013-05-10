if (Meteor.is_client) {

Meteor.Router.add({
	'/': 	'channels',
	'/channels/new': function(id) {
		console.log("New Channel");
		return 'newchannel';
	},
	'/channels/:id': function(id) {
		Session.set('currentChannelId', id);
		return 'channel';
	},
	'/channels/:id/dashboard': function(id) {
		Session.set('currentChannelId', id);
		return 'dashboard';
	},
	'/channels/:id/delete': function(id) {
		console.log("Removing channel ", id);
		polls = Poll.find({channel_id: id});
		for(var p=0; p < polls.length; p++) {
			console.log("Removing poll ", polls[p]._id);
			Poll.remove(polls[p]._id);
		}
		console.log("CHAN:", id);
		Channel.remove(id);
		return 'channels';
	},
	'/channels': function() {
		return 'channels';
	},
	'/slides': 		'slides',
	'/slide/:id': function(id) {
		Session.set('currentSlideId', id);
		return 'slide';
	},
	'/polls/new': function(id) {
		console.log("New Poll");
		return 'newpoll';
	},
	'/polls': 	'polls',
	'/polls/:id': function(id){
		Session.set('currentPollId', id);
		return 'poll';
	},
	'/poll': 'poll',
	'/options/new': 'newoption',
	'/topics': 'topics',
	'/topics/new': function() {
		return 'newtopic';
	},
	'/topics/:id': function(id){
		Session.set('currentTopicId', id);
		return 'topic';
	},
	'/questions': 'questions',
	'/questions/new': 'new_question',
	'/questions/:id': function(id) {
		Session.set('currentQuestionId', id);
		return 'question';
	},
	'/question/:id': function(id) {
		Session.set('currentQuestionId', id);
		return 'question';
	},
	'/question/:id/delete': function(id) {
		console.log("Removing question ", id);

		Question.remove(id);
		return 'channels';
	},
	'/about': 		function() {
		if(Session.get('aboutUs')) {
			return 'aboutUs';
		} else {
			return 'aboutThem';
		}
	},
	'/login': 'login',
	'*': "not found"
});


Meteor.Router.filters({
  'checkLoggedIn': function(page) {
    if (Meteor.user()) {
      if (Meteor.user().loading) {
        return 'loading';
      } else {
        return page;
      }
    } else {
      return 'signin';
    }
  },

  'checkChannelSelected': function(page) {
	var channel_id = Session.get('currentChannelId');
	console.log('Channel: ', channel_id);
	console.log("PAGE: ", page);
	if(channel_id !=  undefined || page == "newchannel" || page == "login") {
		return page;
	} else {
		return 'channels';
	}
}
});

// Meteor.Router.filter('checkLoggedIn');
Meteor.Router.filter('checkChannelSelected');

}