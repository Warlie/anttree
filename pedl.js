	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/2002/07/owl',1);
	var pedlOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedlOnt,'http://www.w3.org/2006/05/pedl-lib');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedlOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','PEDL-Lib');
 de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#comment','Program Element Device Language');
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/1999/xlink',2);
 	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Instance-Function',
	'Instance-Function',
	'Class, which is direct a function',
	'http://www.w3.org/2002/07/owl#Class');
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Functional-Class',
	'pedl:Functional-Class',
	'Class, which is direct a function',
	'http://www.w3.org/2002/07/owl#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Object_Class',
	'pedl:Object_Class',
	'signs an object with functions to call',
	'http://www.w3.org/2002/07/owl#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'pedl:Object_Function',
	'function of a Object Class',
	'http://www.w3.org/2002/07/owl#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 		
 	  	var mysom = som;
 	  	var arg = new Array();
 	  	var pedl_type = null;

 	  	var activateGraph = null;
 	  	var functionToCall = null;
  		
  		
  		mysom.currentObject.onClick = function( type , message )
  		{
		}
		
		mysom.currentObject.onDeactivate = function( type , message )
  		{
		}
		
		mysom.currentObject.onActivate = function( type , message )
  		{
  		  var arguments = new Array();

  		  for(var i = 0; arg.length > i;i++)
  		  {

  		  if(arg[i].successor != undefined)
  	  		{
  	  			arguments[arguments.length] = arg[i].successor;
  	  			//console.error(arg[i].successor.toString());
  	  		}
  	  		else if(arg[i]['valueOf'] != undefined)
  	  			arguments[arguments.length] = arg[i].valueOf(); 

  		  
  		  }
  		  
  		  
  		 
  		  

  		  
  		  var coll = this.getName().split(".");

		  if(coll.length > 0)
  		  if (this.container.length >  0)
 	  	  {

 	  	    if(this.getContainerOwner(0)[coll[coll.length - 1]] != undefined)
 	  	    this.getContainerOwner(0)[coll[coll.length - 1]].apply(this.getContainerOwner(0)[coll[coll.length - 1]],arguments);
 	  	  
 	  	  } 

  		  
 		}
		
		mysom.currentObject.getDatatype = function()
		{
			return pedl_type || 'http://www.w3.org/2000/01/rdf-schema#Resource';
		}

		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			var name = message.getRequester().getName();
			if(message.getRequester().isSubObjectOf('http://www.w3.org/2006/05/pedl-lib#object_parameter'))
				arg[arg.length] = message.getRequester();
			if(name == 'http://www.w3.org/2006/05/pedl-lib#datatype')
				pedl_type = message.getRequester().successor
				          ? message.getRequester().successor.getName()
				          : message.getRequester().toString();
		}
 		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			

		  if(message.getRequester().isSubObjectOf('http://www.w3.org/2006/05/pedl-lib#object_parameter'))
		  	  arg[arg.length] = message.getRequester();

	  
		  //alert("getit");
		  
		  
		  //if(message.getRequester().isSubObjectOf('http://www.w3.org/2006/05/pedl-lib#call_function'))
		  //{
		//  var URI =  this;
		  //
		// while (URI.container.length > 0)
 	  	//{
 	  	//  URI = URI.getContainerOwner(0);
 	  	  
 	  	//} 
 	  	//alert(URI);
		    //alert(message.getRequester());
		    //signURI()
		  //}
		  //alert("getit");
		  //dataGraph = message.getRequester();
		
		}
	});
	
	// rdfs:Datatype must be registered before it can be used as a parent class
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2000/01/rdf-schema#Datatype',
	'rdfs:Datatype',
	'W3C datatype base class',
	'http://www.w3.org/2002/07/owl#Class');

	// pedl:Datatype — extends rdfs:Datatype beyond literals to arbitrary PEDL objects
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2000/01/rdf-schema#Datatype',
	'http://www.w3.org/2006/05/pedl-lib#Datatype',
	'pedl:Datatype',
	'Superclass for all PEDL data types (extends rdfs:Datatype beyond literals)',
	'http://www.w3.org/2000/01/rdf-schema#Datatype');

	// pedl:datatype — property to declare the data type of a parameter or function result
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'pedl:datatype',
	'Declares the pedl:Datatype of a parameter or function result',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.w3.org/2000/01/rdf-schema#range',
	'http://www.w3.org/2006/05/pedl-lib#Datatype' );

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'pedl:Object_Parameter',
	'Parameter of a function',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{

 	  	var mysom = som;
 	  	var arg;
 	  	var parse_xsd  = null;
 	  	var pedl_type  = null;   // pedl:datatype — defaults to rdfs:Resource



  		mysom.currentObject.valueOf = function()
  		{

  		if(parse_xsd)
  		  if(parse_xsd['onActivate'] != undefined)
  		    return parse_xsd.onActivate( '*' , new de.auster_gmbh.library.tools.eventObject('onActivate',this,arg));
  		return arg;
		}

		mysom.currentObject.getDatatype = function()
		{
			return pedl_type || 'http://www.w3.org/2000/01/rdf-schema#Resource';
		}


		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
		if(message.getRequest() == 'setBagLiteral')arg = message.getRequester();
		}

		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
		  var name = message.getRequester().getName();
		  if(name == 'http://www.w3.org/1999/02/22-rdf-syntax-ns#datatype')
		    parse_xsd = message.getRequester();
		  if(name == 'http://www.w3.org/2006/05/pedl-lib#datatype')
		    pedl_type = message.getRequester().successor
		              ? message.getRequester().successor.getName()
		              : message.getRequester().toString();
		}

	});

	// Default datatype for object_parameter and Object_Function is rdfs:Resource
	// (specialised per class when building concrete objects like ate:SPARQL)
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.w3.org/2000/01/rdf-schema#Resource' );

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.w3.org/2000/01/rdf-schema#Resource' );

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#hasFunction',
	'pedl:hasFunction',
	'relation between pedl:class and its functions',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq',
	'http://www.w3.org/2006/05/pedl-lib#Functions',
	'pedl:Functions',
	'contains functions',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq');
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'pedl:Class',
	'Class, which offers special behaviors',
	'http://www.w3.org/2002/07/owl#Class');

	// Object_Class is a pedl:Class (can carry hasFunction declarations)
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#Object_Class',
	'http://www.w3.org/2000/01/rdf-schema#subClassOf',
	'http://www.w3.org/2006/05/pedl-lib#Class' );
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.w3.org/2006/05/pedl-lib#Result',
	'pedl:Result',
	'result of function',
	'http://www.w3.org/2002/07/owl#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#script',
	'pedl:script',
	'groundproperty for script extensions',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var activateGraph = null;
 	  	var functionToCall = null;
  		
  		
  		mysom.currentObject.onClick = function( type , message )
  		{
		}
		
		mysom.currentObject.onDeactivate = function( type , message )
  		{
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
		if(message.getRequest() == 'setBagLiteral')
		{
		//alert(this.container[0].getName() + " \n" + message.getRequester());
		
		if(message.getRequester().toString().substring(0,13) == 'function(som)')
		{
			//try {
			var tmp = new Function("som",message.getRequester().toString().substring(14,message.getRequester().toString().length - 1));
			this.container[0].clazz.prototype.script_prototype = tmp;
			//}catch (error) {alert(error);}
		}
		else
		{
			//try {

			eval(message.getRequester().toString());
			//}catch (error) {alert(error);}

			
			
		}
		
		}
		
		
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
		//alert("script/getNewPropertyEvent");
		}
		
		mysom.currentObject.onActivate = function( type , message )
  		{
  		//alert("script/onActivate");
 		}
 		
 		mysom.currentObject.onInitialisation = function( type , message )
  		{
  		//alert("script/init" + this.getName());
 		}
 	}
 	);
 	
 	de.auster_gmbh.semanticelement.semantic_web.setManuallyGraph(
 	 de.auster_gmbh.semanticelement.semantic_web.getObjByRepresentationObj('http://www.w3.org/2006/05/pedl-lib#hasFunction'),
 	 de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2000/01/rdf-schema#range' ),
 	 de.auster_gmbh.library.owl.createUnionOf(
 	  undefined,
 	  de.auster_gmbh.semanticelement.semantic_web.getObjByRepresentationObj('http://www.w3.org/2006/05/pedl-lib#Instance-Function'),
 	  de.auster_gmbh.semanticelement.semantic_web.getObjByRepresentationObj('http://www.w3.org/2006/05/pedl-lib#Functions')));
 	 
 	 

 	
 	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
 	'http://www.w3.org/2006/05/pedl-lib#hasFunction',
 	'http://www.w3.org/2000/01/rdf-schema#domain',
 	'http://www.w3.org/2006/05/pedl-lib#Class' )

	// object_parameter: domain = Object_Function (functions have parameters),
	//                   range  = rdfs:Resource   (parameter values are resources)
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.w3.org/2000/01/rdf-schema#domain',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function' );

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.w3.org/2000/01/rdf-schema#range',
	'http://www.w3.org/2000/01/rdf-schema#Resource' );

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#pipe_in',
	'pedl:pipe_in',
	'transports a dataset to domain',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var eventNames = [];
 	  	var container = null;
 	  	var pendingDOMEvents = [];

 	  	var semanticEventNames = ['onActivate','onDeactivate','onInitialisation','onClick','ondblClick','onFinish'];

 	  	var bindDOMEvents = function() {
 	  		//console.debug('[pipe_in] bindDOMEvents container=', container, 'graphicElement=', container && container.graphicElement, 'pending=', pendingDOMEvents);
 	  		if(!container || !container.graphicElement || pendingDOMEvents.length === 0) return;
 	  		pendingDOMEvents.forEach(function(domEvent) {
 	  			//console.debug('[pipe_in] addEventListener', domEvent, 'on', container.graphicElement);
 	  			container.graphicElement.addEventListener(domEvent, function(e) {
 	  				mysom.currentObject.onActivate('*',
 	  					new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject, e.target.value));
 	  			});
 	  		});
 	  		pendingDOMEvents = [];
 	  	};

 	  	var registerEvents = function() {
 	  		//console.debug('[pipe_in] registerEvents container=', container, 'eventNames=', eventNames);
 	  		if(!container || eventNames.length === 0) {
 	  			console.warn('[pipe_in] registerEvents ABORT: container=', container, 'eventNames=', eventNames);
 	  			return;
 	  		}
 	  		eventNames.forEach(function(eventName) {
 	  			// onLoaded = fire once when DOM element is ready
 	  			var targetEvent = (eventName === 'onLoaded') ? 'onInitialisation' : eventName;
 	  			//console.debug('[pipe_in] wiring', eventName, '->', targetEvent, 'on container');
 	  			if(semanticEventNames.indexOf(targetEvent) >= 0) {
 	  				var prev = container[targetEvent] || null;
 	  				container[targetEvent] = function(type, message) {
 	  					if(prev) prev.call(this, type, message);
 	  					var ctx = (message && message.getContext) ? message.getContext() : null;
 	  					if (ctx === null || ctx === undefined)
 	  						ctx = (this.graphicElement) ? this.graphicElement.value :
 	  						      (container && container.graphicElement) ? container.graphicElement.value : null;
 	  					mysom.currentObject.onActivate('*',
 	  						new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject, ctx));
 	  				};
 	  			} else {
 	  				pendingDOMEvents.push(eventName.replace(/^on/i, '').toLowerCase());
 	  			}
 	  		});
 	  		if(pendingDOMEvents.length > 0) {
 	  			//console.debug('[pipe_in] deferring DOM events to onInitialisation:', pendingDOMEvents);
 	  			var prevInit = container.onInitialisation || null;
 	  			container.onInitialisation = function(type, message) {
 	  				if(prevInit) prevInit.call(this, type, message);
 	  				bindDOMEvents();
 	  			};
 	  			container._pipeInPatched = true;
 	  			//console.debug('[pipe_in] onInitialisation patched on container._pipeInPatched=', container._pipeInPatched, 'innerID=', container.innerID);
 	  		}
 	  	};

		mysom.currentObject.getNewPropertyEvent = function(type, message) {
			if(message.getRequester().getName() == 'http://www.w3.org/2006/05/pedl-lib#event') {
				eventNames = message.getRequester().successor.toString()
					.split(',').map(function(s){ return s.trim(); });
				//console.debug('[pipe_in] getNewPropertyEvent: eventNames=', eventNames, 'antecessor=', mysom.currentObject.antecessor);
				// antecessor is set by connect() before this fires
				if(!container && mysom.currentObject.antecessor)
					container = mysom.currentObject.antecessor;
				registerEvents();
			}
		};

		mysom.currentObject.getNewContainerEntryEvent = function(type, message) {
			container = message.getRequester();
			//console.debug('[pipe_in] getNewContainerEntryEvent: container=', container);
			registerEvents();
		};

		mysom.currentObject.onActivate = function(type, message) {
			var succ = mysom.currentObject.successor;
			var val = (message && message.getContext) ? message.getContext() : null;
			if(val === null || val === undefined) {
				val = (container && container.graphicElement) ? container.graphicElement.value : null;
			}
			//console.debug('[pipe_in] onActivate succ=', succ, 'val=', val);
			if(succ && succ.onActivate) {
				succ.onActivate('*',
					new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject, val));
			} else {
				console.warn('[pipe_in] onActivate BLOCKED: succ=', succ);
			}
		};
 	}
 	);

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.w3.org/2006/05/pedl-lib#pipe',
	'pedl:pipe',
	'a data-pipe',
	'http://www.w3.org/2006/05/pedl-lib#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var outlets    = []; // [{outlet, targetType}]
 	  	var converters = {}; // 'fromType:toType' → fn(data) → convertedData

		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			var prop = message.getRequester();
			if(prop.getName() == 'http://www.w3.org/2006/05/pedl-lib#pipe_out' && prop.antecessor) {
				var already = outlets.some(function(e){ return e.outlet === prop.antecessor; });
				if(!already) {
					var targetType = (prop.antecessor.getDatatype)
						? prop.antecessor.getDatatype()
						: null;
					outlets.push({ outlet: prop.antecessor, targetType: targetType });
				}
			}
		}

		mysom.currentObject.registerConverter = function(fromType, toType, fn)
		{
			converters[fromType + ':' + toType] = fn;
		}

		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			var child = message.getRequester();
			if(child.convert && child.getFromType && child.getToType) {
				var from = child.getFromType();
				var to   = child.getToType();
				if(from && to)
					mysom.currentObject.registerConverter(from, to, function(data) {
						return child.convert(data);
					});
			}
		}

		mysom.currentObject.onActivate = function( type , message )
  		{
  			var sourceType = (message && message.getRequester && message.getRequester().getDatatype)
  				? message.getRequester().getDatatype()
  				: null;

  			outlets.forEach(function(entry) {
  				var outlet     = entry.outlet;
  				var targetType = entry.targetType;

  				if(sourceType && targetType && sourceType !== targetType) {
  					var key = sourceType + ':' + targetType;
  					if(converters[key]) {
  						var converted = converters[key](message.getContext ? message.getContext() : null);
  						var msg = new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject, converted);
  						if(outlet.onActivate) outlet.onActivate('*', msg);
  					} else {
  						console.warn('[pipe] no converter for', sourceType, '→', targetType, '— forwarding raw');
  						if(outlet.onActivate) outlet.onActivate('*', message);
  					}
  				} else {
  					if(outlet.onActivate) outlet.onActivate('*', message);
  					else console.warn('[pipe] outlet has no onActivate:', outlet.getName ? outlet.getName() : outlet);
  				}
  			});
 		}
 	}
 	);

	/*
	*	pedl:fitting (STW, 2026-11-30) — das Verbindungsstueck zwischen zwei Pipes. Eine
	*	Pipe bleibt neutral und verteilt 1:n; das Fitting verbindet genau 1:1, hat einen
	*	Eingang und einen Ausgang und ist anonym — nur ein Subjekt mit
	*	  <pedl:pipe_out rdf:resource="A"/>                     (liest aus Pipe A)
	*	  <pedl:pipe_in pedl:event="onFinish" rdf:resource="B"/> (speist Pipe B)
	*	Dieselbe Form wie ein Methodenexemplar mit einem Parameter: Pipe A sieht einen
	*	gewoehnlichen Ausgang, Pipe B eine gewoehnliche Quelle. Es wandelt nichts —
	*	Wandler gehoeren in die Pipe. Im Editor entsteht es, wenn man Pipe an Pipe setzt.
	*/
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.w3.org/2006/05/pedl-lib#fitting',
	'pedl:fitting',
	'connects one pipe to another, 1:1 — one inlet, one outlet, anonymous',
	'http://www.w3.org/2006/05/pedl-lib#Class');

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		var carried = null;   // Typ dessen, was zuletzt durchkam — vorher neutral (null)

		mysom.currentObject.getDatatype = function() { return carried; };

		// Pipe A ruft den Ausgang; weiter geht es ueber das Ereignis, an dem pipe_in haengt
		mysom.currentObject.onActivate = function(type, message)
		{
			var req = message && message.getRequester ? message.getRequester() : null;
			if(req && req.getDatatype) carried = req.getDatatype() || carried;
			var ctx = message && message.getContext ? message.getContext() : null;
			if(typeof mysom.currentObject.onFinish === 'function')
				mysom.currentObject.onFinish('*',
					new de.auster_gmbh.library.tools.eventObject('onFinish', mysom.currentObject, ctx));
			else
				console.warn('[fitting] kein pipe_in — die Daten enden hier');
		};
	});

	// pipe_in and pipe_out range = pedl:pipe — set here because pedl:pipe must exist first
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#pipe_in',
	'http://www.w3.org/2000/01/rdf-schema#range',
	'http://www.w3.org/2006/05/pedl-lib#pipe' );

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Class',
	'http://www.w3.org/2006/05/pedl-lib#setValue',
	'pedl:setValue',
	'element to save a value to start a process',
	'http://www.w3.org/2006/05/pedl-lib#Object_Class');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var activateGraph = null;
 	  	var functionToCall = null;
  		
  		
  		mysom.currentObject.onClick = function( type , message )
  		{
		}
		
		mysom.currentObject.onDeactivate = function( type , message )
  		{
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{		
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
		//alert("script/getNewPropertyEvent");
		}
		
		mysom.currentObject.onActivate = function( type , message )
  		{
  		//alert("script/onActivate");
 		}
 		
 		mysom.currentObject.onInitialisation = function( type , message )
  		{
  		//alert("script/init" + this.getName());
 		}
 	}
 	);
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#call_function',
	'pedl:call_function',
	'element to start a process',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var activateGraph = null;
 	  	var functionToCall = null;
  		
  		
  		mysom.currentObject.onClick = function( type , message )
  		{
		}
		
		mysom.currentObject.onDeactivate = function( type , message )
  		{
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{		
		}
		/*
		i cant remember this concept. Need to be recordnized.
		*/
		mysom.currentObject.getNewContainerEntryEvent = function(type, message)
		{
		
		var URI =  this;
		 
		while (URI.container.length > 0)
 	  	{
 	  		//alert(URI + " mit der container ");
 	  	URI = URI.getContainerOwner(0);
 	  	  
 	  	} 
 	  	
 	  	if(URI.output['http://www.w3.org/1999/02/22-rdf-syntax-ns#about'] == undefined)
 	  		{
 	  	//		alert(URI);
 	  	//alert("wrong use of callfunction, try to list URI:" + URI);
 	  		return;
 	  		}
 	  	URI = URI.output['http://www.w3.org/1999/02/22-rdf-syntax-ns#about'][0].successor;
 	  	//alert(URI);
		//alert("script/getContainerEvent");		
		
		try
 		{
 		
 		mysom.semantic_web.getObjByRepresentationObj('http://www.auster-gmbh.de/2010/08/anttree-lib#Controlcenter').signURI(URI
 		, this);

 		}
 		catch(err2)
 		{
 		console.warn('mist' + err2);
 		}
		
		}
		
		mysom.currentObject.onInterval_event = function(element)
 		{
 		  
 		  
 		  if (this.container.length > 0)
 	  	  {
 	  	    if(this.getContainerOwner(0)['onActivate'] != undefined)
 	  	    this.getContainerOwner(0).onActivate( '*' , new de.auster_gmbh.library.tools.eventObject('onActivate',this,null));
 	  	  
 	  	  } 
 		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
		//alert("script/getNewPropertyEvent");
		}
		
		mysom.currentObject.onActivate = function( type , message )
  		{
  		//alert("script/onActivate");
 		}
 		
 		mysom.currentObject.onInitialisation = function( type , message )
  		{
  		//alert("script/init" + this.getName());
 		}
 	}
 	);


	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#pipe_out',
	'pedl:pipe_out',
	'transports a dataset to range',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

	// pipe_out: range = pedl:pipe (pipe_out connects an outlet to a pipe)
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.w3.org/2006/05/pedl-lib#pipe_out',
	'http://www.w3.org/2000/01/rdf-schema#range',
	'http://www.w3.org/2006/05/pedl-lib#pipe' );

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.w3.org/2006/05/pedl-lib#event',
	'pedl:event',
	'event listener name that triggers a pipeline element',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	de.auster_gmbh.semanticelement['http://www.w3.org/2006/05/pedl-lib#event'].prototype.handling = de.auster_gmbh.semanticelement.TAG;

	/*
	*	Grundlagen aus qPortal (2026-11-29), damit Anttree den Registrierungsbogen
	*	(ontologies/registry_surface.owl) und die .pedl-Dateien lesen kann. Namen wie in
	*	qPortal (classes/ns/pedl). Vorher unbekannt: der Bogen praegte PhpConstructor,
	*	PhpParameter, PhpFunction usw. aus Grundlagen, die es hier nicht gab.
	*/
	(function()
	{
		var sw = de.auster_gmbh.semanticelement.semantic_web;
		var P = 'http://www.w3.org/2006/05/pedl-lib#';
		var PROPERTY = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property';
		var sub = function(parent, name, comment)
		{
			sw.createFullBagEntry(1, P + parent, P + name, 'pedl:' + name, comment, P + parent);
		};
		sub('Object_Function',   'Object_Constructor', 'constructor of an object class');
		sub('object_parameter',  'Object_Parameter',   'parameter of an object function (qPortal spelling)');
		sub('Instance-Function', 'Free_Function',      'function without receiver: free code, file, include');
		sub('object_parameter',  'Free_Variable',      'named place outside classes, e.g. a global constant');
		// In einer .pedl stehen Parameter als Kindknoten (<PhpParameter rdf:ID=…>) — sie
		// gehoeren in den Bag ihrer Methode. Das alte pedl:object_parameter ist TAG (Text).
		de.auster_gmbh.semanticelement[P + 'Object_Parameter'].prototype.handling = de.auster_gmbh.semanticelement.NODE;
		de.auster_gmbh.semanticelement[P + 'Free_Variable'].prototype.handling = de.auster_gmbh.semanticelement.NODE;

		// Eigenschaften als Text (TAG): Attribute und schlichte Kindknoten
		var tag = function(uri, label, comment)
		{
			sw.createFullBagEntry(1, PROPERTY, uri, label, comment, PROPERTY);
			de.auster_gmbh.semanticelement[uri].prototype.handling = de.auster_gmbh.semanticelement.TAG;
		};
		tag(P + 'name',       'pedl:name',       'name as written in the code');
		tag(P + 'visibility', 'pedl:visibility', 'public, private, protected, implicit');
		tag(P + 'src',        'pedl:src',        'path of the code resource');
		tag(P + 'hash',       'pedl:hash',       'sha256 of the code resource');
		sw.createFullBagEntry(1, PROPERTY, P + 'hasCodeResource', 'pedl:hasCodeResource',
			'where the code of an element lives', PROPERTY);

		// Formale Methoden (qPortal 3.2.18): was hineingeht, was herauskommt. Worauf sie
		// zeigen, ist offen (STW) — Verweis (rdf:resource) oder Text. Eine andere Dimension
		// als ate:i_* (grafische Struktur): hier geht es darum, welche Daten wohin duerfen.
		sw.createFullBagEntry(1, PROPERTY, P + 'fm_in',  'pedl:fm_in',  'formal method: what goes in',  PROPERTY);
		sw.createFullBagEntry(1, PROPERTY, P + 'fm_out', 'pedl:fm_out', 'formal method: what comes out', PROPERTY);
		// Range rdfs:Resource (STW, 2026-11-30): ein Datentyp (xs:string), eine Klasse
		// (ate:SPARQLResult) — oder owl:Nothing, die leere Klasse: "es kommt nichts".
		// Fehlt fm_out, hat niemand etwas gesagt; owl:Nothing ist eine Aussage.
		sw.setIDGraph(P + 'fm_in',  'http://www.w3.org/2000/01/rdf-schema#range', 'http://www.w3.org/2000/01/rdf-schema#Resource');
		sw.setIDGraph(P + 'fm_out', 'http://www.w3.org/2000/01/rdf-schema#range', 'http://www.w3.org/2000/01/rdf-schema#Resource');

		var DC = 'http://purl.org/dc/terms/#';            // so wie full_URI() es zusammensetzt
		var DESC = 'http://www.trscript.de/2026/pedl-desc#';
		['title', 'identifier', 'description', 'creator'].forEach(function(n)
		{
			tag(DC + n, 'dcterms:' + n, 'Dublin Core term ' + n);
		});
		['text', 'function', 'tricky'].forEach(function(n)
		{
			tag(DESC + n, 'desc:' + n, 'description layer: ' + n);
		});
	})();

 	//de.auster_gmbh.semanticelement.semantic_web.addBagEntryObj('http://www.w3.org/2000/01/rdf-schema#Resource');
 	
 	//de.auster_gmbh.semanticelement.semantic_web.swappointer();
 	//de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','rdfs:Resource');
 	
 	

 	
 	de.auster_gmbh.semanticelement.semantic_web.rootNode(1);
 	
 	
