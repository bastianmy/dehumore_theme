<?php
/**
 * Wortspiel-Kung-Fu: optionale KI-Einschätzung „Wie witzig ist das Bild?“.
 *
 * - Der Knopf erscheint auf der Seite nur, wenn unter Einstellungen → Wortspiel-KI ein
 *   Anthropic-API-Schlüssel eingetragen ist (Bastian, 30.11.2026).
 * - An die KI gehen nur Tiername und Wortschöpfung, keine weiteren Eingaben.
 * - Schutz vor Missbrauch: nur kurze Wörter aus Buchstaben, Zwischenspeicher je Wortpaar,
 *   Grenze je Besucher (gehashte IP) und je Tag.
 * - Aufruf über die Messages-API per wp_remote_post (kein Composer im Theme).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const DEHUMORE_KI_OPTION    = 'dehumore_wortspiel_ki_schluessel';
const DEHUMORE_KI_MODELL    = 'claude-opus-5-5';
const DEHUMORE_KI_PRO_STUNDE = 12;  // je Besucher
const DEHUMORE_KI_PRO_TAG    = 300; // für die ganze Seite

function dehumore_ki_schluessel() {
	return trim( (string) get_option( DEHUMORE_KI_OPTION, '' ) );
}
function dehumore_ki_aktiv() {
	return '' !== dehumore_ki_schluessel();
}

/* ---------- Einstellung im Backend ---------- */

add_action( 'admin_menu', function () {
	add_options_page( 'Wortspiel-KI', 'Wortspiel-KI', 'manage_options', 'dehumore-wortspiel-ki', 'dehumore_ki_einstellungen' );
} );

add_action( 'admin_init', function () {
	register_setting( 'dehumore_ki', DEHUMORE_KI_OPTION, array(
		'type'              => 'string',
		'sanitize_callback' => function ( $wert ) {
			$wert = trim( (string) $wert );
			if ( '' === $wert || preg_match( '/^\*+$/', $wert ) ) {
				// Leeres Feld = Schlüssel entfernen; nur Sternchen = unverändert lassen.
				return '' === $wert ? '' : dehumore_ki_schluessel();
			}
			return preg_replace( '/[^A-Za-z0-9_\-]/', '', $wert );
		},
		'show_in_rest'      => false,
		'default'           => '',
	) );
} );

function dehumore_ki_einstellungen() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$gesetzt = dehumore_ki_aktiv();
	?>
	<div class="wrap">
		<h1>Wortspiel-KI</h1>
		<p>Optionale KI-Einschätzung „Wie witzig ist das Bild?“ in der Übung Wortspiel-Kung-Fu. Ohne Schlüssel bleibt der Knopf auf der Seite unsichtbar.</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'dehumore_ki' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><label for="dh-ki-key">Anthropic-API-Schlüssel</label></th>
					<td>
						<input id="dh-ki-key" name="<?php echo esc_attr( DEHUMORE_KI_OPTION ); ?>" type="password" class="regular-text" autocomplete="off" value="<?php echo $gesetzt ? '********' : ''; ?>">
						<p class="description"><?php echo $gesetzt ? 'Ein Schlüssel ist gespeichert. Feld leeren und speichern, um die KI abzuschalten.' : 'Noch kein Schlüssel gespeichert.'; ?></p>
					</td>
				</tr>
			</table>
			<?php submit_button(); ?>
		</form>
		<p>Grenzen: <?php echo (int) DEHUMORE_KI_PRO_STUNDE; ?> Anfragen je Besucher und Stunde, <?php echo (int) DEHUMORE_KI_PRO_TAG; ?> je Tag insgesamt. Gleiche Wortpaare kommen aus dem Zwischenspeicher. Heute genutzt: <?php echo (int) get_transient( 'dehumore_ki_tag_' . gmdate( 'Ymd' ) ); ?>.</p>
	</div>
	<?php
}

/* ---------- Schnittstelle für die Seite ---------- */

add_action( 'rest_api_init', function () {
	register_rest_route( 'dehumore/v1', '/wortspiel-ki', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => 'dehumore_ki_anfrage',
		'args'                => array(
			'tier' => array( 'type' => 'string', 'required' => true ),
			'wort' => array( 'type' => 'string', 'required' => true ),
			'lang' => array( 'type' => 'string', 'enum' => array( 'de', 'en' ), 'default' => 'de' ),
		),
	) );
} );

