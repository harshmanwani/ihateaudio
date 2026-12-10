import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/volume-booster.strings';

export default {
  slug: 'augmenter-volume-audio',
  name: 'Augmenter le volume d’un audio',
  title: 'Augmenter le volume audio en ligne, sans saturation',
  description:
    'Augmentez le volume d’un MP3 ou d’un enregistrement trop faible, avec une alerte avant toute saturation. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Montez le son d’un fichier trop faible et voyez avant l’export si quelque chose va saturer.',
  short: 'Montez le son d’un audio trop faible, avec une alerte avant toute saturation.',
  keywords: [
    'augmenter le volume audio',
    'augmenter le volume mp3 en ligne',
    'augmenter le son d’un audio',
    'augmenter volume mp3',
    'amplifier le son',
    'monter le son mp3',
    'augmenter le volume sans saturation',
  ],
  steps: [
    'Déposez le fichier trop faible sur la page. Avant tout réglage, l’outil mesure l’échantillon le plus fort et vous indique la marge qu’il reste.',
    'Choisissez une méthode : ajouter un nombre fixe de décibels, ou normaliser pour que le moment le plus fort tombe exactement sur le niveau choisi.',
    'Appuyez sur Lire. La lecture joue la version amplifiée, pas l’original : ce que vous entendez est ce que vous allez télécharger.',
    'Si l’alerte de saturation apparaît, baissez le gain de la valeur indiquée, ou passez à la normalisation. Cette méthode mesure d’abord et ne peut pas saturer.',
    'Choisissez un format de sortie et téléchargez. Le fichier d’origine sur votre disque n’est jamais modifié.',
  ],
  faq: [
    {
      q: 'De combien +6 dB augmente-t-il le volume ?',
      a: 'Cela double exactement l’amplitude de la forme d’onde, mais votre oreille ne l’entend pas deux fois plus fort. Le volume perçu double environ tous les 10 dB, donc +6 dB est une hausse nette et claire, pas spectaculaire. Pour un enregistrement à peine audible, il faut en général +15 à +25 dB.',
    },
    {
      q: 'Pourquoi l’outil m’avertit-il d’une saturation ?',
      a: 'L’audio numérique ne peut pas stocker une valeur au-dessus du niveau maximal. Quand un gain pousse des échantillons au-delà, ils sont écrêtés au plafond : les ondes arrondies deviennent carrées, et cela s’entend comme des craquements ou un grésillement. L’alerte indique le nombre exact de décibels de trop, pour que vous baissiez d’autant.',
    },
    {
      q: 'Quelle différence entre amplifier et normaliser ici ?',
      a: 'Amplifier multiplie chaque échantillon par la même valeur fixe, quel que soit le contenu du fichier. Normaliser mesure d’abord l’échantillon le plus fort, puis applique juste assez de gain pour l’amener sur votre cible. Cette méthode ne peut donc jamais saturer, mais un seul choc isolé peut limiter le niveau de tout l’enregistrement.',
    },
    {
      q: 'C’est encore trop faible au gain maximal. Que faire ?',
      a: 'Cela veut dire que les crêtes sont déjà près du plafond alors que le niveau moyen est bas. Par exemple, une voix qui marmonne puis éclate de rire. Le gain ne peut rien y faire, car il ne reste plus de marge. Passez d’abord le fichier dans le compresseur de dynamique pour abaisser les crêtes, puis augmentez le volume.',
    },
    {
      q: 'Augmenter le volume rend-il aussi le souffle de fond plus fort ?',
      a: 'Oui, exactement d’autant. Le gain est une simple multiplication appliquée à tout le fichier, donc le rapport entre la voix et le souffle ne change pas du tout. Si le bruit devient évident après le gain, il était déjà là, simplement sous le seuil de votre attention.',
    },
    {
      q: 'Puis-je augmenter le volume d’un seul passage ?',
      a: 'Pas avec cet outil : le gain s’applique à tout le fichier. Coupez le passage trop faible avec l’outil pour couper un fichier audio, augmentez-le ici, puis remettez-le en place avec l’outil pour fusionner des fichiers audio. Des liens apparaissent sous le bouton de téléchargement pour passer le fichier directement à l’outil suivant.',
    },
    {
      q: 'Sur quelle cible normaliser la crête ?',
      a: 'Autour de −1 dBFS, c’est le choix habituel. Garder un décibel de marge permet à l’encodeur, quand le fichier sera converti en MP3 ou en AAC, de reconstruire la forme d’onde sans heurter le plafond. L’encodage avec perte peut faire monter légèrement les crêtes au-dessus de leur niveau d’origine.',
    },
  ],
  ui: {
    suffix: 'plus-fort',
    title: 'Volume',
    titleHint: 'L’aperçu joue l’audio amplifié, pas l’original.',
    method: 'Méthode',
    modeBoost: 'Ajouter un gain',
    modeNormalize: 'Normaliser la crête',
    boost: 'Gain',
    boostAria: 'Gain en décibels',
    boostHint:
      'Une valeur négative baisse le volume. +6 dB double la forme d’onde, +20 dB la multiplie par dix.',
    targetPeak: 'Crête cible',
    targetAria: 'Crête cible en dBFS',
    targetHint:
      'L’échantillon le plus fort du fichier est placé exactement à ce niveau. −1 dBFS laisse un peu de marge à l’encodeur.',
    thisFile: 'Ce fichier',
    measuring: 'Mesure de la crête…',
    clipTitle: 'Ce gain va saturer',
    meterNow: 'Avant',
    meterAfter: 'Après',
    silence: 'silence',
    readout:
      'L’échantillon le plus fort est à {level}, ce qui laisse {headroom} dB de marge avant toute saturation.',
    noSignal: 'Ce fichier ne contient aucun signal, il n’y a rien à amplifier.',
    clipDetail:
      '{gain} place la crête la plus forte à {level}, soit {over} dB au-dessus du plafond. Tout ce qui dépasse 0 dBFS est écrêté au lieu d’être stocké, et ces moments vont craquer. Baissez le gain à {safe} ou moins, ou passez à la normalisation.',
  },
  prose: `<h2>Ce qu’ajoute vraiment un décibel</h2>
<p>Cet outil augmente le volume d’un fichier avec un gain fixe ou en plaçant sa crête sur un niveau précis. Si vous devez livrer un fichier à un niveau sonore précis en LUFS pour Spotify, YouTube ou un podcast, utilisez plutôt l’outil pour <a href="/audio-normalizer">normaliser un audio</a>.</p>
<p>Les décibels sont un rapport, pas une quantité. Monter de 6 dB double l’amplitude de la forme d’onde, monter de 20 dB la multiplie par dix. Le volume perçu évolue bien plus lentement : en gros, il faut environ 10 dB pour que la plupart des gens décrivent un son comme deux fois plus fort. Un ajustement de +3 dB est donc discret, +10 dB change vraiment le caractère du son, et si vous avez besoin de +25 dB, l’enregistrement d’origine était presque silencieux.</p>
<p>Les niveaux numériques s’expriment en <strong>dBFS</strong>, des décibels par rapport à la pleine échelle, et ils sont toujours négatifs ou nuls. Zéro n’est pas un volume. C’est le plafond, le plus grand nombre que le format peut stocker. Un fichier dont l’échantillon le plus fort est à −18 dBFS a 18 dB de marge : vous pouvez ajouter 18 dB avant de toucher le plafond, et chaque décibel au-delà commence à aplatir le sommet des ondes.</p>
<h2>Amplifier ou normaliser</h2>
<p>Ajouter une valeur fixe, c’est travailler à l’aveugle. Vous demandez à l’outil de multiplier chaque échantillon par le même nombre, et le résultat dépend entièrement de ce que le fichier contenait déjà. C’est le bon choix quand vous savez de combien vous êtes trop bas, ou quand plusieurs fichiers doivent recevoir exactement le même traitement pour garder le même rapport de niveau entre eux.</p>
<p>Normaliser commence par mesurer. L’outil trouve l’échantillon le plus fort, calcule l’écart avec votre cible et applique exactement ce gain, pas plus. Il ne peut pas saturer, car le calcul part de la crête. Sa faiblesse est l’inverse : un clic isolé, une chaise qui grince, une porte qui claque fixe le niveau de tout l’enregistrement, et tout le reste finit plus faible que nécessaire. Si un fichier normalisé sonne encore maigre, trouvez cette crête, coupez-la ou baissez-la, puis normalisez à nouveau.</p>
<h2>Quand plus de gain n’est pas la solution</h2>
<p>Le gain ne fait pas de tri. Il monte la voix et le ronronnement de la climatisation d’autant, donc le rapport entre les deux, ce qui vous intéresse vraiment, ne bouge pas. Un enregistrement faible parce qu’il a été fait à l’autre bout de la pièce devient l’enregistrement plus fort d’une pièce, pas un enregistrement plus proche. Aucun gain ne rattrape la distance. Pour le bruit de fond lui-même, essayez l’outil pour <a href="/noise-remover">supprimer le bruit de fond</a>.</p>
<p>L’autre cas que le gain ne résout pas, c’est un fichier au niveau moyen bas mais aux crêtes déjà proches du plafond : une voix qui tombe dans le murmure puis éclate de rire. Il n’y a plus de marge à donner. Il faut d’abord une compression pour abaisser les crêtes, avec le <a href="/dynamic-compressor">compresseur de dynamique audio</a>, avant que le gain serve à quelque chose. Et si l’objectif est une cible de livraison plutôt que simplement « plus fort », un hébergeur de podcast ou une plateforme de streaming, normalisez en LUFS : cette mesure porte sur le niveau sonore de tout le programme, pas sur un seul échantillon.</p>`,
} satisfies ToolLocale<Ui>;
