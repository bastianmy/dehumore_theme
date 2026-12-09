/* Wortspiel-Kung-Fu: Daten, Logik, Oberfläche. Quelle und Tests: website/wortspiel-kung-fu */
/* Menü, Kopfzeile und Einblenden für Seiten ohne eigenes Skript. */
(function () {
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	document.documentElement.classList.add(reduce ? 'no-motion' : 'js');
	var head = document.getElementById('kopf'), burger = document.getElementById('burger');
	if (burger && head) burger.addEventListener('click', function () {
		var open = head.classList.toggle('is-open');
		burger.setAttribute('aria-expanded', open ? 'true' : 'false');
		var en = document.documentElement.lang.indexOf('en') === 0; burger.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Menü schließen') : (en ? 'Open menu' : 'Menü öffnen'));
	});
	function onScroll() { if (head) head.classList.toggle('is-scrolled', window.scrollY > 8); }
	window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
	var els = document.querySelectorAll('.dh-rise');
	if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
	var io = new IntersectionObserver(function (entries) { var k = 0; entries.forEach(function (e) { if (e.isIntersecting) { var el = e.target; if (k) { el.style.transitionDelay = Math.min(k, 4) * 60 + 'ms'; setTimeout(function () { el.style.transitionDelay = ''; }, 1000); } k++; el.classList.add('is-in'); io.unobserve(el); } }); }, { threshold: 0.15 });
	els.forEach(function (el) { io.observe(el); });
})();

/* Seite: Kopfzeile, Menü, Einblenden (wie site.js) und Hero */
(function () {
	var hero = document.getElementById('hero');
	if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });
})();

/* Wortspiel-Kung-Fu · Redaktioneller Startdatensatz (V1, Familienmodus)
   Quelle: Briefing v0.2, Abschnitt 6. Status:
   recommended  = starkes Beispiel, für Vorschläge freigegeben
   borderline   = Grenzfall mit Begründung
   experimental = ausdrücklich experimentell, noch nicht erprobt
   learning     = Lernbeispiel: wird nie als guter Vorschlag gezeigt
   Einschätzungen zur Formnähe und zu Hinweisstufen sind redaktionelle Vermutungen,
   keine gemessenen Werte. */
(function (root, factory) {
	var api = factory();
	if (typeof module === 'object' && module.exports) module.exports = api;
	else { root.WKF = root.WKF || {}; root.WKF.data = api; }
})(typeof self !== 'undefined' ? self : this, function () {
	'use strict';
	return {
		version: '0.2.0',

		/* Kategorien: Tiere zuerst (für Kinder am dankbarsten), weitere folgen. */
		categories: [
			{ id: 'tiere', label: 'Tiere', available: true },
			{ id: 'essen', label: 'Essen', available: false },
			{ id: 'berufe', label: 'Berufe', available: false },
			{ id: 'dinge', label: 'Dinge im Haus', available: false }
		],

		/* Würfel-Pool: bekannte Tiere, ohne geprüfte Vorschläge. Die Ideen kommen von euch. */
		randomPool: {
			tiere: ['Marienkäfer', 'Goldfisch', 'Tintenfisch', 'Seepferdchen', 'Regenwurm', 'Faultier', 'Erdmännchen', 'Waschbär',
				'Nilpferd', 'Krokodil', 'Pinguin', 'Giraffe', 'Hängebauchschwein', 'Wildschwein', 'Blauwal', 'Grashüpfer', 'Schnabeltier',
				'Maulwurf', 'Eichhörnchen', 'Fledermaus', 'Seehund', 'Tyrannosaurus Rex', 'Elefant', 'Flamingo', 'Eisvogel', 'Kuckuck',
				'Kaninchen', 'Hamster', 'Wellensittich', 'Zebra', 'Schmetterling', 'Feuersalamander', 'Brillenbär', 'Hammerhai',
				'Kofferfisch', 'Laubfrosch', 'Stinktier', 'Murmeltier', 'Rentier', 'Seestern']
		},
		/* Hinweise aufs Original für die Würfeltiere (redaktionell, kurz, familientauglich) */
		poolClues: {
			'Marienkäfer': { article: 'der', clues: ['ist rot mit schwarzen Punkten', 'krabbelt über Blätter', 'frisst Blattläuse'] },
			'Goldfisch': { article: 'der', clues: ['ist orange', 'schwimmt im Glas', 'macht den Mund auf und zu'] },
			'Tintenfisch': { article: 'der', clues: ['hat acht Arme', 'lebt im Meer', 'spritzt Tinte'] },
			'Seepferdchen': { article: 'das', clues: ['lebt im Meer', 'hat einen Kopf wie ein Pferd', 'hält sich mit dem Schwanz fest'] },
			'Regenwurm': { article: 'der', clues: ['ist lang und rosa', 'wohnt in der Erde', 'kommt raus, wenn es regnet'] },
			'Faultier': { article: 'das', clues: ['hängt kopfüber im Baum', 'bewegt sich ganz langsam', 'schläft fast den ganzen Tag'] },
			'Erdmännchen': { article: 'das', clues: ['steht auf zwei Beinen Wache', 'gräbt Gänge im Sand', 'lebt in einer großen Familie'] },
			'Waschbär': { article: 'der', clues: ['hat eine schwarze Maske im Gesicht', 'hat einen geringelten Schwanz', 'durchwühlt nachts Mülltonnen'] },
			'Nilpferd': { article: 'das', clues: ['ist groß und schwer', 'liegt gern im Wasser', 'hat ein riesiges Maul'] },
			'Krokodil': { article: 'das', clues: ['ist grün', 'hat viele spitze Zähne', 'lauert im Fluss'] },
			'Pinguin': { article: 'der', clues: ['ist schwarz und weiß', 'watschelt übers Eis', 'kann nicht fliegen, aber schwimmen'] },
			'Giraffe': { article: 'die', clues: ['hat einen sehr langen Hals', 'hat braune Flecken', 'frisst Blätter ganz oben vom Baum'] },
			'Hängebauchschwein': { article: 'das', clues: ['hat einen dicken Bauch', 'grunzt', 'wühlt mit der Nase in der Erde'] },
			'Wildschwein': { article: 'das', clues: ['lebt im Wald', 'grunzt', 'wühlt mit dem Rüssel im Boden'] },
			'Blauwal': { article: 'der', clues: ['ist das größte Tier der Welt', 'lebt im Meer', 'bläst eine Fontäne in die Luft'] },
			'Grashüpfer': { article: 'der', clues: ['ist grün', 'springt sehr weit', 'zirpt auf der Wiese'] },
			'Schnabeltier': { article: 'das', clues: ['hat einen Schnabel wie eine Ente', 'legt Eier', 'lebt in Australien'] },
			'Maulwurf': { article: 'der', clues: ['wohnt unter der Erde', 'sieht ganz schlecht', 'macht Hügel auf der Wiese'] },
			'Eichhörnchen': { article: 'das', clues: ['hat einen buschigen Schwanz', 'klettert auf Bäume', 'versteckt Nüsse'] },
			'Fledermaus': { article: 'die', clues: ['fliegt nachts', 'schläft kopfüber', 'findet den Weg mit den Ohren'] },
			'Seehund': { article: 'der', clues: ['hat Flossen und Schnurrhaare', 'liegt am Strand in der Sonne', 'schwimmt gut'] },
			'Tyrannosaurus Rex': { article: 'der', clues: ['ist riesig und lebte vor langer Zeit', 'hat winzige Arme', 'hat große Zähne'] },
			'Elefant': { article: 'der', clues: ['ist grau und groß', 'hat einen langen Rüssel', 'hat große Ohren'] },
			'Flamingo': { article: 'der', clues: ['ist rosa', 'steht auf einem Bein', 'hat lange dünne Beine'] },
			'Eisvogel': { article: 'der', clues: ['ist blau und orange', 'sitzt am Bach', 'taucht nach Fischen'] },
			'Kuckuck': { article: 'der', clues: ['ruft seinen eigenen Namen', 'legt Eier in fremde Nester', 'wohnt in manchen Uhren'] },
			'Kaninchen': { article: 'das', clues: ['hat lange Ohren', 'mümmelt Karotten', 'hoppelt'] },
			'Hamster': { article: 'der', clues: ['ist klein und flauschig', 'stopft sich die Backen voll', 'rennt im Laufrad'] },
			'Wellensittich': { article: 'der', clues: ['hat bunte Federn', 'wohnt im Vogelkäfig', 'zwitschert'] },
			'Zebra': { article: 'das', clues: ['hat schwarze und weiße Streifen', 'sieht aus wie ein Pferd', 'lebt in Afrika'] },
			'Schmetterling': { article: 'der', clues: ['hat bunte Flügel', 'war früher eine Raupe', 'fliegt von Blüte zu Blüte'] },
			'Feuersalamander': { article: 'der', clues: ['ist schwarz mit gelben Flecken', 'lebt im feuchten Wald', 'kommt nach dem Regen raus'] },
			'Brillenbär': { article: 'der', clues: ['hat helle Ringe um die Augen', 'lebt in Südamerika', 'klettert auf Bäume'] },
			'Hammerhai': { article: 'der', clues: ['lebt im Meer', 'hat einen Kopf wie ein Hammer', 'hat eine Rückenflosse'] },
			'Kofferfisch': { article: 'der', clues: ['ist eckig wie eine Kiste', 'schwimmt am Korallenriff', 'hat kleine Flossen'] },
			'Laubfrosch': { article: 'der', clues: ['ist grün', 'klettert auf Blätter', 'quakt'] },
			'Stinktier': { article: 'das', clues: ['ist schwarz mit weißem Streifen', 'hat einen buschigen Schwanz', 'stinkt fürchterlich, wenn es Angst hat'] },
			'Murmeltier': { article: 'das', clues: ['wohnt in den Bergen', 'pfeift laut', 'schläft den ganzen Winter'] },
			'Rentier': { article: 'das', clues: ['hat ein großes Geweih', 'lebt im hohen Norden', 'zieht den Schlitten vom Weihnachtsmann'] },
			'Seestern': { article: 'der', clues: ['hat fünf Arme', 'liegt auf dem Meeresboden', 'hat die Form eines Sterns'] }
		},

		spices: [
			{ id: 'absurdity', label: 'Absurd', question: 'Was würde dieses Tier niemals tun?' },
			{ id: 'anthropomorphism', label: 'Wie ein Mensch', question: 'Welche menschliche Tätigkeit oder Macke könnte es haben?' },
			{ id: 'exaggeration', label: 'Übertrieben', question: 'Wie lässt sich die Eigenschaft ins Extreme steigern?' },
			{ id: 'cheeky', label: 'Frech, aber harmlos', question: 'Was wäre ein bisschen peinlich oder unhöflich, aber niemandem schlimm? Pupsen, Popeln, Schmatzen …' },
			{ id: 'contrast', label: 'Rollentausch', question: 'Was passt so gar nicht zu seiner üblichen Rolle?' },
			{ id: 'culture', label: 'Kennt man von woanders', question: 'Welche Tradition, welcher Ort oder welches bekannte Bild passt überraschend dazu?' },
			{ id: 'recognition', label: 'Kennen wir alle', question: 'Welches alltägliche Ärgernis kennen wir selbst?' }
		],

		animals: [
			{
				id: 'vogelspinne', original: 'Vogelspinne', article: 'die', segments: ['Vogel', 'spinne'],
				originalClues: ['hat acht Beine', 'ist groß und haarig', 'krabbelt durchs Terrarium'],
				candidates: [
					{
						word: 'Jodelspinne', replacement: 'Jodel', operation: 'substitution', status: 'recommended',
						reason: 'Aus Vogel wird Jodel: zwei Konsonanten getauscht, Vokal, Silben und Endung bleiben. Dazu ein starkes Bild.',
						scene: 'Eine Spinne sitzt auf dem Gipfel und jodelt so laut, dass sich alle die Ohren zuhalten.',
						spiceIds: ['absurdity', 'anthropomorphism', 'culture', 'cheeky', 'recognition'],
						hiddenClues: ['lebt in den Bergen', 'singt so laut, dass sich alle die Ohren zuhalten'],
						riddle: 'Was hat acht Beine, lebt in den Bergen und singt so laut, dass sich alle die Ohren zuhalten?',
						riddleVariant: 'Welche große, haarige Spinne lebt in den Bergen und singt so laut, dass sich alle die Ohren zuhalten?',
						ladder: [
							{ clue: 'macht Geräusche', note: 'Sehr vage. Kaum jemand kommt aufs Jodeln.' },
							{ clue: 'singt gerne', note: 'Öffnet die Richtung, lässt aber viel offen.' },
							{ clue: 'lebt in den Bergen und singt', note: 'Berge plus Singen: lösbar, ohne es zu verraten.' },
							{ clue: 'singt traditionelle Alpenlieder', note: 'Schon sehr deutlich.' },
							{ clue: 'jodelt gerne', note: 'Verrät die Pointe. Das Rätsel ist gelöst, bevor es anfängt.' }
						],
						sceneVariants: [
							{ spice: 'absurdity', text: 'Die Spinne steht mit Lederhose auf dem Gipfel und jodelt ins Tal.' },
							{ spice: 'exaggeration', text: 'Sie jodelt so laut, dass die Bergwacht eine Lawinenwarnung ausgibt.' },
							{ spice: 'cheeky', text: 'Die Nachbarn beschweren sich jeden Abend wegen Ruhestörung.' },
							{ spice: 'contrast', text: 'Sie jodelt ausgerechnet, während sie sich an eine Fliege anschleicht.' },
							{ spice: 'recognition', text: 'Sie hat genau ein Lied und singt es in Dauerschleife.' }
						],
						audience: 'family'
					},
					{
						word: 'Nudelspinne', replacement: 'Nudel', operation: 'substitution', status: 'learning',
						reason: 'Anfang und erster Vokal ändern sich (o → u). Die Vogelspinne ist schwerer herauszuhören. Mit einem starken Bild und klaren Hinweisen kann es trotzdem klappen.',
						audience: 'family'
					},
					{
						word: 'Adelsspinne', replacement: 'Adels', operation: 'substitution', status: 'learning',
						reason: 'Anfang, Vokal und Fuge verändert: als Vorschlag zu weit vom Original.',
						audience: 'family'
					},
					{
						word: 'Mogelspinne', replacement: 'Mogel', operation: 'substitution', status: 'experimental',
						reason: 'Nur der Anfang ändert sich (V → M), der Rest reimt sich. Mogeln ist frech und sehr menschlich, das bringt eine extra Portion Würze.',
						scene: 'Eine Spinne, die bei allen Gesellschaftsspielen mogelt und unter jedem ihrer acht Beine eine Karte versteckt.',
						spiceIds: ['anthropomorphism', 'cheeky', 'exaggeration'],
						hiddenClues: ['gewinnt jedes Kartenspiel, weil sie unter jedem Bein eine Karte versteckt'],
						riddle: 'Was hat acht Beine, ist groß und haarig und gewinnt jedes Kartenspiel, weil sie unter jedem Bein eine Karte versteckt?',
						audience: 'family'
					},
					{
						word: 'Hobelspinne', replacement: 'Hobel', operation: 'substitution', status: 'experimental',
						reason: 'Zwei Laute getauscht wie bei Vogel → Jodel. Eine Spinne, die Tischlerarbeiten macht: schon ein schönes, absurdes Bild.',
						scene: 'Eine Spinne, die in ihrer Werkstatt Tischlerarbeiten macht und aus einem Ast ein winziges Regal hobelt.',
						spiceIds: ['anthropomorphism', 'absurdity'],
						hiddenClues: ['baut in ihrer Werkstatt Möbel aus Holz'],
						riddle: 'Was hat acht Beine, ist groß und haarig und baut in ihrer Werkstatt Möbel aus Holz?',
						audience: 'family'
					},
					{
						word: 'Kugelspinne', replacement: 'Kugel', operation: 'substitution', status: 'learning',
						reason: 'Klingt nah, aber Kugelspinnen gibt es wirklich. Weil das Wort schon existiert, entsteht kaum ein neues Bild.',
						audience: 'family'
					}
				]
			},
			{
				id: 'saebelzahntiger', original: 'Säbelzahntiger', article: 'der', segments: ['Säbel', 'zahntiger'],
				originalClues: ['hat lange, spitze Zähne', 'ist ausgestorben', 'war eine große Raubkatze'],
				candidates: [
					{
						word: 'Segelzahntiger', replacement: 'Segel', operation: 'substitution', status: 'recommended',
						reason: 'Aus Säbel wird Segel: ein Laut getauscht, der Vokal klingt fast gleich. Das Original bleibt gut erkennbar.',
						scene: 'Ein ausgestorbener Säbelzahntiger, der nichts lieber tut als segeln.',
						spiceIds: ['absurdity', 'anthropomorphism', 'contrast'],
						hiddenClues: ['liebt Boote'],
						riddle: 'Was hat lange, spitze Zähne, ist ausgestorben und liebt Boote?',
						ladder: [
							{ clue: 'hat ein Hobby', note: 'Sehr vage.' },
							{ clue: 'mag Wasser', note: 'Richtung Wasser, aber noch weit offen.' },
							{ clue: 'liebt Boote', note: 'Lösbar, ohne das Wort zu nennen.' },
							{ clue: 'fährt gerne mit dem Wind übers Meer', note: 'Schon sehr deutlich.' },
							{ clue: 'geht gerne segeln', note: 'Verrät die Pointe.' }
						],
						sceneVariants: [
							{ spice: 'contrast', text: 'Ein gefürchtetes Raubtier, das am liebsten gemütlich über den See schippert.' },
							{ spice: 'exaggeration', text: 'Er hat seine Zähne so lang wachsen lassen, dass er sie als Mast benutzt.' },
							{ spice: 'anthropomorphism', text: 'Er trägt eine Kapitänsmütze und grüßt jedes Boot.' }
						],
						audience: 'family'
					},
				]
			},
			{
				id: 'nashorn', original: 'Nashorn', article: 'das', segments: ['Nas', 'horn'],
				originalClues: ['ist grau und sehr schwer', 'hat ein Horn auf der Nase'],
				candidates: [
					{
						word: 'Spaßhorn', replacement: 'Spaß', operation: 'substitution', status: 'recommended',
						reason: 'Nur der Anfang ändert sich (N → Schp). Der lange Vokal bleibt, es reimt sich aufs Original, und das neue Bild ist sofort da.',
						scene: 'Ein Nashorn, das über seine eigenen Witze so lacht, dass die Savanne wackelt.',
						spiceIds: ['anthropomorphism', 'exaggeration', 'recognition'],
						hiddenClues: ['erzählt den ganzen Tag Witze'],
						riddle: 'Was ist grau, hat ein Horn auf der Nase und erzählt den ganzen Tag Witze?',
						ladder: [
							{ clue: 'ist gut drauf', note: 'Sehr vage.' },
							{ clue: 'lacht gerne', note: 'Richtung stimmt, lässt aber viel offen.' },
							{ clue: 'erzählt den ganzen Tag Witze', note: 'Lösbar, ohne das Wort zu nennen.' },
							{ clue: 'ist der Klassenclown im Zoo', note: 'Deutlich.' },
							{ clue: 'hat immer Spaß', note: 'Verrät die Pointe.' }
						],
						sceneVariants: [
							{ spice: 'exaggeration', text: 'Es lacht so laut über seine eigenen Witze, dass die ganze Savanne wackelt.' },
							{ spice: 'cheeky', text: 'Es legt Furzkissen auf die Steine am Wasserloch.' },
							{ spice: 'recognition', text: 'Es erzählt jeden Witz dreimal und lacht jedes Mal selbst am lautesten.' }
						],
						audience: 'family'
					}
				]
			},
			{
				id: 'eisbaer', original: 'Eisbär', article: 'der', segments: ['Eis', 'bär'],
				originalClues: ['ist weiß', 'lebt in der Arktis', 'kann gut schwimmen'],
				candidates: [
					{
						word: 'Fleißbär', replacement: 'Fleiß', operation: 'substitution', status: 'experimental',
						reason: 'Zwei Laute kommen vorne dazu. Nähe und Szene sind noch nicht erprobt.',
						scene: 'Ein Bär, der freiwillig sein Zimmer aufräumt und als Erster mit den Hausaufgaben fertig ist.',
						spiceIds: ['contrast', 'anthropomorphism'],
						hiddenClues: ['räumt jeden Tag freiwillig sein Zimmer auf'],
						riddle: 'Was ist weiß, lebt in der Arktis und räumt jeden Tag freiwillig sein Zimmer auf?',
						audience: 'family'
					},
					{
						word: 'Reisbär', replacement: 'Reis', operation: 'addition', status: 'experimental',
						reason: 'Sehr nah am Original, ein Laut dazu. Die Szene ist noch nicht scharf: Reis essen oder verreisen?',
						scene: 'Ein Bär, der zu jeder Mahlzeit nur Reis will. Oder einer, der dauernd verreist?',
						spiceIds: ['exaggeration', 'recognition'],
						hiddenClues: ['isst jeden Tag mit Stäbchen'],
						riddle: 'Was ist weiß, lebt in der Arktis und isst jeden Tag mit Stäbchen?',
						audience: 'family'
					}
				]
			},
			{
				id: 'stachelschwein', original: 'Stachelschwein', article: 'das', segments: ['Stachel', 'schwein'],
				originalClues: ['hat lauter spitze Stacheln', 'ist ein Nagetier'],
				candidates: [
					{
						word: 'Streichelschwein', replacement: 'Streichel', operation: 'substitution', status: 'borderline',
						reason: 'Grenzfall: ein Laut mehr und ein anderer Vokal, der Rhythmus bleibt. Dafür ein schöner Widerspruch: Kuscheln trotz Stacheln.',
						scene: 'Ein Tier voller Stacheln, das ständig gekrault werden will.',
						spiceIds: ['contrast', 'recognition'],
						hiddenClues: ['will trotzdem ständig gekrault werden'],
						riddle: 'Was hat lauter spitze Stacheln und will trotzdem ständig gekrault werden?',
						sceneVariants: [
							{ spice: 'contrast', text: 'Es legt sich jedem auf den Schoß und wundert sich, warum alle schreien.' },
							{ spice: 'recognition', text: 'Es stupst dich an, sobald du aufhörst, es zu kraulen.' }
						],
						audience: 'family'
					}
				]
			},
			{
				id: 'chamaeleon', original: 'Chamäleon', article: 'das', segments: ['Chamäleon'],
				originalClues: ['wechselt die Farbe', 'hat eine superlange Zunge'],
				candidates: [
					{
						word: 'Gähnmeleon', replacement: 'Gähn', operation: 'substitution', status: 'experimental',
						reason: 'Experimentell: Der Anfang ist stark verändert, die Aussprache von Chamäleon ist zudem regional verschieden.',
						scene: 'Ein Chamäleon, das schon beim Frühstück wieder müde ist.',
						spiceIds: ['exaggeration', 'recognition'],
						hiddenClues: ['ist schon beim Frühstück wieder müde'],
						riddle: 'Was wechselt die Farbe, hat eine superlange Zunge und ist schon beim Frühstück wieder müde?',
						audience: 'family'
					}
				]
			},
			{
				id: 'schildkroete', original: 'Schildkröte', article: 'die', segments: ['Schild', 'kröte'],
				originalClues: ['trägt sein Haus auf dem Rücken', 'ist sehr langsam'],
				candidates: [
					{
						word: 'Schilderkröte', replacement: 'Schilder', operation: 'addition', status: 'experimental',
						reason: 'Experimentell: eine Silbe mehr. Szene und Formnähe sind noch nicht erprobt.',
						scene: 'Eine Kröte, die bei jeder Gelegenheit ein Plakat hochhält.',
						spiceIds: ['anthropomorphism', 'absurdity'],
						hiddenClues: ['hält bei jeder Demo ein Plakat hoch'],
						riddle: 'Was trägt sein Haus auf dem Rücken, ist sehr langsam und hält bei jeder Demo ein Plakat hoch?',
						audience: 'family'
					}
				]
			}
		]
	};
});

