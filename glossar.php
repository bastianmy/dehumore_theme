<?php
/**
 * De:Humore – Glossar.
 *
 * Fachbegriffe werden zentral als Inhaltstyp „Begriff“ (dh_begriff) gepflegt, auf Deutsch
 * und als verknüpfte englische Übersetzung (Polylang). Im Text markiert man einen Begriff mit
 * <a class="dh-begriff" href="/glossar/#schluessel" data-begriff="schluessel">Wort</a>.
 * assets/js/begriffe.js macht daraus einen Knopf mit Kurzerklärung (Popover, mobil unten als Karte).
 * Ohne JavaScript bleibt es ein Link auf den Eintrag der Glossar-Seite.
 *
 * @package dehumore
 */

defined( 'ABSPATH' ) || exit;

const DEHUMORE_GLOSSAR_SETUP = '3';

/* ---------- Inhaltstyp und Felder ---------- */

add_action( 'init', function () {
	register_post_type( 'dh_begriff', array(
		'labels'              => array(
			'name'          => 'Glossar',
			'singular_name' => 'Begriff',
			'menu_name'     => 'Glossar',
			'all_items'     => 'Alle Begriffe',
			'add_new'       => 'Neuer Begriff',
			'add_new_item'  => 'Neuen Begriff anlegen',
			'edit_item'     => 'Begriff bearbeiten',
			'search_items'  => 'Begriffe suchen',
			'not_found'     => 'Keine Begriffe gefunden',
		),
		'description'         => 'Fachbegriffe mit Kurzerklärung für Popovers und die Glossar-Seite.',
		'public'              => false,
		'show_ui'             => true,
		'show_in_menu'        => true,
		'show_in_rest'        => true,
		'menu_position'       => 21,
		'menu_icon'           => 'dashicons-book-alt',
		'supports'            => array( 'title', 'excerpt', 'editor', 'custom-fields', 'revisions' ),
		'has_archive'         => false,
		'rewrite'             => false,
		'query_var'           => false,
		'exclude_from_search' => true,
	) );
	foreach ( array( 'dh_schluessel', 'dh_status', 'dh_quelle' ) as $feld ) {
		register_post_meta( 'dh_begriff', $feld, array(
			'type'              => 'string',
			'single'            => true,
			'show_in_rest'      => true,
			'sanitize_callback' => 'sanitize_text_field',
			'auth_callback'     => function () {
				return current_user_can( 'edit_posts' );
			},
		) );
	}
} );

/* Polylang: Begriffe sind übersetzbar. */
add_filter( 'pll_get_post_types', function ( $typen ) {
	$typen['dh_begriff'] = 'dh_begriff';
	return $typen;
} );

/* Kurzerklärung = Auszug. Im Editor klar benennen. */
add_filter( 'gettext', function ( $text, $original, $domain ) {
	if ( is_admin() && 'Excerpt' === $original && 'dh_begriff' === ( function_exists( 'get_current_screen' ) && get_current_screen() ? get_current_screen()->post_type : '' ) ) {
		return 'Kurzerklärung (Popover)';
	}
	return $text;
}, 10, 3 );

/** Evidenz-/Art-Etiketten: Schlüssel => array( Deutsch, Englisch ). */
function dehumore_glossar_status() {
	return array(
		'fachbegriff' => array( 'Fachbegriff', 'Term' ),
		'theorie'     => array( 'Theorie', 'Theory' ),
		'modell'      => array( 'Modell', 'Model' ),
		'methode'     => array( 'Methode', 'Method' ),
		'befund'      => array( 'Befund', 'Finding' ),
		'fachgebiet'  => array( 'Fachgebiet', 'Field' ),
	);
}

function dehumore_glossar_status_text( $status, $en = null ) {
	$liste = dehumore_glossar_status();
	if ( ! isset( $liste[ $status ] ) ) {
		return '';
	}
	$en = null === $en ? dehumore_en() : $en;
	return $liste[ $status ][ $en ? 1 : 0 ];
}

