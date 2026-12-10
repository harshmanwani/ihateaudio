import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/speed-changer.strings';

export default {
  slug: 'changer-vitesse-audio',
  name: 'Changer la vitesse d’un audio',
  title: 'Changer vitesse audio en ligne : accélérer ou ralentir',
  description:
    'Changez la vitesse d’un audio de 0,25x à 4x, avec ou sans garder la tonalité d’origine. Gratuit, sans inscription, le fichier reste dans votre navigateur.',
  tagline: 'Accélérez ou ralentissez un audio, et choisissez si la tonalité suit ou reste en place.',
  short: 'Accélérez ou ralentissez un audio, avec ou sans changement de tonalité.',
  keywords: [
    'changer vitesse audio',
    'accélérer un audio',
    'accelerer audio',
    'ralentir un audio',
    'ralentir audio',
    'modifier vitesse audio en ligne',
    'accélérer une musique',
    'vitesse de lecture audio',
  ],
  steps: [
    'Déposez un fichier audio sur la page, ou cliquez pour le choisir. Le fichier est décodé par votre navigateur et ne quitte jamais votre appareil.',
    'Réglez la vitesse avec le curseur, ou touchez un préréglage. La nouvelle durée se met à jour pendant le réglage, ce qui permet de viser une durée précise.',
    'Décidez de ce qui arrive à la tonalité. Laissez « Garder la tonalité d’origine » désactivé, et tout l’enregistrement monte ou descend comme un disque lu à la mauvaise vitesse. Activez-le, et la tonalité ne bouge pas.',
    'Écoutez le résultat sous les réglages. Le changement de vitesse simple s’écoute tout de suite. Le mode qui garde la tonalité est calculé au téléchargement, car il demande bien plus de calcul.',
    'Choisissez un format et cliquez sur Télécharger. Le nom du fichier indique la vitesse choisie : à 1,5x, morceau.mp3 devient morceau-1-5x.mp3.',
  ],
  faq: [
    {
      q: 'Que change vraiment « Garder la tonalité d’origine » ?',
      a: 'Désactivé, l’outil rééchantillonne : il lit les mêmes échantillons à une autre cadence, et chaque fréquence du fichier se déplace dans la même proportion. Activé, l’outil étire le temps : il découpe l’audio en fenêtres de 46 ms qui se chevauchent et les réassemble avec un nouvel espacement, donc le nombre de cycles par seconde ne change pas. Même vitesse, deux sons complètement différents.',
    },
    {
      q: 'Pourquoi une voix accélérée ressemble-t-elle à un écureuil ?',
      a: 'Parce qu’un simple changement de vitesse multiplie chaque fréquence par le facteur de vitesse. À 1,5x, une voix à 200 Hz passe à 300 Hz, soit environ sept demi-tons plus haut. Les formants de la voix, les résonances qui font qu’une voix semble venir d’une gorge humaine, montent avec elle. Votre oreille interprète ce décalage comme une tête plus petite. Activer la conservation de la tonalité laisse les formants en place.',
    },
    {
      q: 'Jusqu’où pousser la vitesse avant que le son se dégrade ?',
      a: 'Le changement de vitesse simple reste propre à tous les rapports, il sonne seulement plus aigu ou plus grave. C’est l’étirement avec tonalité conservée qui est délicat. La voix supporte sans problème de 0,6x à 1,8x environ. Une musique dense avec des attaques marquées commence à trembler légèrement au-delà de 1,4x ou en dessous de 0,75x, car l’assemblage des fenêtres doit réutiliser ou jeter plus de matière à ces rapports.',
    },
    {
      q: 'Changer la vitesse change-t-il la taille du fichier ?',
      a: 'Elle suit la nouvelle durée, pas le chiffre de vitesse. À 2x, le fichier est environ deux fois plus court et deux fois plus léger à débit égal. À 0,5x, il double. L’estimation de la barre d’export se base sur la durée d’origine : prenez-la comme un ordre de grandeur jusqu’à l’arrivée du fichier.',
    },
    {
      q: 'Puis-je faire tomber un extrait sur une durée exacte ?',
      a: 'Oui, avec un calcul. Divisez la durée actuelle par la durée voulue et utilisez le résultat comme vitesse. Un enregistrement de 3:20 qui doit tenir dans 3:00 demande 200 / 180, soit environ 1,11x. Tapez la valeur dans la case numérique plutôt que de faire glisser le curseur, puis vérifiez la nouvelle durée affichée en dessous.',
    },
    {
      q: 'Pourquoi le mode qui garde la tonalité est-il plus lent ?',
      a: 'Le rééchantillonnage est un seul passage d’interpolation sur les échantillons. L’étirement lance une recherche de ressemblance pour chaque fenêtre de sortie, en comparant des milliers de décalages possibles pour trouver celui qui prolonge la forme d’onde le plus en douceur. C’est ce qui évite un son métallique, et cela coûte environ une ou deux secondes par minute d’audio stéréo.',
    },
    {
      q: 'Puis-je l’utiliser sur une vidéo ?',
      a: 'Pas directement, cette page ne traite que l’audio. Passez d’abord la vidéo dans l’outil pour extraire l’audio d’une vidéo, changez la vitesse ici, puis réassemblez le tout dans votre logiciel de montage. Une piste audio accélérée ne correspondra plus à l’image si la vidéo n’est pas recalée du même facteur.',
    },
  ],
  ui: {
    suffix: 'vitesse',
    speed: 'Vitesse',
    speedHint: '1x, c’est l’original. En dessous de 1, plus lent. Au-dessus de 1, plus rapide.',
    playbackSpeed: 'Vitesse de lecture',
    playbackSpeedNum: 'Multiplicateur de vitesse de lecture',
    presets: 'Préréglages',
    presetHalf: 'Moitié de la vitesse',
    presetThreeQuarter: 'Trois quarts de la vitesse',
    presetOriginal: 'Vitesse d’origine',
    presetOneQuarter: 'Une fois et quart la vitesse',
    presetOneHalf: 'Une fois et demie la vitesse',
    presetDouble: 'Double vitesse',
    pitch: 'Tonalité',
    keepPitch: 'Garder la tonalité d’origine',
    pitchOff: 'Désactivé : la tonalité monte et descend avec la vitesse, comme un disque.',
    pitchOn: 'Activé : la tonalité est conservée. Calculé au téléchargement, sans aperçu.',
    newLength: 'Nouvelle durée',
    lengthEmpty: 'Chargez un fichier pour voir la nouvelle durée.',
    lengthUnchanged: 'Inchangée, {time}.',
    lengthWas: 'Avant : {time}.',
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
    noChange: 'aucun changement',
    intervalUp: '{interval} plus haut',
    intervalDown: '{interval} plus bas',
    octavesUp: '{n} octaves plus haut',
    octavesDown: '{n} octaves plus bas',
    semitones: '{n} demi-tons',
    mapNow: 'Avant',
    mapAfter: 'Après',
    mapSame: 'identique',
    mapOctave: '{n} oct.',
    mapHeld: 'conservée',
    mapWouldHaveBeen: 'aurait été {pitch}',
  },
  prose: `<h2>Deux façons différentes de changer la vitesse</h2>
<p>Cet outil change la vitesse d’un audio, et la tonalité peut suivre ou non. Si vous voulez changer le tempo d’une musique en pourcentage ou en BPM sans toucher à la tonalité, utilisez l’outil pour <a href="/tempo-changer">changer le tempo sans changer la tonalité</a>.</p>
<p>Un réglage de vitesse ressemble à un seul paramètre, mais il cache deux opérations sans rapport, qui ne sonnent pas du tout pareil.</p>
<p>La première est le <strong>rééchantillonnage</strong>. Les échantillons sont lus à une autre cadence que celle de l’enregistrement, exactement comme un disque gravé pour 33 tours lu en 45 tours. Tout le fichier bouge ensemble : à 2x, chaque fréquence double, soit exactement une octave plus haut. À 1,5x, la tonalité monte d’environ sept demi-tons, une quinte juste. Rien n’est inventé ni jeté, donc le résultat est mathématiquement propre à tous les rapports. Il sonne simplement comme un autre enregistrement.</p>
<p>La seconde est l’<strong>étirement temporel</strong>. L’audio est découpé en fenêtres d’environ 46 millisecondes qui se chevauchent, puis reposé avec un nouvel espacement : plus serré pour accélérer, plus large pour ralentir. Chaque fenêtre contient toujours la forme d’onde d’origine à sa fréquence d’origine, donc la tonalité ne bouge jamais. La difficulté, c’est de raccorder les fenêtres : collées avec la mauvaise phase, elles grincent à chaque raccord. La solution consiste à chercher, autour de chaque position cible, le décalage où la forme d’onde prolonge le mieux ce qui a déjà été écrit. C’est pourquoi ce mode demande un vrai calcul, et non un seul passage.</p>
<h2>Quel mode choisir</h2>
<p>Laissez la conservation de la tonalité <em>désactivée</em> quand le changement de tonalité est le but : audio accéléré pour un mème, montages ralentis, voix graves ou aiguës, sound design où un impact doit sonner plus bas. C’est aussi le bon choix pour tout ce qui est court et percussif, car il n’y a aucun défaut d’étirement à craindre. Pour l’effet ralenti avec réverbération, il existe un outil dédié, <a href="/slowed-reverb">slowed reverb</a>.</p>
<p>Activez-la pour tout ce que vous écoutez pour l’information : cours, podcasts, livres audio, interviews à transcrire, ou une piste d’accompagnement sur laquelle vous jouez. Une voix à 1,4x avec la tonalité conservée devient confortable pour la plupart des gens après une minute d’adaptation. La même voix à 1,4x rééchantillonnée reste compréhensible mais fatigante, car votre cerveau corrige en même temps une voix passée dans le mauvais registre.</p>
<h2>Choisir une valeur</h2>
<p>Pour la voix, 1,25x ne coûte presque rien : la plupart des auditeurs ne le remarquent plus après une phrase. 1,5x demande de l’attention mais fonctionne pour un contenu connu. Au-delà de 2x, la compréhension chute vite, car les consonnes deviennent plus courtes que ce dont l’oreille a besoin pour les distinguer. Dans l’autre sens, 0,75x est le réglage habituel pour transcrire un enregistrement peu clair, et 0,5x est à peu près la limite où la voix reste naturelle avant de devenir traînante.</p>
<p>Pour la musique, n’oubliez pas que diviser la vitesse par deux baisse la tonalité d’une octave entière, et que la doubler la monte d’une octave. Pour un écart plus petit sans toucher au rythme, l’outil pour <a href="/pitch-shifter">changer la tonalité d’une musique</a> est le bon choix. Pour changer le rythme sans toucher à la tonalité, utilisez l’outil pour changer le tempo, qui repose sur le même moteur d’étirement, exprimé en pourcentage.</p>`,
} satisfies ToolLocale<Ui>;
