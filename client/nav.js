Template.header.events = {
	'click #channels': function() {
		// console.log("Channel button clicked", this.event);
		Meteor.Router.to('/channels');
	},
	'click #slides': function(event) {
		Meteor.Router.to('/slides');
	},
	'click #polls': function(event) {
	Session.set("activeSection", "polls");
		Meteor.Router.to('/polls');
	},
	'click #questions': function(event) {
		Meteor.Router.to('/questions');
	},
	'click #topics': function(event){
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

Template.header.activeTab = function(section) {
	var s = Session.get("activeSection");
	console.log("TAB: ", s, section);
	if(s == section) {
		return "active";
	} else {
		return "";
	}	
}

Template.nav.userName = function() {
	u = Session.get('currentUserName');
	return u ? u : "Anonymous";
}

Template.header.currentChannel = function() {
	var chan = Channel.findOne(Session.get('currentChannelId'));
	if(chan == undefined) {
		return {name: "Select a Channel"}   ;
	} else {
		return chan;
	}
}

Template.footer.hostname = function() {
	return window.location.hostname;
}