/* Felder im Editor (Seitenleiste unten). */
add_action( 'add_meta_boxes_dh_begriff', function () {
	add_meta_box( 'dh-begriff-felder', 'Glossar-Angaben', function ( $post ) {
		wp_nonce_field( 'dh_begriff_felder', 'dh_begriff_nonce' );
		$schluessel = get_post_meta( $post->ID, 'dh_schluessel', true );
		$status     = get_post_meta( $post->ID, 'dh_status', true );
		$quelle     = get_post_meta( $post->ID, 'dh_quelle', true );
		echo '<p><label for="dh_schluessel"><b>Schlüssel</b></label><br><input type="text" id="dh_schluessel" name="dh_schluessel" value="' . esc_attr( $schluessel ) . '" style="width:100%"><br><small>Gleich in DE und EN, z. B. <code>prokrastination</code>. Im Text: <code>data-begriff="prokrastination"</code>.</small></p>';
		echo '<p><label for="dh_status"><b>Art / Evidenz</b></label><br><select id="dh_status" name="dh_status" style="width:100%">';
		foreach ( dehumore_glossar_status() as $k => $t ) {
			echo '<option value="' . esc_attr( $k ) . '"' . selected( $status, $k, false ) . '>' . esc_html( $t[0] ) . '</option>';
		}
		echo '</select></p>';
		echo '<p><label for="dh_quelle"><b>Quelle (optional)</b></label><br><input type="text" id="dh_quelle" name="dh_quelle" value="' . esc_attr( $quelle ) . '" style="width:100%" placeholder="Autor, Jahr"></p>';
		echo '<p><small>Die Kurzerklärung steht im Feld „Kurzerklärung (Popover)“ (Auszug), höchstens ca. 220 Zeichen. Der Inhalt darüber ist optional und erscheint auf der Glossar-Seite.</small></p>';
	}, 'dh_begriff', 'side' );
} );