function dehumore_ki_wort( $s ) {
	$s = trim( preg_replace( '/\s+/u', ' ', (string) $s ) );
	if ( '' === $s || mb_strlen( $s ) > 40 || ! preg_match( '/^[\p{L}][\p{L} \-]*$/u', $s ) ) {
		return null;
	}
	return $s;
}

function dehumore_ki_fehler( $code, $status ) {
	return new WP_REST_Response( array( 'fehler' => $code ), $status );
}

function dehumore_ki_anfrage( WP_REST_Request $req ) {
	if ( ! dehumore_ki_aktiv() ) {
		return dehumore_ki_fehler( 'aus', 503 );
	}
	// Nur von der eigenen Seite aus.
	$herkunft = (string) $req->get_header( 'origin' );
	if ( '' === $herkunft ) {
		$herkunft = (string) $req->get_header( 'referer' );
	}
	if ( '' !== $herkunft && wp_parse_url( $herkunft, PHP_URL_HOST ) !== wp_parse_url( home_url(), PHP_URL_HOST ) ) {
		return dehumore_ki_fehler( 'herkunft', 403 );
	}
	$tier = dehumore_ki_wort( $req->get_param( 'tier' ) );
	$wort = dehumore_ki_wort( $req->get_param( 'wort' ) );
	if ( ! $tier || ! $wort ) {
		return dehumore_ki_fehler( 'eingabe', 400 );
	}

	$en        = 'en' === $req->get_param( 'lang' );
	$cache_key = 'dehumore_ki2_' . md5( mb_strtolower( $tier . '|' . $wort ) . ( $en ? '|en' : '' ) );
	$gemerkt   = get_transient( $cache_key );
	if ( is_array( $gemerkt ) ) {
		return new WP_REST_Response( $gemerkt, 200 );
	}

	$ip     = isset( $_SERVER['REMOTE_ADDR'] ) ? (string) $_SERVER['REMOTE_ADDR'] : '';
	$k_gast = 'dehumore_ki_gast_' . md5( wp_salt( 'nonce' ) . $ip );
	$k_tag  = 'dehumore_ki_tag_' . gmdate( 'Ymd' );
	$gast   = (int) get_transient( $k_gast );
	$tag    = (int) get_transient( $k_tag );
	if ( $gast >= DEHUMORE_KI_PRO_STUNDE || $tag >= DEHUMORE_KI_PRO_TAG ) {
		return dehumore_ki_fehler( 'grenze', 429 );
	}
	set_transient( $k_gast, $gast + 1, HOUR_IN_SECONDS );
	set_transient( $k_tag, $tag + 1, DAY_IN_SECONDS );

	$prompt = "Du hilfst in einer Familien-Übung zu Wortspielen. Aus einem Tiernamen wird durch Lautänderung ein neues Wort, das ein überraschendes Bild erzeugt.\n"
		. 'Tier: ' . $tier . "\nNeues Wort: " . $wort . "\n"
		. "Prüfe zuerst genau, was in dem neuen Wort steckt: Ist es selbst oder ein Teil davon ein echtes Wort, auch aus Dialekt oder Umgangssprache (österreichisch, bairisch, schwäbisch, schweizerisch, berlinerisch, Jugendsprache)? Beispiele: Schas ist österreichisch für Furz, Gaudi bairisch für Spaß, Gschwätz schwäbisch für Gerede. Nimm die witzigste naheliegende Bedeutung und nenne sie im Feld bild.\n"
		. "Schätze dann ein, wie witzig das Bild ist, das dieses neue Wort im Kopf erzeugt. Kriterien: Wie absurd, menschlich, übertrieben oder frech (aber harmlos) ist das Bild? Gibt es das so noch nicht? Bewerte das Bild, nicht die Rechtschreibung.\n"
		. 'Antworte kindgerecht, freundlich und kurz auf Deutsch, ohne Gedankenstriche. stufe: 1 = zum Schmunzeln, 2 = witzig, 3 = sehr witzig. bild: ein Satz, welches Bild entsteht. warum: ein bis zwei Sätze, was daran witzig ist oder fehlt. tipp: eine konkrete Idee, wie es noch witziger wird.';

	if ( $en ) {
		// Englisch: britisches Englisch, ohne Dialekt-Prüfung (Bastian, 30.11.2026).
		$prompt = "You are helping with a family wordplay exercise. By changing a sound in an animal's name, a new word is made that creates a surprising picture.\n"
			. 'Animal: ' . $tier . "\nNew word: " . $wort . "\n"
			. "First check carefully what is inside the new word: is it, or part of it, a real English word? Take the funniest obvious meaning and name it in the field bild.\n"
			. "Then judge how funny the picture is that this new word creates in your head. Criteria: how absurd, human, exaggerated or cheeky (but harmless) is the picture? Is it something new? Judge the picture, not the spelling.\n"
			. 'Answer in British English, child-friendly, warm and short, without dashes. stufe: 1 = makes you smile, 2 = funny, 3 = very funny. bild: one sentence on which picture appears. warum: one or two sentences on what is funny about it or what is missing. tipp: one concrete idea to make it even funnier.';
	}

	$body = array(
		'model'         => DEHUMORE_KI_MODELL,
		'max_tokens'    => 4000,
		'output_config' => array(
			'effort' => 'medium',
			'format' => array(
				'type'   => 'json_schema',
				'schema' => array(
					'type'                 => 'object',
					'properties'           => array(
						'stufe' => array( 'type' => 'integer', 'enum' => array( 1, 2, 3 ) ),
						'bild'  => array( 'type' => 'string' ),
						'warum' => array( 'type' => 'string' ),
						'tipp'  => array( 'type' => 'string' ),
					),
					'required'             => array( 'stufe', 'bild', 'warum', 'tipp' ),
					'additionalProperties' => false,
				),
			),
		),
		'fallbacks'     => 'default',
		'messages'      => array( array( 'role' => 'user', 'content' => $prompt ) ),
	);

	$antwort = wp_remote_post( 'https://api.anthropic.com/v1/messages', array(
		'timeout' => 45,
		'headers' => array(
			'content-type'      => 'application/json',
			'x-api-key'         => dehumore_ki_schluessel(),
			'anthropic-version' => '2026-10-21',
			'anthropic-beta'    => 'server-side-fallback-2026-07-01',
		),
		'body'    => wp_json_encode( $body ),
	) );
	if ( is_wp_error( $antwort ) ) {
		return dehumore_ki_fehler( 'netz', 502 );
	}
	$status = (int) wp_remote_retrieve_response_code( $antwort );
	$daten  = json_decode( wp_remote_retrieve_body( $antwort ), true );
	if ( 429 === $status || 529 === $status ) {
		return dehumore_ki_fehler( 'grenze', 429 );
	}
	if ( 200 !== $status || ! is_array( $daten ) || ( isset( $daten['stop_reason'] ) && 'refusal' === $daten['stop_reason'] ) ) {
		return dehumore_ki_fehler( 'ki', 502 );
	}
	$text = '';
	foreach ( (array) ( $daten['content'] ?? array() ) as $block ) {
		if ( isset( $block['type'], $block['text'] ) && 'text' === $block['type'] ) {
			$text .= $block['text'];
		}
	}
	$ergebnis = json_decode( $text, true );
	if ( ! is_array( $ergebnis ) || ! isset( $ergebnis['stufe'] ) ) {
		return dehumore_ki_fehler( 'ki', 502 );
	}
	$sauber = array(
		'stufe' => max( 1, min( 3, (int) $ergebnis['stufe'] ) ),
		'bild'  => sanitize_text_field( (string) ( $ergebnis['bild'] ?? '' ) ),
		'warum' => sanitize_text_field( (string) ( $ergebnis['warum'] ?? '' ) ),
		'tipp'  => sanitize_text_field( (string) ( $ergebnis['tipp'] ?? '' ) ),
	);
	set_transient( $cache_key, $sauber, 30 * DAY_IN_SECONDS );
	return new WP_REST_Response( $sauber, 200 );
}

/*
 * Seite: Adresse der Schnittstelle nur ausgeben, wenn die KI eingeschaltet ist.
 * Seit 0.6.8 aus (Bastian, 23.12.2026: lenkt in der Übung ab). Wieder an: Konstante auf true.
 */
if ( ! defined( 'DEHUMORE_KI_IN_UEBUNG' ) ) {
	define( 'DEHUMORE_KI_IN_UEBUNG', false );
}
add_action( 'wp_enqueue_scripts', function () {
	if ( ! DEHUMORE_KI_IN_UEBUNG || ! function_exists( 'dehumore_ist_seite' ) || ! dehumore_ist_seite( 'wortspiel-kung-fu' ) || ! dehumore_ki_aktiv() ) {
		return;
	}
	wp_add_inline_script( 'dehumore-wortspiel-kung-fu', 'window.DH_WKF_KI=' . wp_json_encode( array( 'url' => esc_url_raw( rest_url( 'dehumore/v1/wortspiel-ki' ) ), 'lang' => dehumore_en() ? 'en' : 'de' ) ) . ';', 'before' );
}, 30 );
