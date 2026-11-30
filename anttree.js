	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.daml.org/services/owl-s/1.0/',1);
	var pedlOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedlOnt,'http://www.auster-gmbh.de/2010/08/anttree-lib');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedlOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','Anttree');
 	//de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#comment','Program Element Definition Language');
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/2006/05/pedl-lib',2);
 	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/2000/svg',2);
 	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/1999/xhtml',2);
 	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );	
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/1998/Math/MathML',2);
 	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' ); 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
	
        var pedlelementsOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedlelementsOnt,'http://www.auster-gmbh.de/2010/08/anttree-lib/elements');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedlelementsOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','Anttree.elements');

 	
 	//de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/2006/05/pedl-lib',2);
 	//de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	
 	//de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.w3.org/2000/svg',2);
 	//de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
	
	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib/elements',1);
        var pedlviselementsOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedlviselementsOnt,'http://www.auster-gmbh.de/2010/08/anttree-lib/elements/visual');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedlviselementsOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','Anttree.elements.visualisation');
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib/elements',1);
        var pedldataelementsOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedldataelementsOnt,'http://www.auster-gmbh.de/2010/08/anttree-lib/elements/data');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedldataelementsOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','Anttree.elements.data');
 	
/*x-----------------------------------------------------------------------------------------------------------------------------------------------
  |                                                    Declaration Area
  |
  x-----------------------------------------------------------------------------------------------------------------------------------------------
*/
	// --> http://www.auster-gmbh.de/2010/08/anttree-lib
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy',
	'ate:Toy',
	'themeclass descibes a way to display an ontology',
	'http://www.w3.org/2002/07/owl#Class');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#App',
	'ate:App',
	'Application for itself or for theme',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy');

	/*
	*	ate:App — Lebenslauf (2026-11-28)
	*
	*	Eine App zeichnet NUR in die Flaeche, die ihr Gastgeber ihr gibt: ein eigenes
	*	<svg x y width height class="ate-app">. Darin gilt ihr eigenes Koordinatensystem,
	*	sie wird am Rand abgeschnitten, und Prozentangaben im CSS beziehen sich auf sie.
	*	Das Aussehen steht NICHT im Code: die Elemente tragen nur class, alles andere
	*	(Farbe, Lage, Groesse) kommt aus dem Stylesheet — ate:hasStyle, sonst das Default.
	*
	*	Gastgeber reichen die Flaeche als Kontext des onActivate-Ereignisses herein
	*	({x, y, width, height}); ohne Kontext gilt die freie Flaeche des Editors.
	*
	*	App in App (2026-11-29): eine ate:App direkt in einer ate:App oder in einem
	*	Panel dazwischen (svg:g) ist eine innere App. Sie bekommt einen Platzhalter
	*	<rect class="ate-app-slot" data-app="<uri>"> im Rahmen des Gastgebers —
	*	Vorgabe gleiche Spalten, das CSS darf x/y/width/height ueberschreiben — und
	*	zeichnet sich in dessen Flaeche. Gastgeber legen bei jeder Groessenaenderung neu.
	*/
	de.auster_gmbh.library.appHost = {
		SVG_NS: 'http://www.w3.org/2000/svg',
		DEFAULT_STYLE: 'anttree/css/app_default.css',
		HAS_STYLE: 'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStyle',

		// Freie Flaeche des Editors: das Fenster rechts vom eingefahrenen Werkzeugfeld
		// (dunkles Band 45px + Rand des Felds bis x=95). Oben und unten volle Hoehe —
		// den Abstand gibt das CSS des Kastens. Unten wird NICHTS freigehalten:
		// die Themenleiste faehrt ein, und ausgefahren liegt sie — wie das Werkzeugfeld —
		// UEBER der App-Ebene (STW 2026-11-29: der Platz der Leisten wird mitgenutzt).
		freeArea: function()
		{
			var left = 100, top = 0, bottom = 0;
			return { x: left, y: top,
				width: Math.max(0, window.innerWidth - left - 10),
				height: Math.max(0, window.innerHeight - top - bottom) };
		},

		// Rahmen auf der freien Flaeche des Editors (ohne Gastgeber-Knoten) folgen
		// dem Fenster. Nur x/y/width/height werden nachgesetzt; was darin steht,
		// haengt per CSS an 100% und folgt von selbst.
		place: function(frame, area)
		{
			frame.setAttribute('x', area.x);
			frame.setAttribute('y', area.y);
			frame.setAttribute('width', area.width);
			frame.setAttribute('height', area.height);
			this.corners(frame);
		},

		// Eckknoepfe eines Rahmens: Konfigurieren oben rechts, Entfernen unten links.
		// Lage in Zahlen, weil x/y aus dem CSS am inneren svg nicht wirken.
		corners: function(frame)
		{
			var W = parseFloat(frame.getAttribute('width')) || 0;
			var H = parseFloat(frame.getAttribute('height')) || 0;
			var put = function(btn, x, y)
			{
				if(!btn) return;
				btn.setAttribute('x', Math.max(0, x)); btn.setAttribute('y', Math.max(0, y));
				btn.setAttribute('width', '28'); btn.setAttribute('height', '28');
			};
			put(frame.querySelector(':scope > svg.ate-element-config'), W - 64, 28);
			put(frame.querySelector(':scope > svg.ate-element-remove'), 36, H - 64);
			put(frame.querySelector(':scope > svg.ate-editor-add'), 36, 28);
			put(frame.querySelector(':scope > svg.ate-editor-export'), 70, 28);
		},

		// Ein kleiner runder Knopf (Plus oder Minus) in einem eigenen svg.
		button: function(cls, sign, onTap)
		{
			var b = document.createElementNS(this.SVG_NS, 'svg');
			b.setAttribute('class', cls);
			b.setAttribute('viewBox', '-10 -10 20 20');
			var disc = document.createElementNS(this.SVG_NS, 'circle');
			disc.setAttribute('class', 'ate-construct-plus-disc');
			disc.setAttribute('r', '9');
			b.appendChild(disc);
			var path = document.createElementNS(this.SVG_NS, 'path');
			path.setAttribute('class', 'ate-construct-plus-sign');
			path.setAttribute('d', sign === '-' ? 'M -4,0 L 4,0'
				: sign === 'down' ? 'M 0,-4 L 0,4 M -3,1 L 0,4 L 3,1' : 'M -4,0 L 4,0 M 0,-4 L 0,4');
			b.appendChild(path);
			b.addEventListener('click', function(ev){ ev.stopPropagation(); onTap(); });
			return b;
		},

		// Entfernen (2026-11-29): das Element verlaesst den Bag seines Gastgebers, eine
		// neue Construct nimmt den Platz ein (der Platz hat wieder sein Plus). Kinder
		// gehen mit, Verbindungen (receiveItsDataFrom) zu ihm und von ihm werden gekappt.
		remove: function(el, owner)
		{
			var spot = this.containerOf(owner, el);
			if(!spot) { console.warn('[remove] nicht im Bag gefunden:', this.nameOf(el)); return; }
			var R = this.RECEIVES;
			var cut = function(list, other)
			{
				return (list || []).filter(function(e){ return e.successor !== other && e.antecessor !== other; });
			};
			this.visibleElements().forEach(function(o)
			{
				if(o === el) return;
				if(o.output && o.output[R]) o.output[R] = cut(o.output[R], el);
				if(o.input && o.input[R]) o.input[R] = cut(o.input[R], el);
			});
			if(el.output) el.output[R] = [];
			if(el.input) el.input[R] = [];
			spot.holder.bag[spot.index] = this.newInstance(
				'http://www.auster-gmbh.de/2010/08/anttree-lib#Construct', el);
			if(this.canDraw(el) && el.onDeactivate) el.onDeactivate('*', null);
			console.info('[remove]', this.nameOf(el), 'aus', this.nameOf(owner));
			if(owner.refreshChildren) owner.refreshChildren();
			this.refreshLabels();
		},
		follow: function(frame)
		{
			frame.setAttribute('data-host', 'editor');
			if(this._listening) return;
			this._listening = true;
			var host = this, pending = false;
			window.addEventListener('resize', function()
			{
				if(pending) return;
				pending = true;
				window.requestAnimationFrame(function()
				{
					pending = false;
					var area = host.freeArea();
					var frames = document.querySelectorAll('svg.ate-app[data-host="editor"]');
					for(var i = 0; i < frames.length; i++)
					{
						host.place(frames[i], area);
						if(frames[i].__relayout) frames[i].__relayout();
					}
				});
			});
		},

		APP: 'http://www.auster-gmbh.de/2010/08/anttree-lib#App',
		isApp: function(el)
		{
			return !!el && ((typeof el.isSubObjectOf === 'function' && el.isSubObjectOf(this.APP)) ||
				(typeof el.isSubClassOf === 'function' && el.isSubClassOf(this.APP)));
		},

		// Innere Apps einer App (2026-11-29): direkt in ihrem Bag oder in einem Panel
		// dazwischen (svg:g o. ae.). In eine innere App wird nicht abgestiegen — ihre
		// Kinder sind ihre Sache. Doppelte zaehlen einmal.
		childApps: function(el, out, seen)
		{
			out = out || []; seen = seen || [el];
			if(!el || typeof el.bag_many !== 'function') return out;
			for(var i = 0; i < el.bag_many(); i++)
			{
				var c = el.getBagElement(i);
				if(!c || seen.indexOf(c) >= 0) continue;
				seen.push(c);
				if(this.isApp(c)) { if(c.onActivate) out.push(c); }
				else if(this.isToy(c)) out.push(c);   // ohne eigenes Zeichnen: schlichter Rahmen
				else this.childApps(c, out, seen);
			}
			return out;
		},

		TOY: 'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy',
		isToy: function(el)
		{
			return !!el && typeof el.isSubObjectOf === 'function' && el.isSubObjectOf(this.TOY);
		},
		canDraw: function(el) { return !!el && typeof el.onActivate === 'function'; },

		// Wo steckt `target` unter `root`? {holder, index} des Bags, der es fuehrt —
		// auch durch Panels hindurch.
		containerOf: function(root, target, seen)
		{
			seen = seen || [];
			if(!root || typeof root.bag_many !== 'function' || seen.indexOf(root) >= 0) return null;
			seen.push(root);
			for(var i = 0; i < root.bag_many(); i++)
				if(root.getBagElement(i) === target) return { holder: root, index: i };
			for(var j = 0; j < root.bag_many(); j++)
			{
				var hit = this.containerOf(root.getBagElement(j), target, seen);
				if(hit) return hit;
			}
			return null;
		},

		// Neues Exemplar einer Klasse, benannt im Namensraum von `near`
		// (<ns>#<klasse>_<n>), damit Plaetze und Rahmen es auseinanderhalten.
		newInstance: function(classURI, near, nameBase, exactURI)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var ABOUT = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about';
			if(exactURI)
			{
				// fester Name (Wiederherstellen): vorhandenes Exemplar wiederverwenden
				try { return sw.getObjByRepresentationObj(exactURI); } catch(e) {}
				var fixed = sw.getObjecttoClazz(classURI);
				sw.getObjecttoClazz(ABOUT).about(fixed, exactURI);
				return fixed;
			}
			var obj = sw.getObjecttoClazz(classURI);
			var base = String(near && near.getName ? near.getName() : classURI).split('#')[0] + '#'
				+ (nameBase || classURI.split('#').pop().toLowerCase()) + '_';
			for(var n = 1; n < 10000; n++)
			{
				var uri = base + n, taken = true;
				try { sw.getObjByRepresentationObj(uri); } catch(e) { taken = false; }
				if(taken) continue;
				sw.getObjecttoClazz('http://www.w3.org/1999/02/22-rdf-syntax-ns#about').about(obj, uri);
				break;
			}
			return obj;
		},

		LABEL: 'http://www.w3.org/2000/01/rdf-schema#label',
		nameOf: function(x) { return x && x.getName ? x.getName() : String(x); },
		labelOf: function(x)
		{
			var h = de.auster_gmbh.library.appHost;
			var e = x && x.output && x.output[h.LABEL];
			var t = (e && e.length && e[0].successor) ? String(e[0].successor.toString()).trim() : '';
			return (t || h.nameOf(x).split('#').pop()).replace(/^ate:/, '');
		},

		// Auswahlliste ueber einer Flaeche (2026-11-29, aus Construct herausgezogen).
		// groups: [{title, items:[{key, label, purpose, pick()}]}]. Waehrend sie offen ist,
		// traegt die Flaeche ate-construct-choosing (das CSS blendet das Plus aus).
		menu: function(frame, title, groups, emptyText)
		{
			var XHTML = 'http://www.w3.org/1999/xhtml';
			var old = frame.querySelector(':scope > foreignObject.ate-construct-menu');
			if(old) old.remove();
			var fo = document.createElementNS(this.SVG_NS, 'foreignObject');
			fo.setAttribute('class', 'ate-construct-menu');
			fo.setAttribute('x', '0'); fo.setAttribute('y', '0');
			fo.setAttribute('width', '100%'); fo.setAttribute('height', '100%');
			var close = function()
			{
				fo.remove();
				frame.classList.remove('ate-construct-choosing');
			};
			var el = function(tag, cls, text)
			{
				var n = document.createElementNS(XHTML, tag);
				if(cls) n.setAttribute('class', cls);
				if(text !== undefined) n.textContent = text;
				return n;
			};
			var box = el('div', 'ate-construct-menu-box');
			var head = el('div', 'ate-construct-menu-head', title);
			var shut = el('button', 'ate-construct-menu-close', '×');
			shut.setAttribute('type', 'button');
			shut.addEventListener('click', function(ev){ ev.stopPropagation(); close(); });
			head.appendChild(shut);
			box.appendChild(head);
			if(!groups.length) box.appendChild(el('p', 'ate-construct-menu-empty', emptyText || ''));
			groups.forEach(function(g)
			{
				box.appendChild(el('div', 'ate-construct-menu-group', g.title));
				if(!g.items.length) box.appendChild(el('p', 'ate-construct-menu-empty', g.empty || 'nothing fits'));
				g.items.forEach(function(it)
				{
					var item = el('button', 'ate-construct-menu-item');
					item.setAttribute('type', 'button');
					item.setAttribute('data-class', it.key);
					item.appendChild(el('span', 'ate-construct-menu-name', it.label));
					if(it.purpose) item.appendChild(el('span', 'ate-construct-menu-purpose', it.purpose));
					item.addEventListener('click', function(ev){ ev.stopPropagation(); close(); it.pick(); });
					box.appendChild(item);
				});
			});
			fo.appendChild(box);
			frame.appendChild(fo);
			frame.classList.add('ate-construct-choosing');
			return close;
		},

		// Konfiguration eines Blatts (2026-11-29). Die Klasse sagt per ate:i_need, welchen
		// Datentyp sie braucht, per ate:i_give, welchen sie liefert. Quellen sind Elemente
		// im Bild, die liefern, was es braucht; Senken die, die brauchen, was es liefert.
		// Verbunden wird ueber ate:receiveItsDataFrom (Empfaenger -> Lieferant).
		RECEIVES: 'http://www.auster-gmbh.de/2010/08/anttree-lib#receiveItsDataFrom',
		needsConfig: function(el)
		{
			return this.statements(el, 'i_need').length + this.statements(el, 'i_give').length > 0;
		},
		visibleElements: function()
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web, out = [];
			var nodes = document.querySelectorAll('#ate_apps svg.ate-app, #ate_apps svg.ate-element');
			for(var i = 0; i < nodes.length; i++)
			{
				try {
					var o = sw.getObjByRepresentationObj(nodes[i].getAttribute('data-app'));
					if(o && out.indexOf(o) < 0) out.push(o);
				} catch(e) {}
			}
			return out;
		},
		wire: function(receiver, supplier)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			try {
				sw.setManuallyGraph(receiver, sw.getObjecttoClazz(this.RECEIVES), supplier);
			} catch(e) { console.warn('[configure] Verbindung nicht gesetzt:', e.errorText || e.message || e); }
			console.info('[configure]', this.nameOf(receiver), '<-', this.nameOf(supplier));
			this.refreshLabels();
		},
		suppliersOf: function(el)
		{
			var edges = el && el.output && el.output[this.RECEIVES];
			return edges ? edges.map(function(e){ return e.successor; }).filter(Boolean) : [];
		},
		// Pipes des Themas (2026-11-29): Definitionen, die es ab dem Laden geben soll. Bis
		// sie im Dokument stehen, kommen sie aus dem gehaltenen Stand der Editoren
		// (localStorage anttree.model.*) — hier mit festem Namen ins Netz gelegt; der
		// Editor findet sie spaeter vor (newInstance mit exactURI nimmt das vorhandene).
		PIPE_URI: 'http://www.w3.org/2006/05/pedl-lib#pipe',
		knownPipes: function()
		{
			var h = this, reg = de.auster_gmbh.semanticelement, out = [];
			try
			{
				for(var i = 0; i < window.localStorage.length; i++)
				{
					var k = window.localStorage.key(i);
					if(!k || k.indexOf('anttree.model.') !== 0) continue;
					var m = JSON.parse(window.localStorage.getItem(k) || 'null');
					(m && m.pipes || []).forEach(function(uri){ h.newInstance(h.PIPE_URI, null, null, uri); });
				}
			} catch(e) {}
			Object.keys(reg).forEach(function(uri)
			{
				var o = reg[uri] && reg[uri].representation;
				if(o && uri.indexOf('#') >= 0 && uri !== h.PIPE_URI && out.indexOf(o) < 0
					&& typeof o.isSubObjectOf === 'function' && o.isSubObjectOf(h.PIPE_URI)) out.push(o);
			});
			return out;
		},
		pipeEdges: function(el, prop)
		{
			var e = el && el.output && el.output['http://www.w3.org/2006/05/pedl-lib#' + prop];
			return e ? e.map(function(x){ return x.successor; }).filter(Boolean) : [];
		},
		attachPipe: function(el, prop, pipe)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			if(this.pipeEdges(el, prop).indexOf(pipe) >= 0) return;
			try { sw.setManuallyGraph(el, sw.getObjecttoClazz('http://www.w3.org/2006/05/pedl-lib#' + prop), pipe); }
			catch(e) { console.warn('[configure] Pipe nicht angeschlossen:', e.errorText || e.message || e); }
			console.info('[configure]', this.nameOf(el), prop, this.nameOf(pipe));
			this.refreshLabels();
		},

		configure: function(el, frame)
		{
			var h = this, groups = [];
			var all = this.visibleElements().filter(function(o){ return o !== el; });
			var offer = function(o, pick)
			{
				return { key: h.nameOf(o), label: h.nameOf(o).split('#').pop(),
					purpose: h.labelOf(o.superObj || o), pick: pick };
			};
			this.statements(el, 'i_need').forEach(function(d)
			{
				groups.push({ title: 'Source · ' + h.labelOf(d), empty: 'no element gives ' + h.labelOf(d),
					items: all.filter(function(o){
						return h.statements(o, 'i_give').some(function(g){ return h.fits(g, d); });
					}).map(function(o){ return offer(o, function(){ h.wire(el, o); }); }) });
			});
			this.statements(el, 'i_give').forEach(function(d)
			{
				groups.push({ title: 'Sink · ' + h.labelOf(d), empty: 'no element needs ' + h.labelOf(d),
					items: all.filter(function(o){
						return h.statements(o, 'i_need').some(function(n){ return h.fits(d, n); });
					}).map(function(o){ return offer(o, function(){ h.wire(o, el); }); }) });
			});
			// Pipes des Themas: wer liefert, speist eine (pipe_in) — wie die Textarea im
			// taxonomischen Thema; wer braucht, liest aus einer (pipe_out) — wie das Panel.
			var pipes = this.knownPipes();
			var pipeItem = function(pipe, prop)
			{
				var conv = [];
				for(var i = 0; pipe.bag_many && i < pipe.bag_many(); i++) conv.push(h.labelOf(pipe.getBagElement(i)));
				return { key: prop + ':' + h.nameOf(pipe), label: h.nameOf(pipe).split('#').pop(),
					purpose: (prop === 'pipe_in' ? 'feeds the pipe' : 'reads from the pipe') + (conv.length ? ' · ' + conv.join(', ') : ''),
					pick: function(){ h.attachPipe(el, prop, pipe); } };
			};
			if(this.statements(el, 'i_give').length)
				groups.push({ title: 'Feed pipe', empty: 'no pipe in this theme',
					items: pipes.map(function(p){ return pipeItem(p, 'pipe_in'); }) });
			if(this.statements(el, 'i_need').length)
				groups.push({ title: 'Read from pipe', empty: 'no pipe in this theme',
					items: pipes.map(function(p){ return pipeItem(p, 'pipe_out'); }) });
			this.menu(frame, 'Configure ' + this.nameOf(el).split('#').pop(), groups, 'Nothing to configure.');
		},
		refreshLabels: function()
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var nodes = document.querySelectorAll('#ate_apps svg.ate-element');
			for(var i = 0; i < nodes.length; i++)
			{
				var o = null;
				try { o = sw.getObjByRepresentationObj(nodes[i].getAttribute('data-app')); } catch(e) {}
				var w = nodes[i].querySelector(':scope > text.ate-element-wiring');
				if(o && w)
					w.textContent = this.suppliersOf(o).map(function(s){ return '← ' + s.getName().split('#').pop(); })
						.concat(this.pipeEdges(o, 'pipe_out').map(function(s){ return '← ' + s.getName().split('#').pop(); }))
						.concat(this.pipeEdges(o, 'pipe_in').map(function(s){ return '→ ' + s.getName().split('#').pop(); }))
						.join('  ');
			}
		},

		// Ein Kind ohne eigenes Zeichnen (z. B. ate:Process): schlichter Rahmen mit Label.
		plain: function(frame, el, area, owner)
		{
			var name = el.getName(), node = null;
			var all = frame.querySelectorAll(':scope > svg.ate-element');
			for(var i = 0; i < all.length; i++) if(all[i].getAttribute('data-app') === name) node = all[i];
			if(!node)
			{
				node = document.createElementNS(this.SVG_NS, 'svg');
				node.setAttribute('class', 'ate-element');
				node.setAttribute('data-app', name);
				var box = document.createElementNS(this.SVG_NS, 'rect');
				box.setAttribute('class', 'ate-element-frame');
				node.appendChild(box);
				var text = document.createElementNS(this.SVG_NS, 'text');
				text.setAttribute('class', 'ate-element-label');
				text.setAttribute('x', '50%'); text.setAttribute('y', '50%');
				text.setAttribute('text-anchor', 'middle'); text.setAttribute('dominant-baseline', 'middle');
				var lbl = el.superObj && el.superObj.getName ? el.superObj.getName() : name;
				text.textContent = lbl.split('#').pop() + ' · ' + name.split('#').pop();
				node.appendChild(text);
				var wiring = document.createElementNS(this.SVG_NS, 'text');
				wiring.setAttribute('class', 'ate-element-wiring');
				wiring.setAttribute('x', '50%'); wiring.setAttribute('y', '50%');
				wiring.setAttribute('dy', '1.6em');
				wiring.setAttribute('text-anchor', 'middle');
				node.appendChild(wiring);
				var h = this;
				if(this.needsConfig(el))
					node.appendChild(this.button('ate-element-config', '+', function(){ h.configure(el, node); }));
				if(owner)
					node.appendChild(this.button('ate-element-remove', '-', function(){ h.remove(el, owner); }));
				frame.appendChild(node);
			}
			this.place(node, area);
			this.refreshLabels();
		},

		// Platz einer inneren App im Rahmen ihres Gastgebers. Vorgabe: gleiche Spalten,
		// als Attribute am Platzhalter <rect class="ate-app-slot" data-app="…">. CSS darf
		// sie ueberschreiben (bei rect wirkt x/y/width/height aus CSS, beim inneren svg
		// nicht), Prozent und calc() beziehen sich auf den Gastgeber. getBBox() liefert
		// das Ergebnis.
		slotArea: function(frame, app, index, many)
		{
			var W = parseFloat(frame.getAttribute('width'))  || 0;
			var H = parseFloat(frame.getAttribute('height')) || 0;
			var pad = 40, gap = 20;
			var w = Math.max(0, (W - 2 * pad - (many - 1) * gap) / many);
			var name = app.getName();
			var slot = null, slots = frame.querySelectorAll(':scope > rect.ate-app-slot');
			for(var i = 0; i < slots.length; i++)
				if(slots[i].getAttribute('data-app') === name) slot = slots[i];
			if(!slot)
			{
				slot = document.createElementNS(this.SVG_NS, 'rect');
				slot.setAttribute('class', 'ate-app-slot');
				slot.setAttribute('data-app', name);
				slot.setAttribute('fill', 'none');
				slot.setAttribute('stroke', 'none');
				frame.appendChild(slot);
			}
			slot.setAttribute('x', pad + index * (w + gap));
			slot.setAttribute('y', pad);
			slot.setAttribute('width', w);
			slot.setAttribute('height', Math.max(0, H - 2 * pad));
			var b = slot.getBBox();
			return { x: b.x, y: b.y, width: b.width, height: b.height, node: frame };
		},

		// Das importierte Stylesheet kommt spaeter als die App; ist es da, wird noch
		// einmal gelegt, damit Plaetze aus dem CSS greifen.
		whenStyled: function(style, done)
		{
			var tries = 0;
			(function check()
			{
				var ok = false;
				try {
					var r = style.sheet && style.sheet.cssRules[0];
					ok = !!(r && r.styleSheet && r.styleSheet.cssRules);
				} catch(e) { ok = false; }
				if(ok) return done();
				if(++tries < 40) window.setTimeout(check, 50);
			})();
		},

		// Ebene fuer alle Apps, zuunterst im Dokument — die Leisten bleiben darueber.
		layer: function()
		{
			var layer = document.getElementById('ate_apps');
			if(layer) return layer;
			var root = document.getElementById('svg2') || document.querySelector('svg');
			layer = document.createElementNS(this.SVG_NS, 'g');
			layer.setAttribute('id', 'ate_apps');
			root.insertBefore(layer, root.firstChild);
			return layer;
		}
	};

	// Verhalten einer ate:App, benannt, damit Unterklassen (ate:Construct) es
	// uebernehmen und erweitern koennen — setBehavior ersetzt, es verkettet nicht.
	de.auster_gmbh.library.appHost.behavior = function(som)
	{
		var mysom = som;
		var host = de.auster_gmbh.library.appHost;
		var frame = null;

		var styleOf = function()
		{
			var edges = mysom.currentObject.output && mysom.currentObject.output[host.HAS_STYLE];
			if(edges && edges.length > 0 && edges[0].successor)
			{
				var href = String(edges[0].successor.toString()).trim();
				if(href) return href;
			}
			return host.DEFAULT_STYLE;
		};

		mysom.currentObject.onActivate = function(type, message)
		{
			var ctx  = (message && message.getContext) ? message.getContext() : null;
			var area = (ctx && ctx.width !== undefined) ? ctx : host.freeArea();
			var parent = (ctx && ctx.node) ? ctx.node : host.layer();

			if(frame) frame.remove();
			frame = document.createElementNS(host.SVG_NS, 'svg');
			frame.setAttribute('class', 'ate-app');
			frame.setAttribute('data-app', mysom.currentObject.getName());
			host.place(frame, area);
			if(!(ctx && ctx.node)) host.follow(frame);   // ohne Gastgeber-Knoten: Editorflaeche

			// Stylesheet liegt im Rahmen: es kommt und geht mit der App.
			var style = document.createElementNS(host.SVG_NS, 'style');
			style.textContent = '@import url("' + styleOf() + '");';
			frame.appendChild(style);

			// Der Kasten: nur eine Klasse, keine Lage, keine Farbe.
			var box = document.createElementNS(host.SVG_NS, 'rect');
			box.setAttribute('class', 'ate-app-frame');
			frame.appendChild(box);

			// Eingebettet (mit Gastgeber-Knoten) und kein Platzhalter: Minus unten links.
			var owner = (message && message.getRequester) ? message.getRequester() : null;
			var CONSTRUCT = 'http://www.auster-gmbh.de/2010/08/anttree-lib#Construct';
			if(ctx && ctx.node && owner && owner.refreshChildren &&
				!(mysom.currentObject.isSubObjectOf && mysom.currentObject.isSubObjectOf(CONSTRUCT)))
				frame.appendChild(host.button('ate-element-remove', '-', function()
				{
					host.remove(mysom.currentObject, owner);
				}));
			host.corners(frame);

			parent.appendChild(frame);

			// App in App: die inneren bekommen je einen Platz in diesem Rahmen.
			children = host.childApps(mysom.currentObject);
			frame.__relayout = relayout;
			relayout();
			host.whenStyled(style, relayout);
		};

		var children = [];
		var relayout = function()
		{
			if(!frame) return;
			for(var i = 0; i < children.length; i++)
			{
				var area = host.slotArea(frame, children[i], i, children.length);
				if(!host.canDraw(children[i]))
					host.plain(frame, children[i], area, mysom.currentObject);
				else if(children[i].placeIn && children[i].isShown && children[i].isShown())
					children[i].placeIn(area);
				else
					children[i].onActivate('*', new de.auster_gmbh.library.tools.eventObject(
						'onActivate', mysom.currentObject, area));
			}
		};

		// Vom Gastgeber: neue Flaeche, Inneres neu legen.
		mysom.currentObject.placeIn = function(area)
		{
			if(!frame) return;
			host.place(frame, area);
			relayout();
		};
		mysom.currentObject.isShown = function() { return !!frame; };
		mysom.currentObject.frameNode = function() { return frame; };

		// Der Bag hat sich geaendert (Construct hat sich ersetzt): Kinder neu einsammeln,
		// Weggefallene abbauen samt Platz, Neue zeichnen.
		mysom.currentObject.refreshChildren = function()
		{
			if(!frame) return;
			var now = host.childApps(mysom.currentObject);
			var names = now.map(function(c){ return c.getName(); });
			children.forEach(function(c)
			{
				if(now.indexOf(c) < 0 && host.canDraw(c) && c.onDeactivate) c.onDeactivate('*', null);
			});
			var stale = frame.querySelectorAll(':scope > rect.ate-app-slot, :scope > svg.ate-element');
			for(var i = 0; i < stale.length; i++)
				if(names.indexOf(stale[i].getAttribute('data-app')) < 0) stale[i].remove();
			children = now;
			relayout();
		};

		mysom.currentObject.onDeactivate = function(type, message)
		{
			for(var i = 0; i < children.length; i++)
				if(children[i].onDeactivate) children[i].onDeactivate('*', null);
			if(frame) { frame.remove(); frame = null; }
		};
	};
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2, de.auster_gmbh.library.appHost.behavior);

	/*
	*	ate:Construct — die Bau-App (2026-11-29, Schritt 1)
	*
	*	Sieht aus wie jede ate:App und traegt ein grosses Plus in der Mitte.
	*	Ziel (STW): ein Tipp aufs Plus oeffnet eine Auswahlliste; Construct ersetzt sich
	*	durch das gewaehlte Element, das — wenn es Kinder kennt — wieder ein Plus traegt.
	*	Schritt 2: der Tipp oeffnet die Auswahlliste (was der Gastgeber per i_take
	*	aufnimmt, gruppiert nach i_am). Schritt 3: die Wahl ersetzt Construct im Bag
	*	des Gastgebers; nimmt das Neue etwas auf, traegt es wieder eine Construct.
	*
	*	Das Plus liegt in einem eigenen <svg class="ate-construct-plus"> ueber die ganze
	*	Flaeche, mit viewBox um den Nullpunkt: so steht es immer in der Mitte und waechst
	*	mit der kuerzeren Seite. Groesse, Farbe, Strich kommen aus dem CSS.
	*/
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#App',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Construct',
	'ate:Construct',
	'Builds an application: a plus offers what can be placed here',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#App');

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var host = de.auster_gmbh.library.appHost;
		host.behavior(som);
		var me = som.currentObject;
		var appActivate = me.onActivate;

		var hostApp = null;   // wer Construct beherbergt (Absender des onActivate)

		var ATE = 'http://www.auster-gmbh.de/2010/08/anttree-lib#';
		var nameOf  = host.nameOf;
		var labelOf = host.labelOf;

		// Was darf hier hinein? Die Aufnahme (i_take) des Gastgebers — hat er keine
		// (etwa die Illustration ganz oben), die eigene. Angeboten wird jede Unterklasse
		// von ate:Toy, deren i_am darunter passt, gruppiert nach ihrer Art.
		var offers = function()
		{
			var takes = host.statements(hostApp, 'i_take');
			if(!takes.length) takes = host.statements(me, 'i_take');
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var toys = new de.auster_gmbh.library.tools.SPARQLObject(sw)
				.getSubClasses(ATE + 'Toy').toArray();
			var groups = [], byKind = {};
			toys.forEach(function(t)
			{
				if(nameOf(t) === ATE + 'Toy') return;
				var kind = host.statements(t, 'i_am')[0];
				if(!kind || !takes.some(function(tk){ return host.fits(kind, tk); })) return;
				var key = nameOf(kind);
				if(!byKind[key]) { byKind[key] = { title: labelOf(kind), items: [] }; groups.push(byKind[key]); }
				var purpose = host.statements(t, 'elements_purpose')[0];
				byKind[key].items.push({ key: nameOf(t), label: labelOf(t),
					purpose: purpose ? String(purpose.toString()) : '',
					pick: function(){ replaceBy(t); } });
			});
			return groups;
		};

		// Construct tritt ab: ein neues Exemplar der gewaehlten Klasse nimmt ihren
		// Platz im Bag des Gastgebers ein — auch wenn es dort eigentlich nicht stehen
		// koennte (STW: dann dennoch als Kind hinein). Nimmt es selbst etwas auf, bekommt
		// es eine neue Construct mit Plus. Nur im Netz, nicht im Dokument.
		var replaceBy = function(cls)
		{
			var spot = host.containerOf(hostApp, me);
			if(!spot)
			{
				console.warn('[Construct] nicht im Bag des Gastgebers gefunden:', me.getName());
				return;
			}
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var fresh = host.newInstance(nameOf(cls), me);
			spot.holder.bag[spot.index] = fresh;
			if(host.statements(fresh, 'i_take').length)
				sw.addBag(fresh, host.newInstance(ATE + 'Construct', me));
			console.info('[Construct]', me.getName(), '->', fresh.getName());
			me.onDeactivate('*', null);
			if(hostApp && hostApp.refreshChildren) hostApp.refreshChildren();
		};

		var openMenu = function()
		{
			var frame = me.frameNode();
			if(!frame) return;
			host.menu(frame, 'What goes here?', offers(), 'Nothing can be placed here.');
		};

		me.onActivate = function(type, message)
		{
			hostApp = (message && message.getRequester) ? message.getRequester() : null;
			appActivate.call(this, type, message);
			var frame = me.frameNode();
			if(!frame) return;

			var holder = document.createElementNS(host.SVG_NS, 'svg');
			holder.setAttribute('class', 'ate-construct-plus');
			holder.setAttribute('width', '100%');
			holder.setAttribute('height', '100%');
			holder.setAttribute('viewBox', '-50 -50 100 100');
			holder.setAttribute('preserveAspectRatio', 'xMidYMid meet');

			var disc = document.createElementNS(host.SVG_NS, 'circle');
			disc.setAttribute('class', 'ate-construct-plus-disc');
			disc.setAttribute('r', '20');
			holder.appendChild(disc);

			var sign = document.createElementNS(host.SVG_NS, 'path');
			sign.setAttribute('class', 'ate-construct-plus-sign');
			sign.setAttribute('d', 'M -10,0 L 10,0 M 0,-10 L 0,10');
			holder.appendChild(sign);

			holder.addEventListener('click', function(ev)
			{
				ev.stopPropagation();
				openMenu();
			});
			frame.appendChild(holder);
		};
	});

	/*
	*	ate:Editor (2026-11-29) — Seite fuer die Funktionalitaet, die spaeter ausgelagert
	*	wird. Rahmen wie jede App, dazu ein Plus oben links; der Tipp zeigt ein Feld mit
	*	den PEDL-Klassen im Netz (pedl:Object_Class getrennt von den uebrigen pedl:Class).
	*	Eine Wahl meldet sich vorerst nur in der Konsole.
	*/
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#App',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Editor',
	'ate:Editor',
	'Editor for the functionality behind the apps; a plus shows the PEDL classes',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#App');

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var host = de.auster_gmbh.library.appHost;
		host.behavior(som);
		var me = som.currentObject;
		var appActivate = me.onActivate;
		var PEDL = 'http://www.w3.org/2006/05/pedl-lib#';

		var pedlClasses = function()
		{
			var S = new de.auster_gmbh.library.tools.SPARQLObject(de.auster_gmbh.semanticelement.semantic_web);
			var objectClasses = S.getSubClasses(PEDL + 'Object_Class').toArray();
			var all = S.getSubClasses(PEDL + 'Class').toArray();
			// Dazu, was durch Prototyping entstand (<PhpClass rdf:ID="Folder"> aus einer
			// .pedl): keine rdfs:subClassOf-Kante, aber die superObj-Kette fuehrt zu
			// pedl:Object_Class. Nur die Klassen-Ebene (keine Methoden, keine Exemplare).
			var reg = de.auster_gmbh.semanticelement;
			Object.keys(reg).forEach(function(uri)
			{
				var rep = reg[uri] && reg[uri].representation;
				if(!rep || typeof rep.isSubObjectOf !== 'function' || uri.indexOf('#') < 0) return;
				if(isFunction(rep)) return;
				if(rep.isSubObjectOf(PEDL + 'Object_Class') && objectClasses.indexOf(rep) < 0)
				{
					// Klassenbegriffe selbst (PhpClass, PhpInterface …) nicht als Klasse anbieten
					var sup = rep.superObj && rep.superObj.getName ? rep.superObj.getName() : '';
					if(sup === PEDL + 'Object_Class') return;
					objectClasses.push(rep);
				}
			});
			var item = function(c)
			{
				var purpose = host.statements(c, 'elements_purpose')[0];
				return { key: host.nameOf(c), label: host.labelOf(c),
					purpose: purpose ? String(purpose.toString()) : host.nameOf(c),
					pick: function(){ place(c); } };
			};
			var skip = [PEDL + 'Class', PEDL + 'Object_Class', PEDL + 'fitting'];   // Fitting entsteht von selbst
			return [
				{ title: 'Object classes', items: objectClasses
					.filter(function(c){ return skip.indexOf(host.nameOf(c)) < 0; }).map(item) },
				{ title: 'Classes', items: all
					.filter(function(c){ return skip.indexOf(host.nameOf(c)) < 0 && objectClasses.indexOf(c) < 0; }).map(item) }
			];
		};

		// Gewaehlte PEDL-Klasse als verschiebbares Symbol (2026-11-29): Kasten mit Namen,
		// kleines Plus oben rechts, beim Hover Name und Beschreibung (rdfs:comment).
		// Verweist auf die Klasse (data-class); ein Exemplar im Netz entsteht noch nicht.
		var COMMENT = 'http://www.w3.org/2000/01/rdf-schema#comment';
		// Symbole: {kind:'class'|'method', cls, fn, parent, x, y} — ueberleben Aus/Ein.
		var symbols = [];
		var commentOf = function(c)
		{
			var e = c && c.output && c.output[COMMENT];
			var t = (e && e.length && e[0].successor) ? String(e[0].successor.toString()).trim() : '';
			var p = host.statements(c, 'elements_purpose')[0];
			return t || (p ? String(p.toString()) : '');
		};
		var bagOf = function(x)
		{
			var out = [];
			if(x && typeof x.bag_many === 'function')
				for(var i = 0; i < x.bag_many(); i++) out.push(x.getBagElement(i));
			return out;
		};
		var isFunction = function(x)
		{
			return !!x && typeof x.isSubObjectOf === 'function' &&
				(x.isSubObjectOf(PEDL + 'Instance-Function') || x.isSubObjectOf(PEDL + 'Object_Function'));
		};
		// Methoden einer Klasse: Funktionen in ihrem Bag (createfunction) und
		// pedl:Object_Function, die nur ueber den Namen <Klasse>.<methode> zu ihr gehoeren.
		var SUBCLASS = 'http://www.w3.org/2000/01/rdf-schema#subClassOf';
		var PNAME = 'http://www.w3.org/2006/05/pedl-lib#name';
		var methodKey = function(fn)
		{
			var e = fn.output && fn.output[PNAME];
			if(e && e.length && e[0].successor) return String(e[0].successor.toString());
			return host.nameOf(fn).split('#').pop().split('.').pop();
		};
		// Wie qPortal (PEDL_Object_Class::find_functions): eigene Methoden, dann die der
		// Elternklassen (rdfs:subClassOf) — gleichnamige eigene schlagen die geerbte.
		var inheritedMethods = function(c, seen)
		{
			seen = seen || [c];
			var own = bagOf(c).filter(isFunction);
			var keys = own.map(methodKey);
			(c.output && c.output[SUBCLASS] || []).forEach(function(edge)
			{
				var parent = edge.successor;
				if(!parent || seen.indexOf(parent) >= 0) return;
				seen.push(parent);
				inheritedMethods(parent, seen).forEach(function(fn)
				{
					var k = methodKey(fn);
					if(keys.indexOf(k) < 0) { own.push(fn); keys.push(k); }
				});
			});
			return own;
		};
		var methodsOf = function(c)
		{
			var list = inheritedMethods(c);
			var prefix = host.nameOf(c).split('#').pop() + '.';
			var S = new de.auster_gmbh.library.tools.SPARQLObject(de.auster_gmbh.semanticelement.semantic_web);
			S.getSubClasses(PEDL + 'Object_Function').toArray().forEach(function(f)
			{
				var local = host.nameOf(f).split('#').pop();
				if(local.indexOf(prefix) === 0 && list.indexOf(f) < 0) list.push(f);
			});
			return list;
		};
		// Parameter: Kinder im Bag (createfunction, .pedl) — dazu pedl:object_parameter, die
		// nur ueber den Namen <Methode>.<parameter> zur Methode gehoeren
		// (ate:SPARQL.request.statement, anttree.js). Gleichnamige nur einmal.
		var paramsOf = function(fn)
		{
			var list = bagOf(fn);
			if(!fn || !fn.getName) return list;
			// Parameter haengen ueber rdfs:subPropertyOf an object_parameter, nicht ueber
			// subClassOf — getSubClasses findet sie nicht. Darum ueber das Register.
			var prefix = host.nameOf(fn) + '.';
			var reg = de.auster_gmbh.semanticelement;
			Object.keys(reg).forEach(function(uri)
			{
				if(uri.indexOf(prefix) !== 0 || uri.slice(prefix.length).indexOf('.') >= 0) return;
				var p = reg[uri] && reg[uri].representation;
				if(p && typeof p.isSubObjectOf === 'function' && p.isSubObjectOf(PEDL + 'object_parameter')
					&& list.indexOf(p) < 0) list.push(p);
			});
			return list;
		};

		var PIPE = PEDL + 'pipe';
		var FITTING = PEDL + 'fitting';
		var wires = [];   // {a:{sym,port,index}, b:{sym,port,index}} — Rueckgabe->Pipe, Pipe->Parameter
		var place = function(c)
		{
			if(host.nameOf(c) === PIPE)
			{
				// Pipe: eigener Typ — ein echtes Exemplar (Verteiler), gruen rein, blau raus
				var k = symbols.filter(function(x){ return x.kind === 'pipe'; }).length;
				var p = { kind: 'pipe', obj: host.newInstance(PIPE, me, 'pipe'), x: 420 + k * 140, y: 90 };
				symbols.push(p);
				draw(p);
				saveModel();
				return;
			}
			var n = symbols.filter(function(x){ return x.kind === 'class'; }).length;
			var sym = { kind: 'class', cls: c, x: 60, y: 90 + n * 160 };
			symbols.push(sym);
			draw(sym);
			saveModel();
		};
		// Ein Methodenkasten ist ein EXEMPLAR im Namensraum des Themas (garden#make_1), die
		// Parameter haengen als eigene Knoten daran (garden#make_1.path) — STW: so gibt es
		// je Verbindung genau einen Knoten. Vorbild: taxonomic_theme.owl (sparql_request).
		var instantiate = function(fn, instURI)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var local = host.nameOf(fn).split('#').pop().split('.').pop();
			var inst = host.newInstance(host.nameOf(fn), me, local, instURI);
			var pinst = paramsOf(fn).map(function(p)
			{
				var uri = host.nameOf(inst) + '.' + host.nameOf(p).split('#').pop().split('.').pop();
				var pi = host.newInstance(host.nameOf(p), me, null, uri);
				try { if(bagOf(inst).indexOf(pi) < 0) sw.addBag(inst, pi); } catch(e) {}
				return pi;
			});
			return { inst: inst, pinst: pinst };
		};
		var placeMethod = function(parent, fn, instURI, at)
		{
			var k = symbols.filter(function(x){ return x.parent === parent; }).length;
			var made = instantiate(fn, instURI);
			var sym = { kind: 'method', fn: fn, parent: parent, inst: made.inst, pinst: made.pinst,
				x: at ? at.x : parent.x + k * 170, y: at ? at.y : parent.y + 90 };
			symbols.push(sym);
			draw(sym);
			drawLinks();
			saveModel();
			return sym;
		};
		// Parameter als eigener Kasten (STW, 2026-11-30): das Plus am Methodenkasten bietet
		// die Parameter an; der gewaehlte haengt mit blauem Punkt oben an der Pipe. Er traegt
		// den Parameterknoten des Exemplars (garden#make_1.path) — je Verbindung ein Knoten.
		var placeParam = function(method, index, at)
		{
			var have = symbols.filter(function(x){ return x.kind === 'param' && x.parent === method && x.index === index; })[0];
			if(have) return have;
			var k = symbols.filter(function(x){ return x.kind === 'param' && x.parent === method; }).length;
			var sym = { kind: 'param', parent: method, index: index, p: paramsOf(method.fn)[index],
				pinst: [method.pinst[index]],
				x: at ? at.x : method.x + (method.w || 140) + 40 + k * 130, y: at ? at.y : method.y };
			symbols.push(sym);
			draw(sym);
			drawLinks();
			saveModel();
			return sym;
		};

		var linkLayer = function(frame)
		{
			var l = frame.querySelector(':scope > g.ate-editor-links');
			if(!l)
			{
				l = document.createElementNS(host.SVG_NS, 'g');
				l.setAttribute('class', 'ate-editor-links');
				var box = frame.querySelector(':scope > rect.ate-app-frame');
				frame.insertBefore(l, box ? box.nextSibling : frame.firstChild);
			}
			return l;
		};
		/*
		*	fm am Fitting (STW, 2026-11-30): bei Erstellung und jeder Aenderung gerechnet,
		*	nicht zur Laufzeit. fm_in = was aus Pipe A kommt (Typ der Quelle, vorwaerts durch
		*	die Wandler von A), fm_out = was Pipe B erwartet (fm_in ihrer Senken, rueckwaerts
		*	durch die Wandler von B). Verschieden -> das Fitting ist innen rot und traegt ein
		*	"≠" — direkt liessen sich die beiden nicht verbinden, ueber das Fitting schon,
		*	aber sichtbar. So wird die Struktur debugbar. Ein Fitting stromab traegt zu den
		*	Anforderungen einer Pipe nichts bei: dort ist ein Unterschied ja erlaubt.
		*	Fehlt ein fm, wird nicht geprueft (keine Aussage); rdfs:Resource passt zu allem.
		*	Mehrere Senken mit Verschiedenem: der Cast (eingeschraenktester Typ) ist offen.
		*/
		var RESOURCE = 'http://www.w3.org/2000/01/rdf-schema#Resource';
		var tname = function(t){ return t ? host.nameOf(t) : null; };
		var outType = function(P, depth)
		{
			if((depth || 0) > 50) return null;
			var t = null;
			wires.forEach(function(w)
			{
				if(t || w.b.sym !== P || w.b.port !== 'in') return;
				var src = w.a.sym;
				t = src.kind === 'fitting' ? outType(src.from, (depth || 0) + 1)
					: src.fn ? tname(typeOf(src.fn, FM_OUT)) : null;
			});
			(P.conv || []).forEach(function(c)
			{
				var from = tname(typeOf(c.cls, DOMAIN)), to = tname(typeOf(c.cls, RANGE));
				if(!t || t === from || from === RESOURCE) t = to || t;
			});
			return t;
		};
		var needsOf = function(P)
		{
			var out = [];
			wires.forEach(function(w)
			{
				if(w.a.sym !== P || w.a.port !== 'out' || w.b.sym.kind !== 'param') return;
				var t = tname(typeOf(w.b.sym.p, FM_IN));
				(P.conv || []).slice().reverse().forEach(function(c)
				{
					if(t && t === tname(typeOf(c.cls, RANGE))) t = tname(typeOf(c.cls, DOMAIN));
				});
				if(t && t !== RESOURCE && out.indexOf(t) < 0) out.push(t);
			});
			return out;
		};
		var short = function(u){ return u ? u.split('#').pop() : '?'; };
		var fitEdge = function(f, prop, key, uri)
		{
			if(f[key] === uri) return;
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			if(f[key + 'Obj']) cutEdge(f.obj, prop, f[key + 'Obj']);
			f[key] = uri; f[key + 'Obj'] = null;
			if(!uri) return;
			try { f[key + 'Obj'] = sw.getObjByRepresentationObj(uri); } catch(e) { return; }
			edge(f.obj, prop, f[key + 'Obj']);
		};
		var updateFittings = function()
		{
			symbols.forEach(function(f)
			{
				if(f.kind !== 'fitting') return;
				var fin = outType(f.from), needs = needsOf(f.to), why = '';
				if(needs.length > 1)
					why = 'several requirements behind ' + short(keyOf(f.to)) + ': ' + needs.map(short).join(', ') + ' (cast open)';
				else if(fin && fin !== RESOURCE && needs.length && needs[0] !== fin)
					why = 'gives ' + short(fin) + ', ' + short(keyOf(f.to)) + ' expects ' + short(needs[0]);
				fitEdge(f, FM_IN, 'fmIn', fin);
				fitEdge(f, FM_OUT, 'fmOut', needs.length === 1 ? needs[0] : null);
				f.mismatch = why;
				if(!f.__g) return;
				f.__g.classList.toggle('ate-editor-fitting-mismatch', !!why);
				var mark = f.__g.querySelector(':scope > text.ate-editor-fitting-mark');
				if(mark) mark.textContent = why ? '≠' : '';
				var tip = f.__g.querySelector(':scope > title');
				if(tip) tip.textContent = 'fitting — ' + short(keyOf(f.from)) + ' → ' + short(keyOf(f.to))
					+ ' — in: ' + short(fin) + ', out: ' + (needs.length ? needs.map(short).join(', ') : '?')
					+ (why ? ' — ≠ ' + why : '');
				var info = f.__g.querySelector('.ate-editor-symbol-info-box span');
				if(info) info.textContent = 'in: ' + short(fin) + ', out: ' + (needs.length ? needs.map(short).join(', ') : '?')
					+ (why ? ' — ≠ ' + why : ' — 1:1, blue in, green out');
			});
		};

		var drawLinks = function()
		{
			var frame = me.frameNode();
			if(!frame) return;
			updateFittings();
			var l = linkLayer(frame);
			while(l.firstChild) l.removeChild(l.firstChild);
			symbols.forEach(function(sym)
			{
				if(!sym.parent) return;
				var line = document.createElementNS(host.SVG_NS, 'line');
				line.setAttribute('class', 'ate-editor-link');
				line.setAttribute('x1', sym.parent.x + sym.parent.w / 2); line.setAttribute('y1', sym.parent.y + sym.parent.h / 2);
				line.setAttribute('x2', sym.x + sym.w / 2); line.setAttribute('y2', sym.y + sym.h / 2);
				l.appendChild(line);
			});
			// Verdrahtung UEBER den Kaesten: hinter ihnen verschwand eine Linie zu einem
			// Parameterpunkt oben im Kasten und schien aus der Mitte der Unterkante zu
			// kommen — eine halbe Kastenbreite daneben (STW, 2026-11-29).
			var wl = wireLayer(frame);
			while(wl.firstChild) wl.removeChild(wl.firstChild);
			wires.forEach(function(w)
			{
				var a = portPos(w.a), b = portPos(w.b);
				var line = document.createElementNS(host.SVG_NS, 'line');
				line.setAttribute('class', 'ate-editor-wire');
				line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
				line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
				wl.appendChild(line);
				// breite, unsichtbare Trefferlinie: Klick oeffnet Event/Entfernen
				var hit = document.createElementNS(host.SVG_NS, 'line');
				hit.setAttribute('class', 'ate-editor-wire-hit');
				hit.setAttribute('x1', a.x); hit.setAttribute('y1', a.y);
				hit.setAttribute('x2', b.x); hit.setAttribute('y2', b.y);
				hit.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
				hit.addEventListener('click', function(ev){ ev.stopPropagation(); wireMenu(w, frame); });
				wl.appendChild(hit);
				if(w.a.port === 'return')
				{
					var t = document.createElementNS(host.SVG_NS, 'text');
					t.setAttribute('class', 'ate-editor-wire-event');
					t.setAttribute('x', (a.x + b.x) / 2 + 6); t.setAttribute('y', (a.y + b.y) / 2 - 4);
					t.textContent = w.event || 'onFinish';
					wl.appendChild(t);
				}
			});
		};
		var wireLayer = function(frame)
		{
			var w = frame.querySelector(':scope > g.ate-editor-wires');
			if(!w)
			{
				w = document.createElementNS(host.SVG_NS, 'g');
				w.setAttribute('class', 'ate-editor-wires');
			}
			frame.appendChild(w);   // immer zuoberst
			return w;
		};

		// Lage eines Punkts im Rahmen
		var portPos = function(p)
		{
			var s = p.sym;
			if(p.port === 'param' || p.port === 'in') return { x: s.x + s.w / 2, y: s.y };
			return { x: s.x + s.w / 2, y: s.y + s.h };   // return, out
		};

		// Was darf an was? Rueckgabe -> Pipe-Eingang (gruen), Pipe-Ausgang (blau) -> Parameter.
		// Im Netz: Quelle pipe_in Pipe, Empfaenger pipe_out Pipe (so meldet die Pipe in
		// pedl.js ihre Ausgaenge an). An einem Punkt duerfen beliebig viele haengen.
		var PIPE_IN = PEDL + 'pipe_in', PIPE_OUT = PEDL + 'pipe_out';
		// Fitting (STW, 2026-11-30): Pipe an Pipe setzen legt es selbst an — anonym, 1:1,
		// ein Eingang (blau oben, aus Pipe A) und ein Ausgang (gruen unten, in Pipe B).
		// Es heisst nach seinen beiden Pipes; einen eigenen Namen braucht es nicht.
		var reaches = function(from, target)
		{
			// laeuft ueber Fittings stromabwaerts: kommt man von "from" zu "target"?
			var seen = [], todo = [from];
			while(todo.length)
			{
				var p = todo.pop();
				if(p === target) return true;
				if(seen.indexOf(p) >= 0) continue;
				seen.push(p);
				symbols.forEach(function(x){ if(x.kind === 'fitting' && x.from === p) todo.push(x.to); });
			}
			return false;
		};
		var makeFitting = function(A, B, event)
		{
			if(!A || !B || A === B) return null;
			if(symbols.some(function(x){ return x.kind === 'fitting' && x.from === A && x.to === B; })) return null;
			if(reaches(B, A)) { console.warn('[Editor] Kreis:', keyOf(B), 'fuehrt schon zu', keyOf(A)); return null; }
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var obj = sw.getObjecttoClazz(FITTING);   // anonym — kein rdf:about
			var f = { kind: 'fitting', from: A, to: B, obj: obj, inst: obj, pinst: [obj],
				x: Math.round((A.x + B.x) / 2), y: Math.round(Math.max(A.y, B.y) + 60) };
			symbols.push(f);
			draw(f);
			wires.push({ a: { sym: A, port: 'out', index: 0 }, b: { sym: f, port: 'param', index: 0 } });
			edge(obj, PIPE_OUT, A.obj);
			var w = { a: { sym: f, port: 'return', index: 0 }, b: { sym: B, port: 'in', index: 0 }, event: event || 'onFinish' };
			wires.push(w);
			w.graph = edge(obj, PIPE_IN, B.obj);
			if(w.graph) try { sw.setGraphLiteralObj(w.graph, EVENT, w.event); } catch(e) {}
			drawLinks();
			saveModel();
			return f;
		};
		var connect = function(a, b)
		{
			var pair = function(x, y, px, py) { return x.port === px && y.port === py; };
			var src, pipe, dst;
			// ein Fitting hat seine beiden Leitungen von Geburt an — mehr nimmt es nicht
			if(a.sym.kind === 'fitting' || b.sym.kind === 'fitting') return false;
			if(pair(a, b, 'out', 'in') || pair(b, a, 'out', 'in'))
				return !!makeFitting(a.port === 'out' ? a.sym : b.sym, a.port === 'in' ? a.sym : b.sym);
			if(pair(a, b, 'return', 'in') || pair(b, a, 'return', 'in'))
			{
				src = a.port === 'return' ? a : b; pipe = a.port === 'in' ? a : b;
				if(returnsNothing(src.sym.fn)) return false;   // auch nicht aus einem alten Stand
				if(wires.some(function(w){ return w.a.sym === src.sym && w.b.sym === pipe.sym; })) return false;
				var w = { a: src, b: pipe, event: 'onFinish' };
				wires.push(w);
				w.graph = edge(src.sym.inst, PIPE_IN, pipe.sym.obj);
				if(w.graph) try { de.auster_gmbh.semanticelement.semantic_web.setGraphLiteralObj(w.graph, EVENT, w.event); } catch(e) {}
			}
			else if(pair(a, b, 'out', 'param') || pair(b, a, 'out', 'param'))
			{
				pipe = a.port === 'out' ? a : b; dst = a.port === 'param' ? a : b;
				if(wires.some(function(w){ return w.a.sym === pipe.sym && w.b.sym === dst.sym && w.b.index === dst.index; })) return false;
				wires.push({ a: pipe, b: dst });
				edge(dst.sym.pinst[dst.index], PIPE_OUT, pipe.sym.obj);
			}
			else return false;
			drawLinks();
			saveModel();
			return true;
		};
		var edge = function(subject, property, object)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web, graph = null;
			try { graph = sw.setManuallyGraph(subject, sw.getObjecttoClazz(property), object); }
			catch(e) { console.warn('[Editor] Kante nicht gesetzt:', host.nameOf(subject), property, e.errorText || e.message || e); }
			console.info('[Editor]', host.nameOf(subject), property.split('#').pop(), host.nameOf(object));
			return graph;
		};
		// Kante wieder loesen — an beiden Enden (output des Traegers, input des Ziels)
		var cutEdge = function(subject, property, object)
		{
			var keep = function(list){ return (list || []).filter(function(e){ return e.successor !== object && e.antecessor !== subject; }); };
			if(subject && subject.output && subject.output[property]) subject.output[property] = keep(subject.output[property]);
			if(object && object.input && object.input[property]) object.input[property] = keep(object.input[property]);
			console.info('[Editor] geloest:', host.nameOf(subject), property.split('#').pop(), host.nameOf(object));
		};
		var EVENT = PEDL + 'event';
		var EVENTS = ['onFinish', 'onChange', 'onLoaded', 'onChange,onLoaded'];
		var setEvent = function(w, ev)
		{
			w.event = ev;
			// wie im Dokument: pedl:event am pipe_in-Knoten
			if(w.graph) try { de.auster_gmbh.semanticelement.semantic_web.setGraphLiteralObj(w.graph, EVENT, ev); } catch(e) {}
			drawLinks();
			saveModel();
		};
		var removeWire = function(w)
		{
			if(w.a.port === 'return') cutEdge(w.a.sym.inst, PIPE_IN, w.b.sym.obj);
			else cutEdge(w.b.sym.pinst[w.b.index], PIPE_OUT, w.a.sym.obj);
			var i = wires.indexOf(w); if(i >= 0) wires.splice(i, 1);
			drawLinks();
			saveModel();
		};
		var wireMenu = function(w, frame)
		{
			var groups = [];
			if(w.a.port === 'return')
				groups.push({ title: 'Event (pedl:event)', items: EVENTS.map(function(ev)
				{
					return { key: ev, label: ev, purpose: ev === (w.event || 'onFinish') ? 'current' : '',
						pick: function(){ setEvent(w, ev); } };
				}) });
			groups.push({ title: 'Connection', items: [{ key: 'remove', label: 'Remove connection',
				purpose: keyOf(w.a.sym).split('#').pop() + ' → ' + keyOf(w.b.sym).split('#').pop(),
				pick: function()
				{
					var f = w.a.sym.kind === 'fitting' ? w.a.sym : w.b.sym.kind === 'fitting' ? w.b.sym : null;
					if(f) removeSymbol(f); else removeWire(w);   // halbes Fitting gibt es nicht
				} }] });
			host.menu(frame, 'Connection', groups, '');
		};
		// Wandler/Filter in der Pipe (wie <pedl:pipe><ate:SPARQL_to_CSV/></pedl:pipe> im
		// taxonomischen Thema): eine pedl:Class mit rdfs:domain (von) und rdfs:range (nach).
		// Die Pipe meldet ein Kind mit convert() selbst als Wandler an (pedl.js).
		var DOMAIN = 'http://www.w3.org/2000/01/rdf-schema#domain';
		var RANGE  = 'http://www.w3.org/2000/01/rdf-schema#range';
		var FM_IN = PEDL + 'fm_in', FM_OUT = PEDL + 'fm_out';
		var typeOf = function(c, prop)
		{
			// formal zuerst: fm_in statt domain, fm_out statt range
			var props = prop === DOMAIN ? [FM_IN, DOMAIN] : prop === RANGE ? [FM_OUT, RANGE] : [prop];
			for(var i = 0; i < props.length; i++)
			{
				var e = c.output && c.output[props[i]];
				if(e && e.length && e[0].successor) return e[0].successor;
			}
			return null;
		};
		// fm_out owl:Nothing: es kommt ausdruecklich nichts heraus — dann gibt es keinen
		// Rueckgabepunkt, an den eine Pipe gehaengt werden koennte (STW: erste Fehlervermeidung)
		var NOTHING = 'http://www.w3.org/2002/07/owl#Nothing';
		var returnsNothing = function(fn)
		{
			var t = fn && typeOf(fn, FM_OUT);
			return !!t && host.nameOf(t) === NOTHING;
		};
		var converters = function()
		{
			var reg = de.auster_gmbh.semanticelement, out = [];
			Object.keys(reg).forEach(function(uri)
			{
				var c = reg[uri] && reg[uri].representation;
				if(!c || out.indexOf(c) >= 0 || typeof c.isSubObjectOf !== 'function') return;
				if(c.isSubObjectOf(PEDL + 'Class') && typeOf(c, DOMAIN) && typeOf(c, RANGE)) out.push(c);
			});
			return out;
		};
		var redraw = function(sym)
		{
			if(sym.__g && sym.__g.parentNode) sym.__g.parentNode.removeChild(sym.__g);
			draw(sym);
			drawLinks();
		};
		var addConverter = function(pipeSym, cls, instURI)
		{
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var local = host.nameOf(cls).split('#').pop();
			var inst = host.newInstance(host.nameOf(cls), me, local, instURI);
			try { sw.addBag(pipeSym.obj, inst); } catch(e) { console.warn('[Editor] Wandler nicht eingesetzt:', e.message || e); }
			(pipeSym.conv = pipeSym.conv || []).push({ cls: cls, inst: inst });
			redraw(pipeSym);
			saveModel();
		};
		var removeConverter = function(pipeSym, c)
		{
			var bag = pipeSym.obj.bag || [];
			var i = bag.indexOf(c.inst); if(i >= 0) bag.splice(i, 1);
			pipeSym.conv.splice(pipeSym.conv.indexOf(c), 1);
			redraw(pipeSym);
			saveModel();
		};
		var converterMenu = function(pipeSym, frame)
		{
			var items = converters().map(function(c)
			{
				return { key: host.nameOf(c), label: host.labelOf(c),
					purpose: host.labelOf(typeOf(c, DOMAIN)) + ' → ' + host.labelOf(typeOf(c, RANGE)),
					pick: function(){ addConverter(pipeSym, c); } };
			});
			var groups = [{ title: 'Converters / filters', items: items, empty: 'no converter known' }];
			if((pipeSym.conv || []).length)
				groups.push({ title: 'In this pipe', items: pipeSym.conv.map(function(c)
				{
					return { key: 'remove:' + host.nameOf(c.inst), label: 'Remove ' + host.labelOf(c.cls),
						purpose: host.nameOf(c.inst).split('#').pop(), pick: function(){ removeConverter(pipeSym, c); } };
				}) });
			host.menu(frame, 'Pipe ' + keyOf(pipeSym).split('#').pop(), groups, '');
		};

		// Kasten entfernen: Leitungen daran kappen; eine Klasse nimmt ihre Methoden mit
		var removeSymbol = function(sym)
		{
			// eine Klasse nimmt ihre Methoden mit, eine Methode ihre Parameterkaesten
			// eine Pipe nimmt ihre Fittings mit
			symbols.filter(function(x){ return x.parent === sym || x.from === sym || x.to === sym; }).forEach(removeSymbol);
			wires.filter(function(w){ return w.a.sym === sym || w.b.sym === sym; }).forEach(removeWire);
			if(sym.__g && sym.__g.parentNode) sym.__g.parentNode.removeChild(sym.__g);
			var i = symbols.indexOf(sym); if(i >= 0) symbols.splice(i, 1);
			delete layout[keyOf(sym)];
			var st = styleNode(); if(st) st.textContent = layoutCSS();
			saveLayout();
			drawLinks();
			saveModel();
		};

		// Zeiger -> Koordinaten des Editors. Nicht ueber getScreenCTM: beim verschachtelten
		// <svg x=…> rechnen Firefox und Chromium den Versatz verschieden (STW sah die
		// Linie in Firefox um eine Kastenbreite daneben). Der Rahmen skaliert nicht —
		// ein Pixel ist eine Einheit.
		var toFrame = function(frame, ev)
		{
			var r = frame.getBoundingClientRect();
			return { x: ev.clientX - r.left, y: ev.clientY - r.top };
		};

		// Von einem Punkt ziehen: Linie folgt dem Zeiger, losgelassen ueber einem
		// passenden Punkt wird verbunden.
		var startWire = function(ev, from, frame)
		{
			ev.preventDefault(); ev.stopPropagation();
			var a = portPos(from);
			var line = document.createElementNS(host.SVG_NS, 'line');
			line.setAttribute('class', 'ate-editor-wire ate-editor-wire-draft');
			line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
			line.setAttribute('x2', a.x); line.setAttribute('y2', a.y);
			wireLayer(frame).appendChild(line);
			var target = ev.target;
			try { target.setPointerCapture(ev.pointerId); } catch(e) {}
			var onMove = function(e2)
			{
				var p2 = toFrame(frame, e2);
				line.setAttribute('x2', p2.x); line.setAttribute('y2', p2.y);
			};
			var onUp = function(e2)
			{
				target.removeEventListener('pointermove', onMove);
				target.removeEventListener('pointerup', onUp);
				target.removeEventListener('pointercancel', onUp);
				line.remove();
				var hit = document.elementFromPoint(e2.clientX, e2.clientY);
				var dot = hit && hit.closest ? hit.closest('[data-port]') : null;
				var g = dot && dot.closest('.ate-editor-symbol');
				if(dot && g && g.__sym && dot !== target)
					connect(from, { sym: g.__sym, port: dot.getAttribute('data-port'),
						index: parseInt(dot.getAttribute('data-index') || '0', 10) });
			};
			target.addEventListener('pointermove', onMove);
			target.addEventListener('pointerup', onUp);
			target.addEventListener('pointercancel', onUp);
		};
		var portDot = function(cls, port, index, cx, cy, title, sym, frame)
		{
			var dot = document.createElementNS(host.SVG_NS, 'circle');
			dot.setAttribute('class', cls);
			dot.setAttribute('data-port', port);
			dot.setAttribute('data-index', index);
			dot.setAttribute('cx', cx); dot.setAttribute('cy', cy);
			dot.setAttribute('r', '6');
			var t = document.createElementNS(host.SVG_NS, 'title');
			t.textContent = title;
			dot.appendChild(t);
			dot.addEventListener('pointerdown', function(ev)
			{
				startWire(ev, { sym: sym, port: port, index: index }, frame);
			});
			return dot;
		};

		var draw = function(sym)
		{
			var frame = me.frameNode();
			if(!frame) return;
			var NS = host.SVG_NS;
			var subject = sym.kind === 'class' ? sym.cls : sym.kind === 'pipe' || sym.kind === 'fitting' ? sym.obj
				: sym.kind === 'param' ? sym.p : sym.fn;
			// Schluessel fuer Layout und data-class: Exemplar bzw. Parameterknoten, sonst die
			// Klasse/Pipe — beim Fitting aus seinen beiden Pipes
			var key = keyOf(sym);
			var params  = sym.kind === 'method' ? paramsOf(sym.fn) : [];
			var paramLabel = sym.kind === 'param' ? host.labelOf(sym.p).split('.').pop() : '';
			var pipeLabel = sym.kind === 'pipe' ? 'pipe · ' + host.nameOf(sym.obj).split('#').pop()
				+ ((sym.conv || []).length ? ' · ' + sym.conv.map(function(c){ return host.labelOf(c.cls); }).join(', ') : '') : '';
			var W = sym.w = sym.kind === 'class' || sym.kind === 'method' ? 140 : sym.kind === 'fitting' ? 36
				: sym.kind === 'pipe' ? Math.max(110, 7 * pipeLabel.length + 20)
				: Math.max(90, 8 * paramLabel.length + 24);
			var H = sym.h = sym.kind === 'fitting' ? 36 : sym.kind === 'pipe' || sym.kind === 'param' ? 34 : 40;

			var g = document.createElementNS(NS, 'g');
			g.setAttribute('class', 'ate-editor-symbol ate-editor-' + (sym.kind === 'param' ? 'parameter' : sym.kind));
			g.setAttribute('data-class', key);
			if(sym.kind === 'method') g.setAttribute('data-fn', host.nameOf(sym.fn));
			// Lage nur im CSS (Layout), nicht am Element — das Dokument kennt keine Positionen
			if(layout[key])
			{
				sym.x = layout[key].x; sym.y = layout[key].y;
			}
			var move = function(){ setLayout(sym, key); };
			sym.__g = g;
			move();
			g.__sym = sym;

			// Das Fitting ist rund (STW): es hat keinen Namen, nur Eingang und Ausgang
			var box = document.createElementNS(NS, sym.kind === 'fitting' ? 'circle' : 'rect');
			box.setAttribute('class', 'ate-editor-symbol-box');
			if(sym.kind === 'fitting')
			{
				box.setAttribute('cx', W / 2); box.setAttribute('cy', H / 2); box.setAttribute('r', W / 2);
			}
			else
			{
				box.setAttribute('width', W); box.setAttribute('height', H); box.setAttribute('rx', '8');
			}
			g.appendChild(box);
			var title = sym.kind === 'fitting' ? 'fitting' : host.labelOf(subject);   // Hover; im Kreis steht nichts
			var text = document.createElementNS(NS, 'text');
			text.setAttribute('class', 'ate-editor-symbol-label');
			text.setAttribute('x', W / 2); text.setAttribute('y', H / 2);
			text.setAttribute('text-anchor', 'middle'); text.setAttribute('dominant-baseline', 'middle');
			text.textContent = sym.kind === 'method' ? host.labelOf(subject).split('.').pop()
				: sym.kind === 'pipe' ? pipeLabel : sym.kind === 'param' ? paramLabel : sym.kind === 'fitting' ? '' : title;
			g.appendChild(text);

			var describe = sym.kind === 'fitting' ? 'connects ' + keyOf(sym.from).split('#').pop() + ' → '
				+ keyOf(sym.to).split('#').pop() + ', 1:1 — blue in, green out'
				: commentOf(subject) || host.nameOf(subject);
			if(sym.kind === 'method')
				describe = (params.length ? 'parameters: ' + params.map(function(p){ return host.labelOf(p).split('.').pop(); }).join(', ')
					: 'no parameters') + (commentOf(subject) ? ' — ' + commentOf(subject) : '');
			var fmType = function(prop){ var t = typeOf(subject, prop); return t ? host.labelOf(t) : ''; };
			if(sym.kind === 'method' && fmType(FM_OUT))
				describe = 'gives ' + fmType(FM_OUT) + ' — ' + describe;
			if(sym.kind === 'param')
				describe = (fmType(FM_IN) ? 'takes ' + fmType(FM_IN) + ' — ' : '') + 'parameter of ' + host.nameOf(sym.parent.inst).split('#').pop()
					+ ' — blue point: from a pipe (out)' + (commentOf(subject) ? ' — ' + commentOf(subject) : '');
			if(sym.kind === 'pipe')
				describe = 'distributor: green in (returns), blue out (parameters)' + ((sym.conv || []).length
					? '; converts ' + sym.conv.map(function(c){ return host.labelOf(typeOf(c.cls, DOMAIN)) + ' → ' + host.labelOf(typeOf(c.cls, RANGE)); }).join(', ') : '');
			var tip = document.createElementNS(NS, 'title');
			tip.textContent = title + ' — ' + describe;
			g.appendChild(tip);

			if(sym.kind === 'class')
			{
				// kleines Plus: Liste der Methoden — startet kein Verschieben
				var plus = host.button('ate-editor-symbol-add', '+', function()
				{
					// eigen: im Bag oder ueber den Namen <Klasse>.<methode>; geerbt nur ueber subClassOf
					var ownPrefix = host.nameOf(sym.cls).split('#').pop() + '.';
					var ownFns = bagOf(sym.cls).concat(methodsOf(sym.cls).filter(function(f)
					{
						return host.nameOf(f).split('#').pop().indexOf(ownPrefix) === 0;
					}));
					var items = methodsOf(sym.cls).map(function(fn)
					{
						var ps = paramsOf(fn);
						var from = ownFns.indexOf(fn) >= 0 ? '' : ' ← ' + host.labelOf(fn).split('.').slice(0, -1).join('.');
						return { key: host.nameOf(fn), label: host.labelOf(fn).split('.').pop() + from,
							purpose: ps.length ? '(' + ps.map(function(p){ return host.labelOf(p).split('.').pop(); }).join(', ') + ')' : '()',
							pick: function(){ placeMethod(sym, fn); } };
					});
					host.menu(frame, 'Methods of ' + host.labelOf(sym.cls),
						[{ title: 'Methods', items: items, empty: 'no methods known' }]);
				});
				plus.setAttribute('x', W - 10); plus.setAttribute('y', -10);
				plus.setAttribute('width', '20'); plus.setAttribute('height', '20');
				plus.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
				g.appendChild(plus);
			}
			else if(sym.kind === 'pipe')
			{
				// Verteiler: gruen oben rein, blau unten raus (rot fuer Fehler kommt spaeter)
				g.appendChild(portDot('ate-editor-pipe-in', 'in', 0, W / 2, 0, 'in', sym, frame));
				g.appendChild(portDot('ate-editor-pipe-out', 'out', 0, W / 2, H, 'out', sym, frame));
				// Plus oben rechts: Wandler/Filter einsetzen
				var pplus = host.button('ate-editor-symbol-add', '+', function(){ converterMenu(sym, frame); });
				pplus.setAttribute('x', W - 10); pplus.setAttribute('y', -10);
				pplus.setAttribute('width', '20'); pplus.setAttribute('height', '20');
				pplus.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
				g.appendChild(pplus);
			}
			else if(sym.kind === 'fitting')
			{
				// Zeichen fuer "die Anforderungen passen nicht" — die Form traegt, die Farbe verstaerkt
				var mark = document.createElementNS(NS, 'text');
				mark.setAttribute('class', 'ate-editor-fitting-mark');
				mark.setAttribute('x', W / 2); mark.setAttribute('y', H / 2);
				mark.setAttribute('text-anchor', 'middle'); mark.setAttribute('dominant-baseline', 'central');
				g.appendChild(mark);
				g.appendChild(portDot('ate-editor-param', 'param', 0, W / 2, 0, 'in (from ' + keyOf(sym.from).split('#').pop() + ')', sym, frame));
				g.appendChild(portDot('ate-editor-return', 'return', 0, W / 2, H, 'out (to ' + keyOf(sym.to).split('#').pop() + ')', sym, frame));
			}
			else if(sym.kind === 'param')
			{
				// blauer Punkt oben: hier haengt der Ausgang einer Pipe an
				g.appendChild(portDot('ate-editor-param', 'param', 0, W / 2, 0, paramLabel, sym, frame));
			}
			else
			{
				// Methode: unten die Rueckgabe (gruen wie der Eingang der Pipe) — zum Verbinden
				// ziehen. Die Parameter kommen ueber das Plus als eigene Kaesten (blau).
				if(!returnsNothing(sym.fn))
					g.appendChild(portDot('ate-editor-return', 'return', 0, W / 2, H, 'return', sym, frame));
				var mplus = host.button('ate-editor-symbol-add', '+', function()
				{
					var items = params.map(function(p, i)
					{
						var shown = symbols.some(function(x){ return x.kind === 'param' && x.parent === sym && x.index === i; });
						return { key: host.nameOf(p), label: host.labelOf(p).split('.').pop(),
							purpose: shown ? 'shown' : (commentOf(p) || ''),
							pick: function(){ placeParam(sym, i); } };
					});
					host.menu(frame, 'Parameters of ' + host.labelOf(sym.fn).split('.').pop(),
						[{ title: 'Parameters', items: items, empty: 'no parameters' }]);
				});
				mplus.setAttribute('x', W - 10); mplus.setAttribute('y', -10);
				mplus.setAttribute('width', '20'); mplus.setAttribute('height', '20');
				mplus.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
				g.appendChild(mplus);
			}

			// Minus unten links: Kasten entfernen
			var minus = host.button('ate-editor-symbol-remove', '-', function(){ removeSymbol(sym); });
			if(sym.kind === 'fitting') { minus.setAttribute('x', -24); minus.setAttribute('y', H / 2 - 10); }   // neben dem Kreis
			else { minus.setAttribute('x', -10); minus.setAttribute('y', H - 10); }
			minus.setAttribute('width', '20'); minus.setAttribute('height', '20');
			minus.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
			g.appendChild(minus);

			// Hover: Name und Beschreibung (sichtbar ueber CSS :hover)
			var info = document.createElementNS(NS, 'foreignObject');
			info.setAttribute('class', 'ate-editor-symbol-info');
			info.setAttribute('x', '0'); info.setAttribute('y', H + 8);
			info.setAttribute('width', '260'); info.setAttribute('height', '90');
			var XHTML = 'http://www.w3.org/1999/xhtml';
			var div = document.createElementNS(XHTML, 'div');
			div.setAttribute('class', 'ate-editor-symbol-info-box');
			var b = document.createElementNS(XHTML, 'b'); b.textContent = title;
			var sp = document.createElementNS(XHTML, 'span'); sp.textContent = describe;
			div.appendChild(b); div.appendChild(sp);
			info.appendChild(div);
			g.appendChild(info);

			// Verschieben im Feld, innerhalb des Rahmens; Linien folgen
			g.addEventListener('pointerdown', function(ev)
			{
				if(ev.button !== undefined && ev.button !== 0) return;
				ev.preventDefault(); ev.stopPropagation();
				var start = toFrame(frame, ev), ox = sym.x, oy = sym.y;
				g.classList.add('ate-dragging');
				g.parentNode.appendChild(g);   // nach vorn
				wireLayer(frame);              // Verdrahtung bleibt darueber
				try { g.setPointerCapture(ev.pointerId); } catch(e) {}
				var onMove = function(e2)
				{
					var p2 = toFrame(frame, e2);
					var FW = parseFloat(frame.getAttribute('width')) || 0;
					var FH = parseFloat(frame.getAttribute('height')) || 0;
					sym.x = Math.min(Math.max(20, ox + p2.x - start.x), Math.max(20, FW - 20 - W));
					sym.y = Math.min(Math.max(20, oy + p2.y - start.y), Math.max(20, FH - 20 - H));
					move();
					drawLinks();
				};
				var onUp = function()
				{
					saveLayout();
					g.classList.remove('ate-dragging');
					g.removeEventListener('pointermove', onMove);
					g.removeEventListener('pointerup', onUp);
					g.removeEventListener('pointercancel', onUp);
				};
				g.addEventListener('pointermove', onMove);
				g.addEventListener('pointerup', onUp);
				g.addEventListener('pointercancel', onUp);
			});
			frame.appendChild(g);
			wireLayer(frame);
		};
		me.editorSymbols = function(){ return symbols; };
		me.editorWires = function(){ return wires; };

		/*
		*	Layout als CSS (STW 2026-11-29: "Die Idee ueber CSS ist riesig!"). Positionen
		*	sind Aussehen — sie stehen nicht im Dokument, sondern als Regel je Symbol:
		*	svg.ate-app[data-app="<editor>"] .ate-editor-symbol[data-class="<uri>"]
		*	  { transform: translate(Xpx, Ypx); }
		*	Gehalten in einem <style> im Editor und in localStorage; ausgebbar als Datei.
		*	Regeln aus einem per ate:hasStyle geladenen Stylesheet werden ebenso gelesen.
		*	Wer eine Regel hat, wird beim Oeffnen gezeigt (Klassen, dann Methoden).
		*	Pipes nicht: sie gehoeren in die Definitionen (wie tree:object).
		*/
		var layout = {};   // uri -> {x, y}
		var STORE = function(){ return 'anttree.layout.' + me.getName(); };
		var quote = function(v){ return '"' + String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };
		var layoutCSS = function()
		{
			var head = 'svg.ate-app[data-app=' + quote(me.getName()) + '] .ate-editor-symbol[data-class=';
			return Object.keys(layout).map(function(uri)
			{
				return head + quote(uri) + '] { transform: translate(' +
					Math.round(layout[uri].x) + 'px, ' + Math.round(layout[uri].y) + 'px); }';
			}).join('\n') + '\n';
		};
		var styleNode = function()
		{
			var frame = me.frameNode();
			if(!frame) return null;
			var st = frame.querySelector(':scope > style.ate-editor-layout');
			if(!st)
			{
				st = document.createElementNS(host.SVG_NS, 'style');
				st.setAttribute('class', 'ate-editor-layout');
				frame.appendChild(st);
			}
			return st;
		};
		var setLayout = function(sym, key)
		{
			layout[key] = { x: sym.x, y: sym.y };
			var st = styleNode(); if(st) st.textContent = layoutCSS();
		};
		var saveLayout = function()
		{
			try { window.localStorage.setItem(STORE(), JSON.stringify(layout)); } catch(e) {}
		};
		// Regeln aus Stylesheets lesen (eigene + per @import geladene), Form wie oben
		var readRules = function()
		{
			var found = {};
			var want = 'svg.ate-app[data-app=' + quote(me.getName()) + ']';
			var walk = function(sheet, depth)
			{
				var rules; try { rules = sheet.cssRules; } catch(e) { return; }
				if(!rules || depth > 4) return;
				for(var i = 0; i < rules.length; i++)
				{
					var r = rules[i];
					if(r.styleSheet) { walk(r.styleSheet, depth + 1); continue; }
					if(!r.selectorText || r.selectorText.indexOf(want) !== 0) continue;
					var m = r.selectorText.match(/\[data-class="((?:[^"\\]|\\.)*)"\]/);
					var t = r.style && r.style.transform && r.style.transform.match(/translate\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px\)/);
					if(m && t) found[m[1].replace(/\\(.)/g, '$1')] = { x: +t[1], y: +t[2] };
				}
			};
			for(var i = 0; i < document.styleSheets.length; i++) walk(document.styleSheets[i], 0);
			return found;
		};
		var loadLayout = function()
		{
			var fromFiles = readRules();
			var stored = {};
			try { stored = JSON.parse(window.localStorage.getItem(STORE()) || '{}') || {}; } catch(e) {}
			Object.keys(fromFiles).forEach(function(k){ if(!stored[k]) stored[k] = fromFiles[k]; });
			return stored;
		};
		// Symbole aus dem Layout wiederherstellen: erst Klassen, dann Methoden an ihrer Klasse
		// Was im Editor steht (Klassen, Exemplare, Pipes, Leitungen) — Bedeutung, nicht
		// Aussehen. Bis der Modus trace ins Dokument schreibt, in localStorage gehalten.
		var MODEL = function(){ return 'anttree.model.' + me.getName(); };
		var keyOf = function(sym)
		{
			if(sym.kind === 'fitting') return 'fitting ' + keyOf(sym.from) + ' -> ' + keyOf(sym.to);
			return host.nameOf(sym.kind === 'class' ? sym.cls : sym.kind === 'pipe' ? sym.obj
				: sym.kind === 'param' ? sym.pinst[0] : sym.inst);
		};
		var restoring = false;
		var saveModel = function()
		{
			if(restoring) return;
			var model = {
				classes: symbols.filter(function(x){ return x.kind === 'class'; }).map(keyOf),
				pipes:   symbols.filter(function(x){ return x.kind === 'pipe'; }).map(keyOf),
				converters: symbols.filter(function(x){ return x.kind === 'pipe' && (x.conv || []).length; }).map(function(x)
					{ return { pipe: keyOf(x), list: x.conv.map(function(c){ return { cls: host.nameOf(c.cls), inst: host.nameOf(c.inst) }; }) }; }),
				methods: symbols.filter(function(x){ return x.kind === 'method'; }).map(function(x)
					{ return { inst: keyOf(x), fn: host.nameOf(x.fn), cls: keyOf(x.parent) }; }),
				params:  symbols.filter(function(x){ return x.kind === 'param'; }).map(function(x)
					{ return { key: keyOf(x), method: keyOf(x.parent), index: x.index }; }),
				fittings: symbols.filter(function(x){ return x.kind === 'fitting'; }).map(function(x)
					{
						var out = wires.filter(function(w){ return w.a.sym === x; })[0];
						return { from: keyOf(x.from), to: keyOf(x.to), event: out ? out.event : 'onFinish' };
					}),
				// Leitungen eines Fittings entstehen mit ihm — nicht doppelt halten
				wires:   wires.filter(function(w){ return w.a.sym.kind !== 'fitting' && w.b.sym.kind !== 'fitting'; }).map(function(w)
					{ return { a: { key: keyOf(w.a.sym), port: w.a.port, index: w.a.index },
					           b: { key: keyOf(w.b.sym), port: w.b.port, index: w.b.index }, event: w.event }; })
			};
			try { window.localStorage.setItem(MODEL(), JSON.stringify(model)); } catch(e) {}
		};
		var restoreModel = function()
		{
			var model = null;
			try { model = JSON.parse(window.localStorage.getItem(MODEL()) || 'null'); } catch(e) {}
			if(!model) return;
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var get = function(uri){ try { return sw.getObjByRepresentationObj(uri); } catch(e) { return null; } };
			var bykey = {};
			symbols.forEach(function(x){ bykey[keyOf(x)] = x; });
			restoring = true;
			(model.classes || []).forEach(function(uri)
			{
				if(bykey[uri]) return;
				var c = get(uri);
				if(!c) { console.warn('[Editor] Klasse nicht im Netz:', uri); return; }
				// Lage nur, wenn das Layout keine hat (gespeichert wird erst nach dem Verschieben):
				// gestaffelt wie beim Anlegen, sonst laegen alle aufeinander
				var n = symbols.filter(function(x){ return x.kind === 'class'; }).length;
				var sym = { kind: 'class', cls: c, x: 60, y: 90 + n * 160 };
				symbols.push(sym); draw(sym); bykey[uri] = sym;
			});
			(model.pipes || []).forEach(function(uri)
			{
				if(bykey[uri]) return;
				var k = symbols.filter(function(x){ return x.kind === 'pipe'; }).length;
				var sym = { kind: 'pipe', obj: host.newInstance(PIPE, me, null, uri), x: 420 + k * 140, y: 90 };
				symbols.push(sym); draw(sym); bykey[uri] = sym;
			});
			(model.converters || []).forEach(function(pc)
			{
				var ps = bykey[pc.pipe]; if(!ps) return;
				(pc.list || []).forEach(function(c)
				{
					if((ps.conv || []).some(function(x){ return host.nameOf(x.inst) === c.inst; })) return;
					var cls = get(c.cls); if(cls) addConverter(ps, cls, c.inst);
				});
			});
			(model.fittings || []).forEach(function(fm)
			{
				var f = makeFitting(bykey[fm.from], bykey[fm.to], fm.event);
				if(f) bykey[keyOf(f)] = f;
			});
			(model.methods || []).forEach(function(m)
			{
				if(bykey[m.inst]) return;
				var fn = get(m.fn), parent = bykey[m.cls];
				if(!fn || !parent) { console.warn('[Editor] Methode nicht wiederherstellbar:', m.inst); return; }
				bykey[m.inst] = placeMethod(parent, fn, m.inst);
			});
			(model.params || []).forEach(function(pm)
			{
				if(bykey[pm.key] || !bykey[pm.method]) return;
				bykey[pm.key] = placeParam(bykey[pm.method], pm.index);
			});
			(model.wires || []).forEach(function(w)
			{
				var a = bykey[w.a.key], b = bykey[w.b.key];
				if(!a || !b) return;
				// alter Stand (bis 2026-11-30): die Leitung endete an einem Punkt auf dem
				// Methodenkasten — jetzt am Parameterkasten
				if(w.b.port === 'param' && b.kind === 'method')
				{
					b = placeParam(b, w.b.index || 0);
					w = { a: w.a, b: { key: keyOf(b), port: 'param', index: 0 }, event: w.event };
				}
				connect({ sym: a, port: w.a.port, index: w.a.index }, { sym: b, port: w.b.port, index: w.b.index });
				if(w.event && w.a.port === 'return')
				{
					var made = wires.filter(function(x){ return x.a.sym === a && x.b.sym === b; })[0];
					if(made) setEvent(made, w.event);
				}
			});
			restoring = false;
			saveModel();
			drawLinks();
		};
		var restore = function()
		{
			restoreModel();
			var sw = de.auster_gmbh.semanticelement.semantic_web;
			var known = symbols.map(keyOf);
			var objs = [];
			Object.keys(layout).forEach(function(uri)
			{
				if(known.indexOf(uri) >= 0) return;
				try { objs.push(sw.getObjByRepresentationObj(uri)); }
				catch(e) { console.warn('[Editor] im Layout, aber nicht im Netz:', uri); }
			});
			objs.filter(function(o){ return !isFunction(o) && !(o.isSubObjectOf && o.isSubObjectOf(PIPE))
				&& !(o.isSubObjectOf && o.isSubObjectOf(PEDL + 'object_parameter')); }).forEach(function(c)
			{
				var sym = { kind: 'class', cls: c, x: layout[host.nameOf(c)].x, y: layout[host.nameOf(c)].y };
				symbols.push(sym); draw(sym);
			});
			objs.filter(isFunction).filter(function(){ return false; }).forEach(function(fn)
			{
				var owner = null;
				try { if(fn.container_many() > 0) owner = fn.getContainerOwner(0); } catch(e) {}
				var parent = symbols.filter(function(x){ return x.kind === 'class' && x.cls === owner; })[0];
				if(!parent) { console.warn('[Editor] Methode ohne Klasse im Editor:', host.nameOf(fn)); return; }
				var sym = { kind: 'method', fn: fn, parent: parent, x: layout[host.nameOf(fn)].x, y: layout[host.nameOf(fn)].y };
				symbols.push(sym); draw(sym);
			});
			drawLinks();
		};
		me.editorLayoutCSS = layoutCSS;

		// Der Block fuer das Thema, in der Form von taxonomic_theme.owl: Pipes bei den
		// Definitionen, darunter willBeRealizedBy mit Klasse > Exemplar > Parameterknoten;
		// pipe_in (mit pedl:event) am Exemplar, pipe_out am Parameterknoten (STW).
		var realizedXML = function()
		{
			var prefixes = {}, n = 0;
			prefixes['http://www.w3.org/2006/05/pedl-lib'] = 'pedl';
			prefixes['http://www.auster-gmbh.de/2010/08/anttree-lib'] = 'ate';
			prefixes['http://www.w3.org/1999/02/22-rdf-syntax-ns'] = 'rdf';
			var tag = function(uri)
			{
				var i = uri.lastIndexOf('#'), ns = uri.slice(0, i), local = uri.slice(i + 1);
				if(!prefixes[ns]) prefixes[ns] = 'ns' + (++n);
				return prefixes[ns] + ':' + local;
			};
			var esc = function(v){ return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
			var lines = [];
			symbols.filter(function(x){ return x.kind === 'pipe'; }).forEach(function(p)
			{
				if(!(p.conv || []).length) { lines.push('<pedl:pipe rdf:about="' + esc(keyOf(p)) + '"/>'); return; }
				lines.push('<pedl:pipe rdf:about="' + esc(keyOf(p)) + '">');
				p.conv.forEach(function(c){ lines.push('  <' + tag(host.nameOf(c.cls)) + ' rdf:about="' + esc(host.nameOf(c.inst)) + '"/>'); });
				lines.push('</pedl:pipe>');
			});
			lines.push('<ate:willBeRealizedBy>');
			symbols.filter(function(x){ return x.kind === 'class'; }).forEach(function(c)
			{
				var ms = symbols.filter(function(x){ return x.kind === 'method' && x.parent === c; });
				if(!ms.length) return;
				var ct = tag(keyOf(c));
				lines.push('  <' + ct + '>');
				ms.forEach(function(m)
				{
					var mt = tag(host.nameOf(m.fn));
					lines.push('    <' + mt + ' rdf:about="' + esc(keyOf(m)) + '">');
					paramsOf(m.fn).forEach(function(p, i)
					{
						var pt = tag(host.nameOf(p));
						var outs = wires.filter(function(w){ return w.b.port === 'param' && w.b.sym.parent === m && w.b.sym.index === i; });
						var about = ' rdf:about="' + esc(host.nameOf(m.pinst[i])) + '"';
						if(!outs.length) { lines.push('      <' + pt + about + '/>'); return; }
						lines.push('      <' + pt + about + '>');
						outs.forEach(function(w){ lines.push('        <pedl:pipe_out rdf:resource="' + esc(keyOf(w.a.sym)) + '"/>'); });
						lines.push('      </' + pt + '>');
					});
					wires.filter(function(w){ return w.a.sym === m && w.a.port === 'return'; }).forEach(function(w)
					{
						lines.push('      <pedl:pipe_in pedl:event="' + esc(w.event || 'onFinish') + '" rdf:resource="' + esc(keyOf(w.b.sym)) + '"/>');
					});
					lines.push('    </' + mt + '>');
				});
				lines.push('  </' + ct + '>');
			});
			// Fittings: anonym, nur ihre beiden Verbindungen
			symbols.filter(function(x){ return x.kind === 'fitting'; }).forEach(function(f)
			{
				var out = wires.filter(function(w){ return w.a.sym === f; })[0];
				lines.push('  <pedl:fitting>');
				if(f.fmIn)  lines.push('    <pedl:fm_in rdf:resource="' + esc(f.fmIn) + '"/>');
				if(f.fmOut) lines.push('    <pedl:fm_out rdf:resource="' + esc(f.fmOut) + '"/>');
				if(f.mismatch) lines.push('    <!-- ≠ ' + esc(f.mismatch).replace(/--/g, '- -') + ' -->');
				lines.push('    <pedl:pipe_out rdf:resource="' + esc(keyOf(f.from)) + '"/>');
				lines.push('    <pedl:pipe_in pedl:event="' + esc(out && out.event || 'onFinish') + '" rdf:resource="' + esc(keyOf(f.to)) + '"/>');
				lines.push('  </pedl:fitting>');
			});
			lines.push('</ate:willBeRealizedBy>');
			var decl = Object.keys(prefixes).map(function(ns){ return '  xmlns:' + prefixes[ns] + '="' + esc(ns) + '"'; }).join('\n');
			return '<!-- willBeRealizedBy aus ' + me.getName() + ' — Namensraeume:\n' + decl + '\n-->\n' + lines.join('\n') + '\n';
		};
		me.editorRealizedXML = realizedXML;

		// Layout ausgeben: Text zum Kopieren und Download als Datei
		var exportLayout = function(frame)
		{
			var XHTML = 'http://www.w3.org/1999/xhtml';
			var css = layoutCSS();
			var close = host.menu(frame, 'Layout (CSS)', [], '');
			var box = frame.querySelector(':scope > foreignObject.ate-construct-menu .ate-construct-menu-box');
			var ta = document.createElementNS(XHTML, 'textarea');
			ta.setAttribute('class', 'ate-editor-layout-text');
			ta.setAttribute('readonly', 'readonly');
			ta.value = css;
			box.appendChild(ta);
			var a = document.createElementNS(XHTML, 'a');
			a.setAttribute('class', 'ate-editor-layout-download');
			a.setAttribute('download', 'editor_layout.css');
			a.setAttribute('href', 'data:text/css;charset=utf-8,' + encodeURIComponent(css));
			a.textContent = 'Download editor_layout.css';
			box.appendChild(a);

			var h = document.createElementNS(XHTML, 'div');
			h.setAttribute('class', 'ate-construct-menu-group');
			h.textContent = 'willBeRealizedBy (RDF/XML)';
			box.appendChild(h);
			var xml = realizedXML();
			var tx = document.createElementNS(XHTML, 'textarea');
			tx.setAttribute('class', 'ate-editor-layout-text');
			tx.setAttribute('readonly', 'readonly');
			tx.value = xml;
			box.appendChild(tx);
			var a2 = document.createElementNS(XHTML, 'a');
			a2.setAttribute('class', 'ate-editor-layout-download');
			a2.setAttribute('download', 'will_be_realized_by.xml');
			a2.setAttribute('href', 'data:application/xml;charset=utf-8,' + encodeURIComponent(xml));
			a2.textContent = 'Download will_be_realized_by.xml';
			box.appendChild(a2);
			return close;
		};

		me.onActivate = function(type, message)
		{
			appActivate.call(this, type, message);
			var frame = me.frameNode();
			if(!frame) return;
			styleNode();
			symbols.forEach(draw);
			drawLinks();
			frame.appendChild(host.button('ate-editor-add', '+', function()
			{
				host.menu(frame, 'PEDL classes', pedlClasses(), 'No PEDL classes known.');
			}));
			frame.appendChild(host.button('ate-editor-export', 'down', function(){ exportLayout(frame); }));
			host.corners(frame);
			// Layout erst, wenn das Stylesheet (ate:hasStyle / Default) geladen ist
			var restoreOnce = function()
			{
				if(restoreOnce.done) return; restoreOnce.done = true;
				var l = loadLayout();
				Object.keys(l).forEach(function(k){ if(!layout[k]) layout[k] = l[k]; });
				var st = styleNode(); if(st) st.textContent = layoutCSS();
				restore();
			};
			var imp = frame.querySelector(':scope > style:not(.ate-editor-layout)');
			if(imp) host.whenStyled(imp, restoreOnce);
			window.setTimeout(restoreOnce, 2500);   // Rueckfall, falls whenStyled nie meldet
		};
	});

	/*
	*	Selbstauskunft der Elemente (2026-11-29, STW)
	*
	*	ate:i_am               was ein Element ist — ein Knoten im Baum visualisation_element
	*	ate:i_take             welche Arten es in sich aufnimmt (Oberbegriff nimmt alles darunter);
	*	                       wer nichts aufnimmt, bekommt kein Plus
	*	ate:elements_purpose   wozu es da ist, als Text
	*
	*	Der Baum (rdfs:subClassOf):
	*	ate:visualisation_element
	*	├─ ate:ve_app              alle Apps (STW: spaeter weiter auffaechern)
	*	│  ├─ ate:ve_container     haelt andere Elemente           (ate:App)
	*	│  ├─ ate:ve_builder       baut, was an seine Stelle tritt (ate:Construct)
	*	│  └─ ate:ve_editor        bearbeitet die Funktion dahinter (ate:Editor)
	*	├─ ate:ve_process          Prozesse                        (ate:Process)
	*	└─ ate:ve_environment      Umgebung, nicht eingebettet     (ate:Theme)
	*
	*	Vorerst im Code (STW: erst komplett ueber Code, dann in Elemente auslagern);
	*	die Namen bleiben, wenn die Aussagen spaeter ins Dokument wandern.
	*/
	(function()
	{
		var sw  = de.auster_gmbh.semanticelement.semantic_web;
		var ATE = 'http://www.auster-gmbh.de/2010/08/anttree-lib#';
		var RDF_PROPERTY = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property';
		var OWL_CLASS    = 'http://www.w3.org/2002/07/owl#Class';

		sw.createFullBagEntry(1, OWL_CLASS, ATE + 'visualisation_element', 'Elements',
			'root of the kinds of visual elements', OWL_CLASS);
		sw.createFullBagEntry(1, ATE + 'visualisation_element', ATE + 've_app', 'Apps',
			'all apps; fanned out below', ATE + 'visualisation_element');
		sw.createFullBagEntry(1, ATE + 've_app', ATE + 've_container', 'Containers',
			'holds and arranges other elements', ATE + 've_app');
		sw.createFullBagEntry(1, ATE + 've_app', ATE + 've_builder', 'Builders',
			'builds what takes its place', ATE + 've_app');
		sw.createFullBagEntry(1, ATE + 've_app', ATE + 've_editor', 'Editors',
			'edits the functionality behind the apps', ATE + 've_app');
		sw.createFullBagEntry(1, ATE + 'visualisation_element', ATE + 've_process', 'Processes',
			'hidden or visible process', ATE + 'visualisation_element');
		sw.createFullBagEntry(1, ATE + 'visualisation_element', ATE + 've_environment', 'Environments',
			'surrounding in which apps and processes live; not embedded itself', ATE + 'visualisation_element');

		sw.createFullBagEntry(1, RDF_PROPERTY, ATE + 'i_am', 'ate:i_am',
			'what an element is: a node of ate:visualisation_element', RDF_PROPERTY);
		sw.createFullBagEntry(1, RDF_PROPERTY, ATE + 'i_take', 'ate:i_take',
			'which kinds an element takes in; a broader kind takes all below it', RDF_PROPERTY);
		sw.createFullBagEntry(1, RDF_PROPERTY, ATE + 'i_need', 'ate:i_need',
			'datatype an element needs (its sources give it)', RDF_PROPERTY);
		sw.createFullBagEntry(1, RDF_PROPERTY, ATE + 'i_give', 'ate:i_give',
			'datatype an element gives (its sinks need it)', RDF_PROPERTY);
		sw.createFullBagEntry(1, RDF_PROPERTY, ATE + 'elements_purpose', 'ate:elements_purpose',
			'what an element is for, as text', RDF_PROPERTY);

		// Die Aussagen selbst stehen am Dateiende (declareKinds): Process und Theme
		// werden erst weiter unten angelegt.
	})();

	// Nachschlagen: eigene Aussage, sonst die der Klasse (ueber superObj).
	de.auster_gmbh.library.appHost.statements = function(el, property)
	{
		var URI = 'http://www.auster-gmbh.de/2010/08/anttree-lib#' + property;
		for(var x = el, guard = 0; x && guard < 20; x = x.superObj, guard++)
		{
			var edges = x.output && x.output[URI];
			if(edges && edges.length)
				return edges.map(function(e){ return e.successor; }).filter(function(s){ return !!s; });
		}
		return [];
	};
	// Passt die Art `kind` unter `take`? (gleich oder darunter im Baum)
	de.auster_gmbh.library.appHost.fits = function(kind, take)
	{
		if(!kind || !take) return false;
		if(kind === take) return true;
		var name = take.getName ? take.getName() : String(take);
		return typeof kind.isSubClassOf === 'function' && kind.isSubClassOf(name);
	};

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Process',
	'ate:Process',
	'Hidden or visible process for itself or for theme',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy');

 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Theme',
	'ate:Theme',
	'themeclass descibes a way to display an ontology',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy');
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var activateGraph = null;
 	  	var technicalGraph = null;
 	  	var functionToCall = null;
  	
  		mysom.currentObject.onClick = function( type , message )
  		{
  			

			
			if(activateGraph != null)
			//if(activateGraph.bag_many() > 0)
			{
			
				if(activateGraph.onActivate != null)  //.getBagElement(0)
				{
					//alert("Graph: onActivate");
					var eventobj = new de.auster_gmbh.library.tools.eventObject(functionToCall,mysom.currentObject,null);
					activateGraph.onActivate('*',eventobj);
				}
				else
				{
					console.error(activateGraph.getName() + ':Function "onActivate" is not available');
				}
			}
			
  			if(technicalGraph != null)
			if(technicalGraph.bag_many() > 0)
			{
			
				if(technicalGraph.getBagElement(0).onActivate != null)
				{
					//alert("tech: onActivate");
					var eventobj = new de.auster_gmbh.library.tools.eventObject(functionToCall,mysom.currentObject,null);
					technicalGraph.getBagElement(0).onActivate('*',eventobj);
				}
				else
				{
					console.error(technicalGraph.getBagElement(0).getName() + ':Function "onActivate" is not available');
				}
			}
			else
			{
				console.error(technicalGraph.getName() + ':Graph has no append Node!' + activateGraph.bag_many());
			}
			/*else
			{
				console.warn(activateGraph.getName() + ':Graph has no append Node!' + activateGraph.bag_many());
			}*/
		
		}
		
		mysom.currentObject.onDeactivate = function( type , message )
  		{
  			
  			if(activateGraph != null)
			//if(activateGraph.bag_many() > 0)
			{
			
				if(activateGraph.onActivate != null)
				{
					
					var eventobj = new de.auster_gmbh.library.tools.eventObject('onDeactivate',mysom.currentObject,null);
					activateGraph.onDeactivate('*',eventobj);
				}
				else
				{
					console.error(activateGraph.getName() + ':Function "onDeactivate" is not available');
				}
			}
			/*else
			{
				console.warn(activateGraph.getName() + ':Graph has no append Node!' + activateGraph.bag_many());
			}*/
		
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeShownBy')
				activateGraph = message.getRequester();
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeRealizedBy')
				technicalGraph = message.getRequester();
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#onActivateFires')
				console.warn("jo (184)");
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#ThemeBoundVisualisationNode')
				functionToCall = message.getRequester().successor;
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeShownBy')
				activateGraph = message.getRequester().successor;
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeRealizedBy')
				technicalGraph = message.getRequester().successor;
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#onActivateFires')
				console.warn("jo (196)");
		}
 	}
 	);
 	
 	// ate:hasStyle — Pfad des Stylesheets einer App, als Text (2026-11-28)
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStyle',
	'ate:hasStyle',
	'stylesheet of an app; without it the default stylesheet applies',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#isDisplayed2DImage',
	'ate:isDisplayed2DImage',
	'displays a repräsentation of the connected Object',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	//TODO check svg:image element
	/*
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#isDisplayed2DImage', 
	'http://www.w3.org/2000/01/rdf-schema#domain', 
	'http://www.w3.org/2000/01/rdf-schema#Resource' );
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#isDisplayed2DImage', 
	'http://www.w3.org/2000/01/rdf-schema#range', 
	'http://www.w3.org/2000/svg#image' );
	*/
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasToBeDisplayed',
	'ate:hasToBeDisplayed',
	'displays a representation of the connected Object',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasToBeDisplayed', 
	'http://www.w3.org/2000/01/rdf-schema#domain', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Theme' );
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasToBeDisplayed', 
	'http://www.w3.org/2000/01/rdf-schema#range', 
	'http://www.w3.org/2000/svg#image' );
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager',
	'ate:GraphicManager',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Class');
 	
 	var Graphicmanager = de.auster_gmbh.semanticelement.semantic_web.getRef2();
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var activateGraph = null;
 	  	var dataGraph = null;
 	  	var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
 	  	var receiveItsDataFrom = null;
 	  	var supportsDatatype = null;
 	  	var hasIllustrations = null;
 	  	var listOfIllustrations = new Array();
 	  	var curelement = null;
 	  	var page = 0;
 	  	var nestedApps = [];   // ate:App in der Illustration — kommen und gehen mit ihr
 	  	var APP = 'http://www.auster-gmbh.de/2010/08/anttree-lib#App';
 	  	var isApp = function(el)
 	  	{
 	  		return (typeof el.isSubObjectOf === 'function' && el.isSubObjectOf(APP)) ||
 	  			(typeof el.isSubClassOf === 'function' && el.isSubClassOf(APP));
 	  	};
 	  	var activateApps = function()
 	  	{
 	  		for(var i = 0; i < nestedApps.length; i++)
 	  			nestedApps[i].onActivate('*',
 	  				new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject,
 	  					de.auster_gmbh.library.appHost.freeArea()));
 	  	};
 	  	var deactivateApps = function()
 	  	{
 	  		for(var i = 0; i < nestedApps.length; i++)
 	  			if(nestedApps[i].onDeactivate) nestedApps[i].onDeactivate('*', null);
 	  	};
 	  	var baseTheme = function(semElement,GraphicBag) //never used
 	  	{
 	  		//console.debug("baseTheme");
 	  		for(var j = 0;semElement.bag_many() > j;j++)
 	  		{
				createTheme(semElement.getBagElement(j),GraphicBag);
 	  		}
 	  		
 	  	
 	  	}
 	  	var createTheme = function(semElement, GraphicBag)
 	  	{
 	  		console.debug('[createTheme] element:', semElement && semElement.getName ? semElement.getName() : semElement,
 	  			'bag_many:', semElement && semElement.bag_many ? semElement.bag_many() : '?');

 	  		if(isApp(semElement) && semElement.onActivate)
 	  		{
 	  			console.debug('[createTheme] → ate:App:', semElement.getName());
 	  			if(nestedApps.indexOf(semElement) < 0) nestedApps.push(semElement);
 	  			return;
 	  		}

 	  		if(semElement.getName() == 'http://www.w3.org/2000/svg#g')
 	  		{
 	  			console.debug('[createTheme] → svg:g, getNewObject');
 	  			var result = semElement.getNewObject(
 	  				de.auster_gmbh.library.commonrefs.STDNODE,
					de.auster_gmbh.library.commonrefs.STDLISTENER);
				myGraphicBag.add(result);
				for(var k = 0; semElement.bag_many() > k; k++)
					createTheme(semElement.getBagElement(k), result);
 	  		}

 	  		if(semElement.isSubClassOf('http://www.w3.org/2000/svg#std_visual'))
 	  		{
 	  			console.debug('[createTheme] → svg:std_visual, getNewObject');
 	  			if(semElement.setID) semElement.setID(semElement.innerID);
 	  			var result = semElement.getNewObject(
 	  				de.auster_gmbh.library.commonrefs.STDNODE,
					de.auster_gmbh.library.commonrefs.STDLISTENER);
				myGraphicBag.add(result);
 	  		}

	  		if(semElement.isSubClassOf('http://www.w3.org/2000/svg#converter'))
 	  		{
 	  			console.debug('[createTheme] → svg:converter, init on existing element (preserve pipe_in wiring)');
 	  			if(semElement.setGraphicStuff) semElement.setGraphicStuff(
 	  				de.auster_gmbh.library.commonrefs.STDNODE,
 	  				de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  			if(semElement.init) semElement.init();
 	  			myGraphicBag.add(semElement);
 	  		}

 	  		if(semElement.isSubObjectOf('http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel'))
 	  		{
 	  			console.debug('[createTheme] → Visualization_panel:', semElement.getName(),
 	  				'getNewObject?', typeof semElement.getNewObject);
 	  			if(semElement.getNewObject != undefined) {
 	  				var result = semElement.getNewObject(
 	  					de.auster_gmbh.library.commonrefs.STDNODE,
						de.auster_gmbh.library.commonrefs.STDLISTENER);
					myGraphicBag.add(result);
 	  			} else if(semElement.onActivate) {
					var eventobj = new de.auster_gmbh.library.tools.eventObject('onActivate', this, null);
					semElement.onActivate('*', eventobj);
 	  			}
 	  		}
 	  	}
  	
  		/*
  		*	Mehrere Illustrationen (2026-11-29). Die Kinder von ate:hasIllustrations sind
  		*	Illustrationen oder ein Behaelter (rdf:Seq/Bag/Alt), dessen rdf:li sie in
  		*	Reihenfolge nennt. Jede Seite wird beim ersten Zeigen gebaut und behaelt ihre
  		*	Grafik und ihre Apps; Umschalten versteckt die alte und zeigt die neue.
  		*	Vorher zeigten onActivate/onDeactivate immer Seite 0.
  		*/
  		var LI = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#li';
  		var pageApps = [];      // je Seite die ate:App darin
  		var built = [];         // je Seite: schon gebaut?
  		var shown = -1;         // gerade sichtbare Seite, -1 = keine
  		var collectIllustrations = function()
  		{
  			var list = [];
  			for(var i = 0; hasIllustrations.bag_many() > i; i++)
  			{
  				var el = hasIllustrations.getBagElement(i);
  				var li = el && el.output && el.output[LI];
  				if(li && li.length)
  					li.forEach(function(e){ if(e.successor) list.push(e.successor); });
  				else
  					list.push(el);
  			}
  			return list;
  		};
  		var buildPage = function(p)
  		{
  			var ill = listOfIllustrations[p];
  			console.debug('[GraphicManager] baue Seite', p, ill.getName ? ill.getName() : ill);
  			nestedApps = pageApps[p] = [];
  			myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
  			baseTheme(ill, myGraphicBag);
  			myGraphicBag.setGraphicStuff(
  				de.auster_gmbh.library.commonrefs.STDNODE,
  				de.auster_gmbh.library.commonrefs.STDLISTENER);
  			myGraphicBag.init();
  			(function(ill, bag) {
  				ill.hide = function() { bag.hide(); };
  				ill.show = function() { bag.show(); };
  			})(ill, myGraphicBag);
  			built[p] = true;
  		};
  		// Seitennummern im Balken oben (<g id="page_numbers">), nur bei mehr als einer Seite.
  		var drawNumbers = function()
  		{
  			var slot = document.getElementById('page_numbers');
  			if(!slot) return;
  			while(slot.firstChild) slot.removeChild(slot.firstChild);
  			if(shown < 0 || listOfIllustrations.length < 2) return;
  			var NS = 'http://www.w3.org/2000/svg';
  			listOfIllustrations.forEach(function(ill, i)
  			{
  				var g = document.createElementNS(NS, 'g');
  				g.setAttribute('class', 'ate-page-number' + (i === shown ? ' ate-page-current' : ''));
  				g.setAttribute('data-page', i);
  				g.setAttribute('transform', 'translate(' + (350 + i * 28) + ',2)');
  				g.style.cursor = 'pointer';
  				var r = document.createElementNS(NS, 'rect');
  				r.setAttribute('width', '22'); r.setAttribute('height', '14'); r.setAttribute('rx', '3');
  				r.setAttribute('fill', i === shown ? '#bac04f' : '#264e87');
  				r.setAttribute('stroke', '#ffffff'); r.setAttribute('stroke-width', '1');
  				g.appendChild(r);
  				var t = document.createElementNS(NS, 'text');
  				t.setAttribute('x', '11'); t.setAttribute('y', '11');
  				t.setAttribute('text-anchor', 'middle');
  				t.setAttribute('font-size', '11'); t.setAttribute('font-family', 'sans-serif');
  				t.setAttribute('fill', '#ffffff');
  				t.textContent = String(i + 1);
  				g.appendChild(t);
  				var tip = document.createElementNS(NS, 'title');
  				tip.textContent = ill.getName ? ill.getName() : String(ill);
  				g.appendChild(tip);
  				g.addEventListener('click', function(ev){ ev.stopPropagation(); mysom.currentObject.showIllustration(i); });
  				slot.appendChild(g);
  			});
  		};
  		var showPage = function(p)
  		{
  			if(!built[p]) buildPage(p); else listOfIllustrations[p].show();
  			nestedApps = pageApps[p];
  			activateApps();
  			shown = p;
  			drawNumbers();
  		};
  		var hidePage = function()
  		{
  			if(shown < 0) return;
  			if(listOfIllustrations[shown].hide) listOfIllustrations[shown].hide();
  			nestedApps = pageApps[shown] || [];
  			deactivateApps();
  			shown = -1;
  			drawNumbers();
  		};

  		mysom.currentObject.setPage = function( num ){ page = num;}
  		mysom.currentObject.pageCount = function(){ return listOfIllustrations.length; };
  		mysom.currentObject.currentPage = function(){ return page; };
  		mysom.currentObject.pageNames = function()
  		{
  			return listOfIllustrations.map(function(x){ return x.getName ? x.getName() : String(x); });
  		};
  		// Seite zeigen — nach Nummer oder nach Name (rdf:about der Illustration).
  		mysom.currentObject.showIllustration = function(which)
  		{
  			var p = (typeof which === 'number') ? which
  				: listOfIllustrations.findIndex(function(x){ return x.getName && x.getName() === which; });
  			if(p < 0 || p >= listOfIllustrations.length) { console.warn('[GraphicManager] keine Seite', which); return false; }
  			if(shown === p) return true;
  			var active = shown >= 0;
  			hidePage();
  			page = p;
  			if(active) showPage(p);
  			return true;
  		};

  		mysom.currentObject.onActivate = function( type , message ) // used
  		{
			if(hasIllustrations == null)
			{
				console.warn("There ist no existing list of Illustrations! " +
					de.auster_gmbh.semanticelement.semantic_web.getLabelOf(mysom.currentObject));
				return;
			}
			if(listOfIllustrations.length == 0) listOfIllustrations = collectIllustrations();
			if(page >= listOfIllustrations.length) page = 0;
			if(listOfIllustrations.length > 0) showPage(page);
		}

  		mysom.currentObject.onDeactivate = function( type , message )
  		{
  			hidePage();
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			//alert(type + " total irre, ein BagEntryEvent!");	
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#receiveItsDataFrom')
			{
			receiveItsDataFrom = message.getRequester();
			}
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype')
			{
			supportsDatatype = message.getRequester();
			}
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#hasIllustrations')
			{
			hasIllustrations = message.getRequester();
			}

		}
		

 	}
 	);
 	
 	de.auster_gmbh.library.pedl.createfunction(Graphicmanager, 
 		'http://www.auster-gmbh.de/2010/08/anttree-lib#findContactApplication', 		
 		['findContactApplication'], 
 	'looks up an useable functional node to maschine requests ', 
 	function(som)
 	{
 	var mysom = som;
 	
 	 	mysom.currentObject.onActivate = function( type , message )
  		{
			console.warn('http://www.auster-gmbh.de/2010/08/anttree-lib#findContactApplication');
		}
 	
 	});
 	
 	de.auster_gmbh.library.pedl.createfunction(Graphicmanager, 
 		'http://www.auster-gmbh.de/2010/08/anttree-lib#drawIllustration', 		
 		['drawIllustration'], 
 	'Draws a specific illustration ', 
 	function(som)
 	{
 	var mysom = som;
 	
 	 	mysom.currentObject.onActivate = function( type , message )
  		{
			console.warn('http://www.auster-gmbh.de/2010/08/anttree-lib#findContactApplication');
		}
 	
 	});
	
 	//de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#isDisplayed2DSVG',
	'ate:isDisplayed2DSVG',
	'displays a repräsentation of the connected Object',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#supportedThemes',
	'ate:supportedThemes',
	'displays a repräsentation of the connected Object',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeShownBy',
	'ate:willBeShownBy',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#abstract_display_element',
	'ate:abstract_display_element',
	'union of a list of several classes');
	
	var mytemp = de.auster_gmbh.semanticelement.semantic_web.getRef1(); 
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#unionOf',
	undefined,
	'owl:unionOf',
	'');

	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(2, 'http://www.w3.org/1999/02/22-rdf-syntax-ns#parseType', 'Collection' );

	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	
	de.auster_gmbh.semanticelement.semantic_web.addBagEntry(1, 
	de.auster_gmbh.semanticelement.semantic_web.findIDXObj('http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager',0));
	
	//alert(de.auster_gmbh.semanticelement.semantic_web.findIDXObj('http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager',0));

	de.auster_gmbh.semanticelement.semantic_web.setRef1(mytemp); 
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeShownBy', 
	'http://www.w3.org/2000/01/rdf-schema#domain', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Toy' );
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeShownBy', 
	'http://www.w3.org/2000/01/rdf-schema#range', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#abstract_display_element' );
	

