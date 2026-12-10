import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/silence-remover.strings';

export default {
  slug: 'supprimer-silences',
  name: 'Supprimer les silences d’un audio',
  title: 'Supprimer les silences audio en ligne : enlever les blancs',
  description:
    'Supprimez les silences et les blancs d’un audio, d’un podcast ou d’un entretien. Gratuit, sans inscription, rien n’est envoyé sur un serveur.',
  tagline: 'Retirez les temps morts d’un enregistrement sans toucher à la voix.',
  short: 'Enlevez les blancs d’un podcast, d’un cours ou d’une note vocale.',
  keywords: [
    'supprimer les silences audio',
    'supprimer les blancs d\'un audio',
    'supprimer silence audio en ligne',
    'enlever les blancs audio',
    'supprimer blanc audio',
    'enlever silence mp3',
    'supprimer les silences',
  ],
  steps: [
    'Déposez l’enregistrement sur la page. Il est analysé sur place : un entretien d’une heure ne vous coûte que le temps de décodage.',
    'Réglez le seuil, le niveau sous lequel l’audio compte comme du silence. Le résumé en dessous indique tout de suite combien de blancs sont trouvés avec ce réglage.',
    'Augmentez la durée minimale du blanc jusqu’à ce que l’outil ne coupe plus les petites pauses entre les mots, puis augmentez la marge jusqu’à ce que la voix ne sonne plus coupée aux jonctions.',
    'Quand le résumé vous convient, choisissez un format et cliquez sur Télécharger l’audio sans silences. L’audio conservé est intact, seuls les blancs ont disparu.',
  ],
  faq: [
    {
      q: 'Que veut dire le chiffre du seuil ?',
      a: 'Ce sont des dBFS, des décibels par rapport à la pleine échelle : 0 est le niveau maximal d’un fichier numérique et tout ce qui est réel se situe en dessous. Votre enregistrement a un bruit de fond (le niveau de la pièce et du micro quand personne ne parle), et le seuil doit être au-dessus. Une pièce calme se situe vers -50 dBFS, un téléphone dans un café plutôt vers -35.',
    },
    {
      q: 'L’outil coupe le début des mots. Comment l’éviter ?',
      a: 'Augmentez la marge. Les consonnes comme t, k et p commencent avec presque aucune énergie avant l’explosion, et une coupe placée au moment exact où le niveau franchit le seuil tombe dans le mot. Une marge de 0,08 seconde suffit pour la plupart des voix. Prenez 0,15 pour une personne qui parle vite ou un micro qui accentue les sifflantes.',
    },
    {
      q: 'Quelle différence avec une porte de bruit (noise gate) ?',
      a: 'Une porte baisse le niveau pendant les passages calmes mais garde leur durée : une pause de deux secondes dure toujours deux secondes, elle est juste plus silencieuse. Cet outil supprime la pause, donc le fichier raccourcit. Si vous voulez des blancs plus discrets et non supprimés, c’est une porte qu’il vous faut, pas cet outil.',
    },
    {
      q: 'Rien n’a été supprimé, alors qu’il y a des pauses évidentes.',
      a: 'Deux réglages doivent être d’accord pour qu’un passage soit coupé : il doit être plus calme que le seuil et durer au moins la durée minimale. Si vos pauses durent une seconde et le minimum deux, rien ne passe. Si votre ambiance est à -40 et le seuil à -50, rien ne passe non plus. Le résumé indique lequel des deux bloque, car il donne ce qui a été trouvé avant d’appliquer la marge.',
    },
    {
      q: 'Est-ce que ça marche sur de la musique ?',
      a: 'Rarement, et pas comme vous le voudriez. La musique a une queue de réverbération, une basse qui résonne ou une nappe tenue qui garde le niveau au-dessus de tout seuil raisonnable, donc rien n’est détecté. Quand l’outil se déclenche (entre deux mouvements, ou dans un enregistrement acoustique dépouillé), il supprime les silences écrits par le compositeur. Pour la musique, utilisez plutôt l’outil pour couper un audio.',
    },
    {
      q: 'Supprimer les silences change-t-il la hauteur ou la vitesse du reste ?',
      a: 'Non. Rien n’est étiré ni rééchantillonné. L’audio conservé est copié échantillon par échantillon, et les morceaux sont recollés avec un fondu enchaîné de cinq millisecondes, assez court pour être inaudible et assez long pour éviter les clics aux jonctions.',
    },
    {
      q: 'Peut-il enlever le souffle de fond ?',
      a: 'Non. Le souffle n’est pas du silence, c’est un signal continu, et cet outil ne fait que supprimer du temps. Il retire en revanche les passages où l’on n’entend que le souffle, ce qui donne une impression plus propre sans toucher au bruit lui-même. Pour réduire vraiment le souffle, utilisez une réduction du bruit de fond, ou un filtre passe-haut si le problème est un grondement grave.',
    },
  ],
  ui: {
    suffix: 'sans-silences',
    action: 'Télécharger l’audio sans silences',
    detection: 'Détection',
    detectionHint: 'Un passage n’est coupé que s’il est assez calme et assez long.',
    threshold: 'Silence en dessous de',
    thresholdNum: 'Seuil de silence en décibels par rapport à la pleine échelle',
    minGap: 'Durée minimale du blanc',
    minGapNum: 'Durée minimale du blanc en secondes',
    pad: 'Marge gardée de chaque côté',
    padNum: 'Marge gardée de chaque côté d’un blanc, en secondes',
    thresholdLine: '{threshold} dB : tout ce qui passe sous cette ligne peut être retiré',
    noneFound:
      'Aucun passage n’est à la fois plus calme que {threshold} dB et plus long que {min} s. Montez le seuil vers -20 dB, ou réduisez la durée minimale du blanc.',
    gapsOne: '{n} blanc',
    gapsOther: '{n} blancs',
    allKept:
      'Résultat : {gaps}, mais la marge est assez large pour tous les garder. Réduisez la marge pour commencer à retirer du temps.',
    result:
      'En surbrillance sur la forme d’onde : {gaps}. Environ {removed} sera retiré ({share} % du fichier), il restera {left} sur {total}.',
  },
  prose: `<h2>Ce que l’outil appelle un silence</h2>
<p>Dans un enregistrement, le silence n’est presque jamais un vrai silence. Même une pièce traitée a un bruit de fond : le souffle propre du micro, la ventilation, la circulation derrière un mur. Le passage que vous percevez comme « rien » contient donc encore un signal. C’est pour cela que le réglage est un seuil et non un interrupteur. Le fichier est mesuré par fenêtres de 20 millisecondes, le niveau RMS de chaque fenêtre est comparé à votre chiffre, et tout ce qui passe en dessous peut être retiré. Cet outil supprime les blancs, il ne nettoie pas le son. Pour atténuer un souffle continu, utilisez l’outil pour <a href="/noise-remover">supprimer le bruit de fond</a>.</p>
<p>Les 20 millisecondes sont un choix voulu. Des fenêtres plus courtes réagiraient aux instants où la forme d’onde passe par zéro, ce qui arrive des centaines de fois par seconde dans une voix ordinaire. Des fenêtres plus longues lisseraient une vraie respiration et la rateraient. À 20 ms, la mesure suit l’enveloppe du son et non ses cycles, ce qui correspond à ce que l’auditeur entend.</p>
<p>La seconde condition, la durée minimale du blanc, sépare une pause d’un rythme. Une voix normale contient des dizaines de silences de moins de 200 millisecondes par minute, entre les mots et à l’intérieur des consonnes occlusives. Les supprimer donne l’impression d’un enregistrement haché. Avec un minimum autour de 0,4 seconde, l’outil ignore le rythme de la parole et ne garde que les pauses qu’un auditeur remarquerait aussi.</p>
<h2>Pourquoi la marge compte plus qu’il n’y paraît</h2>
<p>Quand un passage est retiré, la coupe est rentrée de la valeur de la marge aux deux bouts, et une partie du calme reste. Ce n’est pas un excès de prudence, c’est la correction d’un défaut précis. Les consonnes comme p, t, k ou s commencent par une montée très faible avant l’attaque, et une coupe placée exactement là où le niveau franchit le seuil tranche cette montée. On a alors l’impression que la personne est interrompue par son propre enregistrement.</p>
<p>La marge protège aussi le rythme naturel de la parole. Retirer chaque milliseconde de blanc donne une voix qui ne respire jamais, et les auditeurs s’en fatiguent bien avant de savoir pourquoi. Garder 80 à 150 millisecondes de chaque côté conserve l’impression d’une pause tout en réduisant sa durée.</p>
<h2>Quand ne pas l’utiliser</h2>
<p>Dès que le silence fait partie du contenu. La musique utilise les silences comme élément de structure, et un outil qui ne distingue pas un silence voulu d’un temps mort aplatira le morceau. Un enregistrement qui sert de preuve ou de compte rendu de réunion ne doit pas perdre de temps non plus : la coupe est invisible dans le résultat, et c’est justement le problème.</p>
<p>Enfin, si le but est un fichier plus léger et non plus resserré, ce n’est pas le bon moyen. Retirer 90 secondes de silence d’un épisode de 40 minutes économise environ 3 % du fichier. Baisser le débit binaire, avec l’outil pour <a href="/audio-compressor">compresser un audio</a>, fait gagner bien plus et ne change pas le montage.</p>`,
} satisfies ToolLocale<Ui>;
