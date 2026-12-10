import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-widener.strings';

export default {
  slug: 'elargir-stereo',
  name: "Élargir l’image stéréo",
  title: 'Élargisseur stéréo en ligne : élargir la stéréo',
  description:
    "Rendez un mix stéréo plus large, ou resserrez-le vers le mono, avec un traitement mid/side. Le centre reste en place. Gratuit, rien n’est envoyé.",
  tagline: 'Élargissez le mix, ou ramenez-le vers le centre.',
  short: "Élargissez ou resserrez l’étendue stéréo d’un mix.",
  keywords: [
    'élargisseur stéréo',
    'elargisseur stereo',
    'stereo widener en ligne',
    'élargir la stéréo',
    'elargir stereo',
    'spatialisation sonore',
    'mid side',
    'image stéréo',
  ],
  steps: [
    "Déposez un fichier stéréo sur la page. L’outil a besoin de deux canaux différents l’un de l’autre. Un fichier mono n’a rien à élargir, et l’outil vous le signale.",
    "Déplacez le curseur Largeur stéréo. 1 correspond à l’original, au-dessus de 1 les côtés s’écartent, et 0 ramène tout le mix au centre.",
    "Lisez la ligne sous le curseur : elle indique quelle part du son disparaît quand le résultat est réduit en mono, ce qui arrive sur la plupart des haut-parleurs de téléphone et des enceintes connectées.",
    "Écoutez le résultat sous les réglages, puis revenez en arrière jusqu’à ce que l’image soit large mais que le centre reste solide, et téléchargez.",
  ],
  faq: [
    {
      q: 'Que multiplie exactement la valeur de largeur ?',
      a: "Le signal latéral (side). L’outil reconstruit le fichier sous forme d’un canal central (mid), qui contient tout ce que les deux canaux ont en commun, et d’un canal latéral, qui contient ce qui les différencie. Il multiplie ensuite le latéral par la largeur avant de reconstruire la gauche et la droite. À 1, le latéral ne change pas et le fichier reste identique à l’original. À 0, le latéral disparaît. À 3, il est trois fois plus fort qu’à l’origine par rapport au centre.",
    },
    {
      q: 'Pourquoi mon mix sonne-t-il creux en mono ?',
      a: "Parce qu’une réduction en mono additionne les deux canaux, et tout ce qui se trouvait dans le signal latéral y est égal et opposé : cela s’annule exactement. Élargir ne change pas le volume de la version mono. Cela change la part du son total qui se trouve dans la partie qui va disparaître. L’écart entre la version stéréo et la version mono, c’est ce que mesure l’affichage sous le curseur.",
    },
    {
      q: 'Où les gens écoutent-ils vraiment en mono ?',
      a: "Dans plus d’endroits qu’on ne le pense : tous les haut-parleurs de téléphone, presque toutes les enceintes Bluetooth portables, les enceintes connectées à un seul haut-parleur, les ordinateurs portables dont les haut-parleurs sont si proches qu’ils se comportent comme une seule source, la sonorisation au plafond des supermarchés et des cafés, et le caisson de basses de n’importe quelle sono de club. Si un morceau est destiné aux vidéos des réseaux sociaux, partez du principe qu’une grande partie du public entendra la version mono.",
    },
    {
      q: "Le curseur ne change rien à mon fichier. Pourquoi ?",
      a: "Le fichier est probablement en double mono : deux canaux qui portent exactement le même audio, ce qui arrive souvent quand un enregistrement mono est exporté en stéréo. Des canaux identiques donnent un signal latéral silencieux, et un silence multiplié par trois reste un silence. L’outil le détecte et vous le signale au chargement du fichier.",
    },
    {
      q: "Une largeur de 0, est-ce la même chose que l’outil stéréo vers mono ?",
      a: "Le son est le même, mais pas le fichier. Une largeur de 0 vous laisse deux canaux qui portent le même audio : l’export a toujours la taille d’un fichier stéréo. L’outil pour convertir la stéréo en mono produit un vrai fichier à un seul canal, environ deux fois plus léger, et c’est le bon choix pour les enregistrements de voix et les podcasts.",
    },
    {
      q: "Pourquoi l’élargissement fait-il saturer le fichier ?",
      a: "Le canal gauche reconstruit est le central plus le latéral multiplié. Tripler le latéral peut donc pousser une crête au-delà du maximum, même si aucun des canaux d’origine ne l’atteignait. Les échantillons qui dépassent le plafond sont écrêtés, ce qui s’entend comme un grésillement sur les passages les plus forts. L’avertissement sous le curseur apparaît quand la largeur choisie va saturer. Baisser le niveau de la source avant d’élargir évite le problème.",
    },
    {
      q: "Jusqu’où élargir avant que cela sonne faux ?",
      a: "Sur de la musique, la plage utile se situe en général entre 1,2 et 1,5. Au-delà, le centre (là où se trouvent d’habitude la voix principale, la grosse caisse et la basse) semble se creuser, et le mix prend au casque un son flou, comme déphasé. Le signe qui ne trompe pas : le morceau impressionne pendant dix secondes et fatigue au bout d’une minute.",
    },
  ],
  ui: {
    suffix: 'large',
    width: 'Largeur',
    widthHint: "1 correspond à l’original. En dessous de 1, le son se resserre vers le centre.",
    correlation: 'Corrélation',
    corrNegative:
      "En dessous de zéro, les canaux sont en partie hors phase. Tout ce qui réduit le son en mono (un haut-parleur de téléphone, une sono de club, une enceinte Bluetooth) annulera une partie du mix.",
    corrVeryWide:
      "Très large. Le son supportera le mono, mais le centre est mince et l’image est proche du point où elle ne tient plus.",
    corrMono:
      "Pratiquement mono : presque tout est au centre, il y a donc peu de signal latéral à élargir.",
    corrHealthy:
      "Une image stéréo saine. Le centre reste solide et une réduction en mono garde le mix intact.",
    monoTitle: 'Ce fichier est en mono',
    monoBody:
      "Il n’y a aucun signal latéral à élargir, les réglages sont donc désactivés. Convertissez d’abord le fichier en stéréo, ou utilisez l’outil audio 8D, qui construit une image stéréo à partir d’une source mono au lieu d’étirer une image existante.",
    dualMonoTitle: 'Les deux canaux sont identiques',
    dualMonoBody:
      "C’est un fichier en double mono : deux canaux qui portent le même audio. Le signal latéral est silencieux, et multiplier un silence ne produit rien : l’élargissement ne peut donc pas agir.",
    stereoWidth: 'Largeur stéréo',
    stereoWidthNum: 'Multiplicateur de largeur stéréo',
    jumpTo: 'Aller à',
    presetMono: 'Mono',
    presetOriginal: 'Original',
    presetWide: 'Large',
    monoLoss: "Réduit en mono, le son perd {n} dB de ce qu’entend une personne en stéréo.",
    clipWarning:
      "À cette largeur, les crêtes les plus fortes dépassent le maximum de {level} et seront écrêtées. Réduisez la largeur, ou baissez le niveau avec l’outil de volume avant d’élargir.",
  },
  prose: `<h2>Mid et side, les deux signaux cachés dans chaque fichier stéréo</h2>
<p>Un élargisseur stéréo étire une image qui existe déjà. Pour faire tourner le son autour de la tête, il vous faut l’outil <a href="/8d-audio-maker">audio 8D</a>. Pour réduire un fichier à un seul canal, utilisez l’outil <a href="/stereo-to-mono">stéréo vers mono</a>.</p>
<p>Un fichier stéréo est stocké sous forme d’un canal gauche et d’un canal droit, mais ce n’est pas la seule façon de le décrire. Additionnez les deux et divisez par deux : vous obtenez le <strong>mid</strong>, le signal central, c’est-à-dire tout ce sur quoi les deux canaux sont d’accord. Dans un mix courant, c’est la voix principale, la grosse caisse, la caisse claire et la basse. Prenez la différence et divisez par deux : vous obtenez le <strong>side</strong>, le signal latéral, c’est-à-dire tout ce qui les différencie. C’est la reverb, la pièce, les synthés larges et les guitares placées sur les bords. Les deux ensemble contiennent exactement la même information que la gauche et la droite, et chaque paire peut être reconstruite à partir de l’autre sans aucune perte.</p>
<p>C’est tout le mécanisme de cet outil. Le fichier est converti en mid et side, le side est multiplié par la valeur de largeur, puis la gauche et la droite sont reconstruites en mid plus side et mid moins side. Montez le multiplicateur et les différences entre les canaux sont exagérées, ce que l’oreille entend comme une image plus large. Mettez-le à zéro et le side disparaît : il reste le mid dans les deux canaux, un fichier centré qui sonne mono. Rien n’est retardé, rien n’est inversé en phase et rien n’est ajouté. Seul change le rapport entre ce que les canaux partagent et ce qu’ils ne partagent pas.</p>
<h2>La compatibilité mono, et pourquoi elle compte toujours</h2>
<p>Le calcul contient un piège. Une réduction en mono, c’est la gauche plus la droite, et le signal latéral y apparaît avec des signes opposés : il s’annule parfaitement. Ce que vous avez poussé sur les côtés n’est pas plus faible en mono, il a disparu. Élargir ne rend donc jamais la version mono plus forte ni plus ample. Cela creuse seulement l’écart entre ce qu’entend une personne en stéréo et ce qu’entend une personne en mono.</p>
<p>Ce serait un détail théorique si l’écoute en mono était rare, et ce n’est pas le cas. Les haut-parleurs de téléphone, la plupart des enceintes Bluetooth portables et les enceintes connectées à un seul haut-parleur sont tous mono. Les magasins et les salles de sport diffusent en mono par des haut-parleurs au plafond, et les sonos de club additionnent les graves avant les caissons, car deux caissons alimentés par des basses différentes se combattent dans la salle.</p>
<p>L’affichage sous le curseur rend cela concret : il compare le niveau de la version mono à celui du résultat stéréo, à la largeur choisie. Moins d’un décibel, c’est normal pour un mix commercial. Quatre ou cinq décibels, cela veut dire que la moitié de l’énergie perçue du morceau se trouve dans une partie qu’un haut-parleur de téléphone ne reproduira jamais.</p>
<h2>Jusqu’où aller, et quand faire l’inverse</h2>
<p>Pour la musique, de petites valeurs suffisent. Entre 1,1 et 1,4, l’image s’ouvre sans que le centre perde sa tenue. Au-delà de 1,5, la voix et la basse semblent creusées, et tout le morceau prend au casque un son déphasé qui impressionne quelques secondes et fatigue au bout d’une minute. Le haut de la plage sert aux effets volontaires, pas au mastering.</p>
<p>Resserrer est la direction que l’on oublie. Descendre la largeur à 0,7 ou 0,8 resserre un mix enregistré avec des micros très écartés et l’aide souvent à mieux passer sur de petits haut-parleurs. Pour la parole, c’est presque toujours le bon choix : une voix a sa place au centre, et tout étalement autour d’elle n’est que le son de la pièce. Dans ce cas, envisagez même un vrai fichier mono : même résultat, deux fois moins lourd.</p>`,
} satisfies ToolLocale<Ui>;
