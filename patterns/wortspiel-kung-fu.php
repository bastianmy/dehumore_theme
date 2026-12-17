<?php
/**
 * Title: Wortspiel-Kung-Fu
 * Slug: dehumore/wortspiel-kung-fu
 * Inserter: no
 *
 * Übung für Familie und Schule. Die App (assets/js/wortspiel-kung-fu.js) hängt sich an [data-wkf].
 * Quelle und Tests: Projektordner website/wortspiel-kung-fu (src/, tests/).
 */
if ( function_exists( 'dehumore_muster_en' ) && dehumore_muster_en( 'wortspiel-kung-fu' ) ) {
	return;
}
?>
<!-- wp:html -->
<main id="start" class="wk-seite">

	<section class="wk-hero dh-wrap" id="hero" aria-labelledby="h-wk">
		<div class="wk-hero-grid">
			<div class="dh-stack" style="gap:24px">
				<p class="dh-kicker">Wortspiel-Kung-Fu · Übung für Familie und Schule</p>
				<h1 id="h-wk">Mit Sprache spielen, selbst Witze erfinden. <span class="hl">Einfacher, als du denkst.</span></h1>
				<p class="dh-lead">Einen Laut tauschen, und schon wird aus einem Tier ein ganz neues Wesen. Habt Spaß an der Sprache und erfindet gemeinsam Tierrätsel, bei denen aus einem Wort eine Pointe wird.</p>
				<div class="dh-actions">
					<a class="dh-btn dh-btn--peach" href="#ueben">Jetzt Wortspiel-Kung-Fu trainieren</a>
					<a class="dh-link" href="#hintergrund">Was dahintersteckt</a>
				</div>
				<p class="wk-sender"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/portraet.jpg' ) ); ?>" alt="" width="44" height="44"><span>Eine Übung von <strong>Dr. Bastian Mayerhofer</strong>, Kognitionspsychologe</span></p>
			</div>
			<div class="wk-illu" aria-hidden="true">
				<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
					<rect width="400" height="500" fill="#0b303b"/>
					<g fill="rgba(253,245,240,.09)">
						<circle cx="40" cy="40" r="1.6"/><circle cx="80" cy="40" r="1.6"/><circle cx="120" cy="40" r="1.6"/><circle cx="160" cy="40" r="1.6"/><circle cx="200" cy="40" r="1.6"/><circle cx="240" cy="40" r="1.6"/><circle cx="280" cy="40" r="1.6"/><circle cx="320" cy="40" r="1.6"/><circle cx="360" cy="40" r="1.6"/>
						<circle cx="40" cy="460" r="1.6"/><circle cx="80" cy="460" r="1.6"/><circle cx="120" cy="460" r="1.6"/><circle cx="160" cy="460" r="1.6"/><circle cx="200" cy="460" r="1.6"/><circle cx="240" cy="460" r="1.6"/><circle cx="280" cy="460" r="1.6"/><circle cx="320" cy="460" r="1.6"/><circle cx="360" cy="460" r="1.6"/>
					</g>
					<text x="200" y="92" text-anchor="middle" font-size="15" fill="#c4d7db" font-weight="700" letter-spacing="2.4">WENIG ÄNDERN</text>
					<g class="wk-k1">
						<rect x="48" y="118" width="304" height="92" rx="14" fill="#fef4ee"/>
						<text x="200" y="178" text-anchor="middle" font-size="40" fill="#0b303b">Nashorn</text>
					</g>
					<g class="wk-pf"><path d="M200 222 v34" stroke="#fef4ee" stroke-width="3" stroke-dasharray="5 7"/><path d="M188 252 l12 14 l12 -14" fill="none" stroke="#fef4ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
					<g class="wk-k2">
						<rect x="48" y="282" width="304" height="92" rx="14" fill="#e2fdc7"/>
						<text x="200" y="342" text-anchor="middle" font-size="40" fill="#0b303b"><tspan fill="#b4441c">Sp</tspan>a<tspan fill="#b4441c">ß</tspan>horn</text>
						<path class="wk-unter" d="M112 356 q 20 8 40 0" fill="none" stroke="#ff9c61" stroke-width="5" stroke-linecap="round"/>
					</g>
					<text class="wk-cap" x="200" y="420" text-anchor="middle" font-size="17" fill="#fef4ee" font-weight="700">… und im Kopf ein ganz</text>
					<text class="wk-cap" x="200" y="444" text-anchor="middle" font-size="17" fill="#fef4ee" font-weight="700">anderes Tier.</text>
				</svg>
			</div>
		</div>
	</section>

	<section class="dh-wrap wk-ueben" id="ueben" aria-labelledby="h-ueben">
		<div class="wk-ueben-head">
			<div class="dh-stack" style="gap:16px">
				<p class="dh-kicker">Die Übung</p>
				<h2 class="dh-h2" id="h-ueben">Wortspiel-Kung-Fu</h2>
			</div>
			<div class="dh-stack" style="gap:12px">
				<p>Gemacht zum gemeinsamen Spielen: Eine Person erfindet, die andere rät. Der Bildschirm gibt Impulse, das Erfinden passiert im Gespräch. Kinder müssen dafür weder lesen noch tippen.</p>
				<p class="dh-small dh-muted">Gedacht ab etwa 6 bis 8 Jahren mit Begleitung. Das ist eine vorläufige Annahme, keine geprüfte Altersgrenze. Mündlich klappt es manchmal schon früher.</p>
			</div>
		</div>
		<div class="wkf" data-wkf>
			<noscript><p class="wk-noscript">Die Übung braucht JavaScript. Ohne geht es auch: Nehmt ein Tier mit zwei Namensteilen, verändert möglichst wenige Laute (Nashorn → Spaßhorn) und überlegt, was dieses neue Tier tun würde. Dann baut ihr daraus ein Rätsel.</p></noscript>
		</div>
		<p class="wk-privat"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>Läuft komplett in deinem Browser. Nichts wird gespeichert oder verschickt, kein Konto, kein Tracking. Nur wenn ihr eine KI-Einschätzung anfragt, gehen Tier und neues Wort an den KI-Dienst. Beim Neuladen ist alles weg.</p>
	</section>

	<section class="dh-wrap wk-tipps" aria-labelledby="h-tipps">
		<div class="dh-stack" style="gap:16px">
			<p class="dh-kicker">Für Eltern und Lehrkräfte</p>
			<h2 class="dh-h2" id="h-tipps">So wird es ein gutes Spiel.</h2>
		</div>
		<ol class="wk-tipps-list">
			<li><b>Erst sammeln, dann sortieren.</b><p>Viele Ideen ohne Bewertung, auch alberne. Ausgewählt wird später. Schwache Ideen dürfen verworfen werden.</p></li>
			<li><b>Fragen statt vorsagen.</b><p>„Was klingt fast so wie …?“, „Was würde dieses Tier niemals tun?“ Offene Fragen lassen dem Kind die Erfindung.</p></li>
			<li><b>Keine Pflicht zur Pointe.</b><p>Kein Zeitdruck, keine Punkte, keine Rangliste. Ob etwas lustig ist, sehen Menschen verschieden, und das ist gut so.</p></li>
			<li><b>Rollen tauschen.</b><p>Mal erfindet das Kind und die Erwachsenen raten, mal umgekehrt. Danach erzählen, malen oder ins Witzbuch schreiben.</p></li>
		</ol>
	</section>

	<section class="wk-grund" id="hintergrund" aria-labelledby="h-grund">
		<div class="dh-wrap">
			<div class="wk-grund-grid">
				<div class="dh-stack wk-grund-intro" style="gap:20px">
					<p class="dh-kicker">Was dahintersteckt</p>
					<h2 class="dh-h2" id="h-grund">Klein am Wort, groß im Kopf.</h2>
					<p class="dh-voice wk-leit">Verändere so wenig wie möglich am Wort. Und so viel wie möglich im Kopf.</p>
					<p class="wk-soft">Ein gutes Tierrätsel lebt von einem Ungleichgewicht: Die Form ändert sich kaum, die Vorstellung dagegen völlig. Wir nennen das sprachlich-konzeptuelle Asymmetrie.</p>
					<p><span class="wk-ev">Arbeitshypothese</span></p>
				</div>
				<div class="wk-grund-main">
					<ol class="wk-dist">
						<li><span class="wk-dist-n">1</span><div><b>Sprachliche Distanz: klein halten</b><p>Das Original muss herauszuhören sein. Aus Nashorn wird Spaßhorn: Nur der Anfang ändert sich, der lange Vokal bleibt, und es reimt sich. Was hilft: gleiche Silbenzahl, derselbe Vokal in gleicher Länge, ein Reim aufs Original. Euer Ohr entscheidet am Ende.</p></div></li>
						<li><span class="wk-dist-n">2</span><div><b>Neues Bild: möglichst überraschend</b><p>Die Wortschöpfung soll eine Vorstellung erzeugen, die nicht zum Original passt, die <a class="dh-begriff" href="/glossar/#inkongruenz" data-begriff="inkongruenz">Inkongruenz</a>. Sie muss aber in sich stimmig bleiben. Ein Spaßhorn, das über seine eigenen Witze so lacht, dass die Savanne wackelt, sieht man sofort vor sich.</p></div></li>
						<li><span class="wk-dist-n">3</span><div><b>Hinweise: genau dosieren</b><p>Das Rätsel macht zuerst das echte Tier zugänglich und bereitet das Neue nur indirekt vor. „Lacht gerne“ ist lösbar, „hat immer Spaß“ verrät schon alles.</p></div></li>
					</ol>
					<details class="wk-mehr">
						<summary>Mehr zur Forschung</summary>
						<div class="wk-mehr-in">
							<p>Die Übung knüpft an Forschung zur Verarbeitung von Witzen an, etwa an <a class="dh-begriff" href="/glossar/#garden-path" data-begriff="garden-path">Garden-Path-Witze</a> und an die Frage, wie <a class="dh-begriff" href="/glossar/#salienz" data-begriff="salienz">salient</a> und wie zugänglich eine Bedeutung im Kontext ist. Nicht jedes Wortspielrätsel führt dabei tatsächlich auf einen Holzweg.</p>
							<p>Ob eine Szene komisch wirkt, beschreibt unter anderem die <a class="dh-begriff" href="/glossar/#benign-violation" data-begriff="benign-violation">Benign-Violation-Theorie</a> (McGraw &amp; Warren, 2010): Eine Erwartung wird verletzt, die Verletzung wirkt aber harmlos. Nicht jede absurde Szene verletzt eine soziale Norm, und Publikum und Kontext entscheiden mit.</p>
							<p>Die Annahme hinter der „Würze“: Schon die Umdeutung durch das neue Wort erzeugt meist ein absurdes Bild, weil es das so noch nicht gibt. Wie absurd dieses Bild ist, macht vermutlich erst die eigentliche Würze aus, Szene und Hinweise können sie verstärken. Das ist eine Arbeitshypothese, keine gemessene Regel. Die Zutaten (absurd, vermenschlicht, übertrieben und so weiter) sind Suchhilfen für Ideen. Sie überlappen sich und sind keine geprüfte Einteilung.</p>
							<p>Die Einschätzung, wie nah eine Wortschöpfung am Original klingt, vergleicht Laute nach Merkmalen wie Artikulationsort, Artikulationsart und Stimmhaftigkeit, dazu Silbenzahl, ersten Vokal und Reim. Die Laute werden dabei vereinfacht aus der Schreibung abgeleitet, regionale Aussprache bleibt außen vor. Komik bewertet das Programm bewusst gar nicht.</p>
						</div>
					</details>
					<div class="wk-grenze">
						<p class="wk-grenze-k">Was hier trainiert wird</p>
						<p>Wortspiel-Kung-Fu ist Training für dein <a class="dh-begriff" href="/glossar/#phonologisches-bewusstsein" data-begriff="phonologisches-bewusstsein">phonologisches Bewusstsein</a>. Jedes Rätsel verlangt genau das: Wörter in Silben, Reime und Laute zerlegen, ähnlich klingende Kandidaten abklopfen und hören, ob der Dreh trägt. Dazu kommen Ideen finden, auswählen und sich in die Ratenden hineinversetzen. Ob sich das langfristig auf andere Aufgaben überträgt, ist für diese Übung nicht untersucht.</p>
					</div>
					<p class="dh-voice wk-frosch">Wer einen Witz so genau zerlegt, kennt die Folgen. <span class="pt">Zack … und wieder stirbt ein Frosch.</span></p>
				</div>
			</div>
		</div>
	</section>

	<section class="dh-wrap wk-weiter" aria-labelledby="h-weiter">
		<div class="dh-stack" style="gap:16px">
			<p class="dh-kicker">Weiter üben</p>
			<h2 class="dh-h2" id="h-weiter">Humor ist ein Blickwinkel, und der lässt sich trainieren.</h2>
		</div>
		<div class="wk-weiter-grid">
			<a class="wk-way wk-way--lime" href="/humor-kann-man-trainieren/"><span class="dh-kicker">Humor trainieren</span><b>Drei Impulse für deinen Alltag</b><span class="d">Beobachten, Mehrdeutigkeit entdecken, umdeuten: kleine Übungen zum Notieren.</span><span class="dh-link">Zu den Impulsen</span></a>
			<a class="wk-way" href="/humor-verstehen/"><span class="dh-kicker">Humor verstehen</span><b>Warum wir über Überraschungen lachen</b><span class="d">Was die Forschung über Erwartung, Bruch und neue Deutung weiß, und was nicht.</span><span class="dh-link">Mehr erfahren</span></a>
			<a class="wk-way" href="/glossar/"><span class="dh-kicker">Glossar</span><b>Fachbegriffe kurz erklärt</b><span class="d">Von Inkongruenz bis Salienz: die Begriffe hinter der Übung.</span><span class="dh-link">Zum Glossar</span></a>
		</div>
	</section>

</main>
<!-- /wp:html -->
