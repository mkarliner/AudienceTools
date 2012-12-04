Meteor.Router.add({
	'/': 	'channels',
	'/channels/:id': function(id) {
		Session.set('currentChannelId', id);
		return 'slides';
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
	'/about': 		function() {
		if(Session.get('aboutUs')) {
			return 'aboutUs';
		} else {
			return 'aboutThem';
		}
	}
});