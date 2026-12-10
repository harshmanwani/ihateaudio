import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/mp3-converter.strings';

export default {
  slug: 'convertir-en-mp3',
  name: 'Convertir en MP3',
  title: 'Convertir en MP3 en ligne : WAV, M4A, OGG, FLAC en MP3',
  description:
    'Convertissez un WAV, M4A, OGG ou FLAC en MP3 gratuitement, avec le débit binaire de votre choix. Tout se passe dans votre navigateur, rien n’est envoyé.',
  tagline: 'Transformez n’importe quel fichier audio en MP3, le format que tout le monde peut lire.',
  short: 'Convertissez un WAV, M4A, OGG ou FLAC en MP3, de 64 à 320 kbps.',
  keywords: [
    'convertir en mp3',
    'convertir wav en mp3',
    'convertir m4a en mp3',
    'convertisseur mp3',
    'ogg en mp3',
    'flac en mp3',
    'convertir en mp3 gratuit en ligne',
  ],
  steps: [
    'Déposez un fichier WAV, M4A, OGG, FLAC, Opus ou WebM sur la page. Il est décodé dans l’onglet, sans être envoyé nulle part.',
    'Lisez le tableau des débits binaires ci-dessous et décidez combien de qualité vous acceptez d’échanger contre de la place.',
    'Réglez le débit binaire dans le champ Qualité de la barre d’export. La taille estimée du MP3 se met à jour dès que vous le changez.',
    'Cliquez sur Télécharger. L’encodeur LAME tourne dans votre navigateur et écrit le MP3 directement dans votre dossier de téléchargements.',
  ],
  faq: [
    {
      q: 'Quel débit binaire choisir ?',
      a: 'Pour la musique, 192 kbps est la réponse qui ne pose presque jamais de problème. La différence avec 320 kbps est inaudible sur un équipement ordinaire, et le fichier est plus de 40 % plus petit. Pour la voix seule, 96 kbps suffit largement et 64 kbps reste utilisable. Ne montez à 320 kbps que pour archiver, quand les mégaoctets en plus ne vous coûtent rien.',
    },
    {
      q: 'Pourquoi mon MP3 sonne-t-il un peu moins bien que le fichier de départ ?',
      a: 'Parce que le MP3 est un format avec perte par conception. L’encodeur construit un modèle psychoacoustique de votre audio, repère les parties masquées par des sons plus forts à proximité, et ne les stocke pas. C’est tout l’intérêt du format, et c’est pour cela qu’un MP3 fait environ un dixième de la taille du WAV d’origine.',
    },
    {
      q: 'Puis-je améliorer un MP3 en le reconvertissant à un débit plus élevé ?',
      a: 'Non. Passer de 128 kbps à 320 kbps donne un fichier deux fois et demie plus gros qui sonne un peu moins bien, car le second encodage ajoute ses propres pertes à celles du premier. La seule raison de réencoder un MP3 vers le haut est un logiciel qui refuse tout fichier sous un certain débit binaire.',
    },
    {
      q: 'La fréquence d’échantillonnage change-t-elle ?',
      a: 'Seulement si c’est nécessaire. Le MP3 accepte 8 ; 11,025 ; 12 ; 16 ; 22,05 ; 24 ; 32 ; 44,1 et 48 kHz. Une source à 44,1 kHz reste à 44,1 kHz. Une source à 96 kHz est automatiquement rééchantillonnée à 48 kHz, car le format ne peut pas porter 96 kHz. Pour garder une fréquence élevée, exportez plutôt en WAV ou en FLAC.',
    },
    {
      q: 'Le MP3 est-il encore protégé par des brevets ?',
      a: 'Non. Les derniers brevets concernés ont expiré en 2017, et Fraunhofer a officiellement mis fin à son programme de licences en avril de cette année-là. Le MP3 est désormais libre à encoder, décoder et distribuer, ce qui explique en grande partie pourquoi il reste partout malgré des formats plus récents et techniquement meilleurs.',
    },
    {
      q: 'Pourquoi un MP3 a-t-il parfois un blanc au début d’un morceau ?',
      a: 'L’encodeur ajoute du remplissage au début et à la fin du flux, car il travaille par trames fixes de 1152 échantillons. LAME écrit la durée exacte de ce remplissage dans un tag d’information pour qu’un bon lecteur puisse l’ignorer, mais beaucoup de lecteurs n’en tiennent pas compte. Si la lecture sans blanc compte (un album live, un mix DJ), le M4A ou le FLAC la gèrent plus sûrement.',
    },
  ],
  ui: {
    suffix: 'mp3',
    action: 'Convertir en MP3',
    panelHint:
      'Si votre source est déjà un MP3, reprenez son débit binaire : la taille reste proche, sans ajouter une seconde baisse de qualité.',
    title: 'Choisir un débit binaire',
    titleHint: 'Tailles par minute d’audio stéréo.',
    colBitrate: 'Débit binaire',
    colPerMinute: 'Par minute',
    colUse: 'Usage',
    bitrateUses: [
      'Voix seulement. La musique sonne creuse et chuintante.',
      'Notes vocales, cours, livres audio.',
      'L’ancien réglage par défaut pour extraire un CD. Audible sur les cymbales.',
      'Confortable pour écouter de la musique au quotidien.',
      'Le bon réglage par défaut pour la musique. Difficile à prendre en défaut.',
      'Transparent sur presque tous les contenus.',
      'Le maximum du MP3. Quand la place ne compte pas.',
    ],
    cbrNote:
      'Ici, le MP3 est à débit constant : la taille dépend seulement du débit binaire et de la durée. Un morceau acoustique calme et un mix dense à 192 kbps ont exactement la même taille.',
  },
  prose: `<h2>Pourquoi le MP3 est toujours là</h2>
<p>Le MPEG-1 Audio Layer III a été normalisé en 1993, à partir de travaux menés à l’institut Fraunhofer IIS et à l’université d’Erlangen à la fin des années 1980. Sur le plan technique, il a été dépassé plusieurs fois depuis : l’AAC fait le même travail avec environ deux tiers des bits, l’Opus fait encore mieux sous 96 kbps, et les deux gèrent mieux les attaques et les aigus. Rien de tout cela n’a entamé la place du MP3, car la compatibilité s’accumule. Un format lu par tous les lecteurs, téléphones, autoradios, contrôleurs DJ, enceintes connectées et box TV depuis un quart de siècle peut être envoyé à n’importe qui sans demander ce qu’il possède. Cette page sert à convertir en MP3 depuis n’importe quel format, y compris dans le sens inverse habituel : OGG en MP3, FLAC en MP3, M4A en MP3. Pour d’autres formats de sortie, utilisez le <a href="/audio-converter">convertisseur audio</a>.</p>
<p>Les brevets qui faisaient des encodeurs MP3 un produit sous licence ont expiré en 2017. Le dernier argument pratique contre le format a alors disparu pour les développeurs, et c’est pour cela qu’il existe un encodeur MP3 assez léger pour se charger dans une page web.</p>
<h2>Ce que l’encodeur supprime</h2>
<p>La compression MP3 repose sur le masquage auditif. Quand deux sons sont proches en fréquence et que l’un est beaucoup plus fort, le plus faible devient inaudible : l’oreille ne le perçoit réellement pas. L’encodeur découpe le signal en blocs de 576 échantillons, convertit chacun en une représentation fréquentielle, estime la quantité de bruit que chaque bande peut cacher, et répartit les bits en conséquence. Les parties du signal que vous n’auriez pas entendues sont stockées grossièrement, ou pas du tout.</p>
<p>Le modèle trouve ses limites à deux endroits connus. Les attaques très nettes, comme des castagnettes, un coup sur le bord d’une caisse claire ou une corde de clavecin, peuvent étaler du bruit vers l’arrière dans le bloc qui les contient : c’est le pré-écho, un léger souffle juste avant le coup. Et à faible débit, l’encodeur applique souvent un filtre passe-bas qui supprime tout au-dessus de 16 kHz environ, ce qui rend un fichier à 128 kbps un peu terne sur les cymbales et les sifflantes.</p>
<h2>Quand le MP3 n’est pas le bon choix</h2>
<p>Évitez le MP3 s’il vous faut plus de deux canaux, une fréquence d’échantillonnage au-dessus de 48 kHz ou une lecture sans blanc fiable sur tout un album. Évitez-le pour la voix qui doit être la plus légère possible : l’Opus à 32 kbps fait nettement mieux que le MP3 à 96 kbps. Évitez-le pour un projet Unity ou Godot, où l’OGG Vorbis est le format attendu et où le décodage MP3 est peu pratique. Dans ce cas, passez par la page pour <a href="/ogg-converter">convertir en OGG</a>.</p>
<p>Évitez-le surtout comme étape intermédiaire. Si vous comptez couper, normaliser ou ajouter des effets ensuite, gardez une copie de travail sans perte et n’encodez en MP3 qu’une fois, à la toute fin. Chaque aller-retour avec perte s’ajoute au précédent, et au troisième ou quatrième, la dégradation devient nette.</p>`,
} satisfies ToolLocale<Ui>;
