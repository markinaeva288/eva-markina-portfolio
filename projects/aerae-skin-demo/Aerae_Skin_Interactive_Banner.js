(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"Aerae_Skin_Interactive_Banner_atlas_1", frames: [[0,112,248,71],[0,0,1958,110]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_2 = function() {
	this.initialize(ss["Aerae_Skin_Interactive_Banner_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["Aerae_Skin_Interactive_Banner_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.MC_Wave = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_2();
	this.instance.setTransform(832.05,9.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_1();
	this.instance_1.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MC_Wave, new cjs.Rectangle(0,0,979,55), null);


(lib.MC_Sun = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC56B").s().p("AlfFfQiSiRAAjOQAAjOCSiRQCSiSDNAAQDOAACSCSQCSCRAADOQAADOiSCRQiSCTjOAAQjNAAiSiTg");
	this.shape.setTransform(49.75,49.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MC_Sun, new cjs.Rectangle(0,0,99.5,99.5), null);


(lib.MC_Snowflake = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(2,1,1).p("AgKkEIAAD3IAAABIADAEIDuDaAgQgIIAGAAIADAAIFbAAAgLgMIgFAEIjxDIAgLgMIABAAIAAAEIAAENAjhjRIDWDFAlTgIIFDAAAgKgNIgBABADrjbIj1DO");
	this.shape.setTransform(34.025,26.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MC_Snowflake, new cjs.Rectangle(-1,-1,70.1,54.1), null);


(lib.MC_Product = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {flight:0,beach:1,winter:2};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hydration Cream", "7px 'Myanmar MN'", "#243852");
	this.text.textAlign = "center";
	this.text.lineHeight = 12;
	this.text.lineWidth = 122;
	this.text.parent = this;
	this.text.setTransform(63.4,40.6034,1.2867,1.2867);

	this.text_1 = new cjs.Text("AERAÉ\nCLOUD RESET", "8px 'Myanmar MN'", "#243852");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 13;
	this.text_1.lineWidth = 123;
	this.text_1.parent = this;
	this.text_1.setTransform(63.2278,3.8,1.2867,1.2867);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9AAD8").s().p("Ar5GFQg0AAAAgzIAAsJQN6BuLhhuIAAMJQAAAzgzAAQmEAzl8AAQl+AAl2gzg");
	this.shape.setTransform(63.475,34.1875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A179B2").s().p("ApAAtQjVgRgXgWQgCgDAAgCIAAgBQAAgCACgCIACgBQAbgXDPgQQCSgMC4gFIDYgBIAegBIAgABIDZABQC2AFCRAMQDXARAWAXQACACAAACIAAABQgBAZjuATQjuATlSAAQlQAAjwgTg");
	this.shape_1.setTransform(63.35,-27.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#8B79B2").s().p("AsuBBIAAisQAWAXDWARQDvASFRABQFRgBDvgSQDugTAAgZIAAgBQAAgDgCgDIACgBIADAAIAAC4IgDAAQlwA3mXAAQmWAAm9g3gAsuh3IABAAIgBABg");
	this.shape_2.setTransform(63.625,-16.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F98C75").s().p("ApBAtQjVgRgXgWQgDgDAAgCIAAgBQAAgCADgCIACgBQAbgXDPgQQCTgMC3gFIDZgBIAegBIAgABIDZABQC2AFCSAMQDXARAWAXQACACABACIAAABQgBAZjvATQjuATlTAAQlRAAjwgTg");
	this.shape_3.setTransform(63.6,-27.725);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E46F60").s().p("AswBAIAAirQAXAXDWARQDvASFTAAQFRAADvgSQDvgTAAgaIAAAAQAAgDgDgDIACgBIAEAAIAAC3IgDAAQlxA4mYAAQmXAAm+g4g");
	this.shape_4.setTransform(63.85,-16.3875);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF9B79").s().p("Ar7GGQgzAAAAgzIAAsLQN7BuLihuIAAMLQAAAzgzAAQmEAzl9AAQl+AAl4gzg");
	this.shape_5.setTransform(63.725,34.1875);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#8B79B2").s().p("AAAAAIABAAIgBAAg");
	this.shape_6.setTransform(-17.725,-28.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#4988B5").s().p("ApBAtQjXgQgWgXQgDgDAAgCIAAgBQAAgCADgCIABgBQAbgXDRgQQCSgMC3gFIDagCIAeAAIAgAAIDZACQC3AFCSAMQDXAQAWAYQADACAAACIAAABQgBAajvASQjvATlTAAQlSAAjvgTg");
	this.shape_7.setTransform(63.625,-28.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#496E9E").s().p("AsxBBIAAitQAXAYDWAQQDwATFSAAQFSAADwgTQDugSABgaIAAgBQAAgDgDgDIACAAIAEAAIAAC4IgDAAQlxA3mZAAQmXAAm/g3g");
	this.shape_8.setTransform(63.875,-16.85);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#7DABD5").s().p("Ar8GJQgzAAgBg0IAAsQQN9BvLkhvIAAMQQAAA0g0AAQmFAzl+AAQl+AAl4gzg");
	this.shape_9.setTransform(63.75,34.0875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1,p:{scaleX:1.2867,scaleY:1.2867,x:63.2278,y:3.8,text:"AERAÉ\nCLOUD RESET"}},{t:this.text,p:{scaleX:1.2867,scaleY:1.2867,x:63.4,y:40.6034,text:"Hydration Cream"}}]}).to({state:[{t:this.shape_6,p:{x:-17.725,y:-28.3}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.text_1,p:{scaleX:1.289,scaleY:1.289,x:63.4585,y:3.75,text:"AERAÉ\nSUNVEIL SPF 50"}},{t:this.text,p:{scaleX:1.289,scaleY:1.289,x:63.6,y:40.5114,text:"Water-Resistant"}}]},1).to({state:[{t:this.shape_6,p:{x:-17.825,y:-28.85}},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.text_1,p:{scaleX:1.2907,scaleY:1.2982,x:63.5202,y:3.4,text:"AERAÉ\nBARRIER MELT"}},{t:this.text,p:{scaleX:1.2907,scaleY:1.2982,x:63.6,y:40.4935,text:"Cold Defense Balm"}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.1,-34.7,163.79999999999998,113.2);


(lib.MC_InfoCard = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"flight":0,"beach":1,"winter":2};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Comfort for dry cabin air", "bold 8px 'Arial'", "#49657D");
	this.text.textAlign = "center";
	this.text.lineHeight = 11;
	this.text.lineWidth = 175;
	this.text.parent = this;
	this.text.setTransform(96.75,22.4);

	this.text_1 = new cjs.Text("LONG-FLIGHT HYDRATION", "bold 10px 'Arial'", "#243852");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 13;
	this.text_1.lineWidth = 175;
	this.text_1.parent = this;
	this.text_1.setTransform(96.75,4.3);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.647)").s().p("AuWDIQguAAAAgyIAAkrQAAgyAuAAIctAAQAuAAAAAyIAAErQAAAyguAAg");
	this.shape.setTransform(96.5,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text_1,p:{text:"LONG-FLIGHT HYDRATION"}},{t:this.text,p:{text:"Comfort for dry cabin air"}}]}).to({state:[{t:this.shape},{t:this.text_1,p:{text:"WATER-RESISTANT SPF 50"}},{t:this.text,p:{text:"Made for sun, salt & heat"}}]},1).to({state:[{t:this.shape},{t:this.text_1,p:{text:"COLD DEFENSE BARRIER"}},{t:this.text,p:{text:"Soft, protected skin in winter"}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,193,40);


(lib.MC_Cloud = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AmoKCQhFgtgqgzQiaBFjDAAQkTAAjDiLQjDiLAAjFQAAjEDDiLQDDiLETAAQBNAABHALQAUimCRh7QCpiODuAAQDtAACoCOQBiBSApBmQBRgkBgAAQC1AACACAQBtBtARCSQC7AZCTBIQDgBvAACeQAACdjgBwQjgBvk9AAQi5AAiagmIgWAPQiwBxj4AAQj4AAiwhxg");
	this.shape.setTransform(154.975,75.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MC_Cloud, new cjs.Rectangle(0,0,310,151), null);


(lib.BTN_Winter = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("WINTER", "bold 12px 'Arial'", "#1E3954");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 105;
	this.text.parent = this;
	this.text.setTransform(62.25,11.05);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("Ao5i9IRzAAQAyAAAAAyIAAEXQAAAygyAAIxzAAQgyAAAAgyIAAkXQAAgyAyAAg");
	this.shape.setTransform(61.975,19);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0EBF8").s().p("Ao5C+QgyAAAAgyIAAkXQAAgyAyAAIRzAAQAyAAAAAyIAAEXQAAAygyAAg");
	this.shape_1.setTransform(61.975,19);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,126,40);


(lib.BTN_Flight = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("FLIGHT", "bold 12px 'Arial'", "#243852");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 104;
	this.text.parent = this;
	this.text.setTransform(62.5,10.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("Aoxi4IRjAAQAyAAAAAyIAAENQAAAygyAAIxjAAQgyAAAAgyIAAkNQAAgyAyAAg");
	this.shape.setTransform(61.225,18.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CEEDF8").s().p("AoxC5QgyAAAAgyIAAkNQAAgyAyAAIRjAAQAyAAAAAyIAAENQAAAygyAAg");
	this.shape_1.setTransform(61.225,18.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,124.5,39);


(lib.BTN_Beach = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("BEACH", "bold 12px 'Arial'", "#243852");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 101;
	this.text.parent = this;
	this.text.setTransform(61.95,10.65);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("Ao0jAIRpAAQAyAAAAAyIAAEdQAAAygyAAIxpAAQgyAAAAgyIAAkdQAAgyAyAAg");
	this.shape.setTransform(61.475,19.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFE3D6").s().p("Ao0DBQgyAAAAgzIAAkbQAAgzAyAAIRpAAQAyAAAAAzIAAEbQAAAzgyAAg");
	this.shape_1.setTransform(61.475,19.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,125,40.5);


(lib.MC_Environment = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"flight":0,"beach":1,"winter":2};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Winter_Decor
	this.instance = new lib.MC_Snowflake();
	this.instance.setTransform(606.5,51.15,0.6486,0.6486,0,0,0,34,26.2);

	this.instance_1 = new lib.MC_Snowflake();
	this.instance_1.setTransform(937.5,38.15,0.6785,0.6785,0,0,0,34,26.1);

	this.instance_2 = new lib.MC_Snowflake();
	this.instance_2.setTransform(937.5,141.15,0.7944,0.7944,0,0,0,34,26.1);

	this.instance_3 = new lib.MC_Snowflake();
	this.instance_3.setTransform(358.5,44.25,0.9119,0.9119,0,0,0,34,26.1);

	this.instance_4 = new lib.MC_Snowflake();
	this.instance_4.setTransform(815.5,72.3,1,1,0,0,0,34,26.1);

	this.instance_5 = new lib.MC_Snowflake();
	this.instance_5.setTransform(110.55,151.15,0.7944,0.7944,0,0,0,34,26.1);

	this.instance_6 = new lib.MC_Snowflake();
	this.instance_6.setTransform(49.55,38.2,0.6486,0.6486,0,0,0,34,26.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F5FAFF").s().p("EhMeAESIAAojMCY9AAAIAAIjg");
	this.shape.setTransform(489.475,227.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]},2).wait(1));

	// Beach_Decor
	this.instance_7 = new lib.MC_Wave();
	this.instance_7.setTransform(489.4,227.45,1,1,0,0,0,489.4,27.4);

	this.instance_8 = new lib.MC_Sun();
	this.instance_8.setTransform(914.3,62.9,1,1,0,0,0,49.8,49.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.instance_7}]},1).to({state:[]},1).wait(1));

	// Flight_Decor
	this.instance_9 = new lib.MC_Cloud();
	this.instance_9.setTransform(861.05,54.6,0.5762,0.5762,0,0,0,155,75.5);

	this.instance_10 = new lib.MC_Cloud();
	this.instance_10.setTransform(485.1,49.7,0.4084,0.4084,0,0,0,155.1,75.9);

	this.instance_11 = new lib.MC_Cloud();
	this.instance_11.setTransform(88.1,52.95,0.4534,0.4534,0,0,0,155.1,75.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).to({state:[]},1).wait(2));

	// Base_Color
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0F3FF").s().p("EhMeAT7MAAAgn1MCY9AAAMAAAAn1g");
	this.shape_1.setTransform(489.475,127.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BDECEF").s().p("EhMeAT7MAAAgn1MCY9AAAMAAAAn1g");
	this.shape_2.setTransform(489.475,127.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#DCE8F7").s().p("EhMeAT7MAAAgn1MCY9AAAMAAAAn1g");
	this.shape_3.setTransform(489.475,127.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1}]}).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,979,255.1);


// stage content:
(lib.Aerae_Skin_Interactive_Banner = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.stop();
		
		this.environment_mc.gotoAndStop("flight");
		this.product_mc.gotoAndStop("flight");
		this.info_mc.gotoAndStop("flight");
		
		this.flight_btn.addEventListener("click", showFlight.bind(this));
		this.beach_btn.addEventListener("click", showBeach.bind(this));
		this.winter_btn.addEventListener("click", showWinter.bind(this));
		
		function showFlight() {
		  this.environment_mc.gotoAndStop("flight");
		  this.product_mc.gotoAndStop("flight");
		  this.info_mc.gotoAndStop("flight");
		}
		
		function showBeach() {
		  this.environment_mc.gotoAndStop("beach");
		  this.product_mc.gotoAndStop("beach");
		  this.info_mc.gotoAndStop("beach");
		}
		
		function showWinter() {
		  this.environment_mc.gotoAndStop("winter");
		  this.product_mc.gotoAndStop("winter");
		  this.info_mc.gotoAndStop("winter");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Brand_Logo
	this.text = new cjs.Text("CARE FOR EVERY CLIMATE", "bold 9px 'Arial'", "#49657D");
	this.text.textAlign = "center";
	this.text.lineHeight = 12;
	this.text.lineWidth = 189;
	this.text.parent = this;
	this.text.setTransform(245.5,54.05);

	this.text_1 = new cjs.Text("AERAÉ SKIN", "bold 18px 'Arial'", "#243852");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 22;
	this.text_1.lineWidth = 189;
	this.text_1.parent = this;
	this.text_1.setTransform(245.5,25.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text_1},{t:this.text}]}).wait(1));

	// Headline
	this.text_2 = new cjs.Text("Where is your skin\ngoing today?", "bold 20px 'Arial'", "#243852");
	this.text_2.textAlign = "center";
	this.text_2.lineHeight = 24;
	this.text_2.lineWidth = 202;
	this.text_2.parent = this;
	this.text_2.setTransform(244.05,131.05);

	this.timeline.addTween(cjs.Tween.get(this.text_2).wait(1));

	// Climate_Buttons
	this.winter_btn = new lib.BTN_Winter();
	this.winter_btn.name = "winter_btn";
	this.winter_btn.setTransform(692.45,173.05,1,1,0,0,0,62,19);
	new cjs.ButtonHelper(this.winter_btn, 0, 1, 1);

	this.beach_btn = new lib.BTN_Beach();
	this.beach_btn.name = "beach_btn";
	this.beach_btn.setTransform(692.95,121.6,1,1,0,0,0,61.5,19.2);
	new cjs.ButtonHelper(this.beach_btn, 0, 1, 1);

	this.flight_btn = new lib.BTN_Flight();
	this.flight_btn.name = "flight_btn";
	this.flight_btn.setTransform(693.15,70.55,1,1,0,0,0,61.2,18.5);
	new cjs.ButtonHelper(this.flight_btn, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.flight_btn},{t:this.beach_btn},{t:this.winter_btn}]}).wait(1));

	// Product_Info
	this.info_mc = new lib.MC_InfoCard();
	this.info_mc.name = "info_mc";
	this.info_mc.setTransform(245.5,104.05,1,1,0,0,0,96.5,20);

	this.timeline.addTween(cjs.Tween.get(this.info_mc).wait(1));

	// Product_Shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(53,81,107,0.2)").s().p("AocBlQjggqAAg7QAAg7DggqQDfgqE9AAQE9AADgAqQDgAqAAA7QAAA7jgAqQjgArk9AAQk9AAjfgrg");
	this.shape.setTransform(485.05,228.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Product_Main
	this.product_mc = new lib.MC_Product();
	this.product_mc.name = "product_mc";
	this.product_mc.setTransform(485.05,167.1,1,1,0,0,0,63.5,43.6);

	this.timeline.addTween(cjs.Tween.get(this.product_mc).wait(1));

	// BG_Environment
	this.environment_mc = new lib.MC_Environment();
	this.environment_mc.name = "environment_mc";
	this.environment_mc.setTransform(484.45,125.55,1,1,0,0,0,489.4,127.5);

	this.timeline.addTween(cjs.Tween.get(this.environment_mc).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(480.1,123.1,493.9,129.9);
// library properties:
lib.properties = {
	id: 'E7A852B3DF6D4F3A88CEF65DE260CBDA',
	width: 970,
	height: 250,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Aerae_Skin_Interactive_Banner_atlas_1.png", id:"Aerae_Skin_Interactive_Banner_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['E7A852B3DF6D4F3A88CEF65DE260CBDA'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;