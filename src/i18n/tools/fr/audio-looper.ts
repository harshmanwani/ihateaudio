import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-looper.strings';

export default {
  slug: 'audio-en-boucle',
  name: 'Mettre un audio en boucle',
  title: 'Mettre un audio en boucle en ligne : répéter une musique',
  description:
    'Répétez un extrait audio autant de fois que nécessaire et obtenez un seul fichier plus long. Gratuit, sans inscription, rien n’est envoyé.',
  tagline: 'Transformez un court extrait en un long fichier qui se répète.',
  short: 'Répétez une musique ou un extrait plusieurs fois dans un seul fichier.',
  keywords: [
    'mettre un audio en boucle',
    'boucler une musique',
    'musique en boucle',
    'répéter un audio',
    'repeter une musique',
    'audio en boucle',
    'boucle mp3',
  ],
  steps: [
    'Déposez l’extrait à répéter. Coupez-le d’abord si le début ou la fin est irrégulier : une boucle expose chaque défaut de ses bords, encore et encore.',
    'Réglez le nombre de répétitions. Le total à côté du titre se met à jour pendant que vous faites glisser, et vous pouvez viser une durée au lieu de deviner un nombre.',
    'Ajoutez une pause si les répétitions ne doivent pas s’enchaîner directement. Les pauses se placent entre les répétitions, le fichier finit donc sur de l’audio et non sur du silence.',
    'Choisissez un format et cliquez sur Télécharger l’audio en boucle. Les répétitions sont des copies des mêmes échantillons : le fichier s’allonge sans perdre en qualité.',
  ],
  faq: [
    {
      q: 'La boucle sera-t-elle sans coupure audible ?',
      a: 'Seulement si votre extrait l’est déjà. L’outil colle la fin d’une répétition directement au début de la suivante, sans rien entre les deux : la jonction est aussi propre que l’extrait. Si l’extrait s’arrête au milieu d’une note ou a quelques millisecondes de silence au début, vous l’entendrez à chaque répétition. Coupez-le d’abord au point de boucle exact, puis revenez ici.',
    },
    {
      q: 'Combien de répétitions avant que ça échoue ?',
      a: 'La limite est la mémoire, et elle se calcule facilement. L’audio décodé occupe environ 21 Mo par minute en stéréo à 44,1 kHz, et tout le résultat doit exister dans l’onglet en même temps. Trente répétitions d’un morceau de quatre minutes font deux heures, soit environ 2,5 Go : plus que ce que la plupart des onglets accordent. Trente répétitions d’une boucle de dix secondes font cinq minutes et environ 105 Mo, ce qui ne pose aucun problème. Cet outil est fait pour les extraits courts.',
    },
    {
      q: 'Y a-t-il une pause après la dernière répétition ?',
      a: 'Non. La pause est définie comme l’espace entre deux répétitions : un fichier de cinq répétitions avec une pause de deux secondes contient quatre pauses, pas cinq. L’audio s’arrête au moment où la dernière répétition finit. Si vous voulez vraiment du silence à la fin (pour une musique d’attente qui doit marquer un temps avant que le lecteur ne la relance), ajoutez-le avec l’outil pour couper un audio.',
    },
    {
      q: 'Pourquoi créer un long fichier au lieu d’activer la répétition dans un lecteur ?',
      a: 'Parce que beaucoup d’endroits n’ont pas de bouton de répétition. Les logiciels de montage vidéo, les logiciels de présentation, les bornes, les standards téléphoniques, les installations d’exposition et la plupart des lecteurs intégrés lisent un fichier une seule fois. Un fichier de vingt minutes construit à partir d’une musique de trente secondes règle le problème sans dépendre d’eux.',
    },
    {
      q: 'Chaque répétition perd-elle un peu de qualité ?',
      a: 'Non. Chaque répétition est une copie des mêmes échantillons décodés : la quarantième est identique à la première. L’encodage n’a lieu qu’une fois, à la fin, sur le résultat entier, comme pour n’importe quel export. La qualité ne se dégrade pas avec les répétitions, seule la taille du fichier augmente.',
    },
    {
      q: 'Puis-je créer un fichier qui tourne en boucle à l’infini ?',
      a: 'Un fichier a une durée, donc non. Vous pouvez en revanche créer un fichier qui boucle proprement et laisser le lecteur le répéter : sur une page web, c’est l’attribut loop d’un élément audio, dans un moteur de jeu, c’est une option de la ressource sonore. Un long fichier est la solution pour les cas où cette option n’existe pas.',
    },
    {
      q: 'Quelle taille aura le fichier exporté ?',
      a: 'Elle est presque proportionnelle au nombre de répétitions. Dix répétitions d’un MP3 de 1 Mo donnent environ 10 Mo, à peu de chose près. Les pauses ne coûtent presque rien dans un format avec perte, mais coûtent plein tarif en WAV, où chaque seconde de silence prend autant d’octets qu’une seconde de musique.',
    },
  ],
  ui: {
    suffix: 'boucle',
    action: 'Télécharger l’audio en boucle',
    repeats: 'Répétitions',
    repeatsHint: 'Choisissez un nombre pour voir la durée obtenue.',
    seamReading: 'Lecture du point de boucle…',
    times: 'Nombre de répétitions',
    gap: 'Pause entre les répétitions',
    gapNum: 'Pause entre les répétitions en secondes',
    copiesGap: '{n} copies avec {gap} s entre chacune',
    copiesBackToBack: '{n} copies bout à bout',
    clipEnd: 'fin de l’extrait',
    nextStart: 'début de la copie suivante',
    seamGapTick:
      'L’extrait joue encore à {level} % du niveau maximal quand il s’arrête : passer directement à {gap} s de silence fera un clic. Un court fondu à la fin corrige cela.',
    seamGapClean:
      'Il y a du silence entre les répétitions, la jonction ne peut donc pas cliquer. L’extrait finit déjà calmement, et c’est ce qui rend cela possible.',
    seamStep:
      'Les deux bords sont séparés de {step} % du niveau maximal : chaque répétition commence par une marche dans la forme d’onde, et une marche fait un clic. Coupez l’extrait pour que les deux bouts tombent sur un passage par zéro, ou ajoutez une pause.',
    seamQuieter:
      'L’extrait finit environ {db} dB plus bas qu’il ne commence : chaque répétition redémarre avec un saut audible. La jonction elle-même est propre, ce sont les niveaux qui ne correspondent pas.',
    seamLouder:
      'L’extrait finit environ {db} dB plus haut qu’il ne commence : chaque répétition redémarre avec un saut audible. La jonction elle-même est propre, ce sont les niveaux qui ne correspondent pas.',
    seamClean:
      'Les bords se rejoignent à {db} dB près et la jonction n’a pas de marche : la boucle se fera sans clic.',
    total: '{n} répétitions · {total} au total',
    heavy:
      '{length} d’audio demandent environ {memory} de mémoire pendant la création. C’est assez pour échouer sur un téléphone et pour être lent sur un ordinateur portable : essayez moins de répétitions.',
  },
  prose: `<h2>Ce qui rend une boucle invisible</h2>
<p>Une boucle passe inaperçue quand la fin et le début de l’extrait sont interchangeables : même niveau, même phase, même position musicale. La répétition ne crée pas cette qualité, elle révèle seulement si vous l’aviez déjà. Cet outil sait coller des copies bout à bout sans défaut, et il le fait. Tout accroc que vous entendez au point de boucle était donc déjà dans l’extrait. Pour retoucher les bords avant de mettre un audio en boucle, passez d’abord par l’outil pour <a href="/audio-trimmer">couper un audio</a>.</p>
<p>En musique, la bonne limite est presque toujours une barre de mesure, et la durée d’une mesure se calcule. Une mesure à 4/4 dure 60 ÷ BPM × 4 secondes : exactement 2 secondes à 120 BPM, 1,875 à 128, environ 1,379 à 174. Coupez l’extrait sur un nombre entier de mesures de cette durée et la boucle tombera juste. Si vous ne connaissez pas le tempo, le <a href="/bpm-detector">détecteur de BPM</a> vous le donnera, et les champs de temps de l’outil de coupe acceptent les centièmes de seconde, ce qui est plus fin que l’erreur que vous pourriez entendre.</p>
<p>Pour tout le reste (ambiance d’une pièce, pluie, machines, nappe de synthé), la règle est de couper là où la forme d’onde passe par zéro et où rien de marquant ne se produit. Un point de boucle au milieu d’un chant d’oiseau se remarque à chaque cycle. Le même point deux secondes plus tard, dans un fond régulier, passe inaperçu.</p>
<h2>Où vont les pauses</h2>
<p>La pause se mesure entre les répétitions, et il n’y en a volontairement aucune après la dernière. Cinq répétitions avec une pause de deux secondes donnent donc quatre pauses, et le fichier s’arrête à l’instant où la cinquième répétition finit. C’est presque toujours ce que vous voulez : un fichier qui finit sur du silence paraît plus long qu’il n’est dans tous les logiciels de montage, et ce blanc final devient un trou gênant quand on dépose le fichier sur une timeline.</p>
<p>Les pauses sont du silence numérique, pas un fondu. Elles ne servent donc que si l’extrait se termine déjà proprement. L’usage classique est une boucle d’entraînement avec deux secondes entre chaque passage : assez pour replacer les mains, assez court pour garder le tempo en tête. Pour une musique de fond continue, laissez la pause à zéro.</p>
<h2>Savoir s’arrêter</h2>
<p>Le résultat entier est assemblé en mémoire avant tout encodage, et la durée a donc un plafond strict qui dépend de votre appareil, pas de l’outil. À environ 21 Mo par minute en stéréo à 44,1 kHz, une demi-heure de résultat occupe environ 630 Mo de mémoire de travail. Au-delà, la plupart des navigateurs commencent à refuser, et bien plus tôt sur un téléphone.</p>
<p>Deux choses vous donnent de la marge. Une source mono divise le coût par deux, sans rien perdre si l’extrait est une voix ou un effet sonore mono. Et une boucle courte répétée souvent coûte exactement autant qu’une boucle longue répétée moins souvent : seule compte la durée totale du résultat. S’il vous faut des heures d’ambiance, créez vingt minutes ici et laissez le lecteur répéter ce fichier.</p>`,
} satisfies ToolLocale<Ui>;
