Meteor.Router.add({
	'/': 	'channels',
	'/channels/:id': function(id) {
		Session.set('currentChannelId', id);
		return 'slides';
	},
	'/channels/:id/dashboard': function(id) {
		Session.set('currentChannelId', id);
		return 'dashboard';
	},
	'/channels/:id/delete': function(id) {
		console.log("Removing channel ", id)
		Channel.remove(id);
		return 'channels';
	},
	'/slides': 		'slides',
	'/slide/:id': function(id) {
		Session.set('currentSlideId', id);
		return 'slide';
	},
	'/polls': 	'polls',
	'/polls/:id': function(id){
		Session.set('currentPollId', id);
		return 'poll';
	},
	'/topics': 'topics',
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
	'/about': 		function() {
		if(Session.get('aboutUs')) {
			return 'aboutUs';
		} else {
			return 'aboutThem';
		}
	}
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
	// console.log('Channel: ', channel_id);
	if(channel_id !=  undefined) {
		return page;
	} else {
		return 'channels';
	}
}
});

Meteor.Router.filter('checkLoggedIn');
Meteor.Router.filter('checkChannelSelected');