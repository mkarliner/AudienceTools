if (Meteor.isClient) {
	Meteor.startup(function() {
		console.log("Client Started");
	})
	console.log("Hello!");
  Template.hello.greeting = function () {
    return "Welcome to audience.";
  };

  Template.hello.events({
    'click input' : function () {
      // template data, if any, is available in 'this'
      if (typeof console !== 'undefined')
        console.log("You pressed the button");
    }
  });
}

if (Meteor.isServer) {
  Meteor.startup(function () {
    // code to run on server at startup
	
  });
}
