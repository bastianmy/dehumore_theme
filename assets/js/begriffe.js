/* Glossar: markierte Begriffe (a.dh-begriff) werden zu Knöpfen mit Kurzerklärung.
   Desktop: Hover/Fokus/Klick öffnet unter dem Wort. Mobil (≤ 720 px): Karte unten am Rand.
   Auf der Glossar-Seite außerdem: Suche und Hervorheben des angesprungenen Eintrags. */
(function () {
	var daten = document.getElementById('dh-begriffe');
	var cfg = {};
	try { cfg = daten ? JSON.parse(daten.textContent) : {}; } catch (e) { cfg = {}; }
	var B = cfg.b || {}, T = cfg.t || ['Im Glossar ansehen', 'Erklärung schließen', 'Erklärung'];
	var basis = cfg.u || '/glossar/';
	var offen = null, n = 0;
	var schmal = window.matchMedia('(max-width: 720px)');
	var hover = window.matchMedia('(hover: hover) and (pointer: fine)');

	function zu(fokus) {
		if (!offen) return;
		var box = offen.box;
		box.classList.add('is-weg'); // kurzes Ausblenden (CSS), danach verstecken
		box._weg = setTimeout(function () { box.hidden = true; box.classList.remove('is-weg'); }, 110);
		offen.btn.setAttribute('aria-expanded', 'false');
		if (fokus) offen.btn.focus();
		offen = null;
	}
	function auf(o) {
		if (offen && offen !== o) zu(false);
		clearTimeout(o.box._weg); o.box.classList.remove('is-weg');
		o.box.hidden = false;
		o.btn.setAttribute('aria-expanded', 'true');
		offen = o;
		o.box.classList.remove('is-rechts', 'is-oben');
		if (schmal.matches) return;
		var r = o.box.getBoundingClientRect();
		if (r.right > document.documentElement.clientWidth - 12) o.box.classList.add('is-rechts');
		if (r.bottom > window.innerHeight - 12 && r.height + 40 < o.btn.getBoundingClientRect().top) o.box.classList.add('is-oben');
	}
	function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

	document.querySelectorAll('a.dh-begriff[data-begriff]').forEach(function (a) {
		var k = a.getAttribute('data-begriff'), e = B[k];
		if (!e) { // Begriff (noch) nicht veröffentlicht: normales Wort.
			a.replaceWith(document.createTextNode(a.textContent));
			return;
		}
		var id = 'dh-bg-' + (++n);
		var huelle = document.createElement('span');
		huelle.className = 'dh-bg';
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'dh-bg-btn';
		btn.textContent = a.textContent;
		btn.setAttribute('aria-expanded', 'false');
		btn.setAttribute('aria-controls', id);
		btn.setAttribute('aria-describedby', id + '-h');
		var box = document.createElement('span');
		box.className = 'dh-bg-box';
		box.id = id;
		box.hidden = true;
		box.setAttribute('role', 'note');
		box.innerHTML = '<span class="dh-bg-kopf"><b>' + esc(e[0]) + '</b>' + (e[1] ? '<span class="dh-bg-st">' + esc(e[1]) + '</span>' : '') + '</span>' +
			'<span>' + esc(e[2]) + '</span>' + (e[3] ? '<span class="dh-bg-q">(' + esc(e[3]) + ')</span>' : '') +
			'<a href="' + esc(basis + '#' + k) + '">' + esc(T[0]) + '</a>' +
			'<button type="button" class="dh-bg-x" aria-label="' + esc(T[1]) + '">×</button>';
		var hinweis = document.createElement('span');
		hinweis.id = id + '-h';
		hinweis.hidden = true;
		hinweis.textContent = T[2];
		huelle.appendChild(btn);
		huelle.appendChild(box);
		huelle.appendChild(hinweis);
		a.replaceWith(huelle);
		var o = { btn: btn, box: box }, t;
		btn.addEventListener('click', function (ev) { ev.stopPropagation(); clearTimeout(t); if (offen !== o) auf(o); else zu(false); });
		huelle.addEventListener('mouseenter', function () { if (!hover.matches || schmal.matches) return; clearTimeout(t); t = setTimeout(function () { auf(o); }, 250); });
		huelle.addEventListener('mouseleave', function () { if (!hover.matches || schmal.matches) return; clearTimeout(t); t = setTimeout(function () { if (offen === o) zu(false); }, 200); });
		box.addEventListener('click', function (ev) { ev.stopPropagation(); });
		box.querySelector('.dh-bg-x').addEventListener('click', function () { zu(true); });
		huelle.addEventListener('focusout', function (ev) { if (offen === o && !huelle.contains(ev.relatedTarget) && !schmal.matches) zu(false); });
	});
	document.addEventListener('click', function () { zu(false); });
	document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && offen) zu(true); });
	window.addEventListener('resize', function () { if (offen && !schmal.matches) auf(offen); });

	/* Glossar-Seite */
	var liste = document.getElementById('gl-liste');
	if (!liste) return;
	var feld = document.getElementById('gl-q'), nichts = document.querySelector('.gl-nichts');
	function ziel() {
		liste.querySelectorAll('.is-ziel').forEach(function (x) { x.classList.remove('is-ziel'); });
		var h = decodeURIComponent(location.hash.slice(1));
		if (!h) return;
		var el = document.getElementById(h);
		if (el && el.classList.contains('gl-eintrag')) { el.classList.add('is-ziel'); var h3 = el.querySelector('h3'); if (h3) h3.focus({ preventScroll: true }); }
	}
	window.addEventListener('hashchange', ziel);
	ziel();
	if (feld) feld.addEventListener('input', function () {
		var q = feld.value.trim().toLowerCase(), treffer = 0;
		liste.querySelectorAll('.gl-eintrag').forEach(function (x) {
			var ja = !q || (x.getAttribute('data-suche') || '').indexOf(q) > -1;
			x.hidden = !ja; if (ja) treffer++;
		});
		liste.querySelectorAll('.gl-buchstabe').forEach(function (h) {
			var s = h.nextElementSibling, sichtbar = false;
			while (s && !s.classList.contains('gl-buchstabe')) { if (!s.hidden) sichtbar = true; s = s.nextElementSibling; }
			h.hidden = !sichtbar;
		});
		if (nichts) nichts.hidden = treffer > 0;
	});
})();
