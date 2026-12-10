import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/reverb-adder.strings';

export default {
  slug: 'ajouter-reverb',
  name: 'Ajouter de la réverbération',
  title: 'Ajouter reverb en ligne : réverbération salle, cathédrale',
  description:
    "Ajoutez de la reverb à un fichier audio : petite pièce, salle de concert ou cathédrale. Décroissance, mélange et pré-délai réglables. Gratuit, sans envoi.",
  tagline: "Placez l’enregistrement dans une pièce. Vous choisissez sa taille.",
  short: "Ajoutez de l’espace et de la profondeur avec une vraie réverbération par convolution.",
  keywords: [
    'ajouter reverb',
    'ajouter de la réverbération',
    'ajouter de la reverberation',
    'effet reverb voix',
    'reverb en ligne',
    'effet de réverbération',
    'reverb cathédrale',
  ],
  steps: [
    "Déposez un fichier audio sur la page. Il est décodé par votre navigateur et reste sur votre ordinateur : rien n’est envoyé.",
    "Choisissez un espace. Petite pièce et Studio gardent la source proche et présente. Salle, Cathédrale et Canyon l’éloignent et font durer la queue plus longtemps.",
    "Écoutez le résultat sous les réglages pour entendre la reverb sur tout le fichier, puis ajustez la décroissance, le mélange et le pré-délai jusqu’à ce que le son d’origine ressorte encore nettement.",
    "Choisissez un format et cliquez sur Télécharger. Le fichier exporté dure un peu plus longtemps que l’original, car la queue de réverbération est écrite en entier au lieu d’être coupée.",
  ],
  faq: [
    {
      q: 'Que change vraiment le pré-délai ?',
      a: "C’est l’écart entre l’arrivée du son direct et celle de la première réflexion qui le suit. L’oreille fusionne en un seul événement tout ce qui arrive dans les 30 premières millisecondes environ. Un pré-délai dans cette zone laisse donc un mot se terminer avant que la pièce ne réponde. À zéro, les réflexions commencent par-dessus les consonnes, et c’est ce qui rend une voix confuse dans un grand espace.",
    },
    {
      q: 'Pourquoi le fichier téléchargé est-il plus long que celui que j’ai déposé ?',
      a: "Parce que la queue de réverbération doit bien aller quelque part. Le réglage Salle à 2,5 secondes ajoute environ 2,5 secondes après le dernier échantillon de l’original, et Canyon en ajoute huit. Couper le fichier à sa durée d’origine arrêterait la reverb d’un coup sec, ce qui sonne bien plus mal que quelques secondes de silence en plus.",
    },
    {
      q: 'Est-ce une vraie réverbération par convolution ?',
      a: "Oui, au sens où l’audio est convolué avec une réponse impulsionnelle, au lieu d’imiter la profondeur avec un réseau de délais. La réponse impulsionnelle est générée ici (un bruit qui décroît et s’assombrit vers la fin) au lieu d’être enregistrée dans un vrai bâtiment. On perd le caractère d’une salle célèbre précise, mais on gagne un réglage de décroissance continu, de 0,2 à 8 secondes.",
    },
    {
      q: 'À partir de quel mélange est-ce trop ?',
      a: "Pour la parole, 15 à 25 % suffisent en général. Pour un instrument seul, vous pouvez aller jusqu’à 40 %. Un test fiable : écoutez une fois et demandez-vous ce que vous avez remarqué en premier. Si c’est la reverb avant l’interprétation, le réglage est trop fort. Le baisser d’un tiers sonne presque toujours mieux le lendemain.",
    },
    {
      q: "Puis-je enlever la reverb d’un enregistrement fait dans une pièce ?",
      a: "Non. Cet outil ajoute seulement de la reverb. L’enlever est un problème inverse réellement difficile, car les réflexions sont mélangées dans les mêmes échantillons que le son direct, et les outils qui s’y essaient sont des modèles d’apprentissage automatique qui demandent bien plus de calcul qu’un onglet de navigateur. Réenregistrer plus près du micro vaut mieux que n’importe quel traitement.",
    },
    {
      q: 'Ma source est en mono. La reverb sera-t-elle en stéréo ?',
      a: "La réponse impulsionnelle a deux canaux décorrélés : la queue s’étale dans le champ stéréo, même à partir d’une source mono. Mais l’export garde le nombre de canaux du fichier d’origine. Un fichier mono donne donc un fichier mono, et cet étalement disparaît. Convertissez d’abord en stéréo si vous voulez la largeur.",
    },
    {
      q: 'Faut-il ajouter la reverb avant ou après la compression ?',
      a: "Après, dans presque tous les cas. Un compresseur placé après la reverb traite la queue comme du signal et fait remonter la pièce entre les phrases, ce qui donne le son typique d’une voix off mal traitée. Réglez le niveau et compressez d’abord l’enregistrement sec, puis placez-le dans un espace.",
    },
  ],
  ui: {
    suffix: 'reverb',
    space: 'Espace',
    spaceHint: 'La queue a la forme que dessinent ces trois réglages.',
    tailReaches: 'La queue atteint',
    room: 'Pièce',
    roomSmall: 'Petite pièce, 0,6 s, proche et sèche',
    roomStudio: "Studio, 1,2 s, un peu d’air",
    roomHall: 'Salle, 2,5 s, scène de concert',
    roomCathedral: 'Cathédrale, 5 s, pierre et espace',
    roomCanyon: 'Canyon, 8 s, immense',
    roomCustom: 'Personnalisé',
    decay: 'Décroissance',
    decayNum: 'Décroissance en secondes',
    mix: 'Mélange',
    mixNum: 'Mélange du signal réverbéré en pourcentage',
    preDelay: 'Pré-délai',
    preDelayNum: 'Pré-délai en millisecondes',
    tailNote: "L’export durera environ {n} secondes de plus que l’original, pour ne pas couper la queue.",
    mapDry: 'sec',
    verdictWet:
      "Au-delà d’environ 60 % de signal réverbéré, le son d’origine ne domine plus, et le résultat s’entend comme un effet plutôt que comme un espace.",
    verdictPreDelay:
      "Un long pré-délai sépare le son d’origine de la queue : c’est ainsi qu’une voix reste compréhensible dans un grand espace.",
    verdictLong:
      "Une décroissance aussi longue, c’est le domaine de la cathédrale. Très bien pour une nappe, difficile pour tout ce qui contient des mots.",
    verdictDefault:
      "L’espace avant la queue est le pré-délai. La forme ombrée montre ce que laisse un seul coup.",
  },
  prose: `<h2>Ce que fait une réverbération par convolution</h2>
<p>Cet outil ajoute de la reverb, c’est-à-dire un espace continu autour du son. Si vous voulez des répétitions distinctes, que l’on peut compter, il vous faut l’outil pour <a href="/echo-adder">ajouter de l’écho</a>. Pour l’effet ralenti et réverbéré des vidéos courtes, utilisez <a href="/slowed-reverb">slowed + reverb</a>.</p>
<p>Une pièce n’ajoute pas un effet à un son. Elle en ajoute des milliers de copies. Chaque surface renvoie le son quelques millisecondes plus tard, ces réflexions frappent d’autres surfaces, et en une fraction de seconde on entend un ensemble dense de copies retardées et filtrées qui arrivent de toutes les directions à la fois. Une <strong>réponse impulsionnelle</strong> enregistre tout cela dans un seul fichier : envoyez un bruit très court dans un espace, enregistrez ce qui revient, et vous avez noté le comportement complet de la pièce.</p>
<p>La convolution est l’opération qui applique ce comportement à un nouvel audio, échantillon par échantillon. Ici, la réponse impulsionnelle est générée, pas enregistrée dans un vrai bâtiment : un bruit sur une courbe de décroissance, assombri peu à peu vers la fin, pour que les réflexions tardives perdent leurs aigus comme le font l’air et les tissus dans une vraie pièce. Vous n’obtiendrez pas la signature exacte d’une salle célèbre, mais vous obtenez ce qu’un échantillon fixe ne permet pas : une durée de décroissance réglable en continu, entre une cage d’escalier et une cathédrale.</p>
<h2>Décroissance, mélange et pré-délai</h2>
<p>La <strong>décroissance</strong> est le temps que met la queue à s’éteindre, proche du chiffre RT60 que les acousticiens donnent pour un bâtiment. Un studio traité reste bien en dessous d’une seconde. Une salle de concert tourne autour de deux. Une cathédrale en pierre dépasse cinq secondes, et c’est en grande partie pour cela que la musique chorale écrite pour ces lieux avance si lentement : plus rapide, elle se transformerait en un accord qui ne se résout jamais.</p>
<p>Le <strong>mélange</strong> règle l’équilibre entre le signal d’origine et le signal réverbéré. C’est le réglage que l’on pousse le plus souvent trop loin. Au-delà d’environ 40 %, le son direct n’est plus l’élément le plus fort du fichier, et le résultat sonne « enregistré dans la pièce d’à côté » plutôt que « enregistré dans une belle pièce ».</p>
<p>Le <strong>pré-délai</strong> décide si un grand espace paraît impressionnant ou incompréhensible. C’est l’écart entre l’arrivée du son direct à vos oreilles et la première réflexion qui le suit. À cause de l’effet de précédence, l’oreille fusionne en un seul événement tout ce qui arrive dans les 30 premières millisecondes environ, et le situe à l’endroit d’où vient le premier son. Donnez à la reverb 20 à 40 millisecondes d’avance et un mot parlé a le temps de se terminer avant que le bâtiment ne réponde. La queue s’épanouit derrière la voix au lieu de la recouvrir, et les consonnes restent audibles. Avec un pré-délai à zéro, les réflexions commencent en même temps que le mot et brouillent justement les attaques qui portent le sens. C’est pour cela qu’un chanteur dans une immense salle reste parfaitement compréhensible : on l’entend d’abord, puis la salle un instant plus tard.</p>
<h2>Quand la reverb n’est pas la bonne solution</h2>
<p>La reverb ajoute de l’espace, elle ne peut pas en retirer. Si un enregistrement sonne déjà creux ou lointain parce qu’il a été fait dans une pièce nue, en ajouter ne fera qu’aggraver le problème. C’est un travail pour l'<a href="/equalizer">égaliseur audio</a> ou pour un meilleur placement du micro, et aucun traitement ne vaut le fait de se rapprocher de la source.</p>
<p>L’ordre compte aussi. Une compression placée après la reverb traite la queue comme du signal et la fait remonter entre chaque phrase, ce qui donne le son typique d’une voix off trop traitée. Réglez le niveau et compressez d’abord le fichier sec, placez-le ensuite dans un espace, puis exportez une seule fois.</p>`,
} satisfies ToolLocale<Ui>;
