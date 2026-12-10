import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/pitch-shifter.strings';

export default {
  slug: 'changer-tonalite',
  name: "Changer la tonalité d’une musique",
  title: 'Changer tonalité en ligne : transposer en demi-tons',
  description:
    "Changez la tonalité d’une chanson en demi-tons et en cents sans modifier sa durée. Gratuit, dans votre navigateur : rien n’est envoyé sur un serveur.",
  tagline: 'Montez ou descendez la tonalité, la durée reste exactement la même.',
  short: "Transposez une musique vers le haut ou vers le bas, demi-ton par demi-ton.",
  keywords: [
    'changer tonalité',
    'changer tonalite',
    "changer la tonalité d'une chanson",
    'modifier tonalité mp3',
    'modifier tonalite mp3',
    'transposer une chanson',
    'changer hauteur audio',
    'demi-ton',
  ],
  steps: [
    "Déposez un fichier audio sur la page. Il est décodé dans l’onglet, rien n’est envoyé ailleurs.",
    "Déplacez le curseur Demi-tons. Chaque cran vaut un demi-ton sur un piano, 12 crans font une octave entière, et le nom de l’intervalle sous le curseur indique ce que vous avez demandé.",
    "Pour tomber entre deux notes, réglez l’accord fin en cents. Cent cents font un demi-ton : un écart de 10 cents est à peu près le plus petit changement que l’on entend sur une note tenue.",
    "Cliquez sur Écouter la transposition pour lancer le calcul. Le résultat apparaît dans son propre lecteur sous les réglages. Le calcul est lourd, il ne se relance donc pas à chaque mouvement du curseur.",
    'Choisissez un format et cliquez sur Télécharger. Le fichier a exactement la même durée que l’original.',
  ],
  faq: [
    {
      q: 'Le morceau devient-il plus long ou plus court quand je change la tonalité ?',
      a: "Non. La durée ne bouge pas, c’est tout l’intérêt de cet outil. En interne, l’audio est d’abord étiré dans le temps selon le rapport de hauteur, puis rééchantillonné selon le même rapport. Les deux changements de durée s’annulent exactement, et seule la tonalité a bougé.",
    },
    {
      q: "Qu’est-ce qu’un cent, et à quoi sert-il ?",
      a: "Un cent est un centième de demi-ton. Il sert quand un enregistrement est légèrement faux plutôt que dans la mauvaise tonalité : une guitare enregistrée un peu trop bas, une vieille cassette qui tourne un peu lentement, deux prises qui ne s’accordent pas. La plupart des gens entendent qu’une note tenue est fausse à partir de 10 à 15 cents environ.",
    },
    {
      q: 'Combien de demi-tons dans une octave ?',
      a: "Douze. Une octave vers le haut double chaque fréquence : +12 transforme 220 Hz en 440 Hz. L’échelle est logarithmique, ce qui explique pourquoi +7 et −7 sonnent comme un saut de même taille, alors que l’un ajoute bien plus de hertz que l’autre n’en retire.",
    },
    {
      q: "Jusqu’où transposer avant que le traitement s’entende ?",
      a: "Quatre ou cinq demi-tons dans un sens ou dans l’autre passent inaperçus sur la plupart des enregistrements. Au-delà de sept environ, l’étirement s’entend : les notes tenues ondulent légèrement et les attaques franches, comme une caisse claire, s’adoucissent un peu. Une octave entière reste utilisable comme effet, mais personne ne la prendra pour l’enregistrement d’origine.",
    },
    {
      q: "Puis-je transposer une chanson dans une autre tonalité ?",
      a: "Oui, si vous connaissez l’intervalle. Calculez l’écart entre les deux tonalités en demi-tons et transposez de cette valeur. De Do à Ré, c’est +2. De Do à Sol, c’est +7 ou −5 selon le sens où vous voulez emmener le chanteur. De Do majeur à La mineur, aucun changement n’est nécessaire, car les deux tonalités ont les mêmes notes.",
    },
    {
      q: 'Pourquoi une voix transposée sonne-t-elle un peu artificielle, même avec un petit réglage ?',
      a: "Parce que la transposition déplace aussi les formants de la voix. Les formants sont des résonances fixes, propres au crâne et à la gorge de chaque personne. Chez un vrai chanteur, ils bougent à peine quand la note change. Tout déplacer ensemble produit ce léger effet « pas tout à fait humain ». C’est pour cela qu’un petit décalage paraît naturel et qu’un grand ne l’est pas.",
    },
    {
      q: 'Faut-il utiliser cet outil ou le changeur de vitesse ?',
      a: "Utilisez celui-ci quand le minutage doit rester exactement en place : transposer une piste d’accompagnement, accorder une prise, faire correspondre deux enregistrements. Utilisez le changeur de vitesse, avec la conservation de la tonalité désactivée, si vous voulez l’effet à l’ancienne, où l’enregistrement accélère en montant.",
    },
  ],
  ui: {
    suffix: 'tonalite',
    pitch: 'Tonalité',
    pitchHint: 'La durée ne change jamais, seule la tonalité bouge.',
    semitonesLabel: 'Demi-tons',
    semitonesNum: 'Décalage en demi-tons',
    fineTune: 'Accord fin',
    fineTuneNum: 'Accord fin en cents',
    cents: '{n} cents',
    interval: 'Intervalle',
    noChange: 'Aucun changement',
    intervalHint: 'Douze demi-tons font une octave. Cent cents font un demi-ton.',
    runLabel: 'Écouter la transposition',
    runBusy: 'Calcul de la transposition',
    runHint:
      "La transposition demande beaucoup de calcul : elle se lance quand vous le demandez, pas à chaque mouvement du curseur. Le téléchargement fonctionne dans tous les cas.",
    runDone: "Calcul terminé. La version transposée a son propre lecteur ci-dessous, l’original reste au-dessus.",
    previewLabel: 'Transposé',
    mapNow: 'actuel',
    mapOctaveDown: 'octave en dessous',
    mapOctaveUp: 'octave au-dessus',
    mapHuman: 'la voix reste naturelle ici',
    mapFrequency: '440 Hz devient {hz} Hz',
    intervals: [
      'unisson',
      'seconde mineure',
      'seconde majeure',
      'tierce mineure',
      'tierce majeure',
      'quarte juste',
      'triton',
      'quinte juste',
      'sixte mineure',
      'sixte majeure',
      'septième mineure',
      'septième majeure',
      'octave',
    ],
    oneOctave: 'Une octave',
    intervalUp: '{interval} vers le haut',
    intervalDown: '{interval} vers le bas',
    centsSharp: '{n} cents plus haut',
    centsFlat: '{n} cents plus bas',
  },
  prose: `<h2>Pourquoi la tonalité et la durée sont normalement liées</h2>
<p>Un enregistrement numérique est une liste de nombres, accompagnée d’une vitesse de lecture. Lisez la liste plus vite et tout monte. Lisez-la plus lentement et tout descend. C’était le seul réglage de hauteur dont disposaient la bande magnétique et le vinyle, et c’est pour cela qu’un enregistrement accéléré donne toujours l’impression d’une personne plus petite dans une pièce plus petite. Le format lui-même soude les deux propriétés.</p>
<p>Pour les séparer, il faut reconstruire le signal. Cet outil commence par étirer l’audio dans le temps : il le découpe en fenêtres qui se chevauchent, d’environ 46 millisecondes, et les repose plus espacées, en cherchant pour chacune le décalage qui prolonge le mieux la forme d’onde déjà écrite. On obtient un fichier plus long, à la hauteur d’origine. Ensuite, l’outil rééchantillonne cette version étirée selon le même rapport. La durée revient à sa valeur de départ et la tonalité monte avec elle. Les changements de durée s’annulent, le changement de tonalité reste. Pour descendre, le même procédé fonctionne à l’envers.</p>
<p>Si c’est au contraire le tempo que vous voulez modifier sans toucher à la tonalité, utilisez l’outil pour <a href="/tempo-changer">changer le tempo</a>. Pour accélérer en laissant la tonalité monter, passez par le <a href="/speed-changer">changeur de vitesse</a>.</p>
<h2>Lire les chiffres</h2>
<p>La hauteur est logarithmique : les intervalles sont des rapports, pas des différences. Un demi-ton correspond à un rapport égal à la racine douzième de deux, soit environ 1,0595. Empilez-en douze et vous obtenez exactement 2. C’est pour cela que +12 double chaque fréquence et vous place une octave plus haut. Cela veut aussi dire qu’une même position du curseur sonne comme la même distance musicale, que vous travailliez sur une ligne de basse ou sur une cymbale.</p>
<p>Les cents divisent chaque demi-ton en cent parts. Ils existent parce que les problèmes de justesse sont en général bien plus petits qu’un demi-ton : une corde qui s’est désaccordée, un échantillon enregistré à 44 100 Hz et lu à 48 000 Hz, un chanteur qui reste toujours un peu sous la note.</p>
<ul>
<li>En dessous d’environ 5 cents, presque personne n’entend de différence.</li>
<li>Entre 10 et 25 cents, la plupart des gens entendent que c’est « un peu faux », sans savoir dans quel sens.</li>
<li>Au-delà de 50 cents, vous êtes à mi-chemin de la note suivante, et l’oreille commence à arrondir vers elle.</li>
</ul>
<h2>Les limites</h2>
<p>Deux choses limitent l’ampleur d’une transposition. La première, ce sont les artefacts d’étirement : avec un rapport élevé, l’algorithme doit réutiliser ou jeter beaucoup de matière, les sons tenus se mettent à onduler et les attaques perdent leur netteté. La seconde, celle que l’on remarque sans savoir l’expliquer, ce sont les <strong>formants</strong>. Une voix possède des résonances fixes, déterminées par la taille de la gorge et de la bouche, et ces résonances restent en place quand un vrai chanteur change de note. Si vous déplacez tout le spectre, les résonances bougent aussi, et l’auditeur entend un corps qui a changé de taille au milieu d’une phrase.</p>
<p>Gardez des décalages faibles si le résultat doit passer pour un enregistrement non traité. Allez plus loin volontairement si vous voulez un effet : une voix descendue d’une octave pour un personnage, ou montée pour une voix de dessin animé. Dans ce cas, assumez l’effet. Pour transformer une voix avec des effets tout prêts, essayez aussi le <a href="/voice-changer">modificateur de voix</a>.</p>`,
} satisfies ToolLocale<Ui>;