/* Wortspiel-Kung-Fu · Trainingslogik (V1)
   Reine Funktionen, unabhängig vom DOM und vom WordPress-Theme.
   Läuft im Browser (window.WKF.engine) und in Node (module.exports).

   Wichtig: Die Formnähe ist eine grobe Faustregel über eine vereinfachte
   Schreib-Aussprache, keine phonologische Messung. Komik wird nicht bewertet. */
(function (root, factory) {
	var api = factory();
	if (typeof module === 'object' && module.exports) module.exports = api;
	else { root.WKF = root.WKF || {}; root.WKF.engine = api; }
})(typeof self !== 'undefined' ? self : this, function () {
	'use strict';

	/* ---------- Sprache: 'de' (Standard) oder 'en' (britisches Englisch) ---------- */
	var LANG = 'de';
	function en() { return LANG === 'en'; }

	/* ---------- Modi: eine Engine, verschiedene Konfigurationen ---------- */
	var MODES = {
		family: { label: 'Familie', audiences: ['family'], available: true },
		school: { label: 'Schule', audiences: ['family', 'school'], available: false },
		teens: { label: 'Jugendliche & Erwachsene', audiences: ['family', 'school', 'teens'], available: false }
	};
	var MODE_LABEL_EN = { family: 'Family', school: 'School', teens: 'Teens & adults' };

	/* ---------- Vereinfachte Aussprache ----------
	   Aus der Schreibung wird eine Lautfolge mit einem Zeichen pro Laut:
	   S = sch, X = ch, N = ng, A = ei/ai, O = eu/äu, U = au, E = ä, Z = z/tz.
	   Das ist eine grobe Graphem-Phonem-Regel, kein Aussprachelexikon. */
	/* Englisch: grobe Schreib-Aussprache, ohne Vokallänge.
	   S = sh, C = ch/tch, J = j/dge, T = th, N = ng, w = w, A = igh/ie/i_e (ai), U = ou/ow (au), O = oi/oy. */
	function lautformEn(wort) {
		var s = String(wort || '').toLowerCase().replace(/[^a-z]/g, '');
		s = s.replace(/tion/g, 'Sn').replace(/sion/g, 'Jn');
		s = s.replace(/tch/g, 'C').replace(/sh/g, 'S').replace(/ch/g, 'C').replace(/th/g, 'T').replace(/ph/g, 'f').replace(/wh/g, 'w');
		s = s.replace(/dge/g, 'J').replace(/ck/g, 'k').replace(/qu/g, 'kw').replace(/ng/g, 'N').replace(/x/g, 'ks');
		s = s.replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/g(?=[ei])/g, 'g').replace(/j/g, 'J');
		s = s.replace(/igh/g, 'A').replace(/ie$/g, 'A').replace(/([^aeiou])i([^aeiouAOU])e$/, '$1A$2').replace(/([^aeiou])y$/, '$1i');
		s = s.replace(/ee|ea/g, 'i').replace(/oo/g, 'u').replace(/oa/g, 'o').replace(/ai|ay/g, 'e').replace(/ou|ow/g, 'U').replace(/oi|oy/g, 'O');
		s = s.replace(/y(?=[^aeiou]|$)/g, 'i').replace(/y/g, 'j');
		s = s.replace(/([aeiouAOU])r(?![aeiouAOU])/g, '$1').replace(/([^aeiouAOU])e$/, '$1');   // britisch: r nach Vokal stumm, stummes e
		s = s.replace(/(.)\1+/g, '$1');
		return s;
	}
	function lautform(wort) {
		if (en()) return lautformEn(wort);
		var s = String(wort || '').toLowerCase().normalize('NFC').replace(/[^a-zäöüß]/g, '');
		// Vokallänge (vereinfacht): Einzelvokal vor Doppelkonsonant, ck, tz, sch, x oder zwei Konsonanten ist kurz
		// (Nasch, Spinne, Horn). Vor einem einzelnen Konsonanten, ß oder Dehnungs-h bleibt er lang (Nas-horn, Spaß, Vogel).
		s = s.replace(/(^|[^aeiouäöü])([aeiouäöü])(?=sch|ck|tz|x|([bdfgklmnprstvwz])\3|[bdfgklmnprstvwz][bdfgklmnprstvwz])/g, function (m, vor, v) { return vor + v + '·'; });
		s = s.replace(/^ch(?=[aou])/, 'k');   // Chamäleon, Chor
		s = s.replace(/sch/g, 'S').replace(/^s(?=[pt])/, 'S');
		s = s.replace(/ch/g, 'X').replace(/ck/g, 'k').replace(/ph/g, 'f').replace(/qu/g, 'kv').replace(/ng/g, 'N');
		s = s.replace(/tz/g, 'Z').replace(/z/g, 'Z').replace(/x/g, 'ks').replace(/c/g, 'k').replace(/y/g, 'ü');
		s = s.replace(/[ea]i/g, 'A').replace(/(eu|äu)/g, 'O').replace(/au/g, 'U').replace(/ie/g, 'i');
		s = s.replace(/ß/g, 's').replace(/v/g, 'f').replace(/w/g, 'v');
		s = s.replace(/([aeiouäöüAOUE])h/g, '$1');      // Dehnungs-h
		s = s.replace(/ä/g, 'E');
		s = s.replace(/(.)\1+/g, '$1');                   // Doppelbuchstaben, aa/ee/oo
		s = s.replace(/([aeiouüöE])·/g, function (m, v) { return KURZ[v]; }).replace(/·/g, '');
		return s;
	}

	/* Lautmerkmale.
	   Konsonanten: [Ort 0 Lippen … 6 Rachen, Art (0 Plosiv, 1 Frikativ, 2 Nasal, 3 lateral, 4 Approximant/r, 5 Affrikate), stimmhaft]
	   Vokale: [Höhe 0 tief … 3 hoch, Zungenlage 0 vorn … 2 hinten, gerundet] */
	var KONS = {
		p: [0, 0, 0], b: [0, 0, 1], m: [0, 2, 1], f: [1, 1, 0], v: [1, 1, 1],
		t: [2, 0, 0], d: [2, 0, 1], s: [2, 1, 0], Z: [2, 5, 0], n: [2, 2, 1], l: [2, 3, 1],
		S: [3, 1, 0], j: [4, 4, 1], X: [5, 1, 0], k: [5, 0, 0], g: [5, 0, 1], N: [5, 2, 1],
		r: [6, 4, 1], h: [6, 1, 0],
		T: [2, 1, 0], C: [3, 5, 0], J: [3, 5, 1], w: [0, 4, 1]
	};
	var VOK = {
		i: [3, 0, 0], 'ü': [3, 0, 1], u: [3, 2, 1], e: [2, 0, 0], 'ö': [2, 0, 1], o: [2, 2, 1],
		E: [1.5, 0, 0], a: [0, 1, 0], A: [0.5, 0.7, 0], O: [1, 1.3, 1], U: [0.5, 1.5, 1]
	};
	// Kurze Vokale als eigene Zeichen, gleiche Merkmale wie die langen.
	var KURZ = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù', 'ü': 'ǜ', 'ö': 'ő', E: 'È' }, LANG = {};
	Object.keys(KURZ).forEach(function (v) { VOK[KURZ[v]] = VOK[v]; LANG[KURZ[v]] = v; });
	function grundVokal(c) { return LANG[c] || c; }
	function istKurz(c) { return !!LANG[c]; }
	function istVokal(c) { return Object.prototype.hasOwnProperty.call(VOK, c); }
	function tauschKosten(a, b) {
		if (a === b) return 0;
		var va = istVokal(a), vb = istVokal(b);
		if (va && vb) {
			var laenge = istKurz(a) !== istKurz(b) ? 0.3 : 0;   // Nas → Nasch: gleicher Vokal, aber kurz statt lang
			var ga = grundVokal(a), gb = grundVokal(b);
			if (ga === gb) return laenge;
			if ((ga === 'e' && gb === 'E') || (ga === 'E' && gb === 'e')) return 0.15 + laenge;   // Säbel/Segel
			var x = VOK[a], y = VOK[b];
			return Math.min(1, 0.5 + laenge / 3 + 0.12 * Math.abs(x[0] - y[0]) + 0.12 * Math.abs(x[1] - y[1]) + 0.12 * Math.abs(x[2] - y[2]));
		}
		if (va || vb) return 1.4;
		var k = KONS[a], l = KONS[b];
		if (!k || !l) return 1;
		var c = Math.min(0.4, 0.12 * Math.abs(k[0] - l[0])) + (k[1] !== l[1] ? 0.4 : 0) + (k[2] !== l[2] ? 0.15 : 0);
		return Math.max(0.12, Math.min(1, c));
	}
	function ersterVokal(s) {
		for (var i = 0; i < s.length; i++) if (istVokal(s[i])) return i;
		return s.length;
	}
	function silben(s) {
		var n = 0;
		for (var i = 0; i < s.length; i++) if (istVokal(s[i])) n++;
		return n;
	}
	/* Gewichteter Abstand zweier Lautfolgen.
	   Laute im Anlaut vor dem ersten Vokal kosten weniger (Eis → Reis, Rex → Hex),
	   ein anderer Vokal in der ersten Silbe kostet mehr (Vogel → Nudel). */
	function abstand(a, b) {
		var m = a.length, n = b.length, d = [], i, j;
		var va = ersterVokal(a), vb = ersterVokal(b);
		function indel(c, pos, erster) {
			if (istVokal(c)) return 1.2;
			return pos < erster ? 0.6 : 0.8;
		}
		for (i = 0; i <= m; i++) d[i] = [i === 0 ? 0 : d[i - 1][0] + indel(a[i - 1], i - 1, va)];
		for (j = 1; j <= n; j++) d[0][j] = d[0][j - 1] + indel(b[j - 1], j - 1, vb);
		for (i = 1; i <= m; i++) {
			for (j = 1; j <= n; j++) {
				var t = tauschKosten(a[i - 1], b[j - 1]);
				if (t && i - 1 === va && istVokal(a[i - 1]) && istVokal(b[j - 1])) t *= 1.5;
				d[i][j] = Math.min(d[i - 1][j] + indel(a[i - 1], i - 1, va), d[i][j - 1] + indel(b[j - 1], j - 1, vb), d[i - 1][j - 1] + t);
			}
		}
		return d[m][n];
	}
	function lautschritte(a, b) { // ungewichtete Zahl veränderter Laute
		var m = a.length, n = b.length, d = [], i, j;
		for (i = 0; i <= m; i++) d[i] = [i];
		for (j = 1; j <= n; j++) d[0][j] = j;
		for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
		return d[m][n];
	}

	/* Welcher Teil hat sich verändert? Gemeinsamer Anfang und Schluss bleiben stehen. */
	function diffParts(original, neu) {
		var a = String(original || ''), b = String(neu || '');
		var al = a.toLowerCase(), bl = b.toLowerCase();
		var p = 0;
		while (p < al.length && p < bl.length && al[p] === bl[p]) p++;
		var s = 0;
		while (s < al.length - p && s < bl.length - p && al[al.length - 1 - s] === bl[bl.length - 1 - s]) s++;
		return {
			prefix: b.slice(0, p),
			removed: a.slice(p, a.length - s),
			added: b.slice(p, b.length - s),
			suffix: b.slice(b.length - s)
		};
	}

	function operation(parts) {
		if (!parts.removed && parts.added) return 'addition';
		if (parts.removed && !parts.added) return 'deletion';
		if (parts.removed && parts.added) return 'substitution';
		return 'none';
	}

	/* assessForm: wie nah klingt die Wortschöpfung am Original?
	   Grundlage: vereinfachte Lautfolge, Lautmerkmale, Silbenzahl, erster Vokal, Reim.
	   level: same | veryClose | close | changed | far | empty
	   Eine Einschätzung zum Nachdenken, keine Messung und kein Urteil über Komik. */
	function assessForm(original, neu) {
		var o = String(original || '').trim(), n = String(neu || '').trim();
		if (!n) return { level: 'empty', cost: null, parts: null, operation: 'none', criteria: [] };
		var parts = diffParts(o, n);
		var lo = lautform(o), ln = lautform(n);
		if (lo === ln || o.toLowerCase() === n.toLowerCase()) {
			return { level: 'same', cost: 0, parts: parts, operation: 'none', criteria: [] };
		}
		var kosten = abstand(lo, ln);
		var vo = ersterVokal(lo), vn = ersterVokal(ln);
		var reim = vo < lo.length && lo.slice(vo) === ln.slice(vn);
		// Nur der Anlaut eines Wortteils getauscht (Rex → Hex): reimt sich ebenfalls.
		var VOKAL_RE = /[aeiouäöüy]/i;
		if (!reim && !VOKAL_RE.test(parts.removed) && !VOKAL_RE.test(parts.added) && VOKAL_RE.test(parts.suffix.charAt(0)) &&
			(parts.prefix === '' || / $/.test(parts.prefix))) reim = true;
		var gleicheSilben = silben(lo) === silben(ln);
		var vokalBleibt = vo < lo.length && vn < ln.length && tauschKosten(lo[vo], ln[vn]) <= 0.15;
		var laengeAnders = vo < lo.length && vn < ln.length && grundVokal(lo[vo]) === grundVokal(ln[vn]) && istKurz(lo[vo]) !== istKurz(ln[vn]);
		var schritte = lautschritte(lo, ln);
		var rest = (parts.prefix.length + parts.suffix.length) / Math.max(o.length, 1);
		var level;
		if (kosten <= 1.0 || (reim && gleicheSilben && kosten <= 2.5)) level = 'veryClose';
		else if (kosten <= 2.0 || (vokalBleibt && gleicheSilben && kosten <= 3)) level = 'close';
		else if (kosten <= 3.5) level = 'changed';
		else level = 'far';
		// Anderer erster Vokal plus mehrere weitere Laute: deutlich verändert (Vogel → Nudel).
		if (!vokalBleibt && schritte >= 3 && (level === 'veryClose' || level === 'close')) level = 'changed';
		// Ein langer unveränderter Rest darf einen großen Umbau nicht kaschieren.
		var lokal = kosten / Math.max(lautform(parts.removed).length, lautform(parts.added).length, 2);
		if ((level === 'veryClose' || level === 'close') && lokal > 1.2 && kosten > 2) level = 'changed';
		// Der betonte erste Vokal wird kurz statt lang (oder umgekehrt): das hört man deutlich.
		if (laengeAnders && level === 'veryClose') level = 'close';
		var notes = [];
		if (laengeAnders && !en()) notes.push(istKurz(ln[vn]) ? 'Der erste Vokal wird kurz statt lang. Das hört man deutlich.' : 'Der erste Vokal wird lang statt kurz. Das hört man deutlich.');
		var criteria = [], CT = en() ? ['Rhymes with the original', 'Same number of syllables', 'First vowel stays', 'Most of it stays the same'] : ['Reimt sich aufs Original', 'Gleich viele Silben', 'Erster Vokal bleibt', 'Großer Teil bleibt gleich'];
		if (reim) criteria.push(CT[0]);
		if (gleicheSilben) criteria.push(CT[1]);
		if (vokalBleibt && !reim) criteria.push(CT[2]);
		if (rest >= 0.4) criteria.push(CT[3]);
		return {
			level: level,
			cost: Math.round(kosten * 100) / 100,
			soundsChanged: schritte,
			rhyme: reim,
			sameSyllables: gleicheSilben,
			firstVowelKept: vokalBleibt,
			criteria: criteria,
			notes: notes,
			parts: parts,
			operation: operation(parts)
		};
	}

	var FORM_TEXT_EN = {
		same: { label: 'Still the original', text: 'Change one sound or one part of the word.' },
		veryClose: { label: 'Very close', text: 'You can clearly hear the original.' },
		close: { label: 'Close', text: 'The original still comes through clearly.' },
		changed: { label: 'Clearly changed', text: 'You decide whether you can still hear the original. With clear clues it can still work well.' },
		far: { label: 'Far away', text: 'The original will be hard to guess. With very clear clues it might still work.' },
		empty: { label: '', text: '' }
	};
	var FORM_TEXT = {
		same: { label: 'Noch das Original', text: 'Verändert einen Laut oder einen Wortteil.' },
		veryClose: { label: 'Sehr nah dran', text: 'Das Original ist gut herauszuhören.' },
		close: { label: 'Nah dran', text: 'Das Original klingt noch deutlich durch.' },
		changed: { label: 'Deutlich verändert', text: 'Ob man das Original noch hört, entscheidet ihr. Mit klaren Hinweisen kann es trotzdem gut klappen.' },
		far: { label: 'Weit weg', text: 'Das Original wird schwer zu erraten sein. Mit sehr klaren Hinweisen geht es vielleicht trotzdem.' },
		empty: { label: '', text: '' }
	};

	/* markChanges: Buchstaben der neuen Form, die im Original nicht vorkommen (für die Hervorhebung). */
	function markChanges(original, neu) {
		var a = String(original || '').toLowerCase(), b = String(neu || ''), bl = b.toLowerCase();
		var m = a.length, n = bl.length, L = [], i, j;
		for (i = 0; i <= m; i++) { L[i] = []; for (j = 0; j <= n; j++) L[i][j] = 0; }
		for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) {
			L[i][j] = a[i] === bl[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
		}
		var out = [], keep = {};
		i = 0; j = 0;
		while (i < m && j < n) {
			if (a[i] === bl[j]) { keep[j] = true; i++; j++; }
			else if (L[i + 1][j] >= L[i][j + 1]) i++;
			else j++;
		}
		for (j = 0; j < n; j++) out.push({ ch: b[j], changed: !keep[j] });
		return out;
	}

	/* newPartOf: das veränderte Wortstück, z. B. Vogel|spinne + Jodelspinne → Jodel */
	function newPartOf(segments, neu) {
		var w = String(neu || '').trim();
		if (!segments || segments.length < 2) return diffParts(segments ? segments.join('') : '', w).added || w;
		var first = segments[0], rest = segments.slice(1).join('');
		var wl = w.toLowerCase();
		if (wl.slice(-rest.length) === rest.toLowerCase() && w.length > rest.length) return w.slice(0, w.length - rest.length).trim();
		if (wl.indexOf(first.toLowerCase()) === 0 && w.length > first.length) return w.slice(first.length).trim();
		return (diffParts(segments.join(''), w).added || w).trim();
	}

	/* ---------- Wort zerlegen ---------- */
	var TIERWOERTER = ['spinne', 'tiger', 'bär', 'baer', 'schwein', 'hund', 'katze', 'fisch', 'vogel', 'wurm', 'käfer',
		'maus', 'affe', 'huhn', 'pferd', 'kuh', 'horn', 'kröte', 'frosch', 'schlange', 'hai', 'wal', 'fliege', 'biene',
		'ente', 'gans', 'hase', 'fuchs', 'wolf', 'löwe', 'adler', 'eule', 'specht', 'schnecke', 'rind', 'ziege', 'schaf',
		'robbe', 'otter', 'krebs', 'qualle', 'hummel', 'falter', 'igel', 'echse', 'pinguin', 'bock', 'kater', 'floh', 'laus'];
	var TIERWOERTER_EN = ['bear', 'fish', 'lion', 'fly', 'bird', 'cat', 'dog', 'pig', 'hog', 'horse', 'worm', 'bug', 'bee', 'fox', 'wolf',
		'owl', 'frog', 'toad', 'shark', 'whale', 'snake', 'mouse', 'rat', 'pecker', 'pine', 'hopper', 'fly', 'cow', 'hen', 'duck', 'goose',
		'crab', 'seal', 'ape', 'deer', 'ant', 'wasp', 'moth', 'beetle', 'bat', 'gull', 'hound', 'pus'];
	function segment(wort) {
		var w = String(wort || '').trim().replace(/\s+/g, ' ');
		var sp = w.lastIndexOf(' ');
		if (sp > 0) return [w.slice(0, sp), w.slice(sp)];   // Tyrannosaurus Rex → Tyrannosaurus | Rex
		var l = w.toLowerCase();
		var best = '';
		(en() ? TIERWOERTER_EN : TIERWOERTER).forEach(function (t) {
			if (l.length > t.length + 1 && l.slice(-t.length) === t && t.length > best.length) best = t;
		});
		if (!best) return [w];
		var cut = w.length - best.length;
		return [w.slice(0, cut), w.slice(cut)];
	}

	/* Reim-Fährte: Ende ab dem ersten Vokal des ersten Wortteils, z. B. Vogel → -ogel */
	function rhymeTrail(teil) {
		var t = String(teil || '').toLowerCase();
		var m = t.match(/[aeiouäöüy].*$/);
		return m ? '-' + m[0] : '';
	}

	/* ---------- Kandidaten ---------- */
	function findAnimal(data, id) {
		for (var i = 0; i < data.animals.length; i++) if (data.animals[i].id === id) return data.animals[i];
		return null;
	}
	function findAnimalByWord(data, wort) {
		var w = String(wort || '').trim().toLowerCase();
		for (var i = 0; i < data.animals.length; i++) if (data.animals[i].original.toLowerCase() === w) return data.animals[i];
		return null;
	}

	/* getCandidates: nur redaktionell freigegebene Kandidaten für den Modus.
	   includeLearning: auch Lernbeispiele (schwache Kandidaten mit Begründung). */
	function getCandidates(data, animalId, modeId, includeLearning) {
		var mode = MODES[modeId] || MODES.family;
		var tier = findAnimal(data, animalId);
		if (!tier) return [];
		return tier.candidates.filter(function (c) {
			if (mode.audiences.indexOf(c.audience) === -1) return false;
			if (c.status === 'learning') return !!includeLearning;
			return c.status === 'recommended' || c.status === 'borderline' || c.status === 'experimental';
		});
	}

	/* ---------- Rätsel ---------- */
	/* Typografie: Leerzeichen, Auslassungspunkte, Satzzeichen ohne Leerzeichen davor. */
	function tidy(t) {
		return String(t || '')
			.replace(/\s+/g, ' ')
			.replace(/\.{3,}/g, '…')
			.replace(/\s+([,.;:!?…])/g, '$1')
			.replace(/,(?=[^\s\d])/g, ', ')
			.replace(/\b(und|oder|and|or)(\s+\1\b)+/gi, '$1')
			.replace(/,{2,}/g, ',')
			.trim();
	}
	/* cleanClue: macht aus einer Eingabe ein Satzstück, das hinter „Was …“ passt. */
	function cleanClue(t) {
		var s = tidy(t);
		var prev;
		do {
			prev = s;
			s = s.replace(/^[,;:\-–—…\s]+/, '')
				.replace(en() ? /^(and|or|what|who|it|he|she|they)\s+/i : /^(und|oder|was|wer|es|er|sie)\s+/i, '')
				.replace(/[\s,;:.!?…\-–—]+$/, '')
				.replace(en() ? /\s+(and|or)$/i : /\s+(und|oder)$/i, '');
		} while (s !== prev);
		// Das Satzstück steht mitten im Satz: erster Buchstabe klein (hat, ist, lebt …), Abkürzungen wie „TV“ bleiben.
		if (s && !/^\p{Lu}{2}/u.test(s) && !(en() && /^I\b/.test(s))) s = s.charAt(0).toLowerCase() + s.slice(1);
		return s;
	}
	function hasUnd(t) { return en() ? /\s(and|or)\s/i.test(t) : /\s(und|oder)\s/i.test(t); }
	/* composeRiddle: Teile des Rätsels mit Trennern, ohne doppeltes „und“.
	   Liefert [{text, kind}] – kind 'o' (Original), 'h' (Neues) oder null (Trenner). */
	function composeRiddle(originalClues, hiddenClues, opener, hidFirst) {
		var seen = {}, items = [];
		function add(list, kind) {
			(list || []).forEach(function (raw) {
				var t = cleanClue(raw), key = t.toLowerCase();
				if (!t || seen[key]) return;
				seen[key] = true; items.push({ text: t, kind: kind });
			});
		}
		if (hidFirst) { add(hiddenClues, 'h'); add(originalClues, 'o'); } else { add(originalClues, 'o'); add(hiddenClues, 'h'); }
		if (!items.length) return [];
		var n = items.length, lastHasUnd = hasUnd(items[n - 1].text);
		if (n > 1 && !lastHasUnd && hasUnd(items[n - 2].text)) {
			// „ist groß und haarig und jodelt“ → „ist groß, haarig und jodelt“
			items[n - 2].text = en() ? items[n - 2].text.replace(/\s+and\s+(?!.*\sand\s)/i, ', ') : items[n - 2].text.replace(/\s+und\s+(?!.*\sund\s)/i, ', ');
		}
		var out = [{ text: (opener || (en() ? 'What' : 'Was')) + ' ', kind: null }];
		var UND = en() ? (n > 2 ? ', and ' : ' and ') : ' und ';
		items.forEach(function (it, k) {
			if (k > 0) out.push({ text: (k === n - 1 && !lastHasUnd) ? UND : ', ', kind: null });
			out.push(it);
		});
		out.push({ text: '?', kind: null });
		return out;
	}
	/* buildRiddle: Originalhinweise zuerst, dann versteckte Hinweise (2+1-Heuristik). */
	function buildRiddle(originalClues, hiddenClues, opener, hidFirst) {
		return composeRiddle(originalClues, hiddenClues, opener, hidFirst).map(function (p) { return p.text; }).join('');
	}
	/* cleanRiddleText: selbst formuliertes Rätsel – großer Anfang, genau ein Fragezeichen. */
	function cleanRiddleText(t) {
		var s = tidy(t).replace(/^[,;:.\-–—\s]+/, '');
		if (!s) return '';
		s = s.charAt(0).toUpperCase() + s.slice(1);
		s = s.replace(/[\s,;:]+$/, '').replace(/\?[?!.]*$/, '?').replace(/!{2,}$/, '!');
		if (!/[?!.…]$/.test(s)) s += '?';
		return s;
	}

	function riddleBalance(originalCount, hiddenCount) {
		if (en()) {
			if (originalCount === 0) return { ok: false, text: 'Without a clue to the original, nobody knows which animal you mean.' };
			if (hiddenCount === 0) return { ok: false, text: 'There is no hidden clue to the twist yet. Otherwise the punchline comes out of nowhere.' };
			if (originalCount + hiddenCount > 4) return { ok: false, text: 'Quite a lot of clues. Shorter is usually better for telling.' };
			return { ok: true, text: 'Good mix: clues to the original and one hidden clue to the twist.' };
		}
		if (originalCount === 0) return { ok: false, text: 'Ohne Hinweis auf das Original weiß niemand, welches Tier gemeint ist.' };
		if (hiddenCount === 0) return { ok: false, text: 'Noch fehlt ein versteckter Hinweis auf das Neue. Sonst kommt die Pointe aus dem Nichts.' };
		if (originalCount + hiddenCount > 4) return { ok: false, text: 'Ziemlich viele Hinweise. Kürzer ist meist besser zum Erzählen.' };
		return { ok: true, text: 'Gute Mischung: Hinweise auf das Original und ein versteckter Hinweis auf das Neue.' };
	}

	/* checkDirectReveal: verrät ein Hinweis das neue Wortstück wörtlich? */
	function norm(s) {
		return String(s || '').toLowerCase().normalize('NFC').replace(/ß/g, 'ss');
	}
	function stems(teil) {
		var t = norm(teil).replace(/[^a-zäöüs]/g, '');
		if (t.length < 3) return [];
		var out = [t];
		if (en()) {
			if (/y$/.test(t) && t.length > 4) out.push(t.slice(0, -1));          // drizzly → drizzl
			if (/le$/.test(t) && t.length > 4) out.push(t.slice(0, -1));
			if (/e$/.test(t) && t.length > 4) out.push(t.slice(0, -1));
			return out;
		}
		if (/el$/.test(t)) out.push(t.slice(0, -2) + 'l');      // Jodel → jodl
		if (/e$/.test(t) && t.length > 4) out.push(t.slice(0, -1));
		if (/en$/.test(t) && t.length > 5) out.push(t.slice(0, -2));
		return out;
	}
	function checkDirectReveal(newPart, clues) {
		var st = stems(newPart);
		var hits = [];
		(clues || []).forEach(function (c, i) {
			var n = norm(c);
			for (var k = 0; k < st.length; k++) {
				if (n.indexOf(st[k]) !== -1) { hits.push({ index: i, clue: c, stem: st[k] }); break; }
			}
		});
		return { revealed: hits.length > 0, hits: hits };
	}

	/* getRevisionHints: gezielte Überarbeitung bei niedriger Selbsteinschätzung (1–5). Kein Gesamtscore. */
	var REVISION = {
		similar: { step: 2, text: 'Klingt es zu anders? Geh zurück zu den Ideen und verändere weniger: nur einen Laut tauschen oder einen dazunehmen.' },
		different: { step: 4, text: 'Das neue Bild ist noch blass? Überlegt, was dieses Tier tut, wo es ist und was daran seltsam ist.' },
		spice: { step: 2, text: 'Es fehlt Würze? Sammelt noch eine andere Wortschöpfung. Oft steckt in einem anderen Laut ein frecheres Bild.' },
		hidden: { step: 5, text: 'Zu leicht oder zu schwer? Dreh am versteckten Hinweis: etwas allgemeiner, wenn alle sofort raten, etwas deutlicher, wenn niemand drauf kommt.' }
	};
	var REVISION_EN = {
		similar: 'Sounds too different? Go back to your ideas and change less: swap just one sound or add one.',
		different: 'Is the new picture still faint? Think about what this animal does, where it is and what is odd about it.',
		spice: 'Missing some spice? Try another ingredient: exaggerate, make it human, or let it do something the animal would never do.',
		hidden: 'Too easy or too hard? Adjust the hidden clue: a bit vaguer if everyone guesses at once, a bit clearer if nobody gets it.'
	};
	function getRevisionHints(ratings) {
		var out = [];
		Object.keys(REVISION).forEach(function (k) {
			var v = ratings ? ratings[k] : null;
			if (typeof v === 'number' && v <= 2) out.push({ key: k, step: REVISION[k].step, text: en() ? REVISION_EN[k] : REVISION[k].text });
		});
		return out;
	}

	/* Rückmeldung nach dem Raten */
	function guessFeedback(how) {
		if (en()) return ({
			instant: 'Guessed straight away: maybe the hidden clue gives too much away. Try a slightly vaguer version.',
			thinking: 'Solved after some thinking: that sounds like a good balance.',
			never: 'Nobody got it: make the clues to the original clearer or the hidden clue a bit more concrete.'
		})[how] || '';
		return ({
			instant: 'Sofort erraten: Vielleicht verrät der versteckte Hinweis schon zu viel. Probiert eine etwas allgemeinere Fassung.',
			thinking: 'Mit etwas Nachdenken gelöst: Das klingt nach einer guten Balance.',
			never: 'Niemand kam drauf: Macht die Hinweise auf das Original deutlicher oder den versteckten Hinweis etwas konkreter.'
		})[how] || '';
	}

	/* funnyFeedback: Rückmeldung zur eigenen Einschätzung, wie witzig es war. Kein Punktestand, nichts wird gespeichert. */
	function funnyFeedback(how) {
		if (en()) return ({
			little: 'So-so: maybe it needs more spice. A more absurd picture or a cheekier scene can help. But humour differs, and it might land with the next audience.',
			some: 'Funny: lovely! An exaggerated or cheeky detail in the clue can often get even more out of it.',
			very: 'Very funny: a direct hit with you. Think briefly about what exactly worked. It helps with the next riddle.'
		})[how] || '';
		return ({
			little: 'Geht so: Vielleicht fehlt noch Würze. Ein absurderes Bild oder eine frechere Szene kann helfen. Humor ist aber auch verschieden, beim nächsten Publikum zündet es vielleicht.',
			some: 'Witzig: Schön! Mit einem übertriebenen oder frechen Detail im Hinweis lässt sich oft noch mehr herausholen.',
			very: 'Sehr witzig: Volltreffer bei euch. Überlegt kurz, was genau gezündet hat. Das hilft beim nächsten Rätsel.'
		})[how] || '';
	}

	function copyText(riddle, word, original) {
		if (en()) {
			var l = ['Riddle: ' + riddle, '', '(Answer right at the bottom)', '', '', '', '', 'Answer: ' + word];
			if (original) l.push('Hidden inside: ' + original);
			l.push('', 'Fancy making your own riddle? https://dehumore.com/en/wordplay-kung-fu/');
			return l.join('\n');
		}
		var lines = ['Rätsel: ' + riddle, '', '(Auflösung ganz unten)', '', '', '', '', 'Auflösung: ' + word];
		if (original) lines.push('Darin steckt: ' + original);
		lines.push('', 'Lust auf ein eigenes Rätsel? https://dehumore.com/wortspiel-kung-fu/');
		return lines.join('\n');
	}

	var api = {
		setLang: function (l) {
			LANG = l === 'en' ? 'en' : 'de';
			api.FORM_TEXT = en() ? FORM_TEXT_EN : FORM_TEXT;
			Object.keys(MODES).forEach(function (k) { MODES[k].label = en() ? MODE_LABEL_EN[k] : ({ family: 'Familie', school: 'Schule', teens: 'Jugendliche & Erwachsene' })[k]; });
		},
		lang: function () { return LANG; },
		MODES: MODES,
		FORM_TEXT: FORM_TEXT,
		lautform: lautform,
		abstand: abstand,
		diffParts: diffParts,
		markChanges: markChanges,
		newPartOf: newPartOf,
		assessForm: assessForm,
		segment: segment,
		rhymeTrail: rhymeTrail,
		findAnimal: findAnimal,
		findAnimalByWord: findAnimalByWord,
		getCandidates: getCandidates,
		cleanClue: cleanClue,
		composeRiddle: composeRiddle,
		buildRiddle: buildRiddle,
		cleanRiddleText: cleanRiddleText,
		riddleBalance: riddleBalance,
		checkDirectReveal: checkDirectReveal,
		getRevisionHints: getRevisionHints,
		guessFeedback: guessFeedback,
		funnyFeedback: funnyFeedback,
		copyText: copyText
	};
	return api;
});

