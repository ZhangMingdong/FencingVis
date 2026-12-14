
module.exports = function(app) {
	app.get('/ContourPlot',function(req,res){
        res.sendfile('./Contour Plot.html');
    });
    app.get('/HexagonalBinning',function(req,res){
        res.sendfile('./Hexagonal Binning.html');
    });
    app.get('/stackedBarChart',function(req,res){
        res.sendfile('./StackedBarChart.html');
    });
    app.get('/showReel',function(req,res){
        res.sendfile('./showReel.html');
    });
    app.get('/treemap',function(req,res){
        res.sendfile('./Treemap.html');
    });
    app.get('/HierarchicalPartitionLayout',function(req,res){
        res.sendfile('./Hierarchical Partition Layout.html');
    });
    app.get('/SunBurst',function(req,res){
        res.sendfile('./SunBurst.html');
    });
    app.get('/SimpleBarChartWithInteraction',function(req,res){
        res.sendfile('./SimpleBarChartWithInteraction.html');
    });
    app.get('/simpleToolTip',function(req,res){
        res.sendfile('./simpleToolTip.html');
    });
    app.get('/HorizontalStackedBarChart',function(req,res){
        res.sendfile('./HorizontalStackedBarChart.html');
    });
    app.get('/simpleAnimation',function(req,res){
        res.sendfile('./simpleAnimation.html');
    });
    app.get('/chainTransition',function(req,res){
        res.sendfile('./chainTransition.html');
    });
    app.get('/basicTactics',function(req,res){
        res.sendfile('./basicTactics.html');
    });

    app.get('/DirectedGraphEditor',function(req,res){
        res.sendfile('./DirectedGraphEditor.html');
    });
    app.get('/directionalArrows',function(req,res){
        res.sendfile('./directionalArrows.html');
    });
    app.get('/movingArrow',function(req,res){
        res.sendfile('./movingArrow.html');
    });
    app.get('/collapsibleTree',function(req,res){
        res.sendfile('./collapsibleTree.html');
    });
    app.get('/chord',function(req,res){
        res.sendfile('./chord.html');
    });
    app.get('/ribbon',function(req,res){
        res.sendfile('./ribbon.html');
    });
    app.get('/sankey',function(req,res){
        res.sendfile('./sankey.html');
    });
    app.get('/brush_zoom', function (req, res) {
        res.sendfile('./examples/brush_zoom.html'); // load the single view file (angular will handle the page changes on the front-end)
    });
    // the old version
    app.get('/v1', function (req, res) {
        res.sendfile('./mainFencing.html'); // load the single view file (angular will handle the page changes on the front-end)
    });
    // for multibouts comparison
    app.get('/comparison', function (req, res) {
        res.sendfile('./MultiBouts.html'); // load the single view file (angular will handle the page changes on the front-end)
    });
	// application -------------------------------------------------------------
	app.get('*', function (req, res) {
	    console.log("-----get* from "+req.host+" at "+Date());

		//res.sendfile('./mainFencing.html'); // load the single view file (angular will handle the page changes on the front-end)
        res.sendfile('./main2.html');
	});



};



























