import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-normalizer.strings';

export default {
  slug: 'normaliser-audio',
  name: 'Normaliser le volume d’un audio',
  title: 'Normaliser audio en ligne : LUFS pour Spotify et podcasts',
  description:
    'Normalisez un audio en LUFS pour Spotify, YouTube, un podcast ou la diffusion, avec un plafond de crête réelle. Gratuit, rien n’est envoyé sur un serveur.',
  tagline: 'Mesurez le niveau sonore en LUFS et amenez le fichier sur la cible de votre plateforme, dans votre navigateur.',
  short: 'Amenez un audio à −14 LUFS, −16 LUFS ou −23 LUFS selon la plateforme.',
  keywords: [
    'normaliser audio',
    'normaliser mp3',
    'normaliser le volume mp3',
    'normalisation audio lufs',
    'normalisation audio spotify',
    'normaliser audio en ligne',
    'lufs',
    'normaliser son',
  ],
  steps: [
    'Déposez votre fichier sur la page. Il est mesuré tout de suite avec l’algorithme ITU-R BS.1770-4, et le panneau affiche le niveau sonore intégré, la plage de niveau sonore et la crête réelle.',
    'Choisissez la plateforme de destination, ou réglez une cible en LUFS à la main si vous suivez votre propre cahier des charges.',
    'Laissez le plafond de crête réelle à −1 dBTP sauf raison précise. Il protège des crêtes entre les échantillons, qui n’apparaissent qu’une fois le fichier encodé.',
    'Lisez la ligne de résumé. Elle indique le gain exact qui va être appliqué, et dit clairement quand le plafond empêche d’atteindre la cible.',
    'Cliquez sur Télécharger le fichier normalisé. La normalisation applique un seul gain fixe à tout le fichier : l’équilibre et la dynamique de l’enregistrement ne changent pas.',
  ],
  faq: [
    {
      q: 'Que mesure vraiment le LUFS ?',
      a: 'Le niveau sonore moyen sur tout le programme, pondéré pour suivre l’audition humaine plutôt que la tension électrique brute. Le signal passe par un filtre de pondération K, il est découpé en blocs de 400 ms qui se chevauchent, et les blocs trop faibles sont écartés, pour que les pauses et les fondus de fin ne fassent pas baisser le chiffre. Le résultat est un seul nombre qui suit le volume perçu.',
    },
    {
      q: 'Quelle cible choisir ?',
      a: 'La musique pour Spotify, Apple Music, YouTube, Amazon Music ou Tidal vise −14 LUFS. Les podcasts visent −16 LUFS. La diffusion selon la norme EBU R128 vise −23 LUFS. Dans le doute, pour une publication en ligne, −14 LUFS avec un plafond à −1 dBTP est le choix sûr.',
    },
    {
      q: 'Que se passe-t-il si je livre un fichier plus fort que la cible ?',
      a: 'La plateforme le baisse. Tous les grands services mesurent le fichier à la réception et appliquent un gain fixe à la lecture. Un master à −8 LUFS est donc lu exactement au même volume qu’un master à −14 LUFS. La seule différence, c’est que vous avez sacrifié de la dynamique pour atteindre −8 sans rien recevoir en échange.',
    },
    {
      q: 'Pourquoi l’outil a-t-il appliqué moins de gain qu’il n’en fallait ?',
      a: 'Parce que le plafond de crête réelle l’a arrêté avant. Monter à −14 LUFS un fichier faible mais avec des crêtes marquées peut pousser ces crêtes au-delà de 0 dBTP. Le gain est donc limité à ce qui reste sous le plafond, et le résumé indique où le fichier arrive vraiment. Si vous avez besoin de tout le gain, compressez ou limitez d’abord les crêtes, puis normalisez.',
    },
    {
      q: 'Qu’est-ce que la crête réelle, et pourquoi est-elle plus haute que la crête de mon éditeur ?',
      a: 'Votre éditeur affiche en général la crête d’échantillon : la plus grande valeur stockée. La crête réelle (true peak) estime la forme d’onde entre les échantillons, celle que reconstruit un convertisseur numérique-analogique, et qui peut dépasser tous les échantillons d’origine. Cet outil suréchantillonne quatre fois pour la trouver. C’est pourquoi un fichier qui semble sûr à −0,2 dBFS peut afficher +0,3 dBTP.',
    },
    {
      q: 'La normalisation change-t-elle la dynamique de mon enregistrement ?',
      a: 'Non. La normalisation du niveau sonore est une seule multiplication appliquée de la même façon à chaque échantillon : l’écart entre les moments les plus forts et les plus faibles reste le même. C’est la compression qui change la dynamique, et c’est un autre outil. La plage de niveau sonore affichée dans le panneau est la même avant et après.',
    },
    {
      q: 'Est-ce la même mesure que celle des plateformes ?',
      a: 'C’est la même norme : ITU-R BS.1770-4, avec la pondération K, des blocs de 400 ms qui se chevauchent à 75 %, la porte absolue à −70 LUFS et la porte relative à −10 LU. Les valeurs doivent tomber à quelques dixièmes de LU près de celles de tout mesureur conforme. La crête réelle utilise ici un suréchantillonnage 4×, alors que certains mesureurs utilisent 8×, donc ce chiffre peut différer d’un ou deux dixièmes.',
    },
  ],
  ui: {
    suffix: 'normalise',
    action: 'Télécharger le fichier normalisé',
    title: 'Mesures',
    titleHint: 'ITU-R BS.1770-4, le même algorithme que celui des plateformes.',
    tableCaption: 'Mesures de niveau sonore du fichier chargé',
    colMeasurement: 'Mesure',
    colValue: 'Valeur',
    colMeaning: 'Ce qu’elle indique',
    integrated: 'Niveau sonore intégré',
    integratedMeaning: 'Le volume perçu de tout le fichier',
    range: 'Plage de niveau sonore',
    rangeMeaning: 'Combien le niveau varie au fil du fichier',
    truePeak: 'Crête réelle',
    truePeakMeaning: 'Le point le plus haut après reconstruction',
    samplePeak: 'Crête d’échantillon',
    samplePeakMeaning: 'La plus grande valeur réellement stockée',
    platform: 'Plateforme',
    presetSpotify: 'Spotify, −14 LUFS',
    presetApple: 'Apple Music, −14 LUFS',
    presetYoutube: 'YouTube, −14 LUFS',
    presetAmazon: 'Amazon Music, −14 LUFS',
    presetTidal: 'Tidal, −14 LUFS',
    presetPodcast: 'Podcasts, Apple et Spotify, −16 LUFS',
    presetAes: 'Recommandation AES pour le streaming, −16 LUFS',
    presetEbu: 'Diffusion, EBU R128, −23 LUFS',
    presetCustom: 'Cible personnalisée',
    platformHint: 'Choisir une plateforme règle à la fois la cible et son plafond de crête.',
    targetLoudness: 'Niveau sonore cible',
    targetAria: 'Niveau sonore cible en LUFS',
    ceiling: 'Plafond de crête réelle',
    ceilingAria: 'Plafond de crête réelle en dBTP',
    ceilingHint: 'Le gain s’arrête ici, même si la cible n’est pas atteinte.',
    planTitle: 'Ce qui sera appliqué',
    waiting: 'En attente d’un fichier.',
    limitedTitle: 'Le plafond de crête a limité le gain',
    markBroadcast: 'Diffusion',
    markPodcast: 'Podcast',
    markStreaming: 'Streaming',
    axisLoudness: 'Niveau sonore',
    axisTruePeak: 'Crête réelle',
    axisCeiling: 'plafond',
    short: '{n} LU en dessous',
    measuringLoudness: 'Mesure du niveau sonore',
    measuringPlan: 'Mesure du fichier en cours. Le gain est calculé à partir de cette mesure.',
    silent: 'Ce fichier est silencieux, il n’y a rien à normaliser.',
    plan:
      '{gain} de gain, ce qui amène le fichier à {level} avec une crête réelle de {peak}. La plage de niveau sonore de {range} LU ne change pas : c’est un seul gain fixe, pas une compression.',
    limitedDetail:
      'Atteindre {target} demande {wanted}, ce qui placerait la crête réelle à {peak}, au-delà de votre plafond. Seuls {applied} sont appliqués, et le fichier finit {short} LU sous la cible. Pour obtenir le reste, compressez ou limitez d’abord les crêtes, puis normalisez à nouveau.',
  },
  prose: `<h2>Ce que mesure le niveau sonore intégré</h2>
<p>Normaliser, ici, veut dire amener tout le fichier sur une cible en LUFS avec un seul gain. Si vous voulez simplement monter le son d’un enregistrement trop faible, de quelques décibels, utilisez l’outil pour <a href="/volume-booster">augmenter le volume d’un audio</a>.</p>
<p>LUFS signifie Loudness Units relative to Full Scale, et le chiffre que donne cet outil est un niveau <strong>intégré</strong> : un seul nombre pour tout le programme, du premier au dernier échantillon. Il vient de l’algorithme ITU-R BS.1770-4, qui fait trois choses qu’un simple mesureur de niveau ne fait pas. Il applique la pondération K, une paire de filtres qui réduit l’extrême grave et relève la zone de présence, car un grondement à 40 Hz et une voix à 3 kHz au même niveau électrique ne sonnent pas du tout aussi fort pour une personne. Il travaille par blocs de 400 millisecondes qui se chevauchent, et non instant par instant. Et il filtre : les blocs sous −70 LUFS sont écartés, puis les blocs à plus de 10 LU sous la moyenne de ce qui reste le sont aussi. Les pauses entre les phrases et le fondu de fin ne font donc pas baisser le chiffre.</p>
<p>Ce filtrage explique pourquoi le niveau sonore intégré suit ce que les gens disent entendre, et pourquoi il a remplacé la normalisation par crête partout où cela comptait. Un crête-mètre décrit un seul échantillon, l’instant le plus fort parmi quarante millions, et ne dit rien du reste. Deux morceaux peuvent tous deux culminer à −0,1 dBFS, l’un étant un master pop très limité et l’autre un piano seul, et pourtant différer de 12 LU en volume perçu. Dès que les services ont enchaîné des morceaux venus de milliers de sources, aligner les crêtes n’avait plus de sens. Pour seulement mesurer sans rien modifier, utilisez l’outil pour <a href="/loudness-meter">mesurer les LUFS d’un audio</a>.</p>
<h2>Pourquoi livrer plus fort que la cible ne rapporte rien</h2>
<p>Chaque grande plateforme mesure votre fichier à la réception et applique un gain fixe à la lecture pour l’amener sur sa cible. Livrez un master à −8 LUFS à un service qui vise −14 : il ne sera pas lu 6 dB plus fort que les autres, il sera lu à −14, avec 6 dB d’atténuation. Tout ce que vous avez sacrifié pour atteindre −8, les transitoires limitées, la dynamique compressée, est perdu, et cela ne vous a rien rapporté. Il vous reste une version plus plate et plus fatigante de votre propre mix, lue au même volume que la version que vous n’avez pas écrasée.</p>
<p>L’inverse est moins risqué qu’on ne le pense. Les plateformes montent aussi les morceaux trop faibles, même si plusieurs refusent de le faire quand cela pousserait la crête réelle au-delà de leur plafond. C’est exactement le cas que l’outil signale : quand le plafond arrête le gain, le fichier reste volontairement sous la cible, et la plateforme termine le travail à la lecture. Les cibles de chaque service sont détaillées sur la page des <a href="/loudness-targets">cibles de niveau sonore</a>.</p>
<h2>Crête réelle et crête d’échantillon</h2>
<p>Un fichier numérique stocke des échantillons, pas une forme d’onde. La forme d’onde, c’est ce qu’un convertisseur reconstruit entre ces échantillons sur le chemin vers une enceinte, et cette reconstruction peut dépasser l’échantillon le plus haut. Un fichier dont la plus grande valeur stockée est à −0,2 dBFS peut atteindre +0,4 dBTP à la lecture, et un encodeur avec perte pousse encore plus haut, car le MP3 et l’AAC ne redonnent pas exactement les échantillons reçus. Cet outil suréchantillonne quatre fois pour estimer la crête entre les échantillons. Garder le plafond à −1 dBTP coûte un décibel que personne n’entendra, et évite le craquement qui n’apparaît qu’après l’encodage, sur le système d’écoute de quelqu’un d’autre.</p>`,
} satisfies ToolLocale<Ui>;
