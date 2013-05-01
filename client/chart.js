Template.chart.rendered = function () {
	console.log("RENDERED: ",this)
    var id = Session.get('currentPollId');
	var rp = Poll.findOne({_id: id});
	console.log("POLL: ", rp);
	var votes = Vote.find({poll_id: rp._id}).fetch();


	console.log("D3 ", d3.svg);
	console.log("Poll rendered", this);
	this.node = this.find("#canvas");
	
	var data = [
	  {
	    key: "Votes",
	    values: []
	  }
	];
	
	if(p.options == undefined) {
		return undefined;
	}
	
	for( i=0; i< p.options.length; i++) {
		votes = Vote.find({poll_id: id, option: p.options[i]}).fetch();
		data[0].values[i] =  {label: p.options[i], value: votes.length};
	}
	
	nv.addGraph(function() {
	  var chart = nv.models.discreteBarChart()
	      .x(function(d) { return d.label })
	      .y(function(d) { return d.value })
	      .staggerLabels(true)
	      .tooltips(false)
	      .showValues(true)

	  d3.select('#canvas svg')
	      .datum(data)
	    .transition().duration(500)
	      .call(chart);

	  nv.utils.windowResize(chart.update);

	  return chart;
	});
	
}


// Template.chart.preserve([".canvas"]);