/* Wortspiel-Kung-Fu · Oberfläche (V1, Familienmodus)
   Hängt sich an jedes Element mit [data-wkf]. Braucht WKF.engine und WKF.data.
   Kein Tracking, keine Netzwerkaufrufe, keine Speicherung: alles bleibt im Arbeitsspeicher. */
(function () {
	'use strict';
	var E = window.WKF && window.WKF.engine, D = window.WKF && window.WKF.data;
	if (!E || !D) return;

	var STEPS = [
		{ n: 1, kurz: 'Tier', titel: 'Welches Tier nehmt ihr?' },
		{ n: 2, kurz: 'Ideen', titel: 'Ideen sammeln' },
		{ n: 3, kurz: 'Auswählen', titel: 'Aussortieren und auswählen' },
		{ n: 4, kurz: 'Bild', titel: 'Das Bild im Kopf' },
		{ n: 5, kurz: 'Rätsel', titel: 'Das Rätsel bauen' },
		{ n: 6, kurz: 'Spielen', titel: 'Testen und spielen' }
	];
	var STATUS = {
		recommended: { label: 'Starkes Beispiel', cls: 'ok' },
		borderline: { label: 'Grenzfall', cls: 'grenz' },
		experimental: { label: 'Experimentell', cls: 'exp' },
		learning: { label: 'Lernbeispiel', cls: 'lern' }
	};
	var LEVEL_CLS = { veryClose: 'nah', close: 'nah2', changed: 'grenz', far: 'weit', same: 'gleich' };

	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}
	function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }

	var ICON = {
		pfeil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
		zurueck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
		ohr: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6M10 9.5a2 2 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
		sprech: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
		auge: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
		dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
		kopie: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
		tausch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
		stift: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
		wuerfel: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="15" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/><circle cx="9" cy="15" r="1.5" fill="currentColor"/></svg>',
		x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
	};

	function mount(root) {
		var uid = 'wkf' + Math.random().toString(36).slice(2, 7);
		var S, nextId = 1;

		function fresh(keepCollection) {
			var col = keepCollection && S ? S.collection : [];
			S = {
				view: 'start', tut: 0, tutRevealed: false,
				step: 1, maxStep: 1,
				animal: null, ownAnimal: '',
				ideas: [], draft: '', help: 0, tile: -1, tileMode: 'swap', hist: [], onsetSeg: 0,
				chosen: null, picked: [],
				sceneWas: '', sceneWo: '', scene: '', spices: [], showVariants: false,
				orig: [], hid: [], showHidSuggest: false, ladder: 2,
				riddleOwn: false, riddleText: '',
				ratings: {},
				collection: col,
				confirmReset: false,
				play: null, lastFocus: null
			};
		}
		fresh(false);

		root.innerHTML = '<div class="wkf-app" data-ref="app"></div><div class="wkf-play" data-ref="play" hidden></div><p class="wkf-sr" aria-live="polite" data-ref="live"></p>';
		var appEl = root.querySelector('[data-ref="app"]');
		var playEl = root.querySelector('[data-ref="play"]');
		var liveEl = root.querySelector('[data-ref="live"]');
		/* Optionale KI-Einschätzung (nur wo die Umgebung sie anbietet, z. B. in der Claude-Vorschau; sonst unsichtbar) */
		var AI = null;
		/* Live-Seite: eigene Schnittstelle im Theme (nur vorhanden, wenn ein Schlüssel gespeichert ist) */
		var KI = (typeof window !== 'undefined' && window.DH_WKF_KI && window.DH_WKF_KI.url) ? window.DH_WKF_KI : null;
		if (KI && typeof fetch === 'function') {
			AI = { server: true, rate: function (tier, wort) {
				return fetch(KI.url, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tier: tier, wort: wort, lang: KI.lang || 'de' }) })
					.then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) {
						if (r.ok && d && d.stufe) return d;
						var f = (d && d.fehler) || 'ki';
						throw { code: f === 'grenze' ? 'rate_limited' : f === 'aus' ? 'not_granted' : f === 'eingabe' ? 'input' : 'error' };
					}); });
			} };
		}
		try {
			if (!AI && window.claude && typeof window.claude.use === 'function') {
				window.claude.use('sample').then(function (x) { AI = x || null; if (AI && S.view === 'build' && S.step === 3 && !S.play) render(); }, function () { AI = null; });
			}
		} catch (e) { AI = null; }
		function say(t) { liveEl.textContent = ''; setTimeout(function () { liveEl.textContent = t; }, 30); }

		/* ---------- Hilfsfunktionen zum Zustand ---------- */
		function curatedAnimal() { return S.animal && S.animal.id ? E.findAnimal(D, S.animal.id) : null; }
		function chosenIdea() {
			for (var i = 0; i < S.ideas.length; i++) if (S.ideas[i].id === S.chosen) return S.ideas[i];
			return null;
		}
		function curatedFor(word) {
			var t = curatedAnimal();
			if (!t) return null;
			var w = String(word).trim().toLowerCase();
			for (var i = 0; i < t.candidates.length; i++) if (t.candidates[i].word.toLowerCase() === w) return t.candidates[i];
			return null;
		}
		function newPart(word) { return E.newPartOf(S.animal.segments, word); }
		function filled(arr) { return arr.map(function (c) { return E.cleanClue(c.t); }).filter(Boolean); }
		function activeOrig() { return filled(S.orig); }
		function activeHid() { return filled(S.hid); }
		function builtRiddle() { return E.buildRiddle(activeOrig(), activeHid(), null, S.hidFirst); }
		function riddleOf(w) { return w.riddleOwn ? E.cleanRiddleText(w.riddleText) : E.buildRiddle(activeOrig(), filled(w.hid || []), null, !!w.hidFirst); }
		function currentRiddle() { return riddleOf(S); }

		/* Mehrere Ideen: Bild und Rätsel gehören zur jeweiligen Wortschöpfung */
		var WORK = ['hidFirst', 'scene', 'sceneWas', 'sceneWo', 'spices', 'showVariants', 'hid', 'showHidSuggest', 'riddleOwn', 'riddleText', 'ratings', 'ladder'];
		function blankWork() { return { hidFirst: false, scene: '', sceneWas: '', sceneWo: '', spices: [], showVariants: false, hid: slots([], 1), showHidSuggest: false, riddleOwn: false, riddleText: '', ratings: {}, ladder: 2 }; }
		function ideaById(id) { for (var i = 0; i < S.ideas.length; i++) if (S.ideas[i].id === id) return S.ideas[i]; return null; }
		function saveWork() { var i = chosenIdea(); if (!i) return; i.work = {}; WORK.forEach(function (k) { i.work[k] = S[k]; }); }
		function loadWork(id) {
			if (S.chosen === id) return;
			saveWork();
			S.chosen = id;
			var i = chosenIdea(), w = (i && i.work) || blankWork();
			WORK.forEach(function (k) { S[k] = w[k]; });
		}
		function pickedIdeas() { return S.picked.map(ideaById).filter(function (i) { return i && !i.dropped; }); }
		function workOf(i) { if (i.id === S.chosen) saveWork(); return i.work || blankWork(); }
		function playItemOf(i) {
			var w = workOf(i);
			return { own: true, ideaId: i.id, riddle: riddleOf(w), word: i.word, original: S.animal.original, segments: S.animal.segments, scene: sceneOf(w) };
		}
		function remember(item) {
			if (!item.riddle) return;
			if (!S.collection.some(function (c) { return c.riddle === item.riddle && c.word === item.word; })) S.collection.unshift(item);
		}
		function ideaSwitch() {
			var list = pickedIdeas();
			if (list.length < 2) return '';
			var k = 0; list.forEach(function (i, n) { if (i.id === S.chosen) k = n; });
			return '<div class="wkf-switch-ideas" role="group" aria-label="Eure mitgenommenen Ideen"><span class="wkf-small wkf-muted">Idee ' + (k + 1) + ' von ' + list.length + '</span>' + list.map(function (i) {
				var done = !!riddleOf(workOf(i));
				var on = i.id === S.chosen;
				return '<button type="button" class="wkf-ideatab' + (on ? ' is-on' : '') + '" data-act="work-on" data-val="' + i.id + '" aria-pressed="' + on + '">' + esc(i.word) + (done ? ' <span aria-label="Rätsel steht">✓</span>' : '') + '</button>';
			}).join('') + '</div>';
		}
		function nextPicked() {
			var list = pickedIdeas(), k = -1;
			list.forEach(function (i, n) { if (i.id === S.chosen) k = n; });
			return list[k + 1] || null;
		}
		var MAX_SLOTS = { orig: 4, hid: 3 };
		function slots(list, n) { var out = (list || []).slice(0, n).map(function (t) { return { t: t }; }); while (out.length < n) out.push({ t: '' }); return out; }
		function origExtras() {
			var used = S.orig.map(function (c) { return E.cleanClue(c.t).toLowerCase(); });
			return (S.animal.originalClues || []).filter(function (t) { return used.indexOf(E.cleanClue(t).toLowerCase()) === -1; });
		}
		/* Vorschlag in das erste leere Feld, sonst in ein neues (oder das letzte) Feld */
		function fillSlot(kind, text) {
			var t = E.cleanClue(text); if (!t) return -1;
			var arr = S[kind];
			for (var k = 0; k < arr.length; k++) if (E.cleanClue(arr[k].t).toLowerCase() === t.toLowerCase()) return k;
			for (k = 0; k < arr.length; k++) if (!arr[k].t.trim()) { arr[k].t = t; return k; }
			if (arr.length < MAX_SLOTS[kind]) { arr.push({ t: t }); return arr.length - 1; }
			arr[arr.length - 1].t = t; return arr.length - 1;
		}
		function poolEntry(w) {
			var P = D.poolClues || {}, lw = String(w || '').toLowerCase();
			for (var k in P) if (k.toLowerCase() === lw) return P[k];
			return null;
		}
		function poolArt(w) { var e = poolEntry(w); return e ? e.article : ''; }
		function poolCl(w) { var e = poolEntry(w); return e ? e.clues.slice() : []; }
		function sceneOf(w) {
			return (w.scene || '').trim();
		}
		function sceneText() { return sceneOf(S); }
		function hasWork() { return !!(S.animal || S.ideas.length); }

		function setAnimal(a) {
			var same = S.animal && S.animal.original.toLowerCase() === a.original.toLowerCase();
			if (same) return;
			S.animal = a;
			S.ideas = []; S.chosen = null; S.picked = []; S.help = 0; S.draft = a.original; S.tile = -1; S.tileMode = 'swap'; S.hist = []; S.onsetSeg = 0;
			S.scene = ''; S.sceneWas = ''; S.sceneWo = ''; S.spices = []; S.showVariants = false;
			S.showHidSuggest = false; S.riddleOwn = false; S.riddleText = ''; S.ratings = {};
			S.orig = slots(a.originalClues, 2);
			S.hid = slots([], 1);
			S.maxStep = 2;
		}

		function addIdea(word, source) {
			var w = String(word || '').trim().replace(/\s+/g, '');
			if (!w) return { ok: false, msg: 'Erst ein Wort eintragen.' };
			if (w.toLowerCase() === S.animal.original.toLowerCase()) return { ok: false, msg: 'Noch ist es das Original. Verändert einen Laut oder einen Wortteil.' };
			for (var i = 0; i < S.ideas.length; i++) if (S.ideas[i].word.toLowerCase() === w.toLowerCase()) {
				S.ideas[i].dropped = false;
				return { ok: false, msg: '„' + w + '“ steht schon auf eurer Liste.' };
			}
			var cur = curatedFor(w);
			S.ideas.push({ id: nextId++, word: w, source: source, curated: cur, sound: null, picture: null, dropped: false });
			return { ok: true, msg: '„' + w + '“ gemerkt.' };
		}

		function togglePick(id) {
			var k = S.picked.indexOf(id);
			if (k === -1) {
				S.picked.push(id);
				var i = ideaById(id);
				if (i && !i.work) i.work = blankWork();
				if (S.chosen == null || S.picked.indexOf(S.chosen) === -1) loadWork(id);
			} else {
				S.picked.splice(k, 1);
				if (S.chosen === id) { saveWork(); S.chosen = null; if (S.picked.length) loadWork(S.picked[0]); }
			}
			if (S.picked.length) S.maxStep = Math.max(S.maxStep, 4);
			return k === -1;
		}


		/* ---------- Bausteine ---------- */
		function marked(original, word) {
			return E.markChanges(original, word).map(function (x) {
				return x.changed ? '<mark>' + esc(x.ch) + '</mark>' : esc(x.ch);
			}).join('');
		}
		function segWord(segs) {
			return segs.map(function (s, i) { return '<span class="wkf-seg' + (i === 0 && segs.length > 1 ? ' is-first' : '') + '">' + esc(String(s).trim()) + '</span>'; }).join('<span class="wkf-segdot" aria-hidden="true">·</span>');
		}
		function statusTag(st) {
			var s = STATUS[st]; if (!s) return '';
			return '<span class="wkf-tag wkf-tag--' + s.cls + '">' + esc(s.label) + '</span>';
		}
		function formMeter(res) {
			if (!res || res.level === 'empty' || res.level === 'same') return '';
			var t = E.FORM_TEXT[res.level];
			var cls = LEVEL_CLS[res.level];
			var fill = { veryClose: 4, close: 3, changed: 2, far: 1 }[res.level];
			var bars = '';
			for (var i = 1; i <= 4; i++) bars += '<i' + (i <= fill ? ' class="on"' : '') + '></i>';
			var crit = res.criteria.length ? '<ul class="wkf-crit" aria-label="Was gleich bleibt">' + res.criteria.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '';
			var laute = res.soundsChanged === 1 ? '1 Laut anders' : res.soundsChanged + ' Laute anders';
			return '<div class="wkf-meter wkf-meter--' + cls + '"><span class="wkf-meter-bars" aria-hidden="true">' + bars + '</span><b>' + esc(t.label) + '</b><span class="wkf-meter-n">' + esc(laute) + '</span></div>' +
				crit + ((res.notes || []).length ? '<p class="wkf-meter-t"><b>' + esc(res.notes.join(' ')) + '</b></p>' : '') + '<p class="wkf-meter-t">' + esc(t.text) + '</p>';
		}
		function ohr() {
			return '<p class="wkf-ohr">' + ICON.ohr + '<span><b>Euer Ohr entscheidet.</b> Sagt beide Wörter laut hintereinander. Die Einschätzung oben vergleicht nur vereinfacht Laute, Silben und Reim aus der Schreibung.</span></p>';
		}
		function tipp(text) {
			return '<aside class="wkf-tipp"><span class="wkf-tipp-k">' + ICON.sprech + 'Für Erwachsene</span><p>' + text + '</p></aside>';
		}
		function btn(label, act, opts) {
			opts = opts || {};
			return '<button type="button" class="wkf-btn' + (opts.cls ? ' ' + opts.cls : '') + '" data-act="' + act + '"' +
				(opts.val != null ? ' data-val="' + esc(opts.val) + '"' : '') +
				(opts.disabled ? ' disabled' : '') + (opts.pressed != null ? ' aria-pressed="' + (opts.pressed ? 'true' : 'false') + '"' : '') +
				(opts.aria ? ' aria-label="' + esc(opts.aria) + '"' : '') + '>' + (opts.iconL || '') + '<span>' + label + '</span>' + (opts.icon || '') + '</button>';
		}

		/* ---------- Ansichten ---------- */
		function viewTop() {
			var modes = Object.keys(E.MODES).map(function (k) {
				var m = E.MODES[k];
				return '<span class="wkf-mode' + (k === 'family' ? ' is-on' : '') + '"' + (m.available ? '' : ' title="Folgt nach der Erprobung"') + '>' + esc(m.label) + (m.available ? '' : ' <small>bald</small>') + '</span>';
			}).join('');
			var right = '';
			if (S.view !== 'start') right += btn('Übersicht', 'home', { cls: 'wkf-btn--text', iconL: ICON.zurueck });
			if (S.view === 'build' && hasWork()) right += btn('Neu beginnen', 'reset', { cls: 'wkf-btn--text' });
			var h = '<div class="wkf-top"><div class="wkf-modes" aria-label="Modus"><span class="wkf-modes-k">Modus</span>' + modes + '</div><div class="wkf-top-r">' + right + '</div></div>';
			if (S.confirmReset) {
				h += '<div class="wkf-confirm" role="alertdialog" aria-labelledby="' + uid + '-cf"><p id="' + uid + '-cf"><b>Alles verwerfen und neu beginnen?</b> Eure Ideen, die Szene und das Rätsel dieser Runde gehen verloren. Eure fertigen Rätsel bleiben in der Sammlung.</p><div class="wkf-row">' +
					btn('Ja, neu beginnen', 'reset-yes', { cls: 'wkf-btn--dark' }) + btn('Abbrechen', 'reset-no', { cls: 'wkf-btn--ghost' }) + '</div></div>';
			}
			return h;
		}

		function viewStart() {
			var n = S.collection.length;
			return '<div class="wkf-start">' +
				'<div class="wkf-start-head"><p class="wkf-kicker">Wie wollt ihr anfangen?</p><h2 class="wkf-h" tabindex="-1" data-focus>Drei Wege ins Wortspiel-Kung-Fu</h2>' +
				'<p class="wkf-lead">Am besten zu zweit: Eine Person erfindet, die andere rät. Lesen oder tippen muss das Kind nicht, das können Erwachsene übernehmen.</p></div>' +
				'<div class="wkf-ways">' +
				'<button type="button" class="wkf-way wkf-way--tut" data-act="go-tut"><span class="wkf-way-n">1</span><span class="wkf-way-k">Zuschauen · etwa 2 Minuten</span><b>Ein Rätsel zum Mitraten</b><span class="wkf-way-d">Erst raten, dann sehen, wie es gebaut ist: vom Tier zum Rätsel.</span><span class="wkf-way-go">Beispiel ansehen' + ICON.pfeil + '</span><span class="wkf-way-tag">Guter Start</span></button>' +
				'<button type="button" class="wkf-way" data-act="go-cards"><span class="wkf-way-n">2</span><span class="wkf-way-k">Rätseldetektiv</span><b>Fertige Rätsel raten</b><span class="wkf-way-d">Welches Tier steckt drin, und was wurde verändert?</span><span class="wkf-way-go">Rätsel raten' + ICON.pfeil + '</span></button>' +
				'<button type="button" class="wkf-way wkf-way--build" data-act="go-build"><span class="wkf-way-n">3</span><span class="wkf-way-k">Selbst erfinden</span><b>Euer eigenes Wortspiel</b><span class="wkf-way-d">In sechs kleinen Schritten vom Tier zum Rätsel, mit Hilfen, wenn ihr sie braucht.</span><span class="wkf-way-go">Los geht\'s' + ICON.pfeil + '</span></button>' +
				'</div>' +
				(n ? '<p class="wkf-small wkf-col-note">In eurer Sammlung: ' + n + ' eigene' + (n === 1 ? 's Rätsel' : ' Rätsel') + '. ' + btn('Raten', 'go-cards', { cls: 'wkf-btn--text' }) + '</p>' : '') +
				'</div>';
		}

		/* Tutorial Jodelspinne */
		function viewTut() {
			var c = E.findAnimal(D, 'vogelspinne').candidates[0];
			var panels = [];
			panels.push(
				'<p class="wkf-kicker">Beispiel · 1 von 4</p><h2 class="wkf-h" tabindex="-1" data-focus>Rate mal mit.</h2>' +
				'<div class="wkf-riddlecard' + (S.tutRevealed ? ' is-revealed' : '') + '"><p class="wkf-riddle">' + esc(c.riddle) + '</p>' +
				(S.tutRevealed ? '<p class="wkf-answer" tabindex="-1">Eine Jodelspinne!</p>' : btn('Auflösen', 'tut-reveal', { cls: 'wkf-btn--peach', iconL: ICON.auge })) +
				'</div>' + tipp('Lies das Rätsel laut vor und lass dem Kind Zeit zum Raten. Jede Idee zählt, auch eine ganz andere.'));
			panels.push(
				'<p class="wkf-kicker">Beispiel · 2 von 4</p><h2 class="wkf-h" tabindex="-1" data-focus>Was ist passiert?</h2>' +
				'<div class="wkf-morph" aria-label="Aus Vogelspinne wird Jodelspinne"><p class="wkf-morph-a">' + marked('Jodelspinne', 'Vogelspinne') + '</p><p class="wkf-morph-arrow" aria-hidden="true">↓</p><p class="wkf-morph-b">' + marked('Vogelspinne', 'Jodelspinne') + '</p></div>' +
				'<p class="wkf-text">Aus <b>Vogel</b> wird <b>Jodel</b>. Nur zwei Laute sind getauscht, der Rest bleibt stehen. Deshalb hört man die Vogelspinne noch heraus.</p>' +
				'<p class="wkf-voice">Verändere so wenig wie möglich am Wort. Und so viel wie möglich im Kopf.</p>');
			panels.push(
				'<p class="wkf-kicker">Beispiel · 3 von 4</p><h2 class="wkf-h" tabindex="-1" data-focus>Würze macht es lustiger.</h2>' +
				'<div class="wkf-scenecard"><p class="wkf-scene-t">' + esc(c.scene) + '</p><div class="wkf-chips wkf-chips--static">' +
				['absurdity', 'anthropomorphism', 'culture', 'recognition'].map(function (id) { return '<span class="wkf-chip is-on">' + esc(spice(id).label) + '</span>'; }).join('') + '</div></div>' +
				'<p class="wkf-text">Schon das neue Wort erzeugt ein Bild, das es so noch nicht gibt. Wie absurd dieses Bild ist, macht die eigentliche <b>Würze</b> aus. Szene und Hinweise können sie noch verstärken.</p>' +
				'<div class="wkf-contrast"><p><b>Drei Spinnen, immer mehr Würze:</b></p><ol class="wkf-wuerze">' +
				'<li><span><b>Hobelspinne:</b> Sie macht Tischlerarbeiten. Schon ein schönes Bild.</span></li>' +
				'<li><span><b>Mogelspinne:</b> Sie mogelt bei allen Gesellschaftsspielen. Das ist frech und sehr menschlich, eine Dimension mehr.</span></li>' +
				'<li><span><b>Jodelspinne:</b> Sie steht auf dem Gipfel und jodelt. Absurd, menschlich und ein Bild, das jeder kennt.</span></li></ol>' +
				'<p class="wkf-small wkf-muted">Wie lustig etwas ist, empfindet jeder etwas anders. Probiert aus, was bei euch am meisten zündet.</p></div>');
			panels.push(
				'<p class="wkf-kicker">Beispiel · 4 von 4</p><h2 class="wkf-h" tabindex="-1" data-focus>So ist das Rätsel gebaut.</h2>' +
				'<div class="wkf-riddlecard wkf-riddlecard--anatomy"><p class="wkf-riddle">Was <span class="wkf-cl wkf-cl--o">hat acht Beine</span>, <span class="wkf-cl wkf-cl--h">lebt in den Bergen</span> und <span class="wkf-cl wkf-cl--h">singt so laut, dass sich alle die Ohren zuhalten</span>?</p></div>' +
				'<ul class="wkf-legend"><li><i class="o"></i><span><b>Führt zum Original:</b> Acht Beine, also eine Spinne.</span></li><li><i class="h"></i><span><b>Bereitet das Neue vor, ohne es zu verraten:</b> Berge und Singen. Wer „jodelt gerne“ schreibt, hat die Pointe schon verschenkt.</span></li></ul>' +
				'<p class="wkf-small wkf-muted">Faustregel: etwa zwei Hinweise aufs Original, einer aufs Neue. Das ist ein Gerüst, keine Pflicht.</p>');
			var last = S.tut === panels.length - 1;
			var dots = panels.map(function (_, i) { return '<i' + (i === S.tut ? ' class="on"' : '') + '></i>'; }).join('');
			return '<div class="wkf-tut">' + panels[S.tut] +
				'<div class="wkf-nav"><div>' + (S.tut > 0 ? btn('Zurück', 'tut-prev', { cls: 'wkf-btn--ghost', iconL: ICON.zurueck }) : '') + '</div>' +
				'<span class="wkf-dots" aria-hidden="true">' + dots + '</span>' +
				'<div>' + (last ? btn('Jetzt selbst erfinden', 'go-build', { cls: 'wkf-btn--peach', icon: ICON.pfeil }) : btn('Weiter', 'tut-next', { cls: 'wkf-btn--dark', icon: ICON.pfeil })) + '</div></div></div>';
		}
		function spice(id) { for (var i = 0; i < D.spices.length; i++) if (D.spices[i].id === id) return D.spices[i]; return { label: id, question: '' }; }

		/* Rätselkarten (Detektiv) */
		function viewCards() {
			var cards = [];
			D.animals.forEach(function (a) {
				E.getCandidates(D, a.id, 'family', false).forEach(function (c) {
					if (c.status === 'recommended' && c.riddle) cards.push({ riddle: c.riddle, word: c.word, original: a.original, segments: a.segments, scene: c.scene, tag: 'Beispiel' });
				});
			});
			var own = S.collection.map(function (r) { return { riddle: r.riddle, word: r.word, original: r.original, segments: r.segments, scene: r.scene, tag: 'Von euch' }; });
			var all = own.concat(cards);
			var list = all.map(function (c, i) {
				return '<li><button type="button" class="wkf-card' + (c.tag === 'Von euch' ? ' is-own' : '') + '" data-act="play-card" data-val="' + i + '"><span class="wkf-card-k">' + esc(c.tag) + ' · Rätsel ' + (i + 1) + '</span><span class="wkf-card-q">' + esc(c.riddle) + '</span><span class="wkf-card-go">' + ICON.auge + 'Verdeckt spielen</span></button></li>';
			}).join('');
			S._cards = all;
			return '<div class="wkf-cards"><p class="wkf-kicker">Rätseldetektiv</p><h2 class="wkf-h" tabindex="-1" data-focus>Welches Tier steckt drin?</h2>' +
				'<p class="wkf-lead">Eine Person liest vor, die andere rät. Erst das neue Wort finden, dann das echte Tier dahinter. Die Lösung erscheint erst, wenn ihr sie aufdeckt.</p>' +
				'<ul class="wkf-cardlist">' + list + '</ul>' +
				'<div class="wkf-row">' + btn('Selbst ein Rätsel erfinden', 'go-build', { cls: 'wkf-btn--dark', icon: ICON.pfeil }) + '</div></div>';
		}

		/* Der geführte Ablauf */
		function viewBuild() {
			var steps = STEPS.map(function (s) {
				var state = s.n === S.step ? ' is-now' : (s.n <= S.maxStep ? ' is-done' : '');
				return '<li><button type="button" class="wkf-step' + state + '" data-act="goto" data-val="' + s.n + '"' + (s.n > S.maxStep ? ' disabled' : '') + (s.n === S.step ? ' aria-current="step"' : '') + '><span class="wkf-step-n">' + s.n + '</span><span class="wkf-step-l">' + esc(s.kurz) + '</span></button></li>';
			}).join('');
			var body = [null, step1, step2, step3, step4, step5, step6][S.step]();
			return '<nav class="wkf-steps" aria-label="Schritte"><ol>' + steps + '</ol></nav><div class="wkf-panel">' + body + '</div>' + navRow();
		}
		function canNext() {
			switch (S.step) {
				case 1: return !!S.animal;
				case 2: return S.ideas.length > 0;
				case 3: return pickedIdeas().length > 0;
				case 4: return true;
				case 5: return !!currentRiddle();
				default: return false;
			}
		}
		function nextHint() {
			switch (S.step) {
				case 1: return 'Wählt zuerst ein Tier.';
				case 2: return 'Merkt euch mindestens eine Idee.';
				case 3: return 'Nehmt mindestens eine Idee mit.';
				case 5: return 'Tragt mindestens einen Hinweis ein.';
				default: return '';
			}
		}
		function navRow() {
			var ok = canNext();
			var nextLabel = S.step === 5 ? 'Testen' : 'Weiter';
			return '<div class="wkf-nav"><div>' + (S.step > 1 ? btn('Zurück', 'prev', { cls: 'wkf-btn--ghost', iconL: ICON.zurueck }) : '') + '</div>' +
				'<p class="wkf-nav-hint" data-ref="navhint">' + (ok ? '' : esc(nextHint())) + '</p>' +
				'<div>' + (S.step < 6 ? btn(nextLabel, 'next', { cls: 'wkf-btn--dark', icon: ICON.pfeil, disabled: !ok }) : '') + '</div></div>';
		}
		function head(n, extra) {
			return '<p class="wkf-kicker">Schritt ' + n + ' von 6</p><h2 class="wkf-h" tabindex="-1" data-focus>' + esc(STEPS[n - 1].titel) + '</h2>' + (extra || '');
		}

		function step1() {
			var cards = D.animals.map(function (a) {
				var on = S.animal && S.animal.id === a.id;
				return '<li><button type="button" class="wkf-animal' + (on ? ' is-on' : '') + '" data-act="animal" data-val="' + esc(a.id) + '" aria-pressed="' + on + '"><span class="wkf-animal-w">' + segWord(a.segments) + '</span></button></li>';
			}).join('');
			var own = S.animal && !S.animal.id ? S.animal.original : S.ownAnimal;
			var cats = D.categories.map(function (c) {
				return '<span class="wkf-mode' + (c.id === 'tiere' ? ' is-on' : '') + '">' + esc(c.label) + (c.available ? '' : ' <small>bald</small>') + '</span>';
			}).join('');
			var rolled = S.rolled ? '<div class="wkf-rolled" aria-live="polite"><span class="wkf-kicker">Gewürfelt</span><b>' + segWord(S.animal.segments.map(function (x) { return x.trim(); })) + '</b>' +
				'<div class="wkf-row">' + btn('Damit weiter', 'next', { cls: 'wkf-btn--dark', icon: ICON.pfeil }) + btn('Nochmal würfeln', 'random', { cls: 'wkf-btn--ghost' }) + '</div></div>' : '';
			return head(1, '<p class="wkf-lead">Am besten ein Tier mit einem Namen aus zwei Teilen. Dann lässt sich ein Teil verändern, und der andere hält das Original fest. Aber jedes Tier geht.</p>') +
				'<div class="wkf-modes wkf-cats" aria-label="Kategorie"><span class="wkf-modes-k">Kategorie</span>' + cats + '</div>' +
				'<div class="wkf-dice">' + btn('Irgendein Tier würfeln', 'random', { cls: 'wkf-btn--peach', iconL: ICON.wuerfel }) + '<span class="wkf-small wkf-muted">Überrascht euch selbst, auch mit Tieren ohne unsere Vorschläge.</span></div>' + rolled +
				'<p class="wkf-sub">Oder eines unserer Beispieltiere</p>' +
				'<ul class="wkf-animals">' + cards + '</ul>' +
				'<form class="wkf-own" data-form="own-animal"><label for="' + uid + '-own">Oder ein eigenes Tier</label><div class="wkf-inrow"><input id="' + uid + '-own" class="wkf-input" data-in="ownAnimal" value="' + esc(own) + '" placeholder="z. B. Goldfisch, Marienkäfer, Hängebauchschwein" autocomplete="off" maxlength="40">' + btn('Nehmen', 'own-animal', { cls: 'wkf-btn--dark' }) + '</div><p class="wkf-err" data-ref="ownerr"></p></form>' +
				(S.animal && !S.animal.id ? '<p class="wkf-small wkf-muted">Für eigene Tiere gibt es noch keine geprüften Vorschläge. Eure Ideen zählen, die Hilfen funktionieren trotzdem.</p>' : '') +
				tipp('Frag: „Welches Tier magst du gern? Kennst du eins mit einem langen Namen?“');
		}

		/* ---------- Laut-Werkstatt: Wort per Antippen verändern ---------- */
		var LAUT_RE = /schn|schl|schw|sch|ch|ck|ei|ai|au|eu|äu|ie|qu|ng|ß|([b-df-hj-np-tv-z])\1|[^\s]|\s+/gi;
		var PAL_K = ['b', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'w', 'z', 'sch', 'ch', 'pf', 'kr', 'br', 'fl', 'gl', 'schn', 'schl', 'schw'];
		var PAL_V = ['a', 'e', 'i', 'o', 'u', 'ä', 'ö', 'ü', 'ei', 'au', 'eu', 'ie'];
		var ANFANG = ['B', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'W', 'Z', 'Sch', 'Schn', 'Schl', 'Schw', 'Sp', 'St', 'Kr', 'Br', 'Fl', 'Gl', 'Tr', 'Pf'];
		function laute(w) { return String(w || '').match(LAUT_RE) || []; }
		function istVok(t) { return /^[aeiouäöüy]/i.test(t); }
		function grossAnfang(w) { return w.replace(/(^|\s)(\S)/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/^(\S)(\S*)/, function (m, a, b) { return a + b; }); }
		function setDraft(w) {
			if (w === S.draft) return;
			S.hist.push(S.draft); if (S.hist.length > 30) S.hist.shift();
			S.draft = grossAnfang(w);
		}
		function wortOhneGross(t, i) { return i === 0 ? t : t.toLowerCase(); }
		function tilesHtml() {
			var ts = laute(S.draft), html = '';
			ts.forEach(function (t, i) {
				if (/^\s+$/.test(t)) { html += '<span class="wkf-tile-gap" aria-hidden="true"></span>'; return; }
				html += '<button type="button" class="wkf-tile' + (istVok(t) ? ' is-v' : '') + (S.tile === i ? ' is-sel' : '') + '" data-act="tile" data-val="' + i + '" aria-pressed="' + (S.tile === i) + '" aria-label="Laut ' + esc(t) + (S.tile === i ? ', ausgewählt' : '') + '">' + esc(t) + '</button>';
			});
			var pal = '';
			if (S.tile >= 0 && ts[S.tile]) {
				var cur = ts[S.tile].toLowerCase();
				var ins = S.tileMode !== 'swap';
				var list = ins ? PAL_K.concat(PAL_V) : (istVok(cur) ? PAL_V : PAL_K);
				pal = '<div class="wkf-pal" role="group" aria-label="Laute zur Auswahl">' +
					'<p class="wkf-pal-k">' + (ins ? (S.tileMode === 'before' ? 'Laut <b>vor</b> „' + esc(ts[S.tile]) + '“ einfügen:' : 'Laut <b>nach</b> „' + esc(ts[S.tile]) + '“ einfügen:') : '„' + esc(ts[S.tile]) + '“ tauschen gegen:') + '</p>' +
					'<div class="wkf-pal-l">' + list.filter(function (x) { return ins || x !== cur; }).map(function (x) { return '<button type="button" class="wkf-pal-b" data-act="tile-put" data-val="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
					'<div class="wkf-pal-a">' +
					btn('Weglassen', 'tile-del', { cls: 'wkf-btn--small wkf-btn--ghost' }) +
					btn('+ davor', 'tile-ins', { cls: 'wkf-btn--small wkf-btn--ghost', val: 'before', pressed: S.tileMode === 'before' }) +
					btn('+ dahinter', 'tile-ins', { cls: 'wkf-btn--small wkf-btn--ghost', val: 'after', pressed: S.tileMode === 'after' }) +
					'</div></div>';
			}
			return '<div class="wkf-tiles" role="group" aria-label="Laute eurer Wortschöpfung, zum Ändern antippen">' + html +
				(S.hist.length ? btn('Rückgängig', 'undo', { cls: 'wkf-btn--text wkf-btn--small' }) : '') + '</div>' + pal;
		}
		function onsetHtml() {
			var segs = S.animal.segments, k = Math.min(S.onsetSeg, segs.length - 1);
			var seg = segs[k], lead = (seg.match(/^\s*/) || [''])[0], core = seg.trim();
			var m = core.match(/^[^aeiouäöüy]*/i)[0], rest = core.slice(m.length);
			var gross = /^\p{Lu}/u.test(core);
			var seen = {};
			var opts = ANFANG.map(function (x) {
				var neu = (gross ? x : x.toLowerCase()) + rest;
				var wort = segs.map(function (sg, j) { return j === k ? lead + neu : sg; }).join('');
				return { neu: neu, wort: wort, r: E.assessForm(S.animal.original, wort) };
			}).filter(function (o) {
				// gleich klingende Anfänge (V/F, Sp/Schp) nur einmal, das Original selbst gar nicht
				var key = E.lautform(o.wort);
				if (o.r.level === 'same' || seen[key]) return false;
				seen[key] = true; return true;
			}).sort(function (a, b) { return a.r.cost - b.r.cost; }).map(function (o) {
				var neu = o.neu, wort = o.wort;
				return '<button type="button" class="wkf-pal-b wkf-pal-b--w" data-act="onset" data-val="' + esc(wort) + '">' + esc(neu) + '</button>';
			}).join('');
			var which = segs.length > 1 ? '<span class="wkf-seg2" role="group" aria-label="Welcher Teil">' + segs.map(function (sg, j) {
				return '<button type="button" class="wkf-opt' + (j === k ? ' is-on' : '') + '" aria-pressed="' + (j === k) + '" data-act="onset-seg" data-val="' + j + '">' + esc(sg.trim()) + '</button>';
			}).join('') + '</span>' : '';
			return '<div class="wkf-onset-in">' + which +
				'<p class="wkf-small">Eine erste Fährte: andere Anfangslaute, ähnlich klingende zuerst. Antippen, laut sprechen, und dann selbst weiterbasteln. Klingt etwas davon wie ein echtes Wort?</p><div class="wkf-pal-l">' + opts + '</div></div>';
		}
		function updateWorkshop() {
			var t = appEl.querySelector('[data-ref="tiles"]'); if (t) t.innerHTML = tilesHtml();
			var inp = appEl.querySelector('[data-in="draft"]'); if (inp && inp.value !== S.draft) inp.value = S.draft;
			var lw = appEl.querySelector('[data-ref="live-word"]'); if (lw) lw.innerHTML = liveWord(E.assessForm(S.animal.original, S.draft));
			var er = appEl.querySelector('[data-ref="ideaerr"]'); if (er) er.textContent = '';
		}

		function step2() {
			var a = S.animal;
			var res = E.assessForm(a.original, S.draft);
			var ideas = S.ideas.filter(function (i) { return !i.dropped; });
			var list = ideas.length ? '<ul class="wkf-ideas">' + ideas.map(function (i) {
				var r = E.assessForm(a.original, i.word);
				return '<li class="wkf-idea"><span class="wkf-idea-w">' + marked(a.original, i.word) + '</span><span class="wkf-dot wkf-dot--' + LEVEL_CLS[r.level] + '" title="' + esc(E.FORM_TEXT[r.level].label) + '"></span>' + (i.source === 'curated' ? '<span class="wkf-idea-s">Vorschlag</span>' : '') + '<button type="button" class="wkf-x" data-act="drop" data-val="' + i.id + '" aria-label="' + esc(i.word) + ' entfernen">' + ICON.x + '</button></li>';
			}).join('') + '</ul>' : '<p class="wkf-empty">Noch keine Ideen. Ruhig mehrere sammeln, auch alberne. Sortiert wird später.</p>';

			var help = '<div class="wkf-help"><p class="wkf-help-k">Hilfen, wenn ihr sie braucht</p>';
			help += '<div class="wkf-help-list">';
			if (S.help >= 1) {
				help += '<div class="wkf-help-i"><b>Hilfe 1 · Drei Tricks</b><ul><li><b>Tauschen:</b> einen Laut austauschen (Vogel → Jodel)</li><li><b>Dazunehmen:</b> einen Laut ergänzen (Eis → Reis)</li><li><b>Weglassen:</b> einen Laut streichen</li></ul></div>';
			}
			if (S.help >= 2) {
				var trail = a.segments.map(function (x) { return E.rhymeTrail(x.trim()); }).filter(Boolean).join(' oder ');
				help += '<div class="wkf-help-i"><b>Hilfe 2 · Reim-Fährte</b><p>' + (trail ? 'Was reimt sich auf <b>' + esc(trail) + '</b>? Sprecht es laut und hört auf die Laute, nicht auf die Buchstaben.' : 'Sprecht das Wort langsam und probiert andere Anfangslaute.') + '</p>' +
					(a.segments.length > 1 ? '<p>Verändert nur einen Teil, <b>' + esc(a.segments[0].trim()) + '</b> oder <b>' + esc(a.segments.slice(1).join('').trim()) + '</b>. Der andere Teil hält das Original fest.</p>' : '') +
					'<details class="wkf-onset"' + (S.onsetOpen ? ' open' : '') + '><summary>Anfangslaute durchprobieren</summary>' + onsetHtml() + '</details></div>';
			}
			if (S.help >= 3) {
				var cands = E.getCandidates(D, a.id, 'family', false);
				var learn = E.getCandidates(D, a.id, 'family', true).filter(function (c) { return c.status === 'learning'; });
				if (cands.length) {
					help += '<div class="wkf-help-i"><b>Hilfe 3 · Unsere Vorschläge</b><ul class="wkf-sugg">' + cands.map(function (c) {
						var taken = S.ideas.some(function (i) { return i.word.toLowerCase() === c.word.toLowerCase() && !i.dropped; });
						return '<li><span class="wkf-sugg-w">' + marked(a.original, c.word) + '</span>' + statusTag(c.status) + '<span class="wkf-sugg-r">' + esc(c.reason) + '</span>' + btn(taken ? 'Auf der Liste' : 'Übernehmen', 'take', { cls: 'wkf-btn--small', val: c.word, disabled: taken }) + '</li>';
					}).join('') + '</ul>';
					if (learn.length) help += '<details class="wkf-learn"><summary>Und warum nicht …?</summary><ul>' + learn.map(function (c) { return '<li><b>' + esc(c.word) + '</b>: ' + esc(c.reason) + '</li>'; }).join('') + '</ul></details>';
					help += '</div>';
				} else {
					help += '<div class="wkf-help-i"><b>Hilfe 3</b><p>Für dieses Tier haben wir noch keine geprüften Vorschläge. Probiert die Reim-Fährte oder nehmt ein Beispieltier.</p></div>';
				}
			}
			help += '</div>';
			if (S.help < 3) {
				var lbl = ['Hilfe 1: Tricks zeigen', 'Hilfe 2: Reim-Fährte', 'Hilfe 3: Vorschläge zeigen'][S.help];
				var need3 = S.help === 2 && !S.ideas.some(function (i) { return i.source === 'own'; });
				help += btn(lbl, 'help', { cls: 'wkf-btn--ghost wkf-btn--small' }) + (need3 ? '<p class="wkf-small wkf-muted">Tipp: Erst selbst eine Idee versuchen, dann vergleichen. Muss aber nicht.</p>' : '');
			}
			help += '</div>';

			return head(2, '<p class="wkf-lead">Sprecht <b>' + esc(a.original) + '</b> laut aus. Dann verändert ihr das Wort, so wenig wie möglich. Ein Laut reicht oft.</p>') +
				'<div class="wkf-orig">' + segWord(a.segments) + '</div>' +
				'<form class="wkf-workshop" data-form="idea"><label class="wkf-sub" for="' + uid + '-draft">Eure Wortschöpfung</label><div class="wkf-inrow"><input id="' + uid + '-draft" class="wkf-input wkf-input--big" data-in="draft" value="' + esc(S.draft) + '" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="40">' + btn('Idee merken', 'add-idea', { cls: 'wkf-btn--peach' }) + '</div>' +
				'<div class="wkf-live" data-ref="live-word">' + liveWord(res) + '</div><p class="wkf-err" data-ref="ideaerr" aria-live="polite"></p>' +
				'<details class="wkf-tiledet" data-det="tiles"' + (S.tilesOpen ? ' open' : '') + '><summary>Fährte: Laute einzeln antippen</summary><p class="wkf-small wkf-muted">Einen Laut antippen, dann tauschen, weglassen oder einen dazusetzen.</p><div data-ref="tiles">' + tilesHtml() + '</div></details></form>' +
				'<div class="wkf-ideasbox"><p class="wkf-sub">Eure Ideen <span class="wkf-count">' + ideas.length + '</span></p>' + list + '</div>' +
				help +
				tipp('Frag offen statt vorzusagen: „Was klingt fast so wie ' + esc(a.segments[0].trim()) + '?“ Alberne Ideen ausdrücklich erlaubt. Erst sammeln, dann sortieren.') +
				'';
		}
		function liveWord(res) {
			if (!res || res.level === 'empty' || res.level === 'same') return '<p class="wkf-live-w is-same">' + esc(S.draft || '') + '</p>' + (res && res.level === 'same' ? '<p class="wkf-small wkf-muted">Ändert einen Buchstaben im Feld, die Veränderung wird markiert.</p>' : '');
			return '<p class="wkf-live-w">' + marked(S.animal.original, S.draft) + '</p>' + formMeter(res) + ohr();
		}

		var AI_STUFE = { 1: 'Zum Schmunzeln', 2: 'Witzig', 3: 'Sehr witzig' };
		function aiBlock(i) {
			if (!AI) return '';
			var x = i.ai;
			if (!x) return '<div class="wkf-ai">' + btn('KI-Einschätzung zum Bild', 'ai-rate', { cls: 'wkf-btn--small wkf-btn--ghost', val: i.id }) + '<span class="wkf-small wkf-muted">Nur auf Klick. Dabei gehen nur Tier und Wortschöpfung an den KI-Dienst Claude von Anthropic.</span></div>';
			if (x.loading) return '<div class="wkf-ai"><p class="wkf-small" role="status">Claude schaut sich das Bild an …</p></div>';
			if (x.err) return '<div class="wkf-ai"><p class="wkf-small">' + esc(x.err) + '</p>' + (x.retry ? btn('Nochmal versuchen', 'ai-rate', { cls: 'wkf-btn--small wkf-btn--text', val: i.id }) : '') + '</div>';
			var r = x.res;
			var n = Math.max(1, Math.min(3, +r.stufe || 1));
			var dots = ''; for (var k = 1; k <= 3; k++) dots += '<i' + (k <= n ? ' class="on"' : '') + '></i>';
			return '<div class="wkf-ai wkf-ai--res"><p class="wkf-ai-k">KI-Einschätzung</p>' +
				'<p class="wkf-ai-l"><span class="wkf-ai-dots" aria-hidden="true">' + dots + '</span><b>' + esc(AI_STUFE[n]) + '</b></p>' +
				(r.bild ? '<p><b>Bild im Kopf:</b> ' + esc(String(r.bild)) + '</p>' : '') +
				(r.warum ? '<p><b>Warum:</b> ' + esc(String(r.warum)) + '</p>' : '') +
				(r.tipp ? '<p><b>Mehr Würze:</b> ' + esc(String(r.tipp)) + '</p>' : '') +
				'<p class="wkf-fine">Eine Meinung von Claude, kein Urteil. Humor ist verschieden, euer Lachen zählt mehr.</p></div>';
		}
		function aiRate(id) {
			var i = ideaById(id); if (!i || !AI) return;
			var box = function () { var el = appEl.querySelector('[data-ref="ai-' + id + '"]'); if (el) el.innerHTML = aiBlock(i); };
			i.ai = { loading: true }; box();
			var prompt = 'Du hilfst in einer Familien-Übung zu Wortspielen. Aus einem Tiernamen wird durch Lautänderung ein neues Wort, das ein überraschendes Bild erzeugt.\n' +
				'Tier: ' + S.animal.original + '\nNeues Wort: ' + i.word + '\n' +
				'Prüfe zuerst genau, was in dem neuen Wort steckt: Ist es selbst oder ein Teil davon ein echtes Wort, auch aus Dialekt oder Umgangssprache (österreichisch, bairisch, schwäbisch, schweizerisch, berlinerisch, Jugendsprache)? Beispiele: Schas ist österreichisch für Furz, Gaudi bairisch für Spaß, Gschwätz schwäbisch für Gerede. Nimm die witzigste naheliegende Bedeutung und nenne sie im Feld bild.\n' +
				'Schätze dann ein, wie witzig das Bild ist, das dieses neue Wort im Kopf erzeugt. Kriterien: Wie absurd, menschlich, übertrieben oder frech (aber harmlos) ist das Bild? Gibt es das so noch nicht? Bewerte das Bild, nicht die Rechtschreibung.\n' +
				'Antworte kindgerecht, freundlich, auf Deutsch, ohne Gedankenstriche, nur als JSON: {"stufe": 1|2|3 (1 = zum Schmunzeln, 2 = witzig, 3 = sehr witzig), "bild": "ein Satz, welches Bild entsteht", "warum": "ein bis zwei Sätze, was daran witzig ist oder fehlt", "tipp": "eine konkrete Idee, wie es noch witziger wird"}';
			(AI.server ? AI.rate(S.animal.original, i.word) : AI.json(prompt, { modelTier: 'quick' })).then(function (res) {
				i.ai = { res: res || {} }; box();
				say('KI-Einschätzung: ' + (AI_STUFE[Math.max(1, Math.min(3, +(res && res.stufe) || 1))]));
			}, function (e) {
				var code = e && e.code;
				i.ai = { err: code === 'not_granted' ? 'Die KI-Einschätzung ist hier nicht freigegeben.' : code === 'rate_limited' ? 'Gerade zu viele Anfragen. Bitte später noch einmal.' : code === 'input' ? 'Die KI schaut sich nur Wörter aus Buchstaben an (bis 40 Zeichen).' : 'Das hat nicht geklappt. Später noch einmal versuchen.' };
				if (code !== 'not_granted' && code !== 'rate_limited' && code !== 'input') i.ai.retry = true;
				box();
			});
		}

		function step3() {
			var a = S.animal;
			var act = S.ideas.filter(function (i) { return !i.dropped; });
			var drop = S.ideas.filter(function (i) { return i.dropped; });
			function qrow(i, key, q, opts) {
				return '<div class="wkf-q"><span class="wkf-q-t">' + q + '</span><span class="wkf-seg3" role="group" aria-label="' + esc(q) + '">' + opts.map(function (o) {
					return '<button type="button" class="wkf-opt' + (i[key] === o[0] ? ' is-on' : '') + '" aria-pressed="' + (i[key] === o[0]) + '" data-act="rate-idea" data-val="' + i.id + '|' + key + '|' + o[0] + '">' + esc(o[1]) + '</button>';
				}).join('') + '</span></div>';
			}
			var cards = act.map(function (i) {
				var r = E.assessForm(a.original, i.word);
				var on = S.picked.indexOf(i.id) !== -1;
				var warn = '';
				if (i.picture === 'no') warn = '<p class="wkf-note">Ohne Bild bleibt es nur ein verändertes Wort. Behalten, wenn euch noch etwas einfällt, sonst ruhig verwerfen.</p>';
				else if (i.sound === 'no') warn = '<p class="wkf-note">Wenn das Original nicht mehr zu hören ist, wird das Rätsel kaum lösbar.</p>';
				return '<li class="wkf-cand' + (on ? ' is-on' : '') + '"><div class="wkf-cand-h"><span class="wkf-cand-w">' + marked(a.original, i.word) + '</span>' + (i.curated ? statusTag(i.curated.status) : '<span class="wkf-tag wkf-tag--own">Eigene Idee</span>') + '</div>' +
					'<p class="wkf-cand-from">aus ' + esc(a.original) + ' · ' + esc(E.FORM_TEXT[r.level].label) + ' <span class="wkf-dot wkf-dot--' + LEVEL_CLS[r.level] + '" aria-hidden="true"></span></p>' +
					(i.curated && i.curated.reason ? '<p class="wkf-cand-r">' + esc(i.curated.reason) + '</p>' : '') +
					qrow(i, 'sound', ICON.ohr + ' Klingt es noch nach ' + esc(a.original) + '?', [['yes', 'Ja'], ['maybe', 'Knapp'], ['no', 'Nein']]) +
					qrow(i, 'picture', ICON.auge + ' Seht ihr ein lustiges Bild im Kopf?', [['yes', 'Ja'], ['maybe', 'Ein bisschen'], ['no', 'Noch nicht']]) +
					warn +
					'<div data-ref="ai-' + i.id + '">' + aiBlock(i) + '</div>' +
					'<div class="wkf-row">' + btn(on ? '✓ Mitgenommen' : 'Mitnehmen', 'choose', { cls: on ? 'wkf-btn--dark' : 'wkf-btn--peach', val: i.id, pressed: on }) + btn('Verwerfen', 'drop', { cls: 'wkf-btn--text', val: i.id }) + '</div></li>';
			}).join('');
			return head(3, '<p class="wkf-lead">Jetzt wird sortiert. Sagt jedes Wort laut, zusammen mit dem Original. Nicht jede Idee muss gerettet werden. Ihr könnt auch mehrere mitnehmen, Bild und Rätsel baut ihr dann für jede nacheinander.</p>') +
				(act.length ? '<ul class="wkf-cands">' + cards + '</ul>' : '<p class="wkf-empty">Alle Ideen sind verworfen. ' + btn('Zurück zum Sammeln', 'goto', { cls: 'wkf-btn--text', val: 2 }) + '</p>') +
				(drop.length ? '<details class="wkf-dropped"><summary>Verworfen (' + drop.length + ')</summary><ul>' + drop.map(function (i) { return '<li><span>' + esc(i.word) + '</span>' + btn('Zurückholen', 'undrop', { cls: 'wkf-btn--text', val: i.id }) + '</li>'; }).join('') + '</ul></details>' : '') +
				'<p class="wkf-row">' + btn('Noch mehr Ideen sammeln', 'goto', { cls: 'wkf-btn--text', val: 2, iconL: ICON.zurueck }) + '</p>' +
				tipp('Unterschiedliche Meinungen sind gut. Fragt nach: „Warum findest du das lustig?“ Es gibt hier kein Richtig oder Falsch.');
		}

		function step4() {
			var a = S.animal, i = chosenIdea();
			if (!i) return head(4) + '<p>Wählt zuerst eine Idee. ' + btn('Zu Schritt 3', 'goto', { cls: 'wkf-btn--text', val: 3 }) + '</p>';
			var c = i.curated;
			var ex = c && c.hiddenClues && c.hiddenClues[0];
			return head(4) + ideaSwitch() + '<p class="wkf-lead">Was macht <b>' + esc(i.word) + '</b>? Ein kurzer Satz reicht. Er wird gleich zum versteckten Hinweis im Rätsel.</p>' +
				'<div class="wkf-chosen"><span class="wkf-chosen-w">' + marked(a.original, i.word) + '</span></div>' +
				'<div class="wkf-field"><label for="' + uid + '-was">Was macht das Tier?</label><input id="' + uid + '-was" class="wkf-input" data-in="sceneWas" value="' + esc(S.sceneWas) + '" placeholder="z. B. jodelt den ganzen Tag auf dem Berggipfel" maxlength="120"></div>' +
				(ex ? (S.showVariants ? '<p class="wkf-small">Unser Beispiel: „' + esc(ex) + '“ ' + btn('Übernehmen', 'take-was', { cls: 'wkf-btn--small wkf-btn--ghost' }) + '</p>' : '<p>' + btn('Beispiel zeigen', 'show-variants', { cls: 'wkf-btn--ghost wkf-btn--small' }) + ' <span class="wkf-small wkf-muted">Erst selbst überlegen lohnt sich.</span></p>') : '') +
				'<p class="wkf-row">' + btn('Doch eine andere Idee nehmen', 'goto', { cls: 'wkf-btn--text', val: 3, iconL: ICON.zurueck }) + '</p>' +
				tipp('Fürs Rätsel reicht eine Sache, die das Tier macht. Ausmalen, übertreiben und Geschichten erfinden kommt danach, am Ende.');
		}

		function step5() {
			var a = S.animal, i = chosenIdea();
			if (!i) return head(5) + '<p>Wählt zuerst eine Idee. ' + btn('Zu Schritt 3', 'goto', { cls: 'wkf-btn--text', val: 3 }) + '</p>';
			var c = i.curated;
			var PH = { orig: ['z. B. hat …', 'z. B. lebt …', 'z. B. kann …', 'z. B. ist …'], hid: [newPart(i.word).length < 3 ? 'z. B. macht …' : 'ohne „' + newPart(i.word) + '“ zu sagen', 'noch ein leiser Hinweis', 'noch einer'] };
			var LBL = { orig: 'Hinweis aufs Original', hid: 'Hinweis aufs Neue' };
			function clueList(arr, kind) {
				var list = '<ol class="wkf-slots" data-ref="slots-' + kind + '">' + arr.map(function (cl, k) {
					var id = uid + '-' + kind + k;
					return '<li><label class="wkf-slot-n" for="' + id + '"><span class="wkf-sr">' + LBL[kind] + ' </span>' + (k + 1) + '</label>' +
						'<input id="' + id + '" class="wkf-input" data-in="clue" data-val="' + kind + '|' + k + '" value="' + esc(cl.t) + '" placeholder="' + esc(PH[kind][k] || '') + '" maxlength="90" autocomplete="off" enterkeyhint="next">' +
						(arr.length > 1 ? '<button type="button" class="wkf-x" data-act="slot-del" data-val="' + kind + '|' + k + '" aria-label="' + LBL[kind] + ' ' + (k + 1) + ' entfernen">' + ICON.x + '</button>' : '') + '</li>';
				}).join('') + '</ol>';
				if (arr.length < MAX_SLOTS[kind]) list += btn('+ Hinweis hinzufügen', 'slot-add', { cls: 'wkf-btn--text wkf-btn--small', val: kind });
				return list;
			}
			var origSuggest = '<div data-ref="orig-sugg">' + origSuggestHtml() + '</div>';
			var hidSuggest = '';
			if (c && (c.hiddenClues || c.ladder)) {
				if (c.ladder) {
					var L = c.ladder[S.ladder];
					hidSuggest = '<div class="wkf-lab wkf-lab--ladder"><p class="wkf-lab-k">Hinweis-Labor · wie viel verrät der Hinweis?</p>' +
						'<input type="range" min="0" max="' + (c.ladder.length - 1) + '" step="1" value="' + S.ladder + '" data-in="ladder" aria-label="Stärke des Hinweises" class="wkf-range"><div class="wkf-range-l" aria-hidden="true"><span>zu vage</span><span>verrät alles</span></div>' +
						'<p class="wkf-ladder-c" data-ref="ladder-c">„' + esc(L.clue) + '“</p><p class="wkf-small" data-ref="ladder-n">' + esc(L.note) + '</p>' +
						btn('Diesen Hinweis übernehmen', 'take-ladder', { cls: 'wkf-btn--small wkf-btn--ghost' }) +
						'<p class="wkf-fine">Die Stufen sind eine redaktionelle Einschätzung, keine gemessenen Werte. Ob es passt, zeigt erst das Raten.</p></div>';
				} else {
					hidSuggest = '<p class="wkf-small">Unser Vorschlag: ' + c.hiddenClues.map(function (h, k) { return btn('„' + esc(h) + '“ übernehmen', 'take-hid', { cls: 'wkf-btn--small wkf-btn--ghost', val: k }); }).join(' ') + '</p>';
				}
				if (!S.showHidSuggest) hidSuggest = '<p>' + btn(c.ladder ? 'Hinweis-Labor öffnen' : 'Vorschlag zeigen', 'show-hid', { cls: 'wkf-btn--ghost wkf-btn--small' }) + '</p>';
			}
			return head(5) + ideaSwitch() + ('<p class="wkf-lead">' + (S.hidFirst ? 'Umgedreht geht es auch: Erst kommt leise das Neue, zum Schluss führt das Rätsel zum echten Tier.' : 'Ein gutes Rätsel führt erst zum echten Tier und bereitet dann leise das Neue vor.') + ' Schreibt jeden Hinweis so, als ginge der Satz mit „Was …“ los: <i>hat …, ist …, lebt …, kann …</i> Satzzeichen und „und“ setzt das Rätsel selbst.</p>' + (pickedIdeas().length > 1 ? '<p class="wkf-small wkf-muted">Die Hinweise aufs Original gelten für alle eure Ideen, der versteckte Hinweis gehört nur zu ' + esc(i.word) + '.</p>' : '')) +
				'<div class="wkf-build2' + (S.hidFirst ? ' is-swapped' : '') + '">' +
				'<section class="wkf-cgroup wkf-cgroup--o" aria-labelledby="' + uid + '-go"><h3 id="' + uid + '-go"><i></i>Führt zum Original</h3><p class="wkf-small">Zwei Hinweise, die zu <b>' + esc(a.original) + '</b> führen.</p>' + clueList(S.orig, 'orig') + origSuggest + '</section>' +
				'<section class="wkf-cgroup wkf-cgroup--h" aria-labelledby="' + uid + '-gh"><h3 id="' + uid + '-gh"><i></i>Bereitet das Neue vor</h3><p class="wkf-small">' + (newPart(i.word).length < 3 ? 'Ein Hinweis darauf, was <b>' + esc(i.word) + '</b> macht.' : 'Ein Hinweis auf <b>' + esc(newPart(i.word)) + '</b>, ohne das Wort zu sagen.') + '</p>' + clueList(S.hid, 'hid') + hidSuggest + '</section>' +
				'</div>' +
				'<div class="wkf-preview"><div class="wkf-prev-h"><p class="wkf-sub">Euer Rätsel</p>' + (S.riddleOwn ? '' : btn('Reihenfolge tauschen', 'swap-order', { cls: 'wkf-btn--text wkf-btn--small', iconL: ICON.tausch, pressed: !!S.hidFirst })) + '</div>' +
				'<div data-ref="riddle-out">' + riddleOut() + '</div>' +
				'<label class="wkf-switch"><input type="checkbox" data-act="riddle-own"' + (S.riddleOwn ? ' checked' : '') + '><span>Selbst formulieren</span></label>' +
				(S.riddleOwn ? '<label class="wkf-sr" for="' + uid + '-rt">Rätsel selbst formulieren</label><textarea id="' + uid + '-rt" class="wkf-input wkf-ta" data-in="riddleText" rows="3" maxlength="300">' + esc(S.riddleText) + '</textarea>' : '') +
				'<div data-ref="riddle-checks">' + riddleChecks() + '</div></div>' +
				tipp('Kinder finden oft zuerst den Hinweis, der alles verrät. Das ist kein Fehler, sondern ein guter Anlass: „Was könnten wir sagen, damit es noch ein Geheimnis bleibt?“');
		}
		function origSuggestHtml() {
			var extras = origExtras();
			return extras.length ? '<p class="wkf-small wkf-sugg-row">Noch ein Vorschlag: ' + extras.map(function (t) { return btn('„' + esc(t) + '“ übernehmen', 'take-orig', { cls: 'wkf-btn--small wkf-btn--ghost', val: t }); }).join(' ') + '</p>' : '';
		}
		function riddleOut() {
			var r = currentRiddle();
			if (!r) return '<p class="wkf-empty">Tragt oben eure Hinweise ein, das Rätsel entsteht hier.</p>';
			if (S.riddleOwn) return '<p class="wkf-riddle wkf-riddle--sm">' + esc(r) + '</p>';
			return '<p class="wkf-riddle wkf-riddle--sm">' + E.composeRiddle(activeOrig(), activeHid(), null, S.hidFirst).map(function (p) {
				return p.kind ? '<span class="wkf-cl wkf-cl--' + p.kind + '">' + esc(p.text) + '</span>' : esc(p.text);
			}).join('') + '</p>';
		}
		function riddleChecks() {
			var i = chosenIdea(); if (!i) return '';
			var out = [];
			if (!S.riddleOwn) {
				var b = E.riddleBalance(activeOrig().length, activeHid().length);
				out.push('<p class="wkf-check ' + (b.ok ? 'is-ok' : 'is-hint') + '">' + esc(b.text) + '</p>');
			}
			var texts = S.riddleOwn ? [S.riddleText] : activeOrig().concat(activeHid());
			var rv = E.checkDirectReveal(newPart(i.word), texts);
			if (rv.revealed) out.push('<p class="wkf-check is-warn"><b>Achtung, Pointe verraten?</b> „' + esc(rv.hits[0].clue) + '“ enthält schon „' + esc(newPart(i.word)) + '“. Lässt es sich umschreiben?</p>');
			var full = E.checkDirectReveal(i.word, texts);
			if (!rv.revealed && full.revealed) out.push('<p class="wkf-check is-warn">Das Rätsel nennt die Lösung wörtlich.</p>');
			return out.join('');
		}

		function step6() {
			var a = S.animal, i = chosenIdea();
			if (!i) return head(6) + '<p>Wählt zuerst eine Idee. ' + btn('Zu Schritt 3', 'goto', { cls: 'wkf-btn--text', val: 3 }) + '</p>';
			var r = currentRiddle();
			var qs = [
				['similar', 'Klingt ähnlich?', 'Hört man ' + a.original + ' noch heraus?'],
				['different', 'Denkt anders?', 'Entsteht ein neues, überraschendes Bild?'],
				['spice', 'Hat Würze?', 'Ist etwas Absurdes, Freches oder Bekanntes dabei?'],
			];
			var rows = qs.map(function (q) {
				var v = S.ratings[q[0]];
				var dots = '';
				for (var k = 1; k <= 5; k++) dots += '<button type="button" class="wkf-r' + (v >= k ? ' is-on' : '') + '" data-act="rate" data-val="' + q[0] + '|' + k + '" aria-pressed="' + (v === k) + '" aria-label="' + esc(q[1]) + ' ' + k + ' von 5"></button>';
				return '<li class="wkf-rate"><div><b>' + esc(q[1]) + '</b><span>' + esc(q[2]) + '</span></div><div class="wkf-rdots" role="group" aria-label="' + esc(q[1]) + '"><span class="wkf-rl">wenig</span>' + dots + '<span class="wkf-rl">sehr</span></div></li>';
			}).join('');
			var g = S.ratings.guessed;
			rows += '<li class="wkf-rate"><div><b>Konntest du es erraten?</b></div><div class="wkf-row" role="group" aria-label="Konntest du es erraten?">' +
				btn('Ja', 'rate-yn', { cls: 'wkf-btn--small wkf-btn--ghost' + (g === 'yes' ? ' is-on' : ''), val: 'yes', pressed: g === 'yes' }) +
				btn('Nein', 'rate-yn', { cls: 'wkf-btn--small wkf-btn--ghost' + (g === 'no' ? ' is-on' : ''), val: 'no', pressed: g === 'no' }) + '</div></li>';
			var hints = E.getRevisionHints(S.ratings);
			var hintHtml = hints.length ? '<ul class="wkf-rev">' + hints.map(function (h) { return '<li><span>' + esc(h.text) + '</span>' + btn('Zu Schritt ' + h.step, 'goto', { cls: 'wkf-btn--text', val: h.step, icon: ICON.pfeil }) + '</li>'; }).join('') + '</ul>' : '';
			var list = pickedIdeas(), nx = nextPicked();
			var ready = list.filter(function (x) { return !!riddleOf(workOf(x)); });
			var multi = '';
			if (list.length > 1) {
				multi = '<div class="wkf-multi">' +
					(nx ? '<p><b>Noch nicht fertig?</b> Als Nächstes: Bild und Rätsel für <b>' + esc(nx.word) + '</b>.</p>' + btn('Weiter mit ' + esc(nx.word), 'next-idea', { cls: 'wkf-btn--dark', icon: ICON.pfeil }) : '') +
					(ready.length > 1 ? '<p>' + ready.length + ' Rätsel sind fertig. Ihr könnt sie nacheinander raten lassen.</p>' + btn('Alle ' + ready.length + ' Rätsel nacheinander spielen', 'play-all', { cls: 'wkf-btn--peach', iconL: ICON.auge }) : '') +
					'</div>';
			}
			return head(6) + ideaSwitch() + '<p class="wkf-lead">Fertig zum Ausprobieren. Im Spielmodus sieht man nur das Rätsel, die Lösung erst nach dem Aufdecken.</p>' +
				'<div class="wkf-final"><p class="wkf-riddle">' + esc(r) + '</p><p class="wkf-final-a">Lösung: <b>' + marked(a.original, i.word) + '</b> · aus ' + esc(a.original) + '</p>' + (sceneText() ? '<p class="wkf-small">' + esc(sceneText()) + '</p>' : '') +
				'<div class="wkf-row">' + btn('Verdeckt spielen', 'play-own', { cls: 'wkf-btn--peach', iconL: ICON.auge }) + btn('Als Link schicken', 'share-link', { cls: 'wkf-btn--ghost', iconL: ICON.pfeil }) + btn('Rätsel kopieren', 'copy', { cls: 'wkf-btn--ghost', iconL: ICON.kopie }) + '</div><p class="wkf-small" data-ref="copyinfo" aria-live="polite"></p>' +
				'<div class="wkf-cardbox"><p class="wkf-sub">Rätselkarte <span class="wkf-small wkf-muted">Rätsel vorn, Auflösung auf dem Kopf. Zum Ausdrucken, Verschicken oder fürs Witzbuch. Im PDF ist der Link klickbar.</span></p><div class="wkf-row">' + btn('Karte als Bild', 'card-dl', { cls: 'wkf-btn--ghost', iconL: ICON.dl }) + btn('Als PDF', 'card-pdf', { cls: 'wkf-btn--ghost', iconL: ICON.dl }) + (CAN_SHARE ? btn('Teilen', 'card-share', { cls: 'wkf-btn--ghost' }) : '') + '</div><p class="wkf-small" data-ref="cardinfo" aria-live="polite"></p></div></div>' + multi +
				'<div class="wkf-selfcheck"><p class="wkf-sub">Wie gut sitzt es? <span class="wkf-small wkf-muted">Freiwillig. Eure eigene Einschätzung, kein Punktestand.</span></p><ul class="wkf-rates">' + rows + '</ul>' + hintHtml + '</div>' +
				'<div class="wkf-after"><div><p class="wkf-sub">Danach weiterspinnen</p><p class="wkf-small">Das Rätsel steht. Jetzt darf es wild werden: Malt ' + esc(i.word) + ', erfindet eine kleine Geschichte dazu oder schreibt alles ins Witzbuch.</p>' +
				'<ul class="wkf-spin">' + ['absurdity', 'exaggeration', 'anthropomorphism'].map(function (id) { var sp = spice(id); return sp ? '<li><b>' + esc(sp.label) + ':</b> ' + esc(sp.question) + '</li>' : ''; }).join('') + '</ul>' +
				'<p class="wkf-small">Und dann tauschen: Jetzt erfindet die andere Person.</p></div>' +
				btn('Rollen tauschen: neue Runde', 'swap', { cls: 'wkf-btn--dark', iconL: ICON.tausch }) + '</div>';
		}


		/* ---------- Rätselkarte (Bild zum Herunterladen, wird im Browser gezeichnet, nichts wird gesendet) ---------- */
		var DL = null;
		try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(function (x) { DL = x || null; }, function () {}); } catch (e) {}
		function cssVar(n, d) { try { var v = getComputedStyle(root).getPropertyValue(n).trim(); return v || d; } catch (e) { return d; } }
		function wrapLines(ctx, text, maxW) {
			var words = String(text).split(/\s+/), lines = [], line = '';
			words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
			if (line) lines.push(line);
			return lines;
		}
		function fitText(ctx, text, font, maxW, maxH, big, small, lh) {
			for (var size = big; size >= small; size -= 2) {
				ctx.font = font.replace('#', size + 'px');
				var ls = wrapLines(ctx, text, maxW);
				if (ls.length * size * lh <= maxH) return { size: size, lines: ls };
			}
			ctx.font = font.replace('#', small + 'px');
			return { size: small, lines: wrapLines(ctx, text, maxW) };
		}
		function drawCard(it) {
			var W = 1080, H = 1350, P = 84;
			var ink = '#0b303b', paper = '#fef4ee', lime = '#e2fdc7', peach = '#ff9c61', indigo = '#5454d2', muted = '#3a5560';
			var disp = cssVar('--wkf-display', 'Montserrat, Arial, sans-serif'), txt = cssVar('--wkf-text', 'Nunito, Arial, sans-serif');
			var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 40px ' + disp), document.fonts.load('700 30px ' + disp), document.fonts.load('400 30px ' + txt)]).catch(function () {}) : Promise.resolve();
			var logoEl = document.querySelector('.dh-logo img');
			var logo = new Promise(function (res) {
				if (!logoEl || !logoEl.src) return res(null);
				var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = logoEl.src;
			});
			return Promise.all([fontsReady, logo]).then(function (r) {
				var im = r[1];
				var c = document.createElement('canvas'); c.width = W; c.height = H;
				var x = c.getContext('2d');
				x.fillStyle = paper; x.fillRect(0, 0, W, H);
				x.textBaseline = 'alphabetic';
				/* Kopf: Rubrik-Badge links, Logo rechts */
				x.font = '700 26px ' + disp;
				var badge = 'WORTSPIEL-KUNG-FU', bw = x.measureText(badge).width + 44;
				x.fillStyle = lime; x.strokeStyle = ink; x.lineWidth = 3;
				x.beginPath(); if (x.roundRect) x.roundRect(P, P, bw, 56, 28); else x.rect(P, P, bw, 56); x.fill(); x.stroke();
				x.fillStyle = ink; x.fillText(badge, P + 22, P + 38);
				if (im) { var lh = 64, lw = im.naturalWidth * lh / im.naturalHeight; x.drawImage(im, W - P - lw, P - 4, lw, lh); }
				else { x.font = '800 34px ' + disp; x.textAlign = 'right'; x.fillText('De:Humore', W - P, P + 40); x.textAlign = 'left'; }
				/* Frage */
				x.fillStyle = indigo; x.font = '800 30px ' + disp;
				x.fillText('Welches Tier steckt hier drin?', P, 290);
				/* Rätsel */
				x.fillStyle = ink;
				var q = fitText(x, it.riddle, '800 # ' + disp, W - 2 * P, 520, 66, 36, 1.22);
				x.font = '800 ' + q.size + 'px ' + disp;
				var y = 290 + 40 + q.size;
				q.lines.forEach(function (l) { x.fillText(l, P, y); y += q.size * 1.22; });
				/* Lösung: Feld unten, auf dem Kopf (zum Umdrehen) */
				var bx = P, by = 930, bwid = W - 2 * P, bh = 250;
				x.fillStyle = 'rgba(11,48,59,.12)';
				x.beginPath(); if (x.roundRect) x.roundRect(bx + 12, by + 12, bwid, bh, 24); else x.rect(bx + 12, by + 12, bwid, bh); x.fill();
				x.fillStyle = lime; x.strokeStyle = ink; x.lineWidth = 3;
				x.beginPath(); if (x.roundRect) x.roundRect(bx, by, bwid, bh, 24); else x.rect(bx, by, bwid, bh); x.fill(); x.stroke();
				x.save(); x.translate(bx + bwid / 2, by + bh / 2); x.rotate(Math.PI); x.textAlign = 'center';
				x.fillStyle = muted; x.font = '700 24px ' + disp; x.fillText('AUFLÖSUNG', 0, -58);
				x.fillStyle = ink;
				var a = fitText(x, it.word, '800 # ' + disp, bwid - 80, 80, 64, 34, 1.1);
				x.font = '800 ' + a.size + 'px ' + disp; x.fillText(a.lines.join(' '), 0, 16);
				x.fillStyle = muted; x.font = '400 28px ' + txt; x.fillText('aus „' + it.original + '“', 0, 72);
				x.restore();
				x.fillStyle = muted; x.font = '400 24px ' + txt; x.textAlign = 'center';
				x.fillText('Zum Auflösen die Karte umdrehen', W / 2, by - 26);
				/* Fuß */
				x.textAlign = 'left'; x.fillStyle = ink; x.font = '700 24px ' + disp;
				x.fillText('De:Humore · Dr. Bastian Mayerhofer', P, H - 72);
				x.textAlign = 'right'; x.fillStyle = muted; x.font = '400 22px ' + txt;
				x.fillText(CARD_CTA, W - P, H - 106);
				x.fillStyle = indigo; x.font = '700 24px ' + disp;
				x.fillText(CARD_URL_TXT, W - P, H - 72);
				var uw = x.measureText(CARD_URL_TXT).width;
				c.wkfLink = [W - P - uw - 8, H - 132, W - P + 8, H - 58];
				return c;
			});
		}
		var CARD_CTA = 'Lust auf ein eigenes Rätsel?', CARD_URL_TXT = 'dehumore.com/wortspiel-kung-fu', CARD_URL = 'https://dehumore.com/wortspiel-kung-fu/';
		var SHARE_TXT = 'Welches Tier steckt hier drin? Lust auf ein eigenes Rätsel: ' + CARD_URL;
		function packRiddle(it) {
			var j = JSON.stringify({ r: it.riddle, w: it.word, o: it.original, s: it.segments || [it.original] });
			return CARD_URL + '#r=' + btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
		}
		function unpackRiddle(h) {
			try {
				var m = /[#&]r=([A-Za-z0-9_-]+)/.exec(h || ''); if (!m) return null;
				var b = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
				var o = JSON.parse(decodeURIComponent(escape(atob(b))));
				function str(x, n) { return typeof x === 'string' && x.trim() && x.length <= n ? x.trim() : null; }
				var r = str(o.r, 300), w = str(o.w, 40), og = str(o.o, 40);
				if (!r || !w || !og) return null;
				var sg = Array.isArray(o.s) && o.s.length <= 4 && o.s.every(function (x) { return typeof x === 'string' && x.length <= 40; }) && o.s.join('') === og ? o.s : [og];
				return { riddle: r, word: w, original: og, segments: sg, shared: true };
			} catch (e) { return null; }
		}
		function clearHash() { try { if (/[#&]r=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
		function sendText(text, url, info) {
			var full = url ? text + ' ' + url : text;
			if (navigator.share) {
				var data = url ? { text: text, url: url } : { text: text };
				return navigator.share(data).catch(function () {});
			}
			var wa = 'https://wa.me/?text=' + encodeURIComponent(full);
			if (info) {
				var done = function (ok) { info.innerHTML = (ok ? 'Link kopiert. ' : '') + '<a href="' + wa + '" target="_blank" rel="noopener">Per WhatsApp schicken</a>'; };
				if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(full).then(function () { done(true); }, function () { done(false); });
				else done(false);
			} else window.open(wa, '_blank', 'noopener');
		}
		function canvasBlob(c, type, q) { return new Promise(function (res) { c.toBlob(function (b) { res(b); }, type, q); }); }
		/* Kleines PDF: Karte als Bild, Link unten klickbar */
		function cardPdf(c) {
			var url = c.toDataURL('image/jpeg', 0.92), bin = atob(url.split(',')[1]), img = new Uint8Array(bin.length);
			for (var i = 0; i < bin.length; i++) img[i] = bin.charCodeAt(i);
			var W = c.width, H = c.height, pw = 432, ph = 540, k = pw / W, L = c.wkfLink;
			var r = [L[0] * k, (H - L[3]) * k, L[2] * k, (H - L[1]) * k].map(function (v) { return v.toFixed(2); }).join(' ');
			var cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im1 Do Q';
			var parts = [], offs = [], len = 0;
			function add(x) { if (typeof x === 'string') { var u = new Uint8Array(x.length); for (var j = 0; j < x.length; j++) u[j] = x.charCodeAt(j) & 255; x = u; } parts.push(x); len += x.length; }
			function obj(n, body, stream) { offs[n] = len; add(n + ' 0 obj\n' + body + '\n'); if (stream) { add('stream\n'); add(stream); add('\nendstream\n'); } add('endobj\n'); }
			add('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
			obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
			obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
			obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>');
			obj(4, '<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + H + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>', img);
			obj(5, '<< /Length ' + cs.length + ' >>', cs);
			obj(6, '<< /Type /Annot /Subtype /Link /Rect [' + r + '] /Border [0 0 0] /A << /S /URI /URI (' + CARD_URL + ') >> >>');
			var xref = len, t = 'xref\n0 7\n0000000000 65535 f \n';
			for (var n = 1; n <= 6; n++) t += ('0000000000' + offs[n]).slice(-10) + ' 00000 n \n';
			add(t + 'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
			return new Blob(parts, { type: 'application/pdf' });
		}
		function cardName(it) { return 'raetselkarte-' + String(it.word).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
		function cardInfo(t) { var el = appEl.querySelector('[data-ref="cardinfo"]'); if (el) el.textContent = t; }
		function downloadCard(it, share, pdf) {
			if (!it || !it.riddle) return;
			cardInfo('Karte wird gezeichnet …');
			drawCard(it).then(function (c) {
				return pdf ? cardPdf(c) : canvasBlob(c, 'image/png');
			}).then(function (blob) {
				if (!blob) throw new Error('blob');
				var name = cardName(it) + (pdf ? '.pdf' : '.png');
				if (share && navigator.canShare) {
					var f = new File([blob], name, { type: 'image/png' });
					var data = { files: [f], title: 'Rätselkarte', text: SHARE_TXT };
					if (navigator.canShare(data)) return navigator.share(data).then(function () { cardInfo(''); }, function () { cardInfo(''); });
				}
				if (DL && DL.save) return DL.save({ filename: name, data: blob }).then(function () { cardInfo('Gespeichert.'); }, function () { cardInfo('Nicht gespeichert.'); });
				var u = URL.createObjectURL(blob), aEl = document.createElement('a');
				aEl.href = u; aEl.download = name; document.body.appendChild(aEl); aEl.click(); aEl.remove();
				setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
				cardInfo('Die Karte ist heruntergeladen.'); say('Rätselkarte heruntergeladen');
			}).catch(function () { cardInfo('Das hat nicht geklappt. Bitte noch einmal versuchen.'); });
		}
		var CAN_SHARE = false;
		try { CAN_SHARE = !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] })); } catch (e) { CAN_SHARE = false; }

		/* ---------- Spielmodus ---------- */
		function explain(it) {
			var segs = it.segments || [it.original], w = it.word, wl = w.toLowerCase();
			if (segs.length > 1) {
				var rest = segs.slice(1).join('');
				if (wl.slice(-rest.length) === rest.toLowerCase()) return 'Aus „' + segs[0] + '“ wird „' + w.slice(0, w.length - rest.length) + '“.';
				if (wl.indexOf(segs[0].toLowerCase()) === 0) return 'Aus „' + rest + '“ wird „' + w.slice(segs[0].length) + '“.';
			}
			var d = E.diffParts(it.original, w);
			if (d.removed && d.added) return 'Aus „' + d.removed + '“ wird „' + d.added + '“.';
			if (d.added) return '„' + d.added + '“ ist dazugekommen.';
			return '„' + d.removed + '“ ist weggefallen.';
		}
		/* items: Liste der Rätsel, idx: Start; loop: nach dem letzten wieder von vorn (Detektiv) */
		function openPlay(items, idx, loop) {
			S.play = { items: items, idx: idx || 0, loop: !!loop, item: items[idx || 0], phase: 0, feedback: null, funny: null };
			S.lastFocus = document.activeElement;
			items.forEach(function (it) { if (it.own) remember(it); });
			renderPlay();
			playEl.hidden = false;
			appEl.setAttribute('inert', '');
			document.documentElement.classList.add('wkf-noscroll');
			var f = playEl.querySelector('[data-focus]'); if (f) f.focus();
		}
		function closePlay() {
			S.play = null;
			playEl.hidden = true; playEl.innerHTML = '';
			appEl.removeAttribute('inert');
			document.documentElement.classList.remove('wkf-noscroll');
			render();
			if (S.lastFocus && document.body.contains(S.lastFocus)) S.lastFocus.focus();
		}
		function renderPlay() {
			var p = S.play, it = p.item;
			var h = '<div class="wkf-play-in' + (p.phase === 1 ? ' is-bam' : '') + '" role="dialog" aria-modal="true" aria-labelledby="' + uid + '-pt">' +
				'<div class="wkf-play-top"><span class="wkf-play-k">' + (it.shared ? 'Ein Rätsel für dich' : 'Spielmodus · verdeckt') + (p.items.length > 1 && !p.loop ? ' · Rätsel ' + (p.idx + 1) + ' von ' + p.items.length : '') + '</span>' + btn('Schließen', 'play-close', { cls: 'wkf-btn--onDark wkf-btn--small', iconL: ICON.x }) + '</div>' +
				'<div class="wkf-play-body">';
			if (p.phase === 0) {
				// Phase 0: nur das Rätsel
				h += '<p class="wkf-play-hint">' + (it.shared ? 'Dir hat jemand ein Tierrätsel geschickt. Welches Tier steckt hier drin?' : 'Vorlesen. Wer rät, sagt seine Idee laut.') + '</p>' +
					'<h2 class="wkf-play-q" id="' + uid + '-pt" tabindex="-1" data-focus>' + esc(it.riddle) + '</h2>' +
					'<div class="wkf-row wkf-row--c">' + btn('Auflösen', 'play-reveal', { cls: 'wkf-btn--peach wkf-btn--big', iconL: ICON.auge }) + '</div>';
			} else if (p.phase === 1) {
				// Phase 1: nur das Wort, voller Fokus, ohne Markierung
				h += '<p class="wkf-play-qs">' + esc(it.riddle) + '</p>' +
					'<h2 class="wkf-play-bam" id="' + uid + '-pt" tabindex="-1" data-focus>' + esc(it.word) + '</h2>' +
					'<div class="wkf-row wkf-row--c wkf-play-next">' + btn(it.own ? 'Was wurde verändert?' : 'Und welches echte Tier steckt drin?', 'play-orig', { cls: 'wkf-btn--onDark' }) + '</div>';
			} else {
				// Phase 2: Erklärung mit Markierung
				h += '<p class="wkf-play-qs">' + esc(it.riddle) + '</p>' +
					'<h2 class="wkf-play-a" id="' + uid + '-pt" tabindex="-1" data-focus>' + marked(it.original, it.word) + '</h2>' +
					'<div class="wkf-play-ex"><p><b>' + esc(it.original) + '</b> → <b>' + esc(it.word) + '</b></p><p>' + esc(explain(it)) + '</p>' +
					(it.scene ? '<p class="wkf-play-scene">' + esc(it.scene) + '</p>' : '') + '</div>';
				var sk = '';
				for (var k = 1; k <= 7; k++) sk += '<button type="button" class="wkf-sk' + (+p.funny === k ? ' is-on' : '') + '" data-act="play-funny" data-val="' + k + '" aria-pressed="' + (+p.funny === k) + '" aria-label="' + k + ' von 7' + (k === 1 ? ', gar nicht witzig' : k === 7 ? ', sehr witzig' : '') + '">' + k + '</button>';
				var fq = it.shared ? 'Wie witzig findest du es?' : 'Wie witzig fandet ihr es?';
				h += '<div class="wkf-play-fb" role="group" aria-label="' + fq + ' 1 gar nicht, 7 sehr"><p>' + fq + '</p><div class="wkf-skala"><div class="wkf-sk-row">' + sk + '</div><div class="wkf-sk-ends" aria-hidden="true"><span>gar nicht</span><span>sehr witzig</span></div></div>' +
					(p.funny && !it.shared ? '<p class="wkf-play-fbt">' + esc(E.funnyFeedback(+p.funny <= 2 ? 'little' : +p.funny <= 5 ? 'some' : 'very').replace(/^[^:]+: /, '')) + '</p>' : '') +
					'<p class="wkf-play-fine">' + (it.shared ? 'Nichts davon wird gespeichert. Ob du antwortest, entscheidest du.' : 'Nur für euch: Nichts davon wird gespeichert.') + '</p></div>';
				if (it.shared) {
					h += '<div class="wkf-row wkf-row--c">' + btn('Antwort zurückschicken', 'share-back', { cls: 'wkf-btn--peach', iconL: ICON.pfeil }) + '</div>' +
						'<p class="wkf-play-own"><button type="button" class="wkf-btn wkf-btn--text wkf-btn--onDarkText" data-act="own-start"><span>Lust auf ein eigenes Rätsel? Hier bauen</span></button></p>';
					h += '</div></div>'; playEl.innerHTML = h; return;
				}
				var more = p.loop || p.idx < p.items.length - 1;
				var nextBtn = more ? btn(p.loop ? 'Nächstes Rätsel' : 'Nächstes Rätsel (' + (p.idx + 2) + ' von ' + p.items.length + ')', 'play-next', { cls: 'wkf-btn--peach', icon: ICON.pfeil }) : '';
				h += '<div class="wkf-row wkf-row--c">' + nextBtn + (it.own ? (more ? '' : btn('Rollen tauschen: neue Runde', 'swap', { cls: 'wkf-btn--peach', iconL: ICON.tausch })) + btn('Rätsel überarbeiten', 'play-edit', { cls: 'wkf-btn--onDark' }) : '') + '</div>';
			}
			h += '</div></div>';
			playEl.innerHTML = h;
			var bam = playEl.querySelector('.wkf-play-bam');
			if (bam) { // Wort so groß wie möglich, ohne Umbruch
				bam.style.whiteSpace = 'nowrap';
				var max = Math.min(playEl.clientWidth - 40, 1000), size = 160;
				bam.style.fontSize = size + 'px';
				var w = bam.scrollWidth;
				if (w > max) size = Math.max(36, Math.floor(size * max / w));
				bam.style.fontSize = size + 'px';
				if (size === 36) bam.style.whiteSpace = 'normal';
			}
		}

		/* ---------- Rendern ---------- */
		function render(focus) {
			var body = S.view === 'start' ? viewStart() : S.view === 'tut' ? viewTut() : S.view === 'cards' ? viewCards() : viewBuild();
			appEl.innerHTML = viewTop() + '<div class="wkf-view wkf-view--' + S.view + '">' + body + '</div>';
			if (focus) {
				var f = appEl.querySelector('[data-focus]');
				if (f) {
					f.focus({ preventScroll: true });
					var r = root.getBoundingClientRect();
					var head = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--head-h'), 10) || 76;
					if (r.top < head || r.top > window.innerHeight * 0.5) {
						window.scrollTo({ top: window.scrollY + r.top - head - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
					}
				}
			}
		}
		function go(step) {
			if (step === 5 && S.sceneWas && S.sceneWas.trim() && !filled(S.hid).length) { S.hid[0].t = E.cleanClue(S.sceneWas); saveWork(); }
			S.step = step; S.maxStep = Math.max(S.maxStep, step);
			render(true);
		}

		/* ---------- Ereignisse ---------- */
		function handle(act, val, el) {
			var i, parts;
			switch (act) {
				case 'home': S.view = 'start'; S.confirmReset = false; render(true); break;
				case 'go-tut': S.view = 'tut'; S.tut = 0; S.tutRevealed = false; render(true); break;
				case 'go-cards': S.view = 'cards'; render(true); break;
				case 'go-build': S.view = 'build'; render(true); break;
				case 'tut-reveal': S.tutRevealed = true; render(); var nb = appEl.querySelector('.wkf-answer'); if (nb) nb.focus({ preventScroll: true }); break;
				case 'tut-next': S.tut++; render(true); break;
				case 'tut-prev': S.tut--; render(true); break;
				case 'reset': S.confirmReset = true; render(); var y = appEl.querySelector('[data-act="reset-yes"]'); if (y) y.focus(); break;
				case 'reset-no': S.confirmReset = false; render(); break;
				case 'reset-yes': fresh(true); S.view = 'build'; render(true); say('Neue Runde.'); break;
				case 'goto': go(parseInt(val, 10)); break;
				case 'next':
					if (!canNext()) break;
					if (S.step === 3 && S.picked.indexOf(S.chosen) === -1) loadWork(pickedIdeas()[0].id);
					go(S.step + 1); break;
				case 'prev': go(Math.max(1, S.step - 1)); break;
				case 'animal':
					S.rolled = false;
					var t = E.findAnimal(D, val);
					if (S.animal && S.animal.id !== val && S.ideas.length) say('Neues Tier, neue Ideenliste.');
					setAnimal({ id: t.id, original: t.original, article: t.article, segments: t.segments, originalClues: t.originalClues });
					go(2); break;
				case 'own-animal': ownAnimal(); break;
				case 'random': rollAnimal(); break;
				case 'add-idea': addDraft(); break;
				case 'take': var r = addIdea(val, 'curated'); render(); say(r.msg); break;
				case 'drop':
					if (S.picked.indexOf(+val) !== -1) togglePick(+val);
					for (i = 0; i < S.ideas.length; i++) if (S.ideas[i].id === +val) S.ideas[i].dropped = true;
					render(); say('Verworfen.'); break;
				case 'undrop': for (i = 0; i < S.ideas.length; i++) if (S.ideas[i].id === +val) S.ideas[i].dropped = false; render(); break;
				case 'tile':
					S.tile = S.tile === +val ? -1 : +val; S.tileMode = 'swap'; updateWorkshop();
					if (S.tile >= 0) refocus('[data-act="tile"][data-val="' + val + '"]'); break;
				case 'tile-ins': S.tileMode = S.tileMode === val ? 'swap' : val; updateWorkshop(); refocus('[data-act="tile-ins"][data-val="' + val + '"]'); break;
				case 'tile-put':
				case 'tile-del':
					var ts = laute(S.draft), at = S.tile;
					if (at < 0 || !ts[at]) break;
					if (act === 'tile-del') { ts.splice(at, 1); S.tile = -1; }
					else if (S.tileMode === 'before') { ts.splice(at, 0, val); }
					else if (S.tileMode === 'after') { ts.splice(at + 1, 0, val); S.tile = at + 1; }
					else ts[at] = (at === 0 || /\s$/.test(ts[at - 1] || '')) && /^\p{Lu}/u.test(ts[at]) ? val.charAt(0).toUpperCase() + val.slice(1) : val;
					if (act === 'tile-put' && S.tileMode === 'before') S.tile = at;
					S.tileMode = 'swap';
					setDraft(ts.join('').replace(/^\p{Ll}/u, function (c) { return c.toUpperCase(); }));
					updateWorkshop(); say('Jetzt: ' + S.draft);
					if (S.tile >= 0) refocus('[data-act="tile"][data-val="' + S.tile + '"]'); break;
				case 'undo': if (S.hist.length) { S.draft = S.hist.pop(); S.tile = -1; updateWorkshop(); say('Rückgängig: ' + S.draft); refocus('[data-act="undo"]'); } break;
				case 'onset': setDraft(val); S.tile = -1; S.onsetOpen = true; updateWorkshop(); say('Jetzt: ' + S.draft); break;
				case 'onset-seg': S.onsetSeg = +val; S.onsetOpen = true; render(); refocus('[data-act="onset-seg"][data-val="' + val + '"]'); break;
				case 'help': S.help = Math.min(3, S.help + 1); render(); break;
				case 'rate-idea':
					parts = val.split('|');
					for (i = 0; i < S.ideas.length; i++) if (S.ideas[i].id === +parts[0]) S.ideas[i][parts[1]] = S.ideas[i][parts[1]] === parts[2] ? null : parts[2];
					render(); refocus('[data-act="rate-idea"][data-val="' + val + '"]'); break;
				case 'choose':
					var added = togglePick(+val); render(); refocus('[data-act="choose"][data-val="' + val + '"]');
					say(added ? 'Mitgenommen. ' + S.picked.length + (S.picked.length === 1 ? ' Idee' : ' Ideen') + ' ausgewählt.' : 'Nicht mehr ausgewählt.'); break;
				case 'ai-rate': aiRate(+val); break;
				case 'work-on': loadWork(+val); render(); refocus('[data-act="work-on"][data-val="' + val + '"]'); say('Jetzt: ' + chosenIdea().word); break;
				case 'next-idea': var nxi = nextPicked(); if (nxi) { loadWork(nxi.id); go(4); say('Weiter mit ' + nxi.word); } break;
				case 'play-all':
					var all = pickedIdeas().map(playItemOf).filter(function (x) { return !!x.riddle; });
					if (all.length) openPlay(all, 0, false); break;
				case 'spice':
					var k = S.spices.indexOf(val);
					if (k === -1) S.spices.push(val); else S.spices.splice(k, 1);
					render(); refocus('[data-act="spice"][data-val="' + val + '"]'); break;
				case 'show-variants': S.showVariants = true; render(); break;
				case 'take-scene': S.scene = S._variants[+val].text; render(); refocus('#' + uid + '-scene'); break;
				case 'take-was': var tw = chosenIdea(); if (tw && tw.curated && tw.curated.hiddenClues) { S.sceneWas = tw.curated.hiddenClues[0]; render(); refocus('#' + uid + '-was'); } break;
				case 'swap-order': S.hidFirst = !S.hidFirst; render(); refocus('[data-act="swap-order"]'); say(S.hidFirst ? 'Umgedreht: erst das Neue, dann das Original.' : 'Wieder: erst das Original, dann das Neue.'); break;
				case 'slot-add':
					if (S[val].length < MAX_SLOTS[val]) S[val].push({ t: '' });
					render(); refocus('#' + uid + '-' + val + (S[val].length - 1)); say('Neues Feld für einen Hinweis.'); break;
				case 'slot-del':
					parts = val.split('|');
					if (S[parts[0]].length > 1) S[parts[0]].splice(+parts[1], 1);
					render(); refocus('#' + uid + '-' + parts[0] + Math.max(0, +parts[1] - 1)); say('Hinweis entfernt.'); break;
				case 'take-orig': takeClue('orig', val); break;
				case 'show-hid': S.showHidSuggest = true; render(); break;
				case 'take-hid': takeClue('hid', chosenIdea().curated.hiddenClues[+val]); break;
				case 'take-ladder': takeClue('hid', chosenIdea().curated.ladder[S.ladder].clue); break;
				case 'riddle-own':
					S.riddleOwn = el.checked;
					if (S.riddleOwn && !S.riddleText) S.riddleText = builtRiddle();
					render(); if (S.riddleOwn) refocus('#' + uid + '-rt'); break;
				case 'rate-yn': S.ratings.guessed = S.ratings.guessed === val ? null : val; render(); refocus('[data-act="rate-yn"][data-val="' + val + '"]'); break;
				case 'rate':
					parts = val.split('|');
					S.ratings[parts[0]] = S.ratings[parts[0]] === +parts[1] ? null : +parts[1];
					render(); refocus('[data-act="rate"][data-val="' + val + '"]'); break;
				case 'copy': copy(); break;
				case 'card-dl': case 'card-share': case 'card-pdf': var ci = chosenIdea(); if (ci) downloadCard(playItemOf(ci), act === 'card-share', act === 'card-pdf'); break;
				case 'play-own':
					openPlay([playItemOf(chosenIdea())], 0, false);
					break;
				case 'play-card': openPlay(S._cards, +val, true); break;
				case 'play-next':
					var P = S.play, n = P.idx + 1;
					if (n >= P.items.length) { if (!P.loop) break; n = 0; }
					P.idx = n; P.item = P.items[n]; P.phase = 0; P.feedback = null; P.funny = null;
					renderPlay(); playFocus(); break;
				case 'play-funny': S.play.funny = S.play.funny === val ? null : val; renderPlay(); var fub = playEl.querySelector('[data-act="play-funny"][data-val="' + val + '"]'); if (fub) fub.focus(); break;
				case 'play-close': if (S.play && S.play.item.shared) clearHash(); closePlay(); break;
				case 'share-back':
					var sp = S.play, f = +sp.funny, emo = f >= 6 ? ' 🤣' : f >= 3 ? ' 😄' : f ? ' 🙂' : '';
					sendText('Zu deinem Rätsel „' + sp.item.word + '“: ' + (f ? f + ' von 7 auf der Witzig-Skala' + emo : 'Hab es gelöst!') + ' (Wortspiel-Kung-Fu)'); break;
				case 'own-start': clearHash(); closePlay(); fresh(true); S.view = 'build'; render(true); break;
				case 'share-link':
					var sl = chosenIdea(); if (!sl) break;
					sendText('Welches Tier steckt hier drin? Rate mal:', packRiddle(playItemOf(sl)), appEl.querySelector('[data-ref="copyinfo"]')); break;
				case 'play-reveal': S.play.phase = 1; renderPlay(); playFocus(); break;
				case 'play-orig': S.play.phase = 2; renderPlay(); playFocus(); break;
				case 'play-fb': S.play.feedback = S.play.feedback === val ? null : val; renderPlay(); var fbb = playEl.querySelector('[data-act="play-fb"][data-val="' + val + '"]'); if (fbb) fbb.focus(); break;
				case 'play-edit': var eid = S.play.item.ideaId; closePlay(); if (eid != null && ideaById(eid)) loadWork(eid); go(5); break;
				case 'swap':
					if (S.play) { S.play = null; playEl.hidden = true; playEl.innerHTML = ''; appEl.removeAttribute('inert'); document.documentElement.classList.remove('wkf-noscroll'); }
					if (S.animal) pickedIdeas().forEach(function (pi) { remember(playItemOf(pi)); });
					fresh(true); S.view = 'build'; render(true); say('Rollen getauscht. Jetzt erfindet die andere Person.'); break;
			}
		}
		function playFocus() { var a = playEl.querySelector('[data-focus]'); if (a) a.focus(); }
		function refocus(sel) { var e = appEl.querySelector(sel); if (e) e.focus({ preventScroll: true }); }

		function rollAnimal() {
			var pool = D.animals.map(function (x) { return x.original; }).concat(D.randomPool.tiere);
			var cur = S.animal ? S.animal.original : '';
			var w;
			do { w = pool[Math.floor(Math.random() * pool.length)]; } while (w === cur && pool.length > 1);
			var known = E.findAnimalByWord(D, w);
			if (known) setAnimal({ id: known.id, original: known.original, article: known.article, segments: known.segments, originalClues: known.originalClues });
			else setAnimal({ id: null, original: w, article: poolArt(w), segments: E.segment(w), originalClues: poolCl(w) });
			S.ownAnimal = known ? '' : w;
			S.rolled = true;
			S.maxStep = 2;
			render();
			var b = appEl.querySelector('.wkf-rolled [data-act="next"]'); if (b) b.focus({ preventScroll: true });
			say('Gewürfelt: ' + w);
		}
		function ownAnimal() {
			var w = String(S.ownAnimal || '').replace(/[^A-Za-zÄÖÜäöüß\- ]/g, '').trim().replace(/\s+/g, ' ');
			var err = appEl.querySelector('[data-ref="ownerr"]');
			if (!w) { if (err) err.textContent = 'Schreibt zuerst ein Tier ins Feld.'; return; }
			if (w.length < 3) { if (err) err.textContent = 'Das ist sehr kurz. Ein längerer Name lässt sich leichter verändern.'; return; }
			w = cap(w);
			var known = E.findAnimalByWord(D, w);
			if (known) { handle('animal', known.id); return; }
			setAnimal({ id: null, original: w, article: poolArt(w), segments: E.segment(w), originalClues: poolCl(w) });
			S.rolled = false;
			go(2);
		}
		function addDraft() {
			var r = addIdea(S.draft, 'own');
			if (r.ok) { S.draft = S.animal.original; S.hist = []; S.tile = -1; }
			render();
			var err = appEl.querySelector('[data-ref="ideaerr"]');
			if (err) err.textContent = r.ok ? '' : r.msg;
			say(r.msg);
			var inp = appEl.querySelector('[data-in="draft"]'); if (inp) { inp.focus({ preventScroll: true }); }
		}
		function takeClue(kind, text) {
			var k = fillSlot(kind, text);
			if (k < 0) return;
			if (S.riddleOwn) S.riddleOwn = false;
			render(); refocus('#' + uid + '-' + kind + k); say('Hinweis übernommen.');
		}
		function updateRiddle() {
			var o = appEl.querySelector('[data-ref="riddle-out"]'); if (o) o.innerHTML = riddleOut();
			var c = appEl.querySelector('[data-ref="riddle-checks"]'); if (c) c.innerHTML = riddleChecks();
			var g = appEl.querySelector('[data-ref="orig-sugg"]'); if (g) g.innerHTML = origSuggestHtml();
			updateNext();
		}
		function updateNext() {
			var b = appEl.querySelector('[data-act="next"]');
			var ok = canNext();
			if (b) b.disabled = !ok;
			var h = appEl.querySelector('[data-ref="navhint"]'); if (h) h.textContent = ok ? '' : nextHint();
		}
		function copy() {
			var i = chosenIdea();
			var txt = E.copyText(currentRiddle(), i.word, S.animal.original);
			var info = appEl.querySelector('[data-ref="copyinfo"]');
			function done(ok) { if (info) info.textContent = ok ? 'Kopiert. Die Auflösung steht ganz unten, mit Abstand.' : 'Kopieren ging nicht. Markiert das Rätsel oben und kopiert es von Hand.'; }
			if (navigator.clipboard && window.isSecureContext) {
				navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(fallback(txt)); });
			} else done(fallback(txt));
		}
		function fallback(txt) {
			var ta = document.createElement('textarea');
			ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
			document.body.appendChild(ta); ta.select();
			var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
			document.body.removeChild(ta);
			return ok;
		}

		root.addEventListener('toggle', function (e) {
			if (e.target && e.target.getAttribute && e.target.getAttribute('data-det') === 'tiles') S.tilesOpen = e.target.open;
		}, true);
		root.addEventListener('click', function (e) {
			var b = e.target.closest('[data-act]');
			if (!b || !root.contains(b)) return;
			if (b.tagName === 'INPUT') return; // Checkboxen laufen über change
			e.preventDefault();
			if (b.disabled) return;
			handle(b.getAttribute('data-act'), b.getAttribute('data-val'), b);
		});
		root.addEventListener('change', function (e) {
			var b = e.target.closest('input[data-act]');
			if (b) handle(b.getAttribute('data-act'), b.getAttribute('data-val'), b);
		});
		root.addEventListener('submit', function (e) {
			var f = e.target.closest('[data-form]');
			if (!f) return;
			e.preventDefault();
			var k = f.getAttribute('data-form');
			if (k === 'own-animal') ownAnimal();
			else if (k === 'idea') addDraft();
		});
		root.addEventListener('input', function (e) {
			var el = e.target, k = el.getAttribute && el.getAttribute('data-in');
			if (!k) return;
			if (k === 'clue') {
				var cp = el.getAttribute('data-val').split('|');
				if (S[cp[0]][+cp[1]]) S[cp[0]][+cp[1]].t = el.value;
				updateRiddle(); return;
			}
			if (k === 'ladder') {
				S.ladder = +el.value;
				var L = chosenIdea().curated.ladder[S.ladder];
				appEl.querySelector('[data-ref="ladder-c"]').textContent = '„' + L.clue + '“';
				appEl.querySelector('[data-ref="ladder-n"]').textContent = L.note;
				return;
			}
			S[k] = el.value;
			if (k === 'draft') {
				var lw = appEl.querySelector('[data-ref="live-word"]');
				if (lw) lw.innerHTML = liveWord(E.assessForm(S.animal.original, S.draft));
				S.tile = -1; var tl = appEl.querySelector('[data-ref="tiles"]'); if (tl) tl.innerHTML = tilesHtml();
				var er = appEl.querySelector('[data-ref="ideaerr"]'); if (er) er.textContent = '';
			}
			if (k === 'ownAnimal') { var oe = appEl.querySelector('[data-ref="ownerr"]'); if (oe) oe.textContent = ''; }
			if (k === 'riddleText') updateRiddle();
		});
		root.addEventListener('keydown', function (e) {
			var el = e.target;
			if (e.key !== 'Enter' || !el.getAttribute || el.getAttribute('data-in') !== 'clue') return;
			e.preventDefault();
			var cp = el.getAttribute('data-val').split('|'), next = appEl.querySelector('#' + uid + '-' + cp[0] + (+cp[1] + 1));
			if (next) next.focus(); else if (cp[0] === 'orig') refocus('#' + uid + '-hid0');
		});
		playEl.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') { e.preventDefault(); if (S.play && S.play.item.shared) clearHash(); closePlay(); return; }
			if (e.key !== 'Tab') return;
			var f = playEl.querySelectorAll('button:not([disabled]), [tabindex="-1"]');
			var list = Array.prototype.filter.call(f, function (x) { return x.tagName === 'BUTTON'; });
			if (!list.length) return;
			var first = list[0], last = list[list.length - 1];
			if (e.shiftKey && (document.activeElement === first || !playEl.contains(document.activeElement) || document.activeElement.tagName !== 'BUTTON')) { e.preventDefault(); last.focus(); }
			else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
		});

		render();
		var shared = unpackRiddle(location.hash);
		if (shared) openPlay([shared], 0, false);
	}

	function init() {
		document.querySelectorAll('[data-wkf]').forEach(function (r) { if (!r.__wkf) { r.__wkf = true; mount(r); } });
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
	else init();
})();
