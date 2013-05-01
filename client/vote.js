// Template.vote.options = function() {
// 	return ["one", "two"];
// }

Template.vote.userName = function() {
	u = Session.get('currentUserName');
	return u;
}