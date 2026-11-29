<?php
/**
 * Title: Glossar
 * Slug: dehumore/glossar
 * Inserter: no
 */
$dh_en = function_exists( 'dehumore_en' ) && dehumore_en();
?>
<!-- wp:html -->
<main id="start">
	<section class="gl-hero dh-wrap" aria-labelledby="h-gl">
		<div class="dh-stack" style="gap:20px">
			<p class="dh-kicker"><?php echo $dh_en ? 'Humour Insights' : 'Humor-Wissen'; ?></p>
			<h1 id="h-gl"><?php echo $dh_en ? 'Humour <span class="hl">glossary</span>' : 'Humor-<span class="hl">Glossar</span>'; ?></h1>
			<p class="dh-lead"><?php echo $dh_en ? 'Technical terms from humour research in plain language. Wherever a word is underlined in peach on this site, a tap is enough for the short explanation.' : 'Fachbegriffe aus der Humorforschung in Alltagssprache. Wo auf dieser Website ein Wort peachfarben gepunktet unterstrichen ist, reicht ein Tippen für die Kurzerklärung.'; ?></p>
		</div>
	</section>
	<section class="gl-inhalt dh-wrap" aria-label="<?php echo $dh_en ? 'Terms A to Z' : 'Begriffe von A bis Z'; ?>">
		<?php echo function_exists( 'dehumore_glossar_liste' ) ? dehumore_glossar_liste() : ''; ?>
		<p class="gl-legende"><?php echo $dh_en ? '<b>Theory</b> and <b>model</b> mark explanatory approaches, not proven mechanisms. <b>Finding</b> stands for empirically supported knowledge, <b>method</b> for terms from research practice.' : '<b>Theorie</b> und <b>Modell</b> sind Erklärungsansätze, keine bewiesenen Mechanismen. <b>Befund</b> steht für empirisch gestütztes Wissen, <b>Methode</b> für Begriffe aus der Forschungspraxis.'; ?></p>
	</section>
</main>
<!-- /wp:html -->