/*	

	
	var mytemp = de.auster_gmbh.semanticelement.semantic_web.getRef1(); 
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#unionOf',
	'',
	'owl:unionOf',
	'',
	'');

	//de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(2, 'http://www.w3.org/1999/02/22-rdf-syntax-ns#parseType', 'Collection' );

	de.auster_gmbh.semanticelement.semantic_web.setRef1(mytemp); 
*/
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#receiveItsDataFrom',
	'ate:receiveItsData',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#takesRespondFrom',
	'ate:takesRespondFrom',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#willBeRealizedBy',
	'ate:willBeRealizedBy',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#BagOfTechnicalNodes',
	'ate:BagOfTechnicalNodes',
	'collection of technical nodes',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq');	
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#onActivateFires',
	'ate:onActivateFires',
	'Fires event in append Thing',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#needsVisualisation',
	'ate:needsVisualisation',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#usesDatatype',
	'ate:usesDatatype',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype',
	'ate:supportsDatatype',
	'',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#useRefence',
	'ate:useRefence',
	'indicates the properties to display',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
		
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ThemeBoundVisualisationNode',
	'ate:ThemeBoundNode',
	'is important to set an objectbond function on the visualisation branch',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#load_new_doc',
	'ate:load_new_doc',
	'loads a new document',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#call_page',
	'ate:call_page',
	'call a page',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');

	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'] = function(node, caller)
	{
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].baseConstructor.call(this, node, caller);

	};



   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype = new de.auster_gmbh.graphicelement.svg.SVGImage();
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype.constructor = 
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'];
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].baseConstructor = de.auster_gmbh.graphicelement.svg.SVGText;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].superClass = de.auster_gmbh.graphicelement.svg.SVGImage.prototype;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype.name='http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text';
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype.type = de.auster_gmbh.semanticelement.const.VISUALISATION_TREE;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype.baseClazz = 
   de.auster_gmbh.semanticelement['http://www.w3.org/2000/svg#text'];
	
	
  for( var prop in helpvar ) 
  {
  
  
  if(prop != 'name')
  {
  de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype[prop] = helpvar[prop];
  }
  }
	
  de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text'].prototype.script_prototype = function(som)
  {
  	var mysom = som
  	var load_doc = '';
  	var call_page = -1;
  	
  	
  	
  	mysom.currentObject.getNewPropertyEvent = function( type , message )
  	{
  	
		if(message.getRequester().getName() == 'http://www.w3.org/1999/xlink#href')
		{
		
			mysom.currentObject.setImage(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#width')
		{
			mysom.currentObject.setDimension(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#height')
		{
			mysom.currentObject.setDimension(undefined,message.getRequester().successor.toString());
		}
				
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#x')
		{
			mysom.currentObject.setX(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#y')
		{
			mysom.currentObject.setY(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.w3.org/2000/xmlns/#style')
		{
			mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#load_new_doc')
		{
			load_doc = message.getRequester().successor.toString();
						
			//mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#call_page')
		{
			call_page = parseInt(message.getRequester().successor.toString());
			//mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
				
		//style="opacity:0.5;"
	}
	
		
 	//mysom.currentObject.preAccessEvent = null;
 	//mysom.currentObject.pastAccessEvent = null;
 	mysom.currentObject.onClick_event = function(element)
 	{
 	
 	var clones = mysom.currentObject.getClones();
 
 	
 	try
 	{
 	mysom.semantic_web.getObjByRepresentationObj(load_doc);
 	}
 	catch(err)
 	{
 		if(err.ErrNo() == 102)
 		{
 		
 		try
 		{
 		
 		mysom.semantic_web.getObjByRepresentationObj('http://www.auster-gmbh.de/2010/08/anttree-lib#Controlcenter').callURI(load_doc
 		, mysom.currentObject);

		for(var i = 0; clones.length > i;i++)
	 	clones[i].graphicElement.setAttributeNS(null, 'style', 'opacity:0.2');


 		//alert('gefunden');
 		}
 		catch(err2)
 		{
 		console.warn('mist' + err2);
 		}
 		//de.auster_gmbh.Controlcenter.callURI(load_doc);
 		
 		}
 	}
 	


 	}
 	
 	mysom.currentObject.onInterval_event = function(element)
 	{
 		var clones = mysom.currentObject.getClones();
 		var newpage = function(page, container)
 		{
 			if(container.container_many() > 0)
 			
 				if(!container.getContainerOwner(0).isSubObjectOf(
 			'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager'))
 				newpage(call_page, container.getContainerOwner(0));
 				else
 				{
 				container.getContainerOwner(0).onDeactivate('',null);
 				container.getContainerOwner(0).setPage(page);
 				container.getContainerOwner(0).onActivate('',null);
 				}
 		
 		}
 		
 		for(var i = 0; clones.length > i;i++)
 		clones[i].graphicElement.setAttributeNS(null, 'style', 'opacity:0.5');
 		
 		if(call_page != -1)
 		{
 			newpage(call_page, mysom.currentObject);
 		}
 		
 		//mysom.currentObject.setStyle('opacity:0.5');
 	}
 	//mysom.currentObject.onClick = function(arg){alert('ich bin im Spiel');}
 	//mysom.currentObject.ondblClick = null;
 	//mysom.currentObject.onActivate = null;
 	//mysom.currentObject.onDeactivate = null;
  }
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton_Text',
	'ate:SVGButton_Text',
	'Button for illustration',
	'http://www.w3.org/2000/svg#image');
	
//---------------------------------


	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'] = function(node, caller)
	{
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].baseConstructor.call(this, node, caller);

	};



   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype = new de.auster_gmbh.graphicelement.svg.SVGImage();
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype.constructor = 
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'];
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].baseConstructor = de.auster_gmbh.graphicelement.svg.SVGImage;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].superClass = de.auster_gmbh.graphicelement.svg.SVGImage.prototype;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype.name='http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton';
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype.type = de.auster_gmbh.semanticelement.const.VISUALISATION_TREE;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype.baseClazz = 
   de.auster_gmbh.semanticelement['http://www.w3.org/2000/svg#image'];
	
	
  for( var prop in helpvar ) 
  {
  
  
  if(prop != 'name')
  {
  de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype[prop] = helpvar[prop];
  }
  }
	
  de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton'].prototype.script_prototype = function(som)
  {
  	var mysom = som
  	var load_doc = '';
  	var call_page = -1;
  	
  	
  	
  	mysom.currentObject.getNewPropertyEvent = function( type , message )
  	{
  	
		if(message.getRequester().getName() == 'http://www.w3.org/1999/xlink#href')
		{
		
			mysom.currentObject.setImage(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#width')
		{
			mysom.currentObject.setDimension(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#height')
		{
			mysom.currentObject.setDimension(undefined,message.getRequester().successor.toString());
		}
				
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#x')
		{
			mysom.currentObject.setX(message.getRequester().successor.toString());
		}
		
		if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#y')
		{
			mysom.currentObject.setY(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.w3.org/2000/xmlns/#style')
		{
			mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#load_new_doc')
		{
			load_doc = message.getRequester().successor.toString();
						
			//mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
		if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#call_page')
		{
			call_page = parseInt(message.getRequester().successor.toString());
			//mysom.currentObject.setStyle(message.getRequester().successor.toString());
		}
				
		//style="opacity:0.5;"
	}
	
		
 	//mysom.currentObject.preAccessEvent = null;
 	//mysom.currentObject.pastAccessEvent = null;
 	mysom.currentObject.onClick_event = function(element)
 	{
 	
 	var clones = mysom.currentObject.getClones();
 
 	
 	try
 	{
 	mysom.semantic_web.getObjByRepresentationObj(load_doc);
 	}
 	catch(err)
 	{
 		if(err.ErrNo() == 102)
 		{
 		
 		try
 		{
 		
 		mysom.semantic_web.getObjByRepresentationObj('http://www.auster-gmbh.de/2010/08/anttree-lib#Controlcenter').callURI(load_doc
 		, mysom.currentObject);

		for(var i = 0; clones.length > i;i++)
	 	clones[i].graphicElement.setAttributeNS(null, 'style', 'opacity:0.2');


 		//alert('gefunden');
 		}
 		catch(err2)
 		{
 		console.warn('mist' + err2);
 		}
 		//de.auster_gmbh.Controlcenter.callURI(load_doc);
 		
 		}
 	}
 	


 	}
 	
 	mysom.currentObject.onInterval_event = function(element)
 	{
 		var clones = mysom.currentObject.getClones();
 		var newpage = function(page, container)
 		{
 			if(container.container_many() > 0)
 			
 				if(!container.getContainerOwner(0).isSubObjectOf(
 			'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager'))
 				newpage(call_page, container.getContainerOwner(0));
 				else
 				{
 				container.getContainerOwner(0).onDeactivate('',null);
 				container.getContainerOwner(0).setPage(page);
 				container.getContainerOwner(0).onActivate('',null);
 				}
 		
 		}
 		
 		for(var i = 0; clones.length > i;i++)
 		clones[i].graphicElement.setAttributeNS(null, 'style', 'opacity:0.5');
 		
 		if(call_page != -1)
 		{
 			newpage(call_page, mysom.currentObject);
 		}
 		
 		//mysom.currentObject.setStyle('opacity:0.5');
 	}
 	//mysom.currentObject.onClick = function(arg){alert('ich bin im Spiel');}
 	//mysom.currentObject.ondblClick = null;
 	//mysom.currentObject.onActivate = null;
 	//mysom.currentObject.onDeactivate = null;
  }
		
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SVGButton',
	'ate:SVGButton',
	'Button for illustration',
	'http://www.w3.org/2000/svg#image');
	
//---------------------------------

	// ate:SPARQLResult — pedl:Datatype for the result set returned by SPARQL.request
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Datatype',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQLResult',
	'ate:SPARQLResult',
	'Result set from a SPARQL query — variable map of SemanticResult arrays',
	'http://www.w3.org/2006/05/pedl-lib#Datatype');

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL',
	'ate:SPARQLobject',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Class');
 	
 	var Graphicmanager = de.auster_gmbh.semanticelement.semantic_web.getRef2();
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var sparql;
 	  	var request = null;
 	  	var res = null;
 	  		
 	  	
 	  	mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			
			if(message.getRequester().isSubObjectOf('http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request')) {
				request = message.getRequester();
			}
			
			if(message.getRequester().isSubObjectOf('http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.getResult'))
				res = message.getRequester();
			
			
			
			
		}
 	  	
		mysom.currentObject.onActivate = function( type , message )
  		{
			var queryText = message && message.getContext ? message.getContext() : null;
			mysom.currentObject.request(queryText);
  		}

		mysom.currentObject.request = function(statement)
		{
			var stmtStr = (statement != null && statement !== undefined) ? statement.toString().trim() : '';
			if (stmtStr === '') return;
			sparql = new de.auster_gmbh.library.tools.SPARQLObject(mysom.semantic_web);
			sparql.setRequest(stmtStr);
			var execResult = sparql.execute();
			//console.debug('[SPARQL.execute] result:', execResult);
			//for (var v in execResult)
			//	console.table(execResult[v].toArray().map(function(o){ return { name: o.name, toString: o.toString() }; }));
			if (request && typeof request.onFinish === 'function')
				request.onFinish('*',
					new de.auster_gmbh.library.tools.eventObject('onFinish', request, execResult));
			else if (typeof mysom.currentObject.onFinish === 'function')
				mysom.currentObject.onFinish('*',
					new de.auster_gmbh.library.tools.eventObject('onFinish', mysom.currentObject, execResult));
			else
				console.warn('[SPARQL.request] onFinish NOT patched — weder auf request-Kind noch auf currentObject');
		}
		
		mysom.currentObject.getResult = function()
		{
			

		}



 	}
 	);
 	

	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request',
	'ate:SPARQL.request',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQLResult' );

	// Formal (2026-11-30): was herauskommt — pedl:datatype bleibt daneben stehen
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request',
	'http://www.w3.org/2006/05/pedl-lib#fm_out',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQLResult' );

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;

		mysom.currentObject.onActivate = function(type, message) {
			var queryText = message && message.getContext ? message.getContext() : null;
			if(mysom.currentObject.container.length > 0) {
				var cont = mysom.currentObject.getContainerOwner(0);
				if(cont && cont.request) cont.request(queryText);
			}
		};
	});

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request.statement',
	'ate:SPARQL.request.statement',
	'',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter');

	// Formal (2026-11-30): was hineingeht — der Abfragetext (wie rdf:datatype xsd:string
	// im taxonomischen Thema)
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request.statement',
	'http://www.w3.org/2006/05/pedl-lib#fm_in',
	'http://www.w3.org/2001/XMLSchema#string' );

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		console.debug('[SPARQL.request.statement] behavior instantiated');
	});

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.getResult',
	'ate:SPARQL.getResult',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

	// Getter (STW, 2026-11-30): liefert etwas, was genau, ist noch offen — in qPortal
	// vermutlich ein RST. Bis dahin rdfs:Resource; owl:Nothing waere hier falsch.
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.getResult',
	'http://www.w3.org/2006/05/pedl-lib#fm_out',
	'http://www.w3.org/2000/01/rdf-schema#Resource' );
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Result',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL.request-res',
	'ate:SPARQL.request-res',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Result');
	
//------------------------------------------------------------------------

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#visualisationTheme',
	'ate:visualisationTheme',
	'value for selection of the visualisation',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');
		
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#defID',
	'ate:deflink',
	'ID for a definitiontag',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');
		
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#working-structure',
	'working-structure',
	'contains a complete Theme and Workbench structure',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#OperatingCollection',
	'ate:OperatingCollection',
	'offers a collection of datahandlecomponents',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#TreeContext',
	'ate:TreeContext',
	'Contains a Collection of "branch" objects',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag',
	'http://www.auster-gmbh.de/2010/08/anttree-lib/Workbench#Semantics',
	'Semantics definition',
	'contains a unsorted many of processes and ontologys, which are useable',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#crotch',
	'ate:crotch',
	'contains ate:Branches',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#OperatingCollection',
	'ate:OperatingCollection',
	'contains ate:Visualization_panel Objects',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasIllustrations',
	'ate:hasIllustrations',
	'contains several illustrations for a Theme',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq');
 	
	
	//---------------------------------
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'] = function(node, caller)
	{
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].baseConstructor.call(this, node, caller);

	};



   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype = new de.auster_gmbh.graphicelement.visualBag();
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype.constructor = 
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'];
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].baseConstructor = de.auster_gmbh.graphicelement.visualBag;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].superClass = de.auster_gmbh.graphicelement.visualBag;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype.name='http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration';
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype.type = de.auster_gmbh.semanticelement.const.VISUALISATION_TREE;
   de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype.baseClazz = 
   de.auster_gmbh.semanticelement['http://www.w3.org/2000/01/rdf-schema#Resource'];
	
	
var helpvar = new de.auster_gmbh.semanticelement['http://www.w3.org/2000/01/rdf-schema#Resource'];
   
/*
TODO Delete or use
	graphic elements has a seperate object with its own bag. They need to be pushed as well.
*/
/*
helpvar.getNewContainerEntryEvent = function(event)
	{
		//myGraphicBag.add(result);
		console.debug(this.bag);
	}
*/

/*
	graphic elements has a seperate object with its own bag. They need to be pushed as well.
*/
/*
helpvar.getNewBagEntryEvent  = function(event)
	{
		console.debug(this.getName() +  " gets a Bagevent");
	}
*/


/*
 		curelement.getNewBagEntryEvent( '*' , new de.auster_gmbh.library.tools.eventObject('addBagEntry',add,null) );
 		if(add.getNewContainerEntryEvent != null)
 		add.getNewContainerEntryEvent( '*' , new de.auster_gmbh.library.tools.eventObject('addContainerEntry',curelement,null) ); 
 */		

  for( var prop in helpvar ) 
  {
  
  
  if(prop != 'name' && prop != 'add')
  {
  	  if(!de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype[prop])
  	  	  de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration'].prototype[prop] = helpvar[prop];
 // 	  else
 // 	  	  console.error(prop);
  }
  }
	

//-------------------------------------------------------------------------	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Illustration',
	'ate:Illustration',
	'contains a illustration for a Theme',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Seq');
 	
 
/*
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource',
	'System_Information_Resource',
	'',
	'http://www.w3.org/2002/07/owl#Class');
*/	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource',
	'System_Information_Resource',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Class');
	
	
	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib/elements/data',1);
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client',
	'ate:client',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource');
	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var dataGraph = null;
 	  	var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
 	  	 
  	
  		mysom.currentObject.onActivate = function( type , message )
  		{

			

		 
		}
		
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			myGraphicBag.remove();
			myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#takesRespondFrom')
				dataGraph = message.getRequester();
			
		}
		

 	}
 	);
 	
	var bottom = de.auster_gmbh.semanticelement.semantic_web.getRef1();
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	
	var class_obj = de.auster_gmbh.semanticelement.semantic_web.getRef1();
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.result',
	'ate:client.result',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.sparql',
	'ate:client.sparql',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.sparql.statement',
	'ate:client.sparql.statement',
	'',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter');
	
	de.auster_gmbh.semanticelement.semantic_web.setRef1(class_obj);
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.many',
	'ate:client.many',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.setPos',
	'ate:client.setPos',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.setPos.num',
	'ate:client.setPos.num',
	'',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter');
	
	de.auster_gmbh.semanticelement.semantic_web.setRef1(class_obj);
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.first',
	'ate:client.first',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.last',
	'ate:client.last',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.next',
	'ate:client.next',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#client.prev',
	'ate:client.prev',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');
	
	de.auster_gmbh.semanticelement.semantic_web.setRef1(bottom);
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server',
	'ate:server',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource');
 	
 	var server_class = de.auster_gmbh.semanticelement.semantic_web.getRef1();
 	
 	de.auster_gmbh.semanticelement.semantic_web.swappointer();
 	
 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server.datatlink',
	'ate:server.datatlink',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server.result_CSV',
	'ate:server.result_CSV',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server.sparql',
	'ate:server.sparql',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server.many',
	'ate:server.many',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#server.order_document',
	'ate:server.order_document',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

 	
 	de.auster_gmbh.semanticelement.semantic_web.setRef1(server_class);
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2002/07/owl#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Branch',
	'Branch of a datatree',
	'',
	'http://www.w3.org/2002/07/owl#Class');
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'ate:Visualization_panel',
	'',
	'http://www.w3.org/2006/05/pedl-lib#Object_Class');

	// ate:setData — Object_Function on ate:Visualization_panel
	// Carries display configuration: which CSV columns to use as label and URI.
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Object_Function',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#setData',
	'ate:setData',
	'Configures data display for a Visualization_panel',
	'http://www.w3.org/2006/05/pedl-lib#Object_Function');

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'http://www.w3.org/2006/05/pedl-lib#hasFunction',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#setData' );
	// ate:setData pedl:datatype ate:CSV — deferred to after ate:CSV is registered

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		var _labelColumn = null;
		var _uriColumn   = null;

		var ATE_LABEL_COL = 'http://www.auster-gmbh.de/2010/08/anttree-lib#setData.labelColumn';
		var ATE_URI_COL   = 'http://www.auster-gmbh.de/2010/08/anttree-lib#setData.uriColumn';

		mysom.currentObject.getNewPropertyEvent = function(type, message) {
			var name = message.getRequester().getName();
			var val  = message.getRequester().successor;
			if (name === ATE_LABEL_COL && val) _labelColumn = val.toString();
			if (name === ATE_URI_COL   && val) _uriColumn   = val.toString();
		};

		mysom.currentObject.getLabelColumn = function() { return _labelColumn; };
		mysom.currentObject.getURIColumn   = function() { return _uriColumn; };
	});

	// ate:setData.labelColumn — which CSV column to render as the list label
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#setData.labelColumn',
	'ate:setData.labelColumn',
	'SPARQL variable name to use as the display label',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter');

	// ate:setData.uriColumn — which CSV column to use as clickable URI (optional)
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#object_parameter',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#setData.uriColumn',
	'ate:setData.uriColumn',
	'SPARQL variable name to use as the clickable URI',
	'http://www.w3.org/2006/05/pedl-lib#object_parameter');


	// --> http://www.auster-gmbh.de/2010/08/anttree-lib/elements/visual
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib/elements/visual',1);
 	

	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'] = function(node, caller)
	{
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].baseConstructor.call(this, node, caller);

	};
   
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype = 
	new de.auster_gmbh.graphicelement.special.ClickIt_TopTree_Panel();
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.constructor = 
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'];
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].baseConstructor =	
	de.auster_gmbh.graphicelement.special.ClickIt_TopTree_Panel;
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].superClass = 
	de.auster_gmbh.graphicelement.special.ClickIt_TopTree_Panel.prototype;
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.name=
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel';
 	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.type = 	
 	de.auster_gmbh.semanticelement.const.VISUALISATION_TREE;
	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.baseClazz = 
	de.auster_gmbh.semanticelement['http://www.w3.org/2000/01/rdf-schema#Resource'];
 	

	var helpvar = new de.auster_gmbh.semanticelement['http://www.w3.org/2000/01/rdf-schema#Resource'];

  	for( var prop in helpvar ) 
  	{
  
  
  	if(prop != 'name')
  	{
  	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype[prop] = helpvar[prop];
  	
  	}
  	}
