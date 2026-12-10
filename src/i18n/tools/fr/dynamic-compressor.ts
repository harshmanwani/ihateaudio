import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/dynamic-compressor.strings';

export default {
  slug: 'compresseur-dynamique',
  name: 'Compresseur de dynamique audio',
  title: 'Compresseur dynamique audio en ligne pour voix et musique',
  description:
    'Compresseur dynamique audio en ligne : égalisez une voix ou un podcast avec seuil, ratio, attaque et relâchement. Gratuit, rien n’est envoyé sur un serveur.',
  tagline: 'Réduisez l’écart entre les passages forts et faibles d’un enregistrement, dans votre navigateur.',
  short: 'Égalisez une voix ou un mix avec seuil, ratio, attaque, relâchement et genou.',
  keywords: [
    'compresseur dynamique audio',
    'compresseur dynamique',
    'compresseur audio en ligne',
    'compresseur voix',
    'compression dynamique du son',
    'compresseur audio',
    'compresseur podcast',
  ],
  steps: [
    'Déposez l’enregistrement sur la page. La lecture joue le résultat compressé, donc chaque changement s’entend tout de suite par rapport au fichier de départ.',
    'Partez d’un préréglage. Voix / podcast convient à tout ce qui est parlé. Doux est le point de départ le moins destructeur pour de la musique.',
    'Déplacez le seuil jusqu’à ce que les moments forts soient pris et les moments faibles laissés tranquilles, puis réglez le ratio pour décider de la fermeté avec laquelle ils sont tenus.',
    'Façonnez le caractère avec l’attaque et le relâchement : une attaque plus lente garde le mordant des consonnes et des transitoires, un relâchement plus long évite que le niveau pompe entre les mots.',
    'Montez le gain de compensation pour ramener tout le fichier à un niveau utilisable, puis choisissez un format et téléchargez.',
  ],
  faq: [
    {
      q: 'Que règle vraiment le seuil ?',
      a: 'Le niveau à partir duquel le compresseur commence à travailler. Tout ce qui est en dessous passe sans aucune modification. Tout ce qui est au-dessus est baissé selon le ratio. Baisser le seuil signifie qu’une plus grande partie de l’enregistrement est traitée. C’est pourquoi un seuil très bas sur une matière calme donne un son écrasé plutôt que maîtrisé.',
    },
    {
      q: 'Quel ratio choisir ?',
      a: 'Pour la voix, 3:1 à 5:1 égalise le débit de parole sans se faire remarquer. Autour de 2:1, l’effet s’entend à peine et sert à souder doucement une musique. Au-dessus de 10:1 environ, le compresseur devient un limiteur : presque rien ne dépasse le seuil. C’est bien pour contrôler les crêtes, mauvais pour le timbre.',
    },
    {
      q: 'Pourquoi une attaque rapide rend-elle le son terne ?',
      a: 'Parce que les premières millisecondes d’un son portent l’essentiel de son identité. Serrer en 1 ms retire la transitoire de chaque consonne, de chaque coup de batterie et de chaque attaque de médiator : le résultat sonne mou et lointain. Une attaque de 15 à 30 ms laisse passer la transitoire et ne compresse que le corps du son qui suit, ce qui garde le punch.',
    },
    {
      q: 'Ma voix a l’air de respirer entre les mots. Qu’est-ce que c’est ?',
      a: 'C’est du pompage, causé par un relâchement trop court. Le compresseur revient complètement au repos à chaque pause, et le bruit de la pièce sous la voix monte et descend de façon audible à chaque syllabe. Montez le relâchement vers 200 à 300 ms : le mouvement devient trop lent pour s’entendre comme un effet.',
    },
    {
      q: 'Est-ce la même chose que normaliser ?',
      a: 'Non, les deux résolvent des problèmes opposés. Normaliser applique un seul gain fixe à tout le fichier et laisse la dynamique exactement telle quelle. La compression change le gain en continu selon ce que fait le signal, et c’est ce qui réduit l’écart entre les passages forts et faibles. Compressez d’abord si besoin, puis normalisez.',
    },
    {
      q: 'À quoi sert le genou ?',
      a: 'Il règle la façon plus ou moins brusque dont le ratio entre en jeu autour du seuil. Un genou dur de 0 dB signifie que le compresseur est totalement inactif un décibel en dessous et totalement actif un décibel au-dessus, ce qui s’entend sur une matière qui oscille autour de la ligne. Un genou doux de 10 dB ou plus fait entrer le ratio progressivement et convient à la voix et aux sources acoustiques.',
    },
    {
      q: 'Faut-il compresser avant ou après avoir supprimé les silences ?',
      a: 'Supprimez les silences d’abord. Un outil de suppression des silences travaille avec un seuil de niveau, et la compression remonte les passages faibles, ambiance de la pièce comprise. Le bruit de fond peut alors dépasser ce seuil, et les blancs ne sont plus détectés du tout. Coupez d’abord, compressez ensuite, réglez le niveau final en dernier.',
    },
  ],
  ui: {
    suffix: 'compresse',
    title: 'Compresseur',
    titleHint: 'La courbe montre ce que vos réglages font réellement à un niveau.',
    factMaterial: 'Votre enregistrement',
    factReduction: 'Réduction de gain',
    factOut: 'Sortie, après compensation',
    factPeak: 'Crête à l’export',
    preset: 'Préréglage',
    presetVoice: 'Voix / podcast',
    presetMusic: 'Musique',
    presetGentle: 'Doux',
    presetHeavy: 'Fort',
    presetCustom: 'Personnalisé',
    threshold: 'Seuil',
    thresholdAria: 'Seuil en décibels',
    thresholdHint:
      'Le niveau où le compresseur commence à agir. Ce qui est plus fort est baissé, ce qui est plus faible passe sans modification.',
    ratio: 'Ratio',
    ratioAria: 'Ratio de compression',
    ratioHint:
      'La fermeté du contrôle. À 4:1, quatre décibels au-dessus du seuil ressortent comme un seul. Au-delà de 10:1, c’est un limiteur.',
    attack: 'Attaque',
    attackAria: 'Temps d’attaque en millisecondes',
    attackHint:
      'Le temps d’attente avant de serrer. Rapide, elle retire le mordant des consonnes et des coups de batterie. Entre 15 et 30 ms, elle garde le punch.',
    release: 'Relâchement',
    releaseAria: 'Temps de relâchement en millisecondes',
    releaseHint:
      'Le temps qu’il faut pour relâcher. Trop court, le bruit de fond respire entre les mots. Trop long, un seul moment fort fait baisser tout ce qui suit.',
    knee: 'Genou',
    kneeAria: 'Largeur du genou en décibels',
    kneeHint:
      'La progressivité avec laquelle le ratio entre en jeu autour du seuil. 0 dB bascule d’un coup. À partir de 10 dB, l’entrée est douce et convient aux voix.',
    makeup: 'Gain de compensation',
    makeupAria: 'Gain de compensation en décibels',
    makeupHint:
      'La compression baisse les crêtes, et ce gain remonte le niveau. Environ deux tiers de la réduction de gain gardent le fichier aussi fort qu’avant. La totalité peut faire saturer un fichier déjà fort.',
    curveThreshold: 'seuil',
    clipFix: 'Baissez le gain de compensation de {by} dB, à {to}.',
    clipOver: 'La crête à l’export est à {peak}, le fichier va saturer. {fix}',
    clipNear: 'La crête à l’export est à {peak}, assez près pour saturer une fois encodé. {fix}',
    noteIdle:
      'Le seuil est au-dessus du niveau de cet enregistrement, donc rien n’est compressé. Baissez-le jusqu’à ce que le point passe le coude de la courbe.',
    noteHeavy:
      'Plus de 12 dB de réduction, c’est un effet marqué plutôt qu’une correction. Attendez-vous à entendre le compresseur travailler.',
    noteNormal:
      'Le point montre où se situe cet enregistrement sur la courbe, et l’écart avec la ligne pointillée montre ce qu’il perd.',
  },
  prose: `<h2>Ce que fait vraiment un compresseur</h2>
<p>Ce compresseur agit sur la dynamique, l’écart entre les passages forts et faibles. Il ne réduit pas la taille du fichier. Pour un fichier plus léger, utilisez l’outil pour <a href="/audio-compressor">compresser un fichier audio</a>.</p>
<p>Un compresseur est un réglage de volume automatique qui suit une règle. Il surveille le niveau du signal, et chaque fois que ce niveau dépasse le <strong>seuil</strong>, il baisse le signal. Pas complètement, seulement de la proportion fixée par le <strong>ratio</strong>. À 4:1, quatre décibels d’entrée au-dessus du seuil ressortent comme un seul. Sous le seuil, il ne se passe rien du tout : les passages calmes ressortent exactement comme ils sont entrés.</p>
<p>La conséquence, c’est que l’écart entre les passages les plus forts et les plus faibles se réduit. C’est tout l’intérêt. Un fichier où quelqu’un se penche sur le micro puis s’en éloigne est inutilisable, non parce qu’il est trop fort ou trop faible, mais parce qu’il est les deux à la fois. Abaissez les crêtes, puis remontez l’ensemble avec le <strong>gain de compensation</strong> : les passages faibles finissent plus forts qu’au départ, et les passages forts restent à peu près où ils étaient.</p>
<h2>Attaque et relâchement, les deux réglages mal compris</h2>
<p>L’attaque est le temps que le compresseur attend avant de serrer, une fois le seuil franchi. Le relâchement est le temps qu’il met ensuite à relâcher. Les deux se mesurent en millisecondes, et les deux changent le caractère d’un enregistrement bien plus que le ratio.</p>
<p>Une attaque très rapide, d’une à trois millisecondes, attrape la transitoire initiale de chaque consonne, de chaque coup de batterie et de chaque coup de médiator. C’est là que se trouve l’essentiel de la clarté perçue, et c’est pourquoi une matière très compressée sonne molle et lointaine. Une attaque de 15 à 30 ms laisse passer la transitoire et ne compresse que le corps du son qui suit : le niveau est maîtrisé, le punch reste.</p>
<p>C’est le relâchement qui crée les défauts audibles. Trop court, le compresseur revient au repos à chaque pause, et le bruit de la pièce sous la voix monte et descend à chaque syllabe : c’est l’effet qu’on appelle pompage ou respiration. Trop long, il ne revient jamais, et un seul moment fort maintient tout ce qui suit en dessous pendant des secondes. Pour la voix, 100 à 250 ms est une plage fiable. Pour la musique, un relâchement à peu près calé sur le tempo évite que le compresseur se batte contre le groove.</p>
<h2>Quand ne pas compresser</h2>
<p>Si le seul problème est un fichier trop faible du début à la fin, la compression n’est pas le bon outil : c’est un travail de gain ou de normalisation, qui ne coûte rien en dynamique. Voyez l’outil pour <a href="/volume-booster">augmenter le volume d’un audio</a> ou pour <a href="/audio-normalizer">normaliser un audio</a>. Si un enregistrement est dynamique volontairement, un concert classique, un bruitage, tout ce dont le contraste est le contenu, le compresser retire ce qui le faisait fonctionner. Et si vous livrez à une plateforme de streaming, elle normalise le niveau sonore à la lecture : compresser plus fort pour sonner plus fort ne vous rend pas plus fort. Cela vous rend plus plat, au même volume que tout le monde.</p>`,
} satisfies ToolLocale<Ui>;
