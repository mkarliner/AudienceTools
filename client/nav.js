Template.nav.events = {
	'click #channels': function() {
		// console.log("Channel button clicked", this.event);
		Meteor.Router.to('/channels');
	},
	'click #slides': function() {
		Meteor.Router.to('/slides');
	},
	'click #polls': function() {
		Meteor.Router.to('/polls');
	},
	'click #questions': function() {
		Meteor.Router.to('/questions');
	},
	'click #topics': function(){
		Meteor.Router.to('/topics');
	},
},

Template.nav.currentChannel = function() {
	if(Session.get('currentChannelId') != undefined) {
		return true;
	} else {
		return false;
	}
},

Template.nav.userName = function() {
	u = Session.get('currentUserName');
	return u ? u : "Anonymous";
}