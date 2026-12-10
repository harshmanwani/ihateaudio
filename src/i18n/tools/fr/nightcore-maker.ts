import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/nightcore-maker.strings';

export default {
  slug: 'nightcore',
  name: 'Créer une version nightcore',
  title: 'Nightcore maker en ligne : créer une musique nightcore',
  description:
    "Transformez une chanson en nightcore : tempo plus rapide et tonalité plus aiguë. Intensité réglable, écoute immédiate, gratuit et sans inscription.",
  tagline: 'Plus rapide et plus aigu. Le vrai traitement nightcore.',
  short: 'Accélérez une chanson et montez sa tonalité, façon nightcore.',
  keywords: [
    'nightcore maker',
    'nightcore maker en ligne',
    'musique nightcore',
    'créer un nightcore',
    'creer un nightcore',
    'nightcore',
    'sped up',
    'accélérer une chanson aigu',
  ],
  steps: [
    "Déposez la chanson sur la page. Elle est décodée dans l’onglet : pas d’envoi, pas de file d’attente, pas de filigrane à l’arrivée.",
    "Laissez la vitesse à 1,25x pour le son classique, ou choisissez Discret ou Hyper. L’affichage indique de combien la tonalité a monté et la nouvelle durée du morceau.",
    "Écoutez le résultat sous les réglages. L’aperçu est le vrai résultat : accélérer un audio demande peu de calcul, il est donc calculé au fur et à mesure, et ce que vous entendez est ce que vous téléchargez.",
    "Ajustez jusqu’à ce que la voix sonne comme vous voulez. Vers 1,2x, elle paraît énergique. À 1,4x, elle sonne comme une autre chanteuse.",
    'Téléchargez en MP3 et glissez le fichier directement dans votre logiciel de montage vidéo.',
  ],
  faq: [
    {
      q: "Le nightcore, c’est seulement une chanson jouée plus vite ?",
      a: "Pour l’essentiel, oui. Mais plus vite au sens précis d’une cassette ou d’un disque qui tourne trop vite : la tonalité monte avec le tempo. C’est ce lien qui produit la voix claire et légère sur laquelle repose ce style. Accélérer le tempo en gardant la tonalité donnerait une version pressée de l’original, pas du nightcore.",
    },
    {
      q: 'Quelle vitesse donne un vrai nightcore ?',
      a: "La plupart des versions classiques se situent entre 1,2x et 1,3x, et c’est là que cet outil commence. Sous 1,15x environ, on dirait une erreur de lecture plutôt qu’un style voulu. Au-dessus de 1,4x, la voix s’amincit et les graves disparaissent, ce que certaines personnes recherchent et la plupart non.",
    },
    {
      q: "Pourquoi la voix est-elle plus aiguë alors que j’ai seulement changé la vitesse ?",
      a: "Parce que la hauteur d’un son, c’est le nombre de fois où la forme d’onde se répète par seconde. Lisez les mêmes échantillons 25 % plus vite et chaque cycle se termine 25 % plus tôt : chaque fréquence de l’enregistrement monte du même rapport. Une vitesse de 1,25x donne environ 3,9 demi-tons de plus (presque une tierce majeure), pour toutes les parties à la fois.",
    },
    {
      q: 'Quelle différence avec les versions « sped up » des plateformes de streaming ?',
      a: "Techniquement, souvent peu de chose. La plupart des versions sped up officielles appliquent le même changement couplé de vitesse et de tonalité, avec un réglage plus doux, souvent entre 1,1x et 1,2x, puis sont mixées et masterisées. Le nightcore est la version plus ancienne et plus extrême de la même idée, et il garde les codes visuels de sa scène : une illustration d’anime, une image fixe, le morceau complet plutôt qu’un extrait de quinze secondes.",
    },
    {
      q: 'Quelles chansons fonctionnent le mieux ?',
      a: "Tout ce qui repose déjà sur une pulsation régulière en quatre temps : eurodance, trance, happy hardcore, la plupart de la pop des vingt dernières années. Le style vient de cette musique, et ses arrangements supportent l’accélération. Les ballades lentes et les morceaux joués par un vrai batteur résistent mal, car le groove a été joué par une personne à un tempo précis et ne se transpose pas.",
    },
    {
      q: 'Accélérer un morceau fait-il perdre de la qualité ?',
      a: "Le changement de vitesse lui-même ne retire rien : c’est un simple rééchantillonnage, aucun détail n’est supprimé. La seule perte est la perte habituelle liée au décodage d’un MP3 puis à l’encodage d’un nouveau, inaudible en un seul passage à 192 kbps ou plus. Exportez en WAV si vous comptez continuer à modifier le fichier.",
    },
    {
      q: "Comment faire la version inverse ?",
      a: "Ralentir un morceau en baissant sa tonalité, c’est le style slowed + reverb, qui a sa propre page ici. Certaines personnes appellent daycore la version simplement ralentie. C’est la même opération avec une vitesse inférieure à 1, et l’outil slowed + reverb ajoute l’effet de pièce qui l’accompagne en général.",
    },
  ],
  ui: {
    suffix: 'nightcore',
    title: 'Vitesse nightcore',
    titleHint: "La vitesse et la tonalité bougent ensemble, c’est l’effet recherché.",
    rate: 'Vitesse',
    rateNum: 'Multiplicateur de vitesse nightcore',
    presets: 'Préréglages',
    presetSubtle: 'Discret',
    presetClassic: 'Classique',
    presetHyper: 'Hyper',
    pitchRise: 'Hausse de tonalité',
    semitonesUp: '+{n} demi-tons',
    pitchHint: 'Douze demi-tons feraient une octave entière.',
    newLength: 'Nouvelle durée',
    lengthEmpty: 'Chargez un morceau pour voir la nouvelle durée.',
    lengthWas: 'Avant : {time}.',
  },
  prose: `<h2>D’où vient le nightcore</h2>
<p>Le nom vient d’un duo norvégien. En 2002, deux étudiants, Thomas S. Nilsen et Steffen Ojala Søderholm, montent un projet appelé Nightcore et publient une série de morceaux d’eurodance accélérés et montés en tonalité. C’était presque autant un devoir scolaire qu’une sortie. Les fichiers ont circulé, l’idée a survécu au projet, et à la fin des années 2000, « nightcore » ne désignait plus ce duo mais le traitement lui-même : prendre une chanson, l’accélérer d’environ un quart, laisser les voix monter, et la publier sur une image fixe.</p>
<p>Pendant une longue période de l’histoire de YouTube, c’était l’un des contenus les plus populaires que l’on pouvait publier. Les codes se sont figés (une illustration d’anime, une image fixe, le morceau complet plutôt qu’un extrait) et le son s’est étendu bien au-delà de l’eurodance de départ. La récente vague de versions « sped up » officielles sur les plateformes de streaming applique la même opération, avec un réglage plus doux et un ingénieur de mastering en plus.</p>
<h2>Pourquoi accélérer fait monter la tonalité</h2>
<p>Un enregistrement est une liste de valeurs d’échantillons accompagnée d’une vitesse de lecture. Lisez la liste plus vite et chaque cycle de la forme d’onde se termine plus tôt : toutes les fréquences du fichier montent exactement du même rapport. Ce n’est pas un défaut à corriger. C’est ce qu’un disque lu à la mauvaise vitesse a toujours fait, et c’est tout le son du nightcore.</p>
<p>Le calcul est simple. La hauteur est logarithmique : la hausse en demi-tons vaut douze fois le logarithme en base deux de la vitesse.</p>
<ul>
<li>À 1,15x, environ 2,4 demi-tons.</li>
<li>À 1,25x, 3,9 demi-tons, un peu moins qu’une tierce majeure.</li>
<li>À 1,4x, 5,8 demi-tons, presque une quarte juste.</li>
<li>À 2x, une octave entière.</li>
</ul>
<p>C’est pour cela qu’au-delà de 1,5x environ, le résultat ne sonne plus comme une version plus rapide de la chanson mais comme un tout autre enregistrement.</p>
<p>Les formants bougent aussi. Ce sont les résonances fixes de la gorge et de la bouche du chanteur, qui indiquent à l’oreille la taille de la personne. Dans une vraie voix, ils restent en place quand la note change. Ici, ils montent avec tout le reste, et l’oreille entend une chanteuse plus petite et plus jeune. Cette impression explique en grande partie l’effet du style, et c’est exactement ce que supprimerait un étirement qui conserve la tonalité.</p>
<h2>Choisir la vitesse</h2>
<p>Commencez à 1,25x. C’est le centre de la tradition, et ce réglage fonctionne sur la plupart des morceaux sans réfléchir. Descendez vers 1,15x quand la voix est déjà aiguë ou que la chanson est chargée, car ces deux cas renforcent l’effet plus que le chiffre ne le laisse penser. Montez vers 1,4x pour un morceau lent au départ, ou quand vous voulez un résultat clairement traité.</p>
<p>Deux problèmes apparaissent aux vitesses élevées. Les basses s’amincissent, car la grosse caisse et les synthés graves montent dans une zone où ils ont moins de poids. Les percussions deviennent cassantes, car les cymbales passent tout en haut du spectre. Si un morceau sonne trop mince à 1,4x, revenez à 1,3x et ajoutez un peu de graves avec l’outil pour <a href="/bass-booster">booster les basses</a> au lieu de forcer ici. Pour une vitesse hors de la plage de cette page, l’outil pour <a href="/speed-changer">changer la vitesse d’un audio</a> va de 0,25x à 4x avec le même comportement. Pour l’effet inverse, plus lent et plus grave, utilisez l’outil <a href="/slowed-reverb">slowed + reverb</a>.</p>`,
} satisfies ToolLocale<Ui>;
