// set up ======================================================================
var express  = require('express');
var app      = express(); 								// create our app w/ express
//var mongoose = require('mongoose'); 					// mongoose for mongodb
var port  	 = process.env.PORT || 8082; 				// set the port
//var database = require('./config/database'); 			// load the database config

var morgan = require('morgan'); 		// log requests to the console (express4)
var bodyParser = require('body-parser'); 	// pull information from HTML POST (express4)
var methodOverride = require('method-override'); // simulate DELETE and PUT (express4)

// configuration ===============================================================
//mongoose.connect(database.url); 	// connect to mongoDB database on modulus.io


app.use(express.static(__dirname)); 				// set the static files location /public/img will be /img for users
app.use(morgan('dev')); 										// log every request to the console
app.use(bodyParser.urlencoded({'extended':'true'})); 			// parse application/x-www-form-urlencoded
app.use(bodyParser.json()); 									// parse application/json
app.use(bodyParser.json({ type: 'application/vnd.api+json' })); // parse application/vnd.api+json as json
app.use(methodOverride());

// routes ======================================================================
require('./app/routes.js')(app);

// listen (start app with node server.js) ======================================
var server = app.listen(port, function(){
	console.log("App listening on port " + port);
	console.log("  main          : http://localhost:" + port + "/");
	console.log("  multi bouts   : http://localhost:" + port + "/MultiBouts");
	console.log("  basic tactics : http://localhost:" + port + "/basicTactics");
});

// fail with a readable message instead of a raw stack trace
server.on('error', function(err){
	if(err.code === 'EADDRINUSE'){
		console.error("");
		console.error("[错误] 端口 " + port + " 已被占用——很可能已经有一个本项目的服务在运行。");
		console.error("       请先用浏览器打开 http://localhost:" + port + "/ 确认；");
		console.error("       要重启的话，先关掉那个黑窗口（或在任务管理器结束占用该端口的 node.exe），再启动本脚本。");
		console.error("       也可以用别的端口：  set PORT=8090 ^&^& node server.js");
		console.error("");
		process.exit(1);
	}
	throw err;
});

