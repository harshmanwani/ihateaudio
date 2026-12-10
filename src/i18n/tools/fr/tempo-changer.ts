import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/tempo-changer.strings';

export default {
  slug: 'changer-tempo',
  name: 'Changer le tempo sans changer la tonalité',
  title: 'Changer tempo musique en ligne, sans changer la tonalité',
  description:
    "Ralentissez ou accélérez une musique sans changer sa tonalité, en pourcentage ou en BPM. Gratuit, sans inscription, rien n’est envoyé sur un serveur.",
  tagline: 'Ralentissez la musique pour l’apprendre. La tonalité ne bouge pas.',
  short: 'Changez la vitesse d’une musique sans toucher à sa tonalité.',
  keywords: [
    'changer tempo musique',
    'changer bpm musique',
    'ralentir une musique sans changer la tonalité',
    'ralentir musique sans changer tonalite',
    'modifier tempo musique en ligne',
    'changer tempo mp3',
    'ralentir une chanson pour apprendre',
  ],
  steps: [
    "Déposez le morceau sur lequel vous voulez travailler. Il est décodé sur votre appareil : une répétition enregistrée ou un mix inédit ne quitte jamais votre ordinateur.",
    'Réglez le tempo en pourcentage de l’original. 100 % ne change rien, 75 % correspond aux trois quarts de la vitesse d’origine, 120 % est un cinquième plus rapide.',
    "Si vous connaissez le tempo de l’enregistrement, saisissez-le dans le champ BPM d’origine. L’outil vous indique alors le nombre de battements par minute auquel vous allez réellement jouer.",
    "Cliquez sur Écouter le tempo pour lancer le calcul. Le résultat apparaît dans son propre lecteur sous les réglages. L’étirement est trop coûteux pour être refait à chaque mouvement du curseur, il se lance donc à votre demande.",
    "Téléchargez le résultat. Si vous n’avez besoin que d’une mesure difficile, isolez-la d’abord avec l’outil pour couper un audio.",
  ],
  faq: [
    {
      q: 'La tonalité change-t-elle si je ralentis le morceau ?',
      a: "Non. C’est la raison même d’utiliser cet outil plutôt qu’un simple réglage de vitesse. L’audio est reconstruit à partir de fenêtres qui se chevauchent, replacées à de nouveaux intervalles, et chaque note garde la fréquence à laquelle elle a été enregistrée. Une chanson en Mi bémol reste en Mi bémol à 70 %, ce qui permet de jouer par-dessus.",
    },
    {
      q: 'À quel pourcentage faut-il travailler ?',
      a: "Le conseil habituel est de choisir le tempo le plus rapide auquel vous jouez le passage proprement, soit en général entre 60 % et 75 % au départ. Montez ensuite par paliers d’environ 5 % dès que vous réussissez deux passages propres d’affilée. Passer directement de 60 % à la vitesse réelle fait souvent revenir les mêmes erreurs, car le geste a été appris au tempo lent, sans être adapté peu à peu à la vitesse réelle.",
    },
    {
      q: "Jusqu’où ralentir avant que le son devienne étrange ?",
      a: "Jusqu’à environ 70 %, la plupart des morceaux tiennent bien. Entre 50 % et 70 %, on commence à entendre un léger flou sur les cymbales et les consonnes, car l’algorithme répète plus de fenêtres qu’il n’en lit. Sous 50 %, l’effet devient évident sur tout ce qui a des attaques franches, même si un instrument seul ou une voix nette résistent plus longtemps qu’un mix complet et dense.",
    },
    {
      q: '200 % veut-il dire deux fois plus vite ?',
      a: "Oui. Le pourcentage multiplie simplement la vitesse de lecture : 200 % divise la durée par deux, 50 % la double. Une chanson de trois minutes à 80 % dure trois minutes et quarante-cinq secondes, car la durée est divisée par le pourcentage au lieu d’être multipliée par lui.",
    },
    {
      q: 'Puis-je caler deux morceaux au même tempo pour un mix ?',
      a: "Oui, et c’est là que le champ BPM devient utile. Trouvez les deux tempos, divisez le tempo cible par le tempo source et saisissez le résultat en pourcentage : pour passer de 128 à 124 BPM, c’est 96,9 %. Il faut encore aligner les premiers temps des mesures ensuite, avec l’outil pour couper un audio, mais le tempo tient sur tout le morceau sans dériver.",
    },
    {
      q: 'Pourquoi le résultat a-t-il parfois un léger effet de phasing ?',
      a: "L’étirement superpose des copies du signal. Quand deux copies qui se chevauchent sont presque, mais pas exactement, en phase, elles interfèrent d’une manière qui balaie le spectre. La recherche d’alignement supprime l’essentiel de cet effet en cherchant le décalage où les formes d’onde coïncident le mieux, mais pas tout, surtout sur une musique avec beaucoup de notes simultanées. Plus le changement de tempo est faible, moins il reste d’interférences.",
    },
    {
      q: 'Est-ce la même chose que le changeur de vitesse avec la tonalité conservée ?',
      a: "C’est le même moteur, présenté autrement. Le changeur de vitesse raisonne en multiplicateurs et propose les deux modes, avec ou sans conservation de la tonalité. Cette page raisonne en pourcentage, conserve toujours la tonalité et ajoute l’affichage des BPM utile aux musiciens. Choisissez celle dont les chiffres correspondent à votre façon de penser le problème.",
    },
  ],
  ui: {
    suffix: 'tempo',
    tempo: 'Tempo',
    tempoHint: 'La tonalité reste fixe du début à la fin. Seul le minutage change.',
    tempoNum: "Tempo en pourcentage de l’original",
    presets: 'Préréglages',
    presetPercent: '{n} pour cent',
    presetOriginal: "100 pour cent, l’original",
    bpmLabel: "BPM d’origine (facultatif)",
    bpmPlaceholder: 'ex. 120',
    bpmEmpty: "Saisissez le tempo d’origine pour voir à quel tempo vous allez jouer.",
    bpmBecomes: '{from} BPM deviennent {to} BPM.',
    newLength: 'Nouvelle durée',
    lengthEmpty: 'Chargez un fichier pour voir la nouvelle durée.',
    lengthUnchanged: 'Inchangée, {time}.',
    lengthWas: 'Avant : {time}.',
    runLabel: 'Écouter le tempo',
    runBusy: 'Étirement en cours',
    runHint:
      "L’étirement demande beaucoup de calcul : il se lance quand vous le demandez, pas à chaque mouvement du curseur. Le téléchargement fonctionne dans tous les cas.",
    runDone: "Calcul terminé. La version étirée a son propre lecteur ci-dessous, l’original reste au-dessus.",
    previewLabel: 'Étiré',
    bandSpeech: 'la parole tient',
    bandMusic: 'sans risque pour une musique dense',
    mapNow: 'Actuel',
    mapAfter: 'Après',
    mapStretch: 'Étirement',
    mapQuality: 'qualité',
    mapUnchanged: 'inchangé',
    mapFlutter: 'écoutez s’il y a du flottement ici',
    mapClean: 'étirement propre',
  },
  prose: `<h2>Ralentir une musique sans changer la tonalité, pour la travailler</h2>
<p>Cette page change le tempo et garde la tonalité. Si vous voulez au contraire que la tonalité suive la vitesse, comme sur un tourne-disque, utilisez l’outil pour <a href="/speed-changer">changer la vitesse d’un audio</a>. Pour connaître le tempo d’un morceau avant de le modifier, passez par le <a href="/bpm-detector">détecteur de BPM</a>.</p>
<p>Apprendre une partie à l’oreille sur un disque est une bonne méthode, jusqu’au moment où le passage va plus vite que vos mains. La solution évidente consiste à ralentir l’enregistrement. Autrefois, cela voulait dire ralentir la bande, et la tonalité descendait avec elle : un solo ralenti aux trois quarts de sa vitesse sur bande arrive environ cinq demi-tons plus bas. Votre doigté ne correspond plus à ce que vous entendez, votre oreille apprend les mauvais intervalles, et vous ne pouvez plus jouer par-dessus avec un instrument accordé.</p>
<p>L’étirement qui conserve la tonalité supprime complètement ce problème. L’enregistrement reste dans sa tonalité d’origine à n’importe quel tempo : vous rangez le métronome, vous jouez par-dessus à 65 %, puis vous montez à mesure que le passage se met en place. Tout ce que vous apprenez au tempo lent se transfère directement, car les notes n’ont jamais changé de place.</p>
<p>La même propriété sert aussi hors de la salle de répétition. Une musique qui doit tenir sur un montage vidéo peut être ajustée de quelques pour cent sans que personne n’entende de changement de tonalité. Deux prises enregistrées à des jours différents, à des tempos un peu différents, peuvent être remises d’accord. Un échantillon peut se caler sur une grille sans être transposé hors de son accord.</p>
<h2>Comment l’étirement fonctionne</h2>
<p>La technique est une addition avec chevauchement accompagnée d’une recherche de similarité, qu’on appelle en général <strong>WSOLA</strong>. L’audio est découpé en fenêtres d’environ 46 millisecondes, chacune avec une montée et une descente progressives en forme de cosinus. Pour ralentir, ces fenêtres sont écrites plus espacées qu’elles n’ont été lues. Pour accélérer, plus rapprochées. Comme chaque fenêtre contient toujours la vraie forme d’onde à sa vraie fréquence, rien n’est transposé.</p>
<p>La difficulté se trouve dans les raccords. Deux fenêtres posées côte à côte avec une phase quelconque s’annulent ou se renforcent, et cela sonne comme un filtre en peigne qui balaie le son. Avant d’écrire chaque fenêtre, l’algorithme examine donc quelques positions de lecture voisines et choisit celle dont la forme d’onde prolonge le mieux ce qui est déjà écrit. Cette recherche explique pourquoi l’étirement prend une ou deux secondes, et c’est elle qui fait la différence entre un outil de travail utilisable et un son de CD rayé.</p>
<h2>Où sont les limites</h2>
<p>Étirer, c’est interpoler, et l’interpolation n’invente rien. À des rapports modérés, disons entre 75 % et 130 %, il y a très peu à inventer et le résultat est presque transparent. Au-delà, l’algorithme doit répéter ou supprimer une part croissante de la matière. Sur les sons tenus, c’est sans conséquence. Sur les attaques, si : un coup de caisse claire étiré sur deux fenêtres arrive deux fois, faiblement, et s’entend comme un son plus mou plutôt que comme un coup doublé.</p>
<p>Si vous avez besoin d’un très grand changement et que la tonalité n’a pas d’importance, utilisez le <a href="/speed-changer">changeur de vitesse</a> : un simple rééchantillonnage ne crée aucun artefact, quel que soit le rapport. Si vous voulez déplacer la tonalité sans toucher au minutage, il vous faut l’outil pour <a href="/pitch-shifter">changer la tonalité</a>. Cette page couvre le cas du milieu, où c’est le minutage qui doit changer et la tonalité qui ne doit pas bouger.</p>`,
} satisfies ToolLocale<Ui>;
