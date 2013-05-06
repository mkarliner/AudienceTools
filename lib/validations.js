Regulate('channelForm', [
  {
    name: 'name',
    min_length: 2,
    max_length: 50,
    display_as: 'Name',
    display_error: '#username-error'
  }
]);

Regulate('pollForm', [
  {
    name: 'question',
	min_length: 2,
    max_length: 50,
    display_as: 'Question',
    display_error: '#question-error'
  }
]);

Regulate('optionForm', [
  {
    name: 'option',
	min_length: 3,
    max_length: 40,
    display_as: 'Option',
    display_error: '#option-error'
  }
]);

Regulate('voteForm', [
	{
		name: "Your Name",
		min_length: 5,
		max_length: 40,
		display_error: "#name-error"},
	{
		name: "option",
		display_error: "#option-error"
	}
]);

Regulate('userForm', [
	{
		name: "email",
		min_length: 7,
		max_length: 40,
		display_error: "#email-error"},
]);

Regulate('topicForm', [
	{
		name: "Subject",
		min_length: 5,
		max_length: 40,
		display_error: "#subject-error"
	}
]);