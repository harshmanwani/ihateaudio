import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-joiner.strings';

export default {
  slug: 'fusionner-audio',
  name: 'Fusionner des fichiers audio',
  title: 'Fusionner audio en ligne : assembler des MP3 en un fichier',
  description:
    'Fusionnez plusieurs fichiers audio ou MP3 en un seul, dans l’ordre de votre choix. Gratuit, sans inscription, rien n’est envoyé sur un serveur.',
  tagline: 'Assemblez vos fichiers audio bout à bout, dans votre navigateur.',
  short: 'Assemblez plusieurs MP3 ou musiques en un seul fichier, avec ou sans pause.',
  keywords: [
    'fusionner audio',
    'fusionner mp3',
    'fusionner musique',
    'assembler mp3',
    'joindre fichiers audio',
    'fusionner fichiers audio',
    'coller deux audios',
  ],
  steps: [
    'Déposez sur la page les fichiers à fusionner. Ils sont décodés sur votre machine : rien n’est envoyé et il n’y a aucune file d’attente. Vous pouvez en ajouter d’autres plus tard sans perdre ceux déjà chargés.',
    'Mettez-les dans l’ordre voulu. Faites glisser une ligne par sa poignée, ou utilisez les boutons Monter et Descendre de chaque ligne. La première ligne est lue en premier.',
    'Réglez une pause entre les pistes si vous voulez un blanc. À zéro, les fichiers se suivent sans aucun espace, ce qu’il faut pour les morceaux d’un même enregistrement continu.',
    'Choisissez un format de sortie et cliquez sur Télécharger le fichier fusionné. Le fichier est écrit à partir des échantillons décodés, donc chaque partie tombe exactement là où la liste l’indique.',
  ],
  faq: [
    {
      q: 'Puis-je changer l’ordre après le chargement ?',
      a: 'Oui, c’est le rôle de la liste. Faites glisser une ligne par la poignée de gauche, ou déplacez-la avec les boutons Monter et Descendre, qui fonctionnent au clavier. L’ordre affiché de haut en bas est l’ordre du fichier exporté, et rien n’est figé tant que vous n’avez pas cliqué sur Télécharger.',
    },
    {
      q: 'Que se passe-t-il si mes fichiers ont des fréquences d’échantillonnage ou des nombres de canaux différents ?',
      a: 'Ils sont harmonisés avant la fusion. Tout est porté à la fréquence d’échantillonnage la plus haute et au plus grand nombre de canaux présents : une note vocale mono à 44,1 kHz ajoutée à une piste stéréo à 48 kHz est rééchantillonnée vers le haut et copiée sur les deux canaux. Le meilleur fichier n’est jamais dégradé pour s’aligner sur le moins bon.',
    },
    {
      q: 'Pourquoi entend-on un clic entre deux pistes ?',
      a: 'Une jonction sans pause est un montage sec. Si un fichier se termine au milieu d’une onde et que le suivant commence ailleurs, le signal fait un saut en un seul échantillon et vous entendez un petit clic. Des fichiers bien exportés finissent sur un silence et le problème n’existe pas. Sinon, ajoutez une courte pause, passez-les d’abord dans l’outil de fondu, ou utilisez le fondu enchaîné.',
    },
    {
      q: 'Puis-je ajouter des fichiers après le premier lot ?',
      a: 'Oui. Le bouton Ajouter des fichiers, à côté d’Effacer en haut de l’espace de travail, complète la liste au lieu de la remplacer, et les nouveaux fichiers arrivent à la fin. L’ordre déjà réglé est conservé. Effacer reste disponible si vous voulez tout recommencer.',
    },
    {
      q: 'Combien de fichiers puis-je fusionner, et quelle durée peut avoir le résultat ?',
      a: 'L’outil n’impose aucun nombre maximal. La vraie limite est la mémoire : l’audio décodé occupe environ 21 Mo par minute en stéréo à 44,1 kHz, et tous les fichiers plus le résultat doivent tenir en mémoire en même temps. Une heure de matière au total passe bien sur un ordinateur portable. Un téléphone peinera bien avant.',
    },
    {
      q: 'Fusionner des MP3 les réencode-t-il ?',
      a: 'Oui, c’est inévitable. On ne peut pas enchaîner des trames MP3 issues d’encodeurs et de réglages différents dans un flux valide. Les fichiers sont donc décodés, assemblés, puis encodés une seule fois. Cela fait une seule génération de perte, inaudible à 192 kbps et plus. Exportez en WAV ou en FLAC si vous comptez continuer à les modifier.',
    },
    {
      q: 'La pause est-elle un vrai silence ou un fondu ?',
      a: 'Un vrai silence, un zéro numérique inséré entre les pistes. Il n’adoucit rien. Si une piste se termine brusquement, une pause rend la coupure plus visible, car plus rien ne la masque. Ajoutez d’abord un fondu en sortie si c’est ce problème que vous voulez régler.',
    },
  ],
  ui: {
    suffix: 'fusionne',
    action: 'Télécharger le fichier fusionné',
    dropTitle: 'Déposez les fichiers à fusionner',
    dropHint: 'choisissez-les tous d’un coup, vous pourrez changer l’ordre ensuite',
    order: 'Ordre',
    orderHint: 'Faites glisser une ligne, ou utilisez les flèches.',
    listLabel: 'Fichiers à fusionner, dans l’ordre de lecture',
    previewNote: 'Le lecteur ci-dessus ne lit que le premier fichier. Le résultat fusionné est créé au moment du téléchargement.',
    gap: 'Pause entre les pistes',
    gapNumLabel: 'Pause entre les pistes en secondes',
    runSilence: '{n} fichiers et {silence} de silence',
    runNoGaps: '{n} fichiers, sans pause',
    track: 'Piste {n}',
    trackGeneric: 'piste',
    oneFile: 'Un seul fichier, ajoutez-en d’autres pour les fusionner.',
    total: '{n} fichiers · {total} au total',
    moveUp: 'Monter {name}',
    moveDown: 'Descendre {name}',
  },
  prose: `<h2>Ce que fait réellement la fusion</h2>
<p>Quand vous fusionnez deux fichiers audio ici, rien de compliqué ne se passe. Les échantillons du second fichier sont écrits en mémoire juste après le dernier échantillon du premier, et le tout est enregistré dans un seul fichier. Pas d’analyse, pas de recherche de tonalité ou de tempo, pas de recalage. C’est pour cela que l’opération finit presque aussitôt, et que le résultat a exactement la qualité de ce que vous avez fourni. Si vous voulez que deux musiques se chevauchent au lieu de se suivre, c’est un autre outil : le <a href="/crossfade-joiner">fondu enchaîné</a>, qui sert à enchaîner deux musiques en douceur.</p>
<p>La seule difficulté vient des fichiers qui ne partagent pas le même format. Un export stéréo à 48 kHz et une note vocale mono à 44,1 kHz ne peuvent pas être simplement posés bout à bout : leurs échantillons ne représentent pas les mêmes tranches de temps, et l’un a deux fois moins de canaux. Avant la fusion, tout est donc porté à la fréquence la plus haute et au plus grand nombre de canaux. La note vocale est rééchantillonnée vers le haut et copiée sur les deux canaux. L’inverse, tout aligner vers le bas, dégraderait votre meilleure source pour l’adapter à la moins bonne.</p>
<h2>L’ordre, les pauses et la jonction</h2>
<p>Une jonction sans pause est un montage sec. Si le premier fichier s’arrête au milieu d’une onde, à 40 % de l’amplitude maximale par exemple, et que le suivant démarre à moins 30 %, le haut-parleur doit faire ce saut en un seul échantillon. L’oreille l’entend comme un clic. Les fichiers bien exportés finissent sur un silence et la question ne se pose pas. Les extraits coupés dans un fichier plus long, en revanche, posent souvent ce problème.</p>
<p>Quelques repères pour les pauses. Environ deux secondes entre les pistes d’un album paraissent voulues. Une à deux secondes entre les chapitres d’un livre audio ou d’un podcast laissent à l’auditeur le temps de remarquer le changement. Entre deux moitiés d’une même prise continue, la moindre pause sonne comme une erreur : fusionnez-les à zéro et, s’il y a un clic, corrigez le clic au lieu de le cacher sous du silence. Un <a href="/fade-in-out">fondu audio</a> de quelques millisecondes sur chaque bord suffit souvent.</p>
<h2>Un seul encodage, pas un par fichier</h2>
<p>Chaque source est d’abord décodée en échantillons bruts, la fusion se fait sur ces données brutes, et l’encodage n’a lieu qu’une fois, à la fin. Fusionner cinq MP3 n’empile donc pas cinq générations de dégradation MP3. Chaque fichier arrive avec la perte qu’il avait déjà, la fusion n’en ajoute aucune, et l’export ajoute exactement un passage. À 192 kbps ou plus, ce passage est inaudible pour presque tout le monde.</p>
<p>Si cette fusion n’est qu’une étape parmi d’autres, par exemple avant de normaliser le résultat ou d’en couper le début, exportez plutôt en WAV ou en FLAC. Les deux sont sans perte, les étapes intermédiaires ne coûtent donc rien, et vous encodez en MP3 une seule fois à la toute fin. Le FLAC fait environ la moitié de la taille du WAV pour un audio identique, ce qui compte quand le fichier fusionné dure une heure.</p>`,
} satisfies ToolLocale<Ui>;