add_action( 'save_post_dh_begriff', function ( $id ) {
	if ( ! isset( $_POST['dh_begriff_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['dh_begriff_nonce'] ) ), 'dh_begriff_felder' ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $id ) ) {
		return;
	}
	foreach ( array( 'dh_schluessel', 'dh_status', 'dh_quelle' ) as $feld ) {
		if ( isset( $_POST[ $feld ] ) ) {
			$wert = sanitize_text_field( wp_unslash( $_POST[ $feld ] ) );
			update_post_meta( $id, $feld, 'dh_schluessel' === $feld ? sanitize_title( $wert ) : $wert );
		}
	}
} );

/* Zwischenspeicher leeren, sobald sich ein Begriff ändert. */
function dehumore_glossar_cache_leeren() {
	delete_transient( 'dehumore_glossar_de' );
	delete_transient( 'dehumore_glossar_en' );
}
add_action( 'save_post_dh_begriff', 'dehumore_glossar_cache_leeren', 99 );
add_action( 'deleted_post', 'dehumore_glossar_cache_leeren' );
add_action( 'trashed_post', 'dehumore_glossar_cache_leeren' );
add_action( 'pll_save_post', 'dehumore_glossar_cache_leeren' );

/* ---------- Daten ---------- */

/**
 * Alle veröffentlichten Begriffe einer Sprache, sortiert nach Titel:
 * schluessel => array( titel, status, kurz, quelle, lang ).
 */
function dehumore_glossar( $sprache = null ) {
	$sprache = $sprache ? $sprache : dehumore_sprache();
	$cache   = get_transient( 'dehumore_glossar_' . $sprache );
	if ( is_array( $cache ) ) {
		return $cache;
	}
	$args = array(
		'post_type'        => 'dh_begriff',
		'post_status'      => 'publish',
		'numberposts'      => 200,
		'suppress_filters' => false,
	);
	if ( function_exists( 'pll_languages_list' ) && pll_languages_list() ) {
		$args['lang'] = $sprache;
	}
	$daten = array();
	foreach ( get_posts( $args ) as $p ) {
		$schluessel = get_post_meta( $p->ID, 'dh_schluessel', true );
		$schluessel = $schluessel ? $schluessel : $p->post_name;
		$daten[ $schluessel ] = array(
			'titel'  => $p->post_title,
			'status' => (string) get_post_meta( $p->ID, 'dh_status', true ),
			'kurz'   => trim( wp_strip_all_tags( $p->post_excerpt ) ),
			'quelle' => (string) get_post_meta( $p->ID, 'dh_quelle', true ),
			'lang'   => trim( $p->post_content ),
		);
	}
	uasort( $daten, function ( $a, $b ) {
		return strcmp( strtolower( remove_accents( $a['titel'] ) ), strtolower( remove_accents( $b['titel'] ) ) );
	} );
	set_transient( 'dehumore_glossar_' . $sprache, $daten, DAY_IN_SECONDS );
	return $daten;
}

/* Welche Begriffe auf der Seite markiert sind (nur deren Daten kommen in den Fuß). */
function dehumore_glossar_sammeln( $html ) {
	global $dehumore_glossar_auf_seite;
	if ( is_string( $html ) && false !== strpos( $html, 'data-begriff=' ) && preg_match_all( '/data-begriff="([a-z0-9-]+)"/', $html, $m ) ) {
		foreach ( $m[1] as $k ) {
			$dehumore_glossar_auf_seite[ $k ] = true;
		}
	}
	return $html;
}
add_filter( 'render_block', 'dehumore_glossar_sammeln', 99 );
add_filter( 'the_content', 'dehumore_glossar_sammeln', 99 );

/* Popover-Daten der aktuellen Sprache, einmal pro Seite im Fuß. */
add_action( 'wp_footer', function () {
	global $dehumore_glossar_auf_seite;
	if ( empty( $dehumore_glossar_auf_seite ) ) {
		return;
	}
	$daten = dehumore_glossar();
	if ( ! $daten ) {
		return;
	}
	$en      = dehumore_en();
	$eintrag = array();
	foreach ( $daten as $k => $e ) {
		if ( '' === $e['kurz'] || empty( $dehumore_glossar_auf_seite[ $k ] ) ) {
			continue;
		}
		$eintrag[ $k ] = array( $e['titel'], dehumore_glossar_status_text( $e['status'], $en ), $e['kurz'], $e['quelle'] );
	}
	$konfig = array(
		'b' => $eintrag,
		'u' => dehumore_link( '/glossar/' ),
		't' => $en ? array( 'See in the glossary', 'Close explanation', 'Explanation' ) : array( 'Im Glossar ansehen', 'Erklärung schließen', 'Erklärung' ),
	);
	echo '<script type="application/json" id="dh-begriffe">' . wp_json_encode( $konfig, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP ) . '</script>' . "\n";
}, 5 );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_script( 'dehumore-begriffe', get_theme_file_uri( 'assets/js/begriffe.js' ), array(), wp_get_theme()->get( 'Version' ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
}, 20 );

/* ---------- Glossar-Seite ---------- */

/** Ausgabe der Einträge (für das Muster dehumore/glossar). */
function dehumore_glossar_liste() {
	$en    = dehumore_en();
	$daten = dehumore_glossar();
	if ( ! $daten ) {
		return '<p class="gl-leer">' . esc_html( $en ? 'The glossary is being set up.' : 'Das Glossar wird gerade eingerichtet.' ) . '</p>';
	}
	$html      = '';
	$buchstabe = '';
	$vorhanden = array();
	foreach ( $daten as $k => $e ) {
		$b = strtoupper( substr( remove_accents( $e['titel'] ), 0, 1 ) );
		if ( $b !== $buchstabe ) {
			$html     .= '<h2 class="gl-buchstabe" id="b-' . esc_attr( strtolower( $b ) ) . '">' . esc_html( $b ) . '</h2>';
			$buchstabe = $b;
			$vorhanden[ $b ] = true;
		}
		$status = dehumore_glossar_status_text( $e['status'], $en );
		$html  .= '<article class="gl-eintrag" id="' . esc_attr( $k ) . '" data-suche="' . esc_attr( mb_strtolower( $e['titel'] . ' ' . $e['kurz'] . ' ' . wp_strip_all_tags( $e['lang'] ) ) ) . '">';
		$html  .= '<h3 tabindex="-1">' . esc_html( $e['titel'] ) . ( $status ? ' <span class="gl-st gl-st--' . esc_attr( $e['status'] ) . '">' . esc_html( $status ) . '</span>' : '' ) . '</h3>';
		$html  .= '<p>' . esc_html( $e['kurz'] ) . '</p>';
		if ( '' !== $e['lang'] ) {
			$html .= '<div class="gl-mehr">' . wp_kses_post( wpautop( $e['lang'] ) ) . '</div>';
		}
		if ( '' !== $e['quelle'] ) {
			$html .= '<p class="gl-quelle">' . esc_html( ( $en ? 'Source: ' : 'Quelle: ' ) . $e['quelle'] ) . '</p>';
		}
		$html .= '</article>';
	}
	$nav = '<nav class="gl-az" aria-label="' . esc_attr( $en ? 'Letters' : 'Buchstaben' ) . '">';
	foreach ( range( 'A', 'Z' ) as $b ) {
		$nav .= isset( $vorhanden[ $b ] ) ? '<a href="#b-' . strtolower( $b ) . '">' . $b . '</a>' : '<span aria-hidden="true">' . $b . '</span>';
	}
	$nav .= '</nav>';
	$suche = '<div class="gl-suche"><label for="gl-q">' . esc_html( $en ? 'Search' : 'Suchen' ) . '</label><input id="gl-q" type="search" autocomplete="off" placeholder="' . esc_attr( $en ? 'e.g. humour styles' : 'z. B. Humorstile' ) . '"></div>';
	$leer  = '<p class="gl-nichts" hidden>' . esc_html( $en ? 'No term found.' : 'Kein Begriff gefunden.' ) . '</p>';
	return '<div class="gl-werkzeuge">' . $nav . $suche . '</div><div class="gl-liste" id="gl-liste">' . $html . '</div>' . $leer;
}

/* Strukturierte Daten (schema.org DefinedTermSet) auf der Glossar-Seite. */
add_action( 'wp_head', function () {
	if ( ! dehumore_ist_seite( 'glossar' ) ) {
		return;
	}
	$url     = get_permalink();
	$begriff = array();
	foreach ( dehumore_glossar() as $k => $e ) {
		$begriff[] = array(
			'@type'       => 'DefinedTerm',
			'@id'         => $url . '#' . $k,
			'name'        => $e['titel'],
			'description' => $e['kurz'],
			'url'         => $url . '#' . $k,
		);
	}
	if ( ! $begriff ) {
		return;
	}
	$daten = array(
		'@context'       => 'https://schema.org',
		'@type'          => 'DefinedTermSet',
		'@id'            => $url . '#glossar',
		'name'           => dehumore_en() ? 'De:Humore humour glossary' : 'De:Humore Humor-Glossar',
		'inLanguage'     => dehumore_en() ? 'en-GB' : 'de-DE',
		'hasDefinedTerm' => $begriff,
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $daten, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG ) . '</script>' . "\n";
} );

/* ---------- Einmalige Einrichtung: Startbestand und Seiten ---------- */

function dehumore_glossar_finde( $schluessel, $sprache ) {
	$treffer = get_posts( array(
		'post_type'        => 'dh_begriff',
		'post_status'      => array( 'publish', 'draft', 'pending', 'private', 'trash' ),
		'numberposts'      => -1,
		'meta_key'         => 'dh_schluessel',
		'meta_value'       => $schluessel,
		'fields'           => 'ids',
		'lang'             => '',
		'suppress_filters' => false,
	) );
	foreach ( $treffer as $id ) {
		$l = function_exists( 'pll_get_post_language' ) ? pll_get_post_language( $id ) : 'de';
		if ( $l === $sprache || ( ! $l && 'de' === $sprache ) ) {
			return (int) $id;
		}
	}
	return 0;
}

add_action( 'init', function () {
	if ( DEHUMORE_GLOSSAR_SETUP === get_option( 'dehumore_glossar_setup' ) ) {
		return;
	}
	if ( ! function_exists( 'pll_set_post_language' ) || ! function_exists( 'pll_save_post_translations' ) || ! function_exists( 'pll_languages_list' ) || ! pll_languages_list() ) {
		return;
	}
	if ( get_transient( 'dehumore_glossar_sperre' ) ) {
		return;
	}
	set_transient( 'dehumore_glossar_sperre', 1, 120 );

	$datei = get_theme_file_path( 'glossar/begriffe.json' );
	$json  = file_exists( $datei ) ? json_decode( (string) file_get_contents( $datei ), true ) : null;
	if ( ! is_array( $json ) || empty( $json['begriffe'] ) ) {
		update_option( 'dehumore_glossar_setup', 'fehler: begriffe.json', false );
		return;
	}

	$autor = (int) get_post_field( 'post_author', (int) get_option( 'page_on_front' ) );

	// 1. Begriffe anlegen (fehlende), Sprache setzen, verknüpfen.
	foreach ( $json['begriffe'] as $b ) {
		$ids = array();
		foreach ( array( 'de', 'en' ) as $l ) {
			if ( empty( $b[ $l ]['titel'] ) ) {
				continue;
			}
			$id = dehumore_glossar_finde( $b['schluessel'], $l );
			if ( ! $id ) {
				$id = wp_insert_post( array(
					'post_type'    => 'dh_begriff',
					'post_status'  => 'publish',
					'post_title'   => $b[ $l ]['titel'],
					'post_name'    => $b[ $l ]['slug'],
					'post_excerpt' => $b[ $l ]['kurz'],
					'post_content' => '',
					'post_author'  => $autor,
				), true );
				if ( is_wp_error( $id ) || ! $id ) {
					continue;
				}
				update_post_meta( $id, 'dh_schluessel', $b['schluessel'] );
				update_post_meta( $id, 'dh_status', $b['status'] );
				if ( ! empty( $b['quelle'] ) ) {
					update_post_meta( $id, 'dh_quelle', $b['quelle'] );
				}
			}
			pll_set_post_language( $id, $l );
			$ids[ $l ] = $id;
		}
		if ( 2 === count( $ids ) ) {
			pll_save_post_translations( $ids );
		}
	}

	// 2. Glossar-Seiten anlegen und verknüpfen.
	$seiten = array();
	foreach ( array( 'de' => array( 'Glossar', 'glossar' ), 'en' => array( 'Glossary', 'glossary' ) ) as $l => $s ) {
		$seite = dehumore_seite_nach_slug( $s[1] );
		$id    = $seite ? $seite->ID : wp_insert_post( array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_title'   => $s[0],
			'post_name'    => $s[1],
			'post_content' => '',
			'post_author'  => $autor,
		), true );
		if ( is_wp_error( $id ) || ! $id ) {
			continue;
		}
		pll_set_post_language( $id, $l );
		$seiten[ $l ] = $id;
	}
	if ( 2 === count( $seiten ) ) {
		pll_save_post_translations( $seiten );
	}

	dehumore_glossar_cache_leeren();
	update_option( 'dehumore_glossar_setup', 2 === count( $seiten ) ? DEHUMORE_GLOSSAR_SETUP : 'wartet', false );
	delete_transient( 'dehumore_glossar_sperre' );
}, 99 );