/*
 	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.script_prototype = 
 	function(som)
 	{	
 		var mysom = som;
 	  	var activateGraph = null;
 	  	var dataGraph = null;
 	  	var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
 	  	
 	  	mysom.currentObject.onActivate = function( type , message )
  		{

  		console.warn(mysom);

		}
			
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			//myGraphicBag.remove();
			//myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
		console.warn(message.getRequester().getName());
			if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#x')
			{
			console.warn(message.getRequester().successor.toString());
			mysom.currentObject.transit(message.getRequester().successor.toString());
			}
		
			if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#y')
			{
			mysom.currentObject.transit(undefined,message.getRequester().successor.toString());
			}
		}
	};
*/	
	/**
	*	ate:ClickIt_TopTree_Panel
	*
	*/
 	//de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	/*
 	de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.script_prototype = 
 	function(som)
 	{	

 	  	
  	
  		mysom.currentObject.onActivate = function( type , message )
  		{

  		
  		*//*
  		*//*
			var symbol = mysom.currentObject.givesSymbol().getNewObject(
			de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
			var visel = new de.auster_gmbh.graphicelement.visualElement();
			var vislines = new de.auster_gmbh.graphicelement.visualElement();
			myGraphicBag.add(vislines);
			myGraphicBag.add(visel);
			visel.add(symbol);
			symbol.setWayPoint(100,50);
			symbol.setDimension(40,40);
			var line = null;
			
			for(var i = 0;i < dataGraph.bag_many();i++)
			{
				symbol = dataGraph.getBagElement(i).givesSymbol().getNewObject(
				de.auster_gmbh.library.commonrefs.STDNODE,
				de.auster_gmbh.library.commonrefs.STDLISTENER);
				visel.add(symbol);
				symbol.setWayPoint(200,50 + (i * 50));
				symbol.setDimension(40,40);
				
				line = new de.auster_gmbh.graphicelement.svg.SVGLine(
				de.auster_gmbh.library.commonrefs.STDNODE,
				de.auster_gmbh.library.commonrefs.STDLISTENER);
				vislines.add(line);
				line.setWayPoint(120,70);
				line.setWayPoint(220,70 + (i * 50));
				line.setStyle('stroke:black;stroke-width:1');
				
				
			}
			
			myGraphicBag.init();
	*//*	}
			

		 
		
		
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			//myGraphicBag.remove();
			//myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		
		mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
		console.warn("booh");
			if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#x')
			{
			console.warn(message.getRequester().successor.toString());
			mysom.currentObject.transit(message.getRequester().successor.toString());
			}
		
			if(message.getRequester().getName() == 'http://www.w3.org/2000/svg#y')
			{
			mysom.currentObject.transit(undefined,message.getRequester().successor.toString());
			}
		}
		

 	}; */
 	//alert(de.auster_gmbh.semanticelement['http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel'].prototype.script_prototype);
 	//);
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel',
	'ate:ClickIt_TopTree_Panel',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel');
	
	//de.auster_gmbh.semanticelement.semantic_web.showCurrentElements();
	
		
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 		var mysom = som;
 	  	var activateGraph = null;
 	  	var dataGraph = null;
 	  	
 	  	var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
 	  	

 	  	mysom.currentObject.onActivate = function( type , message )
 	  	{
 	  	
 	  	
 	  	//Visualisation
 	  	
 	  	
 	  	this.setVisualisation( de.auster_gmbh.graphicelement.special.ClickIt_TopTree_Panel.visualisations.Elektronic);
 	  	this.setDefsID('defs4');
 	  	
 	  	var symbolcontainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	var dotContainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	var lineContainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	
 	  	

 	  	
 	  	
 	  	myGraphicBag.add(symbolcontainer);
 	  	myGraphicBag.add(dotContainer); 
 	  	myGraphicBag.add(lineContainer); 
 	  	
 	  	//de.auster_gmbh.graphicelement.visualBag
 	  	
		var foundNode = de.auster_gmbh.library.tools.FINDSPECIFICNODE(mysom.currentObject
		,'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager');
		
		var datatypeContainer = foundNode.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#TreeContext');

		if(datatypeContainer)
		{
			
			
			for(pos = 0;pos < datatypeContainer.bag.length;pos++)
 			{
	 			if(de.auster_gmbh.library.tools.isSubOf(datatypeContainer.bag[pos], 'http://www.auster-gmbh.de/2010/08/anttree-lib#Branch'))
	 			{
	 				var positions = new Array();
					positions[0] = 200;
					positions[1] = 200;
	 				var symbol = datatypeContainer.bag[pos].givesSymbol().getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					de.auster_gmbh.library.commonrefs.STDLISTENER);
					symbol.setID("OBJID" + this.innerID);
		
				if(this.output != undefined)
				{
					if(this.output['http://www.w3.org/2000/svg#x'] != undefined)
					{
					positions[0] = this.output['http://www.w3.org/2000/svg#x'][0].successor.toString();
					
					}
				
				if(this.output['http://www.w3.org/2000/svg#y'] != undefined)
					{
					positions[1] = this.output['http://www.w3.org/2000/svg#y'][0].successor.toString();
				
					}
					
				
			//var vislines = new de.auster_gmbh.graphicelement.visualElement();
			//myGraphicBag.add(vislines);
			
 	  		var newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		newdot.setRef('#blue_shining_dot');
 	  		newdot.setWayPoint(positions[0] ,positions[1]);
 	  		dotContainer.add(newdot);
 	  		
 	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		path.setWayPoint(140.0  ,160.0 );
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
 	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		
 	  		path.setWayPoint((140.0 + 25.0) ,(160.0));
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0 + 25.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
 	  		
 	  		
 	  		newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  	
 	  		newdot.setRef('#blue_shining_dot');
 	  		
 	  		newdot.setWayPoint((100.0 + 50.0) ,(120.0 + 25.0));
 	  		dotContainer.add(newdot);
 	  		
	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0));
 	  		path.setWayPoint((140.0 + 75.0) ,(160.0 + 25.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
  	  		newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  	
 	  		newdot.setRef('#blue_shining_dot');
 	  		
 	  		newdot.setWayPoint((100.0 + 75.0) ,(120.0 + 25.0));
 	  		dotContainer.add(newdot);
			
				
				symbolcontainer.add(symbol);
				
				symbol.setWayPoint(positions[0],positions[1]);
				symbol.setDimension(40,40);
				
				myGraphicBag.init();
				}
	 			
	 			}
 			}
			
			/*
			var branch = 
			de.auster_gmbh.library.tools.getBagElementbyClassName( datatypeContainer, 'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype');
			
			*/
		}
		else
		{
			console.warn('needs a http://www.auster-gmbh.de/2010/08/anttree-lib#TreeContext ');
		}
		
 	  	}
		
		mysom.currentObject.onClick = function( type , message )
  		{
		console.warn('jo, klappt noch');
		var foundNode = de.auster_gmbh.library.tools.FINDSPECIFICNODE(mysom.currentObject
		,'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager');
  		
  		var datatypeContainer = foundNode.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype');

		if(datatypeContainer)
		{
			//datatypeContainer.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype'));
			
		}
		else
		{
			console.warn('needs a supportbag ');
		}

		}
 	}
 	);
	
	de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel',
	 'pic', 'container','img/panel_toptree.png', 20, 20);	
	 


	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_Circle_Panel',
	'ate:ClickIt_Circle_Panel',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel');
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 		var mysom = som;
 	  	var activateGraph = null;
 	  	var dataGraph = null;
 	  	var service = new Array();
 	  	var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
 	  	var deep = 2;
 	  	var index = 0;
 	  	var curElement = null;
 	  	
 	  	mysom.currentObject.eventcontainer = {};
 	  	mysom.currentObject.eventcontainer.master_obj = undefined ;
 	  	mysom.currentObject.eventcontainer.onclick_event = function(element)
		{
			
			index = element.id;
			
			if(this.master_obj != undefined && curElement != undefined)
			{
			myGraphicBag.remove();
			myGraphicBag.delete();

			
			this.master_obj.buildup(curElement
 	  		,new Array((window.innerWidth / 2) - 40, (window.innerHeight / 2) - 40) 
 	  		,new Array(80, 80)
 	  		,new Array(40, 40)
 	  		,new Array(200, 100)
 	  		,new Array(300, 200),2,1);
  			
  			myGraphicBag.init();
  			}	
		}
		
		mysom.currentObject.eventcontainer.number = 0;
 	  	
 	  	
 	  	mysom.currentObject.getNewObject = function(parentObj,pfad)
 	  	{
 	  	return myGraphicBag;
 	  	}
 	  	
 	  	mysom.currentObject.getNewBagEntryEvent = function(type, message)
		{
			
			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#hasVisualisationOptions')
			{
			service[service.length] = message.getRequester();
			}
		}
 	  	
 	  	mysom.currentObject.buildup = function(first_element, pos , size1, size2, rad1, rad2, mode, deep)
 	  	{
 	  	
 	  	
 	  	var symbolcontainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	var dotContainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	var lineContainer = new de.auster_gmbh.graphicelement.visualElement(); 
 	  	var pos_in_branche = new Array(2);
 	  	var add = 1;
 	  	

 	  	
 	  	myGraphicBag.add(lineContainer);
 	  	myGraphicBag.add(symbolcontainer);
 	  	myGraphicBag.add(dotContainer); 
 	  	 
 	  	 
 
				if(mode == 2)
				{
					add = 2;
					var symbol = null;
					var text = new de.auster_gmbh.graphicelement.svg.SVGText(
						de.auster_gmbh.library.commonrefs.STDNODE,
					this);
					
					if(first_element.givesSymbol() != undefined)
									
 	  		 		symbol = first_element.givesSymbol().getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
					
					else
					{
					
					
					symbol = new de.auster_gmbh.graphicelement.svg.SVGImage(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
					
					symbol.setImage("img/questionmark.png");
					}
					
					//
					symbol.setID( first_element.innerID);
					
					text.setText( first_element.getName());
					
					text.setWayPoint(pos[0] - (size1[0] / 2),pos[1] - (size1[1] / 2));
					
					symbolcontainer.add(text);
					symbolcontainer.add(symbol);
				
				
					symbol.setWayPoint(pos[0] - (size1[0] / 2),pos[1] - (size1[1] / 2));
					symbol.setDimension(size1[0],size1[1]);
				
					this.eventcontainer.master_obj = this;
				
				 	for(var i = 0;i < service.length ;i++)
					{
			
					if(service[i].getBagElement(0) == undefined)continue;
					if(service[i].getBagElement(0).givesSymbol == undefined)continue;
			
					graphical_element = service[i].getBagElement(0).givesSymbol();
			
					if(graphical_element == undefined)continue;
			
					symbol = graphical_element.getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this.eventcontainer);
			
			
					symbol.setID(i);
					
					symbolcontainer.add(symbol);
								
					symbol.setWayPoint(
					pos[0] - (40 / 2) + Math.sin((Math.PI * 10 * i) / 60) * 60
					,pos[1] - (40 / 2) + Math.cos(((Math.PI * 10 * i) / 60) + Math.PI) * 60);
					symbol.setDimension(30,30);
					}
				
				}
					
		var important = first_element;
		var graphical_element;

		var path;
		
		for(var i = 0;i < service[index].getBagElement(0).next_many(important)  && (mode < 3);i++)
		{
			
			if(service[index].getBagElement(0).next(important,i) == undefined)continue;
			//alert(important.getBagElement(i).givesSymbol);
			if(service[index].getBagElement(0).next(important,i).givesSymbol == undefined)
			{
			continue;
			}
			
			if(service[index].getBagElement(0).next(important,i).givesSymbol() != undefined)
			
			graphical_element = service[index].getBagElement(0).next(important,i).givesSymbol();
			
			else
			{
					
					
					graphical_element = new de.auster_gmbh.graphicelement.svg.SVGImage(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
					
					graphical_element.setImage("img/questionmark.png");
			}
			
			if(graphical_element == undefined)continue;
			
			symbol = graphical_element.getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
			
			
			symbol.setID(service[index].getBagElement(0).next(important,i).innerID);
					
			symbolcontainer.add(symbol);
				
			pos_in_branche[0] = pos[0] - (size2[0] / 2) + (Math.cos((Math.PI * 2 * i) / 
			service[index].getBagElement(0).next_many(important)) * rad1[0]) ;
			pos_in_branche[1] = pos[1] - (size2[1] / 2) + (Math.sin((Math.PI * 2 * i) / 
			service[index].getBagElement(0).next_many(important)) * rad1[1]) ;
			
				
			symbol.setWayPoint(
			pos_in_branche[0],pos_in_branche[1]);
			symbol.setDimension(size2[0],size2[1]);
			
			
			path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			this);
 	  		
 	  		
 	  		path.setWayPoint(
 	  		pos[0] + (Math.cos((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).next_many(important)
 	  		) * (size2[0] * add))
 	  		,pos[1] + (Math.sin((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).next_many(important)
 	  		) * (size2[1] * add))
 	  		);
 	  		path.setWayPoint(
 	  		pos[0]  + (Math.cos((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).next_many(important)
 	  		) * (rad1[0] - size2[0]))
 	  		,pos[1] + (Math.sin((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).next_many(important)
 	  		) * (rad1[1] - size2[1])));
 	  		path.setStyle('stroke:blue;stroke-width:1px;fill:none');
 	  		path.setID( important.getBagElement(i).innerID);
 	  		
 	  		symbolcontainer.add(path);
			
			if(deep > 0)
			{
			this.buildup( service[index].getBagElement(0).next(important,i) //important.getBagElement(i)
			, new Array(pos_in_branche[0] + (size2[0] / 2),pos_in_branche[1] + (size2[1] / 2))
		     , new Array(size1[0]/2,size1[1]/2)
		     , new Array(size2[0]/2,size2[1]/2)
		     , new Array(rad1[0]/2,rad1[1]/2)
		     	, new Array(rad2[0]/2,rad2[1]/2)
		     	, 1, deep - 1);
			}
		}
		
		for(var i = 0;i < service[index].getBagElement(0).prev_many(important) && (mode > 1);i++)
		{
			
			if(service[index].getBagElement(0).prev(important,i) == undefined)continue;
			
			if(service[index].getBagElement(0).prev(important,i).givesSymbol == undefined)
			{
			continue;
			}
			
			if(service[index].getBagElement(0).prev(important,i).givesSymbol() != undefined)
			
			graphical_element = service[index].getBagElement(0).prev(important,i).givesSymbol();
			
			else
			{
					
					
					graphical_element = new de.auster_gmbh.graphicelement.svg.SVGImage(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
					
					graphical_element.setImage("img/questionmark.png");
			}
			
			if(graphical_element == undefined)continue;
			
			symbol = graphical_element.getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					this);
			
			
			symbol.setID(service[index].getBagElement(0).prev(important,i).innerID);
					
			symbolcontainer.add(symbol);
				
			pos_in_branche[0] = pos[0] - (size2[0]/ 2) + (Math.cos(((Math.PI * 2 * i) / 
			service[index].getBagElement(0).prev_many(important)
			) + (Math.PI / 4)) * rad2[0]) ;
			pos_in_branche[1] = pos[1] - (size2[1] / 2) + (Math.sin(((Math.PI * 2 * i) / 
			service[index].getBagElement(0).prev_many(important)
			) + (Math.PI / 4)) * rad2[1]) ;
				
			symbol.setWayPoint(pos_in_branche[0], pos_in_branche[1]);
			symbol.setDimension(size2[0],size2[1]);
			
			path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			this);
 	  		
 	  		path.setWayPoint(
 	  		pos[0]  + (Math.cos(((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).prev_many(important)
 	  		) + (Math.PI / 4)) * (size2[0] * add))
 	  		,pos[1]  + (Math.sin(((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).prev_many(important)
 	  		) + (Math.PI / 4)) * (size2[1] * add))
 	  		);
 	  		
 	  		path.setWayPoint(
 	  		pos[0]  + (Math.cos(((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).prev_many(important)
 	  		) + (Math.PI / 4)) * (rad2[0]))
 	  		,pos[1] + (Math.sin(((Math.PI * 2 * i) / 
 	  		service[index].getBagElement(0).prev_many(important)
 	  		)+ (Math.PI / 4)) * (rad2[1])));
 	  		
 	  		
 	  		path.setStyle('stroke:red;stroke-width:1px;fill:none');
 	  		path.setID( service[index].getBagElement(0).prev(important,i).innerID);
 	  		lineContainer.add(path);
			
			if(deep > 0)
			this.buildup( service[index].getBagElement(0).prev(important,i) // important.getContainerOwner(i)
			, pos_in_branche
		     , new Array(size1[0]/2,size1[1]/2)
		     , new Array(size2[0]/2,size2[1]/2)
		     , new Array(rad1[0]/2,rad1[1]/2)
		     	, new Array(rad2[0]/2,rad2[1]/2)
		     	, 3, deep - 1);
			
		}

 	  	
 	  	}
 	  	
 	  	mysom.currentObject.onActivate = function( type , message )
 	  	{
 	  	
 	  	myGraphicBag.setID('defs5');
 	  	
		curElement = de.auster_gmbh.semanticelement.semantic_web.getRef1();
 	  	
 	  	this.buildup(de.auster_gmbh.semanticelement.semantic_web.getRef1()
 	  	,new Array((window.innerWidth / 2) - 40, (window.innerHeight / 2) - 40) 
 	  	,new Array(80, 80)
 	  	,new Array(40, 40)
 	  	,new Array(200, 100)
 	  	,new Array(300, 200),2,1);
 	  	
 	  	//Visualisation
 	  	
 	  	
 	  	//this.setVisualisation( de.auster_gmbh.graphicelement.special.ClickIt_TopTree_Panel.visualisations.Elektronic);

 	  	/*
 	  	//de.auster_gmbh.graphicelement.visualBag
 	  	
		var foundNode = de.auster_gmbh.library.tools.FINDSPECIFICNODE(mysom.currentObject
		,'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager');
		
		var datatypeContainer = foundNode.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#TreeContext');


			
			


	 				var symbol = datatypeContainer.bag[pos].givesSymbol().getNewObject(
	 				de.auster_gmbh.library.commonrefs.STDNODE,
					de.auster_gmbh.library.commonrefs.STDLISTENER);
					symbol.setID("OBJID" + this.innerID);
		
				if(this.output != undefined)
				
					if(this.output['http://www.w3.org/2000/svg#x'] != undefined)
					{
					positions[0] = this.output['http://www.w3.org/2000/svg#x'][0].successor.toString();
					
					}
				
				if(this.output['http://www.w3.org/2000/svg#y'] != undefined)
					{
					positions[1] = this.output['http://www.w3.org/2000/svg#y'][0].successor.toString();
				
					}
					
				
			//var vislines = new de.auster_gmbh.graphicelement.visualElement();
			//myGraphicBag.add(vislines);
			*/
 	  		/*
 	  		var newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		newdot.setRef('#blue_shining_dot');
 	  		newdot.setWayPoint(positions[0] ,positions[1]);
 	  		dotContainer.add(newdot);
 	  		
 	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		path.setWayPoint(140.0  ,160.0 );
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
 	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		
 	  		path.setWayPoint((140.0 + 25.0) ,(160.0));
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0 + 25.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
 	  		
 	  		
 	  		newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  	
 	  		newdot.setRef('#blue_shining_dot');
 	  		
 	  		newdot.setWayPoint((100.0 + 50.0) ,(120.0 + 25.0));
 	  		dotContainer.add(newdot);
 	  		
	  		var path = new de.auster_gmbh.graphicelement.svg.SVGLine(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  		
 	  		
 	  		path.setWayPoint((140.0 + 50.0) ,(160.0));
 	  		path.setWayPoint((140.0 + 75.0) ,(160.0 + 25.0));
 	  		path.setStyle('stroke:blue;stroke-width:3px;fill:none');
 	  		lineContainer.add(path);
 	  		
  	  		newdot = new de.auster_gmbh.graphicelement.svg.SVGUse(
 	  		de.auster_gmbh.library.commonrefs.STDNODE,
			de.auster_gmbh.library.commonrefs.STDLISTENER);
 	  	
 	  		newdot.setRef('#blue_shining_dot');
 	  		
 	  		newdot.setWayPoint((100.0 + 75.0) ,(120.0 + 25.0));
 	  		dotContainer.add(newdot);
			*/
				

				
				//myGraphicBag.init();
				
	 			
	 			
 			
			
			
			//var branch = 
			//de.auster_gmbh.library.tools.getBagElementbyClassName( datatypeContainer, 'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype');
			
			

		
 	  	}
		
		mysom.currentObject.onclick_event = function(element)
		{
		
			myGraphicBag.remove();
			myGraphicBag.delete();
			  	//de.auster_gmbh.semanticelement.semantic_web.showID();
			  	//alert(element.id + ' ' + de.auster_gmbh.semanticelement.semantic_web.findIDobj(element.id));
		
			curElement = de.auster_gmbh.semanticelement.semantic_web.getRef1();
			
			this.buildup(
			de.auster_gmbh.semanticelement.semantic_web.findIDobj(element.id)
 	  		,new Array((window.innerWidth / 2) - 40, (window.innerHeight / 2) - 40) 
 	  		,new Array(80, 80)
 	  		,new Array(40, 40)
 	  		,new Array(200, 100)
 	  		,new Array(300, 200), 2, 1);
			myGraphicBag.init();
  				
		}
		
		mysom.currentObject.ondbclick_event = function(element){}
		
		mysom.currentObject.onmouseover_event = function(element){}
		
		mysom.currentObject.onmouseout_event = function(element){}
		
		
		
		mysom.currentObject.onClick = function( type , message )
  		{
  		

		//alert('jo, klappt noch');
		//var foundNode = de.auster_gmbh.library.tools.FINDSPECIFICNODE(mysom.currentObject
		//,'http://www.auster-gmbh.de/2010/08/anttree-lib#GraphicManager');
  		
  		//var datatypeContainer = foundNode.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype');

		//if(datatypeContainer)
		//{
			//datatypeContainer.getBagElementbyName('http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype'));
			
		//}
		//else
		//{
		//	alert('needs a supportbag ');
		//}

		}
 	}
 	);
	
	de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_Circle_Panel',
	 'pic', 'container','img/circle_structur.png', 20, 20);	
	

	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_Tree_Panel',
	'ate:ClickIt_Tree_Panel',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_NetLine_Panel',
	'ate:ClickIt_NetLine_Panel',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel');

	// ate:CSV — pedl:Datatype for row-oriented tabular data (rows keyed by SPARQL variable name)
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Datatype',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV',
	'ate:CSV',
	'Row-oriented tabular data — array of {?var: value} objects keyed by SPARQL variable name',
	'http://www.w3.org/2006/05/pedl-lib#Datatype');

	// deferred from ate:setData block — ate:CSV must exist first
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#setData',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV' );

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Simple_List_Panel',
	'ate:Simple_List_Panel',
	'Displays a SemanticResult as a labelled SVG list',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel');

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Simple_List_Panel',
	'http://www.w3.org/2006/05/pedl-lib#datatype',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV' );

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		var myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		var myData   = null;
		var myTitle  = 'Results';
		var myActive = true;
		var myX      = 50;
		var myY      = 300;
		var pedl_type    = null;
		var labelColumn  = null;
		var uriColumn    = null;

		var SVG_X = 'http://www.w3.org/2000/svg#x';
		var SVG_Y = 'http://www.w3.org/2000/svg#y';
		var SVG_DISPLAY = 'http://www.w3.org/2000/svg#display';
		var PEDL_DATATYPE = 'http://www.w3.org/2006/05/pedl-lib#datatype';
		var ATE_SET_DATA  = 'http://www.auster-gmbh.de/2010/08/anttree-lib#setData';

		var ROW_HEIGHT = 22;
		var COL_URI    = 220;

		var STYLE_TITLE  = 'font-size:16px;font-weight:bold;fill:#333;font-family:sans-serif';
		var STYLE_HEADER = 'font-size:11px;fill:#999;font-family:sans-serif';
		var STYLE_LABEL  = 'font-size:14px;fill:#222;font-family:sans-serif';
		var STYLE_URI    = 'font-size:11px;fill:#777;font-family:monospace';

		var makeText = function(str, x, y, style)
		{
			var t = new de.auster_gmbh.graphicelement.svg.SVGText(null, null);
			t.setText(str);
			t.setWayPoint(x, y);
			t.setStyle(style);
			return t;
		};

		var readSVGProp = function(name)
		{
			var edges = mysom.currentObject.output && mysom.currentObject.output[name];
			if (edges && edges.length > 0 && edges[0].successor)
				return edges[0].successor.toString();
			return null;
		};

		mysom.currentObject.getDatatype = function()
		{
			return pedl_type || 'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV';
		};

		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			var name = message.getRequester().getName();
			var val  = message.getRequester().successor;
			if (name === SVG_X && val)        myX       = parseFloat(val.toString());
			if (name === SVG_Y && val)        myY       = parseFloat(val.toString());
			if (name === SVG_DISPLAY && val)  myActive  = (val.toString() !== 'none');
			if (name === PEDL_DATATYPE)       pedl_type = val ? val.getName() : null;
			if (name === ATE_SET_DATA) {
				var fn = message.getRequester();
				if (fn.getLabelColumn) labelColumn = fn.getLabelColumn();
				if (fn.getURIColumn)   uriColumn   = fn.getURIColumn();
			}
		};

		mysom.currentObject.setGraphicStuff = function() {};
		mysom.currentObject.init           = function() {
			mysom.currentObject.onActivate('*',
				new de.auster_gmbh.library.tools.eventObject('onActivate', mysom.currentObject, null));
		};
		mysom.currentObject.getNewObject   = function(parentObj, pfad) {
			return mysom.currentObject;
		};
		mysom.currentObject.remove         = function() { myGraphicBag.remove(); };
		mysom.currentObject.visibility     = function(v) {
			myActive = (v !== 'hidden' && v !== 'collapse');
			myGraphicBag.visibility(v);
		};

		mysom.currentObject.setTitle = function(str)  { myTitle  = str || 'Results'; };
		mysom.currentObject.setData  = function(sr)   { myData   = sr; };
		mysom.currentObject.enable   = function()     { myActive = true; };
		mysom.currentObject.disable  = function()     { myActive = false; myGraphicBag.remove(); };

		mysom.currentObject.onActivate = function(type, message)
		{
			if (!myActive) return;

			var x0 = readSVGProp(SVG_X);  if (x0 !== null) myX = parseFloat(x0);
			var y0 = readSVGProp(SVG_Y);  if (y0 !== null) myY = parseFloat(y0);

			var ctx = (message && message.getContext) ? message.getContext() : null;
			if (Array.isArray(ctx)) {
				// ate:CSV — rows keyed by SPARQL variable name, e.g. {"?vieh": "http://..."}
				myData = ctx;
				if (!labelColumn && ctx.length > 0)
					myTitle = Object.keys(ctx[0])[0].replace(/^\?/, '');
				else if (labelColumn)
					myTitle = labelColumn.replace(/^\?/, '');
			} else if (ctx && typeof ctx === 'object' && !ctx.toArray) {
				// ate:SPARQLResult — variable dict (no converter in pipeline)
				var vars = Object.keys(ctx);
				if (vars.length > 0) {
					myData  = ctx[vars[0]];
					myTitle = vars[0].replace(/^\?/, '');
				}
			}

			var STDNODE     = de.auster_gmbh.library.commonrefs.STDNODE;
			var STDLISTENER = de.auster_gmbh.library.commonrefs.STDLISTENER;

			myGraphicBag.remove();
			myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
			myGraphicBag.setGraphicStuff(STDNODE, STDLISTENER);

			myGraphicBag.add(makeText(myTitle, myX, myY - ROW_HEIGHT * 2, STYLE_TITLE));

			var rows = myData
				? (Array.isArray(myData) ? myData : myData.toArray())
				: [
					{ label: 'http://example.org/TestEntry1', uri: 'http://example.org/TestEntry1' },
					{ label: 'http://example.org/TestEntry2', uri: 'http://example.org/TestEntry2' },
					{ label: 'http://example.org/TestEntry3', uri: 'http://example.org/TestEntry3' }
				];

			myGraphicBag.add(makeText(rows.length + ' item(s)', myX, myY - ROW_HEIGHT, STYLE_HEADER));

			if (myData) {
				var ri = mysom.semantic_web.getObjByRepresentationObj(
					'http://www.auster-gmbh.de/2010/08/anttree-lib#result_item');
				var dataConfig = { labelColumn: labelColumn, uriColumn: uriColumn };
				for (var i = 0; i < rows.length; i++) {
					var inst = ri.getNewObject(STDNODE, STDLISTENER);
					inst.setData(rows[i], i, myX, myY, dataConfig);
					myGraphicBag.add(inst);
				}
			} else {
				for (var i = 0; i < rows.length; i++) {
					// Platzhalterzeilen sind schlichte Objekte {label, uri}, keine Knoten —
					// obj.getName() warf hier, sobald ein Panel ohne Daten aktiviert wurde.
					var obj = rows[i];
					var txt = (obj && obj.getName) ? obj.getName() : (obj.label || obj.uri || String(obj));
					myGraphicBag.add(makeText(txt, myX, myY + i * ROW_HEIGHT, STYLE_LABEL));
				}
			}

			myGraphicBag.init();
		};

		mysom.currentObject.onDeactivate = function(type, message)
		{
			console.debug("exit");
			myGraphicBag.remove();
		};
	});

	de.auster_gmbh.library.createIcon(
		'http://www.auster-gmbh.de/2010/08/anttree-lib#Simple_List_Panel',
		'pic', 'container', 'img/panel_list.png', 20, 20);

	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#result_item',
	'ate:result_item',
	'One result row from a SPARQL query — each instance is independent',
	'http://www.w3.org/2006/05/pedl-lib#Class');

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		var ROW_HEIGHT  = 22;
		var COL_URI     = 220;
		var STYLE_LABEL = 'font-size:14px;fill:#222;font-family:sans-serif';
		var STYLE_URI   = 'font-size:11px;fill:#777;font-family:monospace';

		// Factory: every call returns a fresh, independent graphic instance
		mysom.currentObject.getNewObject = function(parentObj, pfad)
		{
			var bag = new de.auster_gmbh.graphicelement.visualBag();
			var sw  = de.auster_gmbh.semanticelement.semantic_web;
			var _row = null, _index = 0, _x = 0, _y = 0;

			var _config = {};
			var inst = {
				setData: function(row, index, x, y, config) {
					_row = row; _index = index; _x = x; _y = y;
					_config = config || {};
				},
				setGraphicStuff: function(node, caller) {
					bag.setGraphicStuff(node, caller);
				},
				init: function() {
					if (!_row) return;
					var lc = _config.labelColumn;
					var uc = _config.uriColumn;
					var keys = (typeof _row === 'object') ? Object.keys(_row) : [];
					var label = (lc && _row[lc] !== undefined)
						? _row[lc]
						: (keys.length > 0)
							? _row[keys[0]]
							: (sw.getLabelOf(_row) || (typeof _row.getName === 'function' ? _row.getName() : ''));
					var uri   = (uc && _row[uc] !== undefined)
						? _row[uc]
						: (keys.length > 1)
							? _row[keys[1]]
							: (typeof _row.getName === 'function' ? _row.getName() : label);
					var ry    = _y + _index * ROW_HEIGHT;
					var t = new de.auster_gmbh.graphicelement.svg.SVGText(null, null);
					t.setText(label);
					t.setWayPoint(_x, ry);
					t.setStyle(STYLE_LABEL);
					bag.add(t);
					if (uri && uri !== label) {
						var u = new de.auster_gmbh.graphicelement.svg.SVGText(null, null);
						u.setText(uri);
						u.setWayPoint(_x + COL_URI, ry);
						u.setStyle(STYLE_URI);
						bag.add(u);
					}
					bag.init();
				},
				remove:     function() { bag.remove(); },
				visibility: function(v) { bag.visibility(v); }
			};
			return inst;
		};
	});

	// ate:SPARQL_to_CSV — converts ate:SPARQLResult to ate:CSV (array of {label,uri})
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL_to_CSV',
	'ate:SPARQL_to_CSV',
	'Converter: ate:SPARQLResult → ate:CSV',
	'http://www.w3.org/2006/05/pedl-lib#Class');

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL_to_CSV',
	'http://www.w3.org/2000/01/rdf-schema#domain',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQLResult' );

	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL_to_CSV',
	'http://www.w3.org/2000/01/rdf-schema#range',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV' );

	// Formal (2026-11-29): was der Wandler nimmt und gibt — pedl:fm_in / pedl:fm_out wie in
	// qPortal. domain/range bleiben daneben stehen.
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL_to_CSV',
	'http://www.w3.org/2006/05/pedl-lib#fm_in',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQLResult' );
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#SPARQL_to_CSV',
	'http://www.w3.org/2006/05/pedl-lib#fm_out',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV' );

	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
	{
		var mysom = som;
		var from_type = null;
		var to_type   = null;

		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			var name = message.getRequester().getName();
			var succ = message.getRequester().successor;
			if(name == 'http://www.w3.org/2000/01/rdf-schema#domain')
				from_type = succ ? succ.getName() : message.getRequester().toString();
			if(name == 'http://www.w3.org/2000/01/rdf-schema#range')
				to_type   = succ ? succ.getName() : message.getRequester().toString();
		};

		// Ein Exemplar (<ate:SPARQL_to_CSV/> in einer Pipe) sieht domain/range der Klasse
		// nicht — die Pipe meldete es darum nie als Wandler an. Jetzt: eigene Angabe, sonst
		// pedl:fm_in/fm_out ueber die Klasse (superObj-Kette), sonst domain/range dort.
		var formal = function(props)
		{
			for(var x = mysom.currentObject, g = 0; x && g < 20; x = x.superObj, g++)
				for(var i = 0; i < props.length; i++)
				{
					var e = x.output && x.output[props[i]];
					if(e && e.length && e[0].successor)
						return e[0].successor.getName ? e[0].successor.getName() : String(e[0].successor);
				}
			return null;
		};
		mysom.currentObject.getFromType = function()
		{
			return from_type || formal(['http://www.w3.org/2006/05/pedl-lib#fm_in', 'http://www.w3.org/2000/01/rdf-schema#domain']);
		};
		mysom.currentObject.getToType = function()
		{
			return to_type || formal(['http://www.w3.org/2006/05/pedl-lib#fm_out', 'http://www.w3.org/2000/01/rdf-schema#range']);
		};

		mysom.currentObject.convert = function(sparqlResult)
		{
			if(!sparqlResult) return [];
			var rows = [];
			var keys = Object.keys(sparqlResult);
			if(keys.length === 0) return rows;
			var firstCol = sparqlResult[keys[0]].toArray();
			for(var i = 0; i < firstCol.length; i++) {
				var row = {};
				for(var k = 0; k < keys.length; k++) {
					var col = sparqlResult[keys[k]].toArray();
					var val = col[i];
					row[keys[k]] = (typeof val === 'string')
						? val
						: (val && typeof val.getName === 'function' ? val.getName() : String(val));
				}
				rows.push(row);
			}
			return rows;
		};
	});


 	// --> http://www.auster-gmbh.de/2010/08/anttree-lib !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option',
	'ate:Visualisaton_Option',
	'Offers a spezial view of visualisations',
	'http://www.w3.org/2006/05/pedl-lib#Class');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#startSeq',
	'ate:startSeq',
	'Startnode for controlsequences',
	'http://www.w3.org/2006/05/pedl-lib#Class');
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Bag_visualsation',
	'ate:Bag_visualsation',
	'Offers a Bag view of the net',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option');
	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 	var mysom = som;
 	
  	  	mysom.currentObject.prev = function(element,pos)
		{
			
  			return element.getContainerOwner(pos);
		}
		
  	  	mysom.currentObject.prev_many = function(element)
		{
			
			return element.container_many();
  				
		}
 	  	
 	  	mysom.currentObject.next = function(element,pos)
		{
			return element.getBagElement(pos);
  				
		}
		
 	  	mysom.currentObject.next_many = function(element)
		{
			return element.bag_many();
  				
		}
	});	
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Attrib_visualsation',
	'ate:Attrib_visualsation',
	'Offers a attribute view of the net',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option');
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 	
 	var mysom = som;
 	
  	  	mysom.currentObject.prev = function(element,pos)
		{
			
  			return element.getContainerOwner(pos);
		}
		
  	  	mysom.currentObject.prev_many = function(element)
		{
			
			return element.container_many();
  				
		}
 	  	
 	  	mysom.currentObject.next = function(element,pos)
		{
			return element.getBagElement(pos);
  				
		}
		
 	  	mysom.currentObject.next_many = function(element)
		{
			return element.bag_many();
  				
		}
	});	
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#taxom_visualsation',
	'ate:taxom_visualsation',
	'Offers a taxom view of the net',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option');
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 	
 	var mysom = som;
 	
  	  	mysom.currentObject.prev = function(element,pos)
		{
			 	

  		if(element.handling == 0)
  		{
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subClassOf'] == undefined)return false;
  		
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subClassOf'].length > pos)
  			{

 					return element.output['http://www.w3.org/2000/01/rdf-schema#subClassOf'][pos].successor;

  			}
  			return false;
  			
  			
  		}
 		else
  		{
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'] == undefined)
  			{
  			

 					return false
  			}
  		
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'].length > pos)
  			{
 				return element.output['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'][pos].successor;
 				
 			
  			}
  			return false;
  			
  			
  		}
		}
		
  	  	mysom.currentObject.prev_many = function(element)
		{
			
  		if(element.handling == 0)
  		{
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subClassOf'] == undefined)return 0;
  		
  			return element.output['http://www.w3.org/2000/01/rdf-schema#subClassOf'].length;
  			
  			
  		}
 		else
  		{
  			if(element.output['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'] == undefined)return 0;
  		
  			return element.output['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'].length;
  			
  			
  		}
  				
		}
 	  	
 	  	mysom.currentObject.next = function(element,pos)
		{

  		if(element.handling == 0)
  		{
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subClassOf'] == undefined)return false;
  		
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subClassOf'].length > pos)
  			{
  			  	return element.input['http://www.w3.org/2000/01/rdf-schema#subClassOf'][pos].antecessor;

  			}
  			return false;
  			
  			
  		}
 		else
  		{
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'] == undefined)return false;
  		
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'].length > pos)
  			{

 					return element.input['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'][pos].antecessor;
 				
 			
  			}
  			return false;
  			
  			
  		}
  				
		}
		
 	  	mysom.currentObject.next_many = function(element)
		{

		
  		if(element.handling == 0)
  		{
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subClassOf'] == undefined)return 0;
  		
  			return element.input['http://www.w3.org/2000/01/rdf-schema#subClassOf'].length;
  			
  			
  		}
 		else
  		{
  			if(element.input['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'] == undefined)return 0;
  		
  			return element.input['http://www.w3.org/2000/01/rdf-schema#subPropertyOf'].length;
  			
  		}
  				
		}
	});	
	
	 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#type_inherit_visualsation',
	'ate:type_inherit_visualsation',
	'Offers a taxom view of the net',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option');
 	
 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
	function(som)
 	{
 	
 	var mysom = som;
 	
  	  	mysom.currentObject.prev = function(element,pos)
		{

 		
 		if(element == undefined)return false;
 
		if(element.clazz != null)
		if(element.clazz.representation != undefined)
		{
			element = element.clazz.representation;
		}

		
		if(element.superObj != undefined)return element.superObj;
		}

		
  	  	mysom.currentObject.prev_many = function(element)
		{
			
 		if(element == undefined)return 0;
 
		if(element.clazz != null)
		if(element.clazz.representation != undefined)
		{
			element = element.clazz.representation;
		}

		
		if(element.superObj != undefined)return 1;
		return 0;
  				
		}
 	  	
 	  	mysom.currentObject.next = function(element,pos)
		{


  			return false;

  				
		}
		
 	  	mysom.currentObject.next_many = function(element)
		{

		return  0;

  				
		}
	});
 
 
 
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasVisualisationOptions',
	'ate:hasOptions',
	'connects options to Visualisations',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasVisualisationOptions', 
	'http://www.w3.org/2000/01/rdf-schema#domain', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel' );
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasVisualisationOptions', 
	'http://www.w3.org/2000/01/rdf-schema#range', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualisaton_Option' );
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasInformationSource',
	'ate:hasInformationSource',
	'a link from a branch to a System_Information_Resource',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
 	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasInformationSource',
	'ate:hasInformationSource',
	'a link from a branch to a System_Information_Resource',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasInformationSource', 
	'http://www.w3.org/2000/01/rdf-schema#domain', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Branch' );
	
	de.auster_gmbh.semanticelement.semantic_web.setIDGraph(
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasInformationSource', 
	'http://www.w3.org/2000/01/rdf-schema#range', 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource' );
 	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Bag',
	undefined,
	'new Datatypes',
	'');
	
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2001/XMLSchema#simpleType',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV',
	'ate:CSV',
	'',
	'http://www.w3.org/2001/XMLSchema#simpleType');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#DirectedNetStructure',
	'ate:DirectedNetStructure',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#TreeStructure',
	'ate:TreeStructure',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ChaoticNetStructure',
	'ate:ChaoticNetStructure',
	'',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#CSV');
 	

 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.setIDGraph('http://www.auster-gmbh.de/2010/08/anttree-lib#System_Information_Resource',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#needsVisualisation',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#Visualization_panel' );
 	
 	de.auster_gmbh.semanticelement.semantic_web.setPropertyDataEntry(
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#client',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#usesDatatype',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#DirectedNetStructure',
 	'ate:usesDatatype');
 	
 	 de.auster_gmbh.semanticelement.semantic_web.setPropertyDataEntry(
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#client',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#usesDatatype',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#TreeStructure',
 	'ate:usesDatatype');
 	
  	 de.auster_gmbh.semanticelement.semantic_web.setPropertyDataEntry(
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#TreeStructure',
 	'ate:supportsDatatype');
 	
  	 de.auster_gmbh.semanticelement.semantic_web.setPropertyDataEntry(
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#ClickIt_TopTree_Panel',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#supportsDatatype',
 	'http://www.auster-gmbh.de/2010/08/anttree-lib#DirectedNetStructure',
 	'ate:supportsDatatype');
 	
 	 de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#Bag_visualsation',
	 'pic', 'container','img/sbag_gross.png', 20, 20);
	 
	 de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#taxom_visualsation',
	 'pic', 'container','img/taxom_gross.png', 20, 20);	
	 
	 de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#Attrib_visualsation',
	 'pic', 'container','img/attrib_gross.png', 20, 20);
	 
	 de.auster_gmbh.library.createIcon('http://www.auster-gmbh.de/2010/08/anttree-lib#type_inherit_visualsation',
	 'pic', 'container','img/type_inherit.png', 20, 20);
	 	
 	
 	de.auster_gmbh.semanticelement.semantic_web.rootNode(1);
 	
 	de.auster_gmbh.semanticelement.semantic_web.getNameSpaceObj('http://www.auster-gmbh.de/2010/08/anttree-lib',1);
	pedlOnt = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/2002/07/owl#Ontology' );
	about = de.auster_gmbh.semanticelement.semantic_web.getObjecttoClazz( 'http://www.w3.org/1999/02/22-rdf-syntax-ns#about' );
	about.about(pedlOnt,'http://www.auster-gmbh.de/2010/08/anttree-Theme-lib');
	de.auster_gmbh.semanticelement.semantic_web.setRef2(pedlOnt); 
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	de.auster_gmbh.semanticelement.semantic_web.setGraphObj( 'http://www.w3.org/2002/07/owl#imports' );
 	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(1,'http://www.w3.org/2000/01/rdf-schema#label','Anttree-Theme-Lib');

	/* Deaktiv */

    de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyteller',
	'ate:storyteller',
	'storyteller',
	'http://www.w3.org/2006/05/pedl-lib#Class');

	
	 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var display = null;
 	  	var views = [];
 	  	var actions = [];
 	  	var entrypoint = "";
 	  	var person = null;
 	  	var story = [];
 	  	var distributeResources = function(view)
 	  	{
 	  		var area = null;
 	  		
 	  		if('http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#isIn' in person.output)
 	  			if(person.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#isIn'].length > 0)
 	  				if(area = person.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#isIn'][0].successor)
 	  				{
 	  				
 	  				story.push( view.deliversContent(person, area) );
 	  				
 	  				}
 	  			
 	  			
 	  	}


  	
  		mysom.currentObject.onActivate = function( type , message )
  		{
  			// build up display
  			if(display.onActivate != null)
				{
					//alert("tech: onActivate");
					var eventobj = new de.auster_gmbh.library.tools.eventObject('*',mysom.currentObject,null);
					display.onActivate('*',eventobj);
					var meEl = mysom.semantic_web.getObjByRepresentationObj(entrypoint);
					if('http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#is' in meEl.output)
						if(0 in meEl.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#is'])
							if(person = meEl.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#is'][0].successor)
							{
								

								views.forEach(distributeResources);
								console.debug(story);
								story.forEach((element) => { display.addNewStoryElement(element); });
								display.refresh();

								
							}
					
				}
				else
				{
					console.error(display.getName() + ':Function "onActivate" is not available');
				}

		}
		
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			//myGraphicBag.remove();
			//myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			//alert(type + " total irre, ein BagEntryEvent!");	
			if(message.getRequester().isSubClassOf('http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplay'))
			{
				if(message.getRequester().successor)
					display = message.getRequester().successor;
			}
			
			if(message.getRequester().isSubClassOf('http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryView'))
			{
				if(message.getRequester().successor)
					views.push(message.getRequester().successor);
			}

			if(message.getRequester().isSubClassOf('http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryAction'))
			{
				if(message.getRequester().successor)
					actions.push(message.getRequester().successor);
			}
			
			if(message.getRequester().isSubClassOf('http://www.auster-gmbh.de/2010/08/anttree-lib#hasEntryForEntity'))
			{
				if(message.getRequester().successor)
					if(message.getRequester().successor.toString)
					entrypoint = message.getRequester().successor.toString();
			}

		}
		

 	}
 	);
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView',
	'ate:storyteller',
	'storyteller',
	'http://www.w3.org/2006/05/pedl-lib#Class');	

	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;



  	
  		mysom.currentObject.deliversContent = function( person, area )
  		{
  			if(this.landscape)
  				{
  					return this.landscape(area);
  				}
  			return "yes";
		}
		

	}
 	);
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryView',
	'ate:hasStoryView',
	'has story view',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

	de.auster_gmbh.semanticelement.semantic_web.definePropertyVicinity(
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyteller',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryView',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView');

	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ViewOnLandscape',
	'ate:ViewOnLandscape',
	'ViewOnLandscape',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView');	
	
	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;



  	
  		mysom.currentObject.landscape = function( area )
  		{
  			console.debug(area);
  			var textElement = null;
  			 if('http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#hasLandscapeDescription' in area.output)
 	  			if(area.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#hasLandscapeDescription'].length > 0)
 	  				if(textElement = area.output['http://www.auster-gmbh.de/ontologies/rauhnacht-odyssey#hasLandscapeDescription'][0].successor)
 	  				{
 	  				
 	  					console.debug(textElement);
  			
  					return textElement.toString();
  					}
		

  		}
	}
 	);	
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ViewOnPeople',
	'ate:ViewOnLandscape',
	'ViewOnLandscape',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyView');	
	
 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#storyAction',
	'ate:storyteller',
	'storyteller',
	'http://www.w3.org/2006/05/pedl-lib#Class');	

	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryAction',
	'ate:hasStoryView',
	'has story view',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

	de.auster_gmbh.semanticelement.semantic_web.definePropertyVicinity(
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyteller',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#hasStoryAction',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyAction');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasEntryForEntity',
	'ate:hasEntryForEntity',
	'has Entry For Entity',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#value');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplay',
	'ate:hasDisplayPipeline',
	'has Display Pipeline',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#isUsedAsDisplay',
	'ate:hasDisplayPipeline',
	'has Display Pipeline',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Display',
	'ate:hasDisplayPipeline',
	'has Display Pipeline',
	'http://www.w3.org/2006/05/pedl-lib#Class');
	

	
	 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var story_line = [];
 	  	var display = null;

  	
  		mysom.currentObject.onActivate = function( type , message )
  		{
  			// build up display
  			//displayPipeline
  			//console.debug(display.getGraphicalElement()); //.getGraphicalElement()

  			//$( "<div><h2>tolle story</h2><div>Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, Kam da mal eine Kuh, </div></div>").appendTo(display.getGraphicalElement());
  			//display.getGraphicalElement().textContent += "This just got added------------------------------------------------------------";
  			/*
  			if(displayPipeline.input['http://www.w3.org/2006/05/pedl-lib#pipe_in']);
  				if(displayPipeline.input['http://www.w3.org/2006/05/pedl-lib#pipe_in'][0])  			
  			console.debug(displayPipeline.input['http://www.w3.org/2006/05/pedl-lib#pipe_in'][0]);
*/
		}
		
  		mysom.currentObject.addNewStoryElement = function(storyElement)
  		{
  			story_line.push(storyElement);
  		}
		
  		mysom.currentObject.refresh = function()
  		{
  			story_line.forEach(function (element) 
  				{ 
  					console.log(element);
  					$( "<div>" + element + "</div>").appendTo(display.getGraphicalElement());
  				}
  				);
  		}
  		
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			//myGraphicBag.remove();
			//myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			//alert(type + " total irre, ein BagEntryEvent!");	
			//if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplayPipeline')
			//{
			//	if(message.getRequester().successor)
			//displayPipeline = message.getRequester().successor;
			//}

			if(message.getRequester().getName() == 'http://www.auster-gmbh.de/2010/08/anttree-lib#isUsedAsDisplay')
			{
				if(message.getRequester().antecessor)
					display = message.getRequester().antecessor;
			}
			


				//display.setText("ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd");
			
				


		}
		

 	}
 	);	
	

 	de.auster_gmbh.semanticelement.semantic_web.definePropertyVicinity(
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyteller',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplay',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#Display');
 	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#connectorToElementInSpace',
	'ate:connectorToElementInSpace',
	'connector To Area',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');

 	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ElementInSpace',
	'ate:ElementInSpace',
	'ElementInSpace',
	'http://www.w3.org/2006/05/pedl-lib#Class');	
	
 	de.auster_gmbh.semanticelement.semantic_web.definePropertyVicinity(
		'http://www.auster-gmbh.de/2010/08/anttree-lib#storyteller',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplay',
		'http://www.auster-gmbh.de/2010/08/anttree-lib#Display');
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#connectorToArea',
	'ate:connectorToArea',
	'connector To Area',
	'http://www.w3.org/1999/02/22-rdf-syntax-ns#Property');
	
	    de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.w3.org/2006/05/pedl-lib#Class',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Map',
	'ate:storyteller',
	'storyteller',
	'http://www.w3.org/2006/05/pedl-lib#Class');

	
	 	de.auster_gmbh.semanticelement.semantic_web.setBehavior(2,
 	function(som)
 	{
 	  	var mysom = som;
 	  	var display = null;
 	  	var views = [];
 	  	var actions = [];
 	  	var entrypoint = "";
 	  	var person = null;
 	  	var story = [];



  	
  		mysom.currentObject.onActivate = function( type , message )
  		{
/*
  			var allElements = document.getElementsByTagName("*");
  			console.debug(allElements);
  			 const parentDOM = document.getElementById("map");
  			 console.debug(parentDOM);
*/
  			 //$( "<div>boop</div>").appendTo("#map");
  			 var map = L.map('map', {crs: L.CRS.Simple});
  			 var bounds = [[0,0], [1000,1000]];
  			 var image = L.imageOverlay('img/uqm_map_full.png', bounds).addTo(map);
  			 	map.fitBounds(bounds);
  			 //var map = L.map('map').setView([51.505, -0.09], 13);
  			 /*
  			 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
*/
  			//$( "test-----------------------------------------------------------------test").appendTo(parentDOM);
		}
		
  		mysom.currentObject.onDeactivate = function( type , message )
  		{
			//myGraphicBag.remove();
			//myGraphicBag = new de.auster_gmbh.graphicelement.visualBag();
		}
		
		mysom.currentObject.getNewPropertyEvent = function(type, message)
		{
			//alert(type + " total irre, ein BagEntryEvent!");	
			if(message.getRequester().isSubClassOf('http://www.auster-gmbh.de/2010/08/anttree-lib#hasDisplay'))
			{
				if(message.getRequester().successor)
					display = message.getRequester().successor;
			}
			

		}

 	}
 	);
	
	
	de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#working-structure',
	undefined,
	'Browser-display',
	'Visualisation of the Semweb');
	de.auster_gmbh.semanticelement.semantic_web.swappointer();
	 de.auster_gmbh.semanticelement.semantic_web.createFullBagEntry(
	1,
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Theme',
	'http://www.auster-gmbh.de/2010/08/anttree-Theme-lib#Browser',
	'T-ate:Browser',
	'Visualisation of the Semweb',
	'http://www.auster-gmbh.de/2010/08/anttree-lib#Theme');
	
	de.auster_gmbh.semanticelement.semantic_web.setGraphLiteral(2, 
	'http://www.auster-gmbh.de/2010/08/anttree-lib#ThemeBoundVisualisationNode', 'http://www.auster-gmbh.de/2010/08/anttree-lib#drawIllustration' );
	




 	de.auster_gmbh.semanticelement.semantic_web.rootNode(1);


	// Selbstauskunft der Toys (2026-11-29) — am Dateiende, weil erst hier alle
	// Klassen angelegt sind (Process, Theme stehen weit unter App/Construct).
	(function declareKinds()
	{
		var sw  = de.auster_gmbh.semanticelement.semantic_web;
		var ATE = 'http://www.auster-gmbh.de/2010/08/anttree-lib#';
		var say = function(subject, property, object)
		{
			try {
				sw.setManuallyGraph(sw.getObjByRepresentationObj(ATE + subject),
					sw.getObjecttoClazz(ATE + property), sw.getObjByRepresentationObj(ATE + object));
			} catch(e) { console.warn('[i_am] ' + subject + ' ' + property + ' ' + object + ':', e.errorText || e.message || e); }
		};
		var tell = function(subject, text)
		{
			try {
				sw.setGraphLiteralObj(sw.getObjByRepresentationObj(ATE + subject), ATE + 'elements_purpose', text);
			} catch(e) { console.warn('[elements_purpose] ' + subject + ':', e.errorText || e.message || e); }
		};

		// Jede Unterklasse von ate:Toy sagt, was sie ist (STW 2026-11-29).
		say('App', 'i_am', 've_container');
		say('App', 'i_take', 've_app');
		say('App', 'i_take', 've_process');
		tell('App', 'holds and arranges other elements');

		say('Construct', 'i_am', 've_builder');
		tell('Construct', 'offers what can be placed here and takes the place of the chosen element');

		say('Editor', 'i_am', 've_editor');
		tell('Editor', 'edits the functionality behind the apps; shows the PEDL classes');

		say('Process', 'i_am', 've_process');
		// Probe fuer Quellen und Senken: ein Prozess nimmt ein SPARQL-Ergebnis und gibt eines.
		say('Process', 'i_need', 'SPARQLResult');
		say('Process', 'i_give', 'SPARQLResult');
		tell('Process', 'runs for itself or for a theme, hidden or visible');

		// Theme ist Umgebung, keine Einbettung (STW: nicht in Stein gemeisselt).
		say('Theme', 'i_am', 've_environment');
		say('Theme', 'i_take', 've_app');
		say('Theme', 'i_take', 've_process');
		tell('Theme', 'surrounding in which apps and processes live');
	})();
