import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/flac-converter.strings';

export default {
  slug: 'convertir-en-flac',
  name: 'Convertir en FLAC',
  title: 'Convertir en FLAC en ligne : WAV et AIFF sans perte',
  description:
    'Convertissez un WAV ou un AIFF en FLAC sans perte, directement dans votre navigateur. Gratuit, sans inscription, et rien n’est envoyé sur un serveur.',
  tagline: 'Un FLAC sans perte, écrit dans votre navigateur. Votre fichier ne quitte pas votre appareil.',
  short: 'Compressez un WAV ou un AIFF en FLAC, sans perdre un seul échantillon.',
  keywords: [
    'convertir en flac',
    'convertir mp3 en flac',
    'convertir wav en flac',
    'convertisseur audio en flac',
    'convertisseur flac',
    'wav en flac',
    'aiff en flac',
  ],
  steps: [
    'Déposez un fichier WAV, AIFF ou un autre fichier sans perte sur la page. Le FLAC a un intérêt à partir d’une source sans perte. À partir d’un MP3, il ne fait que prendre de la place.',
    'Il n’y a aucun réglage de qualité. Le FLAC est écrit en 16 bits, la résolution du CD, et garde exactement chaque échantillon d’une source 16 bits. Une source 24 bits est arrondie à 16 bits, et le panneau vous le signale.',
    'Cliquez sur Télécharger. Le premier FLAC de votre session charge l’encodeur, environ 31 Mo, avec sa propre étape de progression.',
    'Comptez environ la moitié de la taille du WAV équivalent. Une matière calme ou clairsemée se compresse davantage, un master dense et fort se compresse moins.',
  ],
  faq: [
    {
      q: 'Le FLAC est-il vraiment sans perte, ou seulement de très haute qualité ?',
      a: 'Vraiment sans perte, et on peut le prouver. Un FLAC décodé redonne exactement les valeurs d’échantillons d’origine. Le format garde aussi dans son en-tête une somme de contrôle MD5 de l’audio brut, pour qu’un décodeur vérifie la correspondance. C’est une garantie mathématique, pas un jugement à l’oreille.',
    },
    {
      q: 'De combien le fichier sera-t-il plus petit qu’un WAV ?',
      a: 'En général 50 à 60 % de l’original pour la pop, le rock ou l’électro actuels. Les masters forts et denses se compressent le moins bien, parfois seulement à 70 %. Un piano seul, un enregistrement acoustique, un livre audio ou tout ce qui contient de vrais silences peut descendre à 30 ou 40 %. Un bruit pur ne se compresse presque pas, car il n’y a rien à prédire.',
    },
    {
      q: 'Faut-il convertir ma collection de MP3 en FLAC ?',
      a: 'Non, et c’est l’erreur la plus courante avec ce format. Le FLAC garde fidèlement chaque défaut introduit par l’encodeur MP3, dans un fichier trois à cinq fois plus gros. Le son ne gagne pas un seul décibel. Le FLAC n’a d’intérêt qu’à partir d’une source déjà sans perte.',
    },
    {
      q: 'Pourquoi n’y a-t-il pas de curseur de qualité ?',
      a: 'Parce qu’il n’y a rien à échanger. Le FLAC a des niveaux de compression de 0 à 8, mais ils changent seulement l’effort que fait l’encodeur pour trouver une meilleure prédiction. L’audio décodé est identique à tous les niveaux. Le niveau 8 gagne en général moins de 1 % sur le niveau 5 et prend plusieurs fois plus de temps. C’est pourquoi le niveau 5 est le réglage par défaut presque partout.',
    },
    {
      q: 'Le FLAC se lit-il sur mon téléphone et dans ma voiture ?',
      a: 'Android lit le FLAC depuis des années, tout comme Windows, la plupart des téléviseurs récents et les lecteurs réseau. Apple est le cas délicat : iOS lit un FLAC dans l’app Fichiers ou dans un lecteur tiers, mais l’app Musique attend de l’ALAC, le format sans perte d’Apple. Pour les autoradios, c’est très variable. Dans le doute, gardez le FLAC comme archive et faites un MP3 ou un M4A pour l’écoute nomade.',
    },
    {
      q: 'Qui distribue de la musique en FLAC ?',
      a: 'Bandcamp, Qobuz et l’offre sans perte de Tidal le proposent, comme la plupart des boutiques de téléchargement haute résolution. La collection de concerts de l’Internet Archive repose sur lui, et des institutions culturelles l’utilisent pour leurs masters de conservation, car la spécification est ouverte, libre de brevets et désormais publiée comme norme de l’IETF.',
    },
    {
      q: 'Le FLAC garde-t-il les tags et la pochette ?',
      a: 'Le format, oui : il porte des commentaires Vorbis et des images intégrées, un de ses avantages sur le WAV. Cet outil, non, car il décode en audio brut puis réencode, et le conteneur d’origine est perdu. Remettez les tags ensuite dans votre lecteur de musique ou dans un éditeur de tags.',
    },
  ],
  ui: {
    suffix: 'flac',
    action: 'Convertir en FLAC',
    panelHint:
      'La taille du FLAC dépend de la matière sonore. Un enregistrement calme ou clairsemé se compresse bien plus qu’un enregistrement dense : l’estimation reste approximative.',
    title: 'Sortie sans perte',
    titleHint: 'Aucun débit à choisir, rien n’est supprimé.',
    noteTitle: 'L’encodeur FLAC se charge une seule fois',
    noteText:
      'Aucun navigateur ne sait écrire du FLAC seul. La première conversion de votre session télécharge donc depuis ce site un encodeur d’environ 31 MB. Votre fichier reste dans l’onglet du début à la fin. Les conversions suivantes réutilisent l’encodeur et démarrent tout de suite.',
    warnTitle: 'Utile seulement à partir d’une source sans perte',
    warnText:
      'Si le fichier déposé est un MP3, un M4A, un OGG ou un Opus, l’audio est déjà passé par un encodeur avec perte et les dégâts sont définitifs. Le FLAC les conservera à la perfection, dans un fichier bien plus gros, sans aucun gain. Convertissez plutôt un WAV, un AIFF ou une copie de CD.',
  },
  prose: `<h2>Comment une compression sans perte est possible</h2>
<p>Les codecs avec perte réduisent l’audio en décidant de ce qui ne vous manquera pas. Le FLAC procède autrement : il part du fait qu’un signal audio est très prévisible d’un échantillon au suivant. L’encodeur prend un bloc d’échantillons et lui ajuste un prédicteur mathématique, soit un polynôme fixe d’ordre faible, soit un prédicteur linéaire dont les coefficients sont calculés pour ce bloc précis. Il ne stocke ensuite que l’écart entre ce que le prédicteur a deviné et ce qui s’est réellement passé.</p>
<p>Ces écarts se regroupent autour de zéro, et c’est exactement le cas que le codage de Rice traite bien : les petits nombres reçoivent des codes courts, les grands des codes longs. Rien n’est jeté à aucun moment. Le prédicteur et les résidus reconstruisent ensemble l’original à l’identique. Cela explique aussi pourquoi le taux de compression varie autant selon la musique. Un violoncelle seul est facile à prédire et se compresse beaucoup. Un master fort, limité et chargé en cymbales ressemble bien plus à du bruit, et le bruit est par définition imprévisible.</p>
<h2>D’où vient le FLAC, et pourquoi il s’est imposé</h2>
<p>Josh Coalson lance le FLAC en 2000 et publie la version 1.0 en juillet 2001, avec une implémentation de référence sous licence BSD et une spécification libre de brevets dès le départ. Xiph.Org reprend le projet en 2003, aux côtés de Vorbis puis d’Opus. En 2024, le format est enfin décrit dans une spécification formelle de l’IETF, la RFC 9639. Cela compte pour les archives et les institutions qui exigent un document normalisé avant de confier leurs collections à un format.</p>
<p>D’autres codecs sans perte existaient, et certains compressaient un peu mieux. Mais ils étaient propriétaires, lents à décoder, ou les deux. Le FLAC se décode assez vite pour du matériel bon marché, permet une navigation précise grâce à sa table de recherche et ne coûte rien à implémenter. C’est pour cela qu’il se retrouve dans Android, dans les lecteurs réseau, dans les téléchargements Bandcamp et dans les chaînes de conservation, et pas ses concurrents.</p>
<h2>Ce que le FLAC ne fait pas</h2>
<p>Ce n’est pas un outil de réparation. Il conserve ce qu’on lui donne, rien de plus : un FLAC fait à partir d’un MP3 à 192 kbps est une copie volumineuse et fidèle d’un MP3 à 192 kbps. Pour réduire un fichier, passez par le <a href="/mp3-converter">convertisseur MP3</a> ou par l’outil pour <a href="/audio-compressor">compresser un audio</a>. Ce n’est pas non plus un format pour partager à la volée : la moitié d’un WAV, c’est encore cinq ou six mégaoctets par minute, ce qui convient mal aux messageries et aux mails.</p>
<p>Enfin, ce n’est pas le format sans perte qu’attend l’écosystème Apple. Apple Music et l’app Musique d’iOS sont construits autour de l’ALAC, techniquement proche et tout aussi sans perte, mais c’est un autre fichier. Si votre bibliothèque vit dans les logiciels Apple, le FLAC fonctionne bien comme archive sur disque et mal comme fichier d’écoute. Gardez le FLAC, et faites une copie avec perte pour l’appareil, par exemple avec l’outil pour <a href="/m4a-converter">convertir en M4A</a>.</p>`,
} satisfies ToolLocale<Ui>;
