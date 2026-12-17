<?php
/**
 * wortspiel-kung-fu, englische Fassung (britisches Englisch): Wordplay Kung Fu.
 * Die App (assets/js/wortspiel-kung-fu.en.js) hängt sich an [data-wkf].
 * Quelle: Projektordner website/wortspiel-kung-fu (src/seite.en.html, app.en.js über make_en.py).
 */
?>
<!-- wp:html -->
<main id="start" class="wk-seite">

	<section class="wk-hero dh-wrap" id="hero" aria-labelledby="h-wk">
		<div class="wk-hero-grid">
			<div class="dh-stack" style="gap:24px">
				<p class="dh-kicker">Wordplay Kung Fu · an exercise for families and schools</p>
				<h1 id="h-wk">Play with words, invent your own jokes. <span class="hl">Easier than you think.</span></h1>
				<p class="dh-lead">Swap one sound, and an animal turns into a whole new creature. Have fun with language and invent animal riddles together, where a single word becomes a punchline.</p>
				<div class="dh-actions">
					<a class="dh-btn dh-btn--peach" href="#ueben">Start training Wordplay Kung Fu</a>
					<a class="dh-link" href="#hintergrund">The idea behind it</a>
				</div>
				<p class="wk-sender"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/img/portraet.jpg' ) ); ?>" alt="" width="44" height="44"><span>An exercise by <strong>Dr Bastian Mayerhofer</strong>, cognitive psychologist</span></p>
			</div>
			<div class="wk-illu" aria-hidden="true">
				<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
					<rect width="400" height="500" fill="#0b303b"/>
					<g fill="rgba(253,245,240,.09)">
						<circle cx="40" cy="40" r="1.6"/><circle cx="80" cy="40" r="1.6"/><circle cx="120" cy="40" r="1.6"/><circle cx="160" cy="40" r="1.6"/><circle cx="200" cy="40" r="1.6"/><circle cx="240" cy="40" r="1.6"/><circle cx="280" cy="40" r="1.6"/><circle cx="320" cy="40" r="1.6"/><circle cx="360" cy="40" r="1.6"/>
						<circle cx="40" cy="460" r="1.6"/><circle cx="80" cy="460" r="1.6"/><circle cx="120" cy="460" r="1.6"/><circle cx="160" cy="460" r="1.6"/><circle cx="200" cy="460" r="1.6"/><circle cx="240" cy="460" r="1.6"/><circle cx="280" cy="460" r="1.6"/><circle cx="320" cy="460" r="1.6"/><circle cx="360" cy="460" r="1.6"/>
					</g>
					<text x="200" y="92" text-anchor="middle" font-size="15" fill="#c4d7db" font-weight="700" letter-spacing="2.4">CHANGE A LITTLE</text>
					<g class="wk-k1">
						<rect x="48" y="118" width="304" height="92" rx="14" fill="#fef4ee"/>
						<text x="200" y="178" text-anchor="middle" font-size="38" fill="#0b303b">Grizzly bear</text>
					</g>
					<g class="wk-pf"><path d="M200 222 v34" stroke="#fef4ee" stroke-width="3" stroke-dasharray="5 7"/><path d="M188 252 l12 14 l12 -14" fill="none" stroke="#fef4ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
					<g class="wk-k2">
						<rect x="48" y="282" width="304" height="92" rx="14" fill="#e2fdc7"/>
						<text x="200" y="342" text-anchor="middle" font-size="38" fill="#0b303b"><tspan fill="#b4441c">D</tspan>rizzly bear</text>
						<path class="wk-unter" d="M86 356 q 12 8 24 0" fill="none" stroke="#ff9c61" stroke-width="5" stroke-linecap="round"/>
					</g>
					<text class="wk-cap" x="200" y="420" text-anchor="middle" font-size="17" fill="#fef4ee" font-weight="700">… and a whole different</text>
					<text class="wk-cap" x="200" y="444" text-anchor="middle" font-size="17" fill="#fef4ee" font-weight="700">animal in your head.</text>
				</svg>
			</div>
		</div>
	</section>

	<section class="dh-wrap wk-ueben" id="ueben" aria-labelledby="h-ueben">
		<div class="wk-ueben-head">
			<div class="dh-stack" style="gap:16px">
				<p class="dh-kicker">The exercise</p>
				<h2 class="dh-h2" id="h-ueben">Wordplay Kung Fu</h2>
			</div>
			<div class="dh-stack" style="gap:12px">
				<p>Made for playing together: one person invents, the other guesses. The screen gives prompts, the inventing happens in conversation. Children don't need to read or type.</p>
				<p class="dh-small dh-muted">Meant for ages 6 to 8 and up, with a grown-up. This is a provisional assumption, not a tested age limit. Out loud, it sometimes works even earlier.</p>
			</div>
		</div>
		<div class="wkf" data-wkf>
			<noscript><p class="wk-noscript">The exercise needs JavaScript. You can also play without it: take an animal with a two-part name, change as few sounds as possible (grizzly bear → drizzly bear) and think about what this new animal would do. Then turn it into a riddle.</p></noscript>
		</div>
		<p class="wk-privat"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>Runs entirely in your browser. Nothing is saved or sent, no account, no tracking. Only if you ask for an AI take do the animal and your new word go to the AI service. When you reload, everything is gone.</p>
	</section>

	<section class="dh-wrap wk-tipps" aria-labelledby="h-tipps">
		<div class="dh-stack" style="gap:16px">
			<p class="dh-kicker">For parents and teachers</p>
			<h2 class="dh-h2" id="h-tipps">How to make it a good game.</h2>
		</div>
		<ol class="wk-tipps-list">
			<li><b>Collect first, sort later.</b><p>Lots of ideas without judging, silly ones too. Choosing comes later. Weak ideas may be dropped.</p></li>
			<li><b>Ask, don't tell.</b><p>“What sounds almost like …?”, “What would this animal never do?” Open questions leave the inventing to the child.</p></li>
			<li><b>No pressure to be funny.</b><p>No time pressure, no points, no ranking. People find different things funny, and that's a good thing.</p></li>
			<li><b>Swap roles.</b><p>Sometimes the child invents and the grown-ups guess, sometimes the other way round. Afterwards, tell it, draw it or write it in your joke book.</p></li>
		</ol>
	</section>

	<section class="wk-grund" id="hintergrund" aria-labelledby="h-grund">
		<div class="dh-wrap">
			<div class="wk-grund-grid">
				<div class="dh-stack wk-grund-intro" style="gap:20px">
					<p class="dh-kicker">The idea behind it</p>
					<h2 class="dh-h2" id="h-grund">Small in the word, big in the head.</h2>
					<p class="dh-voice wk-leit">Change as little as possible in the word. And as much as possible in your head.</p>
					<p class="wk-soft">A good animal riddle lives on an imbalance: the form hardly changes, while the picture changes completely. We call this linguistic-conceptual asymmetry.</p>
					<p><span class="wk-ev">Working hypothesis</span></p>
				</div>
				<div class="wk-grund-main">
					<ol class="wk-dist">
						<li><span class="wk-dist-n">1</span><div><b>Linguistic distance: keep it small</b><p>You must still be able to hear the original. Grizzly bear becomes drizzly bear: only one sound changes, and it still rhymes. What helps: the same number of syllables, the same vowel, a rhyme with the original. In the end, your ear decides.</p></div></li>
						<li><span class="wk-dist-n">2</span><div><b>New picture: as surprising as possible</b><p>The new word should create a picture that doesn't fit the original, the <a class="dh-begriff" href="<?php dehumore_href( '/glossar/#inkongruenz' ); ?>" data-begriff="inkongruenz">incongruity</a>. But it has to make sense in itself. A bear trudging through the forest under its very own drizzle cloud is something you can see straight away.</p></div></li>
						<li><span class="wk-dist-n">3</span><div><b>Clues: get the dose right</b><p>The riddle first makes the real animal accessible and only sets up the twist indirectly. “Has its own little rain cloud” is solvable, “lives in drizzle” gives everything away.</p></div></li>
					</ol>
					<details class="wk-mehr">
						<summary>More on the research</summary>
						<div class="wk-mehr-in">
							<p>The exercise builds on research into how we process jokes, such as <a class="dh-begriff" href="<?php dehumore_href( '/glossar/#garden-path' ); ?>" data-begriff="garden-path">garden-path jokes</a> and the question of how <a class="dh-begriff" href="<?php dehumore_href( '/glossar/#salienz' ); ?>" data-begriff="salienz">salient</a> and accessible a meaning is in context. Not every wordplay riddle actually leads you up the garden path.</p>
							<p>Whether a scene comes across as funny is described, among others, by <a class="dh-begriff" href="<?php dehumore_href( '/glossar/#benign-violation' ); ?>" data-begriff="benign-violation">benign violation theory</a> (McGraw &amp; Warren, 2010): an expectation is violated, but the violation seems harmless. Not every absurd scene violates a social norm, and the audience and context have a say too.</p>
							<p>The assumption behind the “spice”: the reinterpretation through the new word usually creates an absurd picture on its own, because it doesn't exist yet. How absurd that picture is probably gives it its real spice, and the scene and clues can add to it. This is a working hypothesis, not a measured rule. The ingredients (absurd, human, over the top and so on) are search aids for ideas. They overlap and are not a tested classification.</p>
							<p>The estimate of how close a new word sounds to the original compares sounds by features such as place and manner of articulation and voicing, plus the number of syllables, the first vowel and rhyme. The sounds are roughly derived from the spelling, based on British pronunciation; regional accents are left out. English spelling is unruly, so the estimate is rougher than in German. The program deliberately doesn't judge how funny anything is.</p>
						</div>
					</details>
					<div class="wk-grenze">
						<p class="wk-grenze-k">What this trains</p>
						<p>Wordplay Kung Fu is a workout for your <a class="dh-begriff" href="<?php dehumore_href( '/glossar/#phonologisches-bewusstsein' ); ?>" data-begriff="phonologisches-bewusstsein">phonological awareness</a>. Every riddle demands exactly that: breaking words into syllables, rhymes and sounds, sounding out similar candidates and hearing whether the twist works. On top of that comes finding ideas, choosing between them and putting yourself in the guessers' shoes. Whether this carries over to other tasks in the long run has not been studied for this exercise.</p>
					</div>
					<p class="dh-voice wk-frosch">Anyone who dissects a joke this carefully knows the consequences. <span class="pt">Snip … and another frog dies.</span></p>
				</div>
			</div>
		</div>
	</section>

	<section class="dh-wrap wk-weiter" aria-labelledby="h-weiter">
		<div class="dh-stack" style="gap:16px">
			<p class="dh-kicker">Keep practising</p>
			<h2 class="dh-h2" id="h-weiter">Humour is a point of view, and you can train it.</h2>
		</div>
		<div class="wk-weiter-grid">
			<a class="wk-way wk-way--lime" href="<?php dehumore_href( '/humor-kann-man-trainieren/' ); ?>"><span class="dh-kicker">Training humour</span><b>Three prompts for your everyday life</b><span class="d">Observe, spot ambiguity, reinterpret: small exercises to jot down.</span><span class="dh-link">To the prompts</span></a>
			<a class="wk-way" href="<?php dehumore_href( '/humor-verstehen/' ); ?>"><span class="dh-kicker">Understanding humour</span><b>Why we laugh at surprises</b><span class="d">What research knows about expectation, break and new interpretation, and what it doesn't.</span><span class="dh-link">Find out more</span></a>
			<a class="wk-way" href="<?php dehumore_href( '/glossar/' ); ?>"><span class="dh-kicker">Glossary</span><b>Key terms in brief</b><span class="d">From incongruity to salience: the terms behind the exercise.</span><span class="dh-link">To the glossary</span></a>
		</div>
	</section>

</main>
<!-- /wp:html -->
