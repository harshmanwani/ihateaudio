import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-to-mono.strings';

export default {
  slug: 'stereo-en-mono',
  name: 'Convertir stéréo en mono',
  title: 'Convertir stéréo en mono en ligne, ou mono en stéréo',
  description:
    'Convertissez un audio stéréo en mono, du mono en stéréo, ou séparez les canaux gauche et droit. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Passez un fichier en mono, en stéréo, ou séparez ses deux canaux, sans l’envoyer sur un serveur.',
  short: 'Passez un audio en mono ou en stéréo, ou séparez les canaux gauche et droit.',
  keywords: [
    'convertir stéréo en mono',
    'convertir stereo en mono',
    'stéréo en mono',
    'mono en stéréo',
    'convertisseur stéréo en mono',
    'transformer stereo en mono',
    'séparer canal gauche et droit',
    'separer canal gauche droit',
  ],
  steps: [
    'Déposez le fichier sur la page. L’outil lit le nombre réel de canaux et désactive les conversions qui n’ont pas de sens pour ce fichier.',
    'Choisissez un sens : réduire la stéréo en mono, dupliquer le mono en paire stéréo, ou séparer un fichier stéréo en deux fichiers d’un seul canal.',
    'Écoutez le résultat avant de valider. Un passage en mono révèle parfois une annulation de phase totalement inaudible en stéréo, et la lecture joue la version convertie.',
    'Choisissez un format et téléchargez. La séparation donne deux fichiers, listés en dessous avec chacun son bouton de téléchargement.',
  ],
  faq: [
    {
      q: 'Passer en mono divise-t-il la taille du fichier par deux ?',
      a: 'Pour les formats non compressés comme le WAV, oui, presque exactement : moitié moins de canaux, moitié moins d’échantillons. Pour le MP3, l’AAC et l’Opus, le gain est plus faible, en général 30 à 45 %, car ces encodeurs exploitent déjà la ressemblance entre les deux canaux. Le vrai gain est la qualité : à débit égal, un fichier mono consacre tout le débit à un seul canal.',
    },
    {
      q: 'Peut-on perdre quelque chose en passant en mono ?',
      a: 'Oui. Le mono est la somme des canaux, donc un son présent dans les deux avec une polarité inversée s’annule. Les nappes de synthé larges, certaines queues de réverbération et tout ce qui est passé par un élargisseur stéréo peuvent baisser ou disparaître complètement. Écoutez le mono avant de télécharger : c’est le seul test fiable.',
    },
    {
      q: 'Pourquoi vouloir du mono ?',
      a: 'Une seule voix enregistrée avec un seul micro n’a aucune information stéréo à garder, et la plupart des plateformes de podcast préfèrent le mono pour cette raison. C’est aussi le choix le plus sûr pour tout ce qui est lu sur un seul haut-parleur, téléphones, la plupart des enceintes Bluetooth, sonorisations, car ces appareils réduisent en mono de toute façon. Le faire vous-même vous permet d’entendre le résultat avant.',
    },
    {
      q: 'Convertir du mono en stéréo donne-t-il un vrai son stéréo ?',
      a: 'Non. L’outil écrit le même audio dans deux canaux : le fichier est stéréo dans sa structure et mono dans son contenu. Cela satisfait les logiciels et appareils qui refusent un seul canal, mais le son ne change en rien. Si vous voulez une vraie image stéréo à partir d’une source mono, l’élargisseur stéréo ne peut pas aider non plus : il n’y a aucune information latérale à élargir.',
    },
    {
      q: 'À quoi sert la séparation des canaux ?',
      a: 'À traiter des cas où les deux canaux n’ont jamais formé une image stéréo : une interview à deux enregistrée avec un micro par canal, un enregistreur de terrain avec un micro-cravate sur l’entrée gauche et un micro canon sur la droite, ou une piste d’accompagnement avec une voix guide d’un seul côté. La séparation vous donne chaque source dans son propre fichier, à retoucher séparément.',
    },
    {
      q: 'Cet outil peut-il séparer la voix de l’instrumental ?',
      a: 'Non. Gauche et droite sont la seule division que contient un fichier stéréo. Il n’y a pas de canal de voix caché dedans. La vieille astuce qui soustrait un canal de l’autre supprime tout ce qui est placé au centre, ce qui emporte en général la basse et la grosse caisse avec la voix et donne un résultat inutilisable. C’est le travail d’un tout autre type d’outil.',
    },
    {
      q: 'Que se passe-t-il avec un fichier de plus de deux canaux ?',
      a: 'Le passage en mono fait la moyenne de tous les canaux. La séparation donne les deux premiers, qui sont, dans l’ordre standard, l’avant gauche et l’avant droit. Les fichiers surround sont rares dans les formats que ces outils exportent. Si vous en avez un, le convertir d’abord en stéréo dans un vrai logiciel de montage vous donnera plus de contrôle sur le mixage.',
    },
  ],
  ui: {
    suffix: 'mono',
    suffixStereo: 'stereo',
    suffixLeft: 'gauche',
    suffixRight: 'droite',
    title: 'Canaux',
    titleHint: 'L’aperçu joue la version convertie.',
    conversion: 'Conversion',
    modeMono: 'Stéréo en mono',
    modeStereo: 'Mono en stéréo',
    modeSplit: 'Séparer les canaux',
    thisFile: 'Ce fichier',
    reading: 'Lecture de la disposition des canaux…',
    plotCorrelation: 'Corrélation de phase sur la durée du fichier',
    plotBands: 'Part de chaque bande perdue lors du passage en mono',
    readoutMono:
      'Ce fichier est mono, un seul canal. Il peut être dupliqué en paire stéréo, mais cela ajoute une structure, pas d’information stéréo.',
    readoutStereo:
      'Ce fichier est stéréo, deux canaux. Il peut être réduit en mono, ou séparé pour que la gauche et la droite deviennent des fichiers distincts.',
    readoutMany:
      'Ce fichier a {n} canaux. Le passage en mono en fait la moyenne. La séparation donne les deux premiers, l’avant gauche et l’avant droit.',
    verdictSame:
      'Les deux canaux sont presque identiques : passer en mono ne change rien d’audible et divise le fichier par deux.',
    verdictNarrow:
      'Environ {percent} % de ce fichier est une différence entre les canaux. Le passage en mono perd la largeur, et pas grand-chose d’autre.',
    verdictCancel:
      '{percent} % de ce fichier se trouve dans la différence entre les canaux, et la corrélation devient négative par endroits. Ces passages vont en partie s’annuler au lieu de seulement se resserrer. La bande des {band} est la plus touchée.',
    verdictWide:
      '{percent} % de ce fichier se trouve dans la différence entre les canaux, surtout autour de {band}. Cette partie disparaît au passage en mono. La séparation garde les deux, ou gardez un seul canal au lieu d’en faire la moyenne.',
    verdictOtherMode:
      '{verdict} Rien n’est perdu dans ce mode. Cette mesure décrit ce que coûterait un passage en mono.',
  },
  prose: `<h2>Ce que fait vraiment un passage en mono</h2>
<p>Réduire la stéréo en mono, c’est une addition. Chaque échantillon du canal gauche est ajouté à l’échantillon correspondant du canal droit, et le résultat est divisé par deux pour que le niveau global reste le même. Cela semble sans risque, et c’est le cas la plupart du temps, mais l’addition a un point faible. Partout où les deux canaux contiennent le même son avec une polarité inversée, leur somme donne du silence.</p>
<p>En pratique, cela se traduit par des éléments qui disparaissent sans bruit. Les nappes de synthé larges, tout ce qui est passé par un <a href="/stereo-widener">élargisseur stéréo</a>, certaines queues de réverbération et tout effet qui rend volontairement la gauche et la droite opposées dépendent de cette différence. Supprimez-la, et l’élément part avec. L’annulation partielle est plus courante que l’annulation totale : un seul micro enregistré sur deux canaux avec un léger décalage de temps s’annule à certaines fréquences et se renforce à d’autres. Le son devient creux, avec un effet de filtre en peigne, plutôt que simplement plus étroit. Si un passage en mono sonne maigre, c’est pour cela, et la solution est de garder un seul canal au lieu de faire la moyenne des deux. C’est ce que permet le mode de séparation.</p>
<h2>Quand le mono est la bonne réponse</h2>
<p>Pour la voix, presque toujours. Une seule voix enregistrée avec un seul micro n’a aucune information stéréo à préserver, et la stocker sur deux canaux identiques double les données pour rien. La plupart des plateformes de podcast préfèrent le mono pour cette raison, et les encodeurs avec perte récompensent ce choix : à débit fixe, un fichier mono consacre tout le budget à un seul canal et sonne nettement plus propre que la version stéréo au même réglage. C’est aussi un levier utile pour <a href="/audio-compressor">compresser un fichier audio</a> de voix.</p>
<p>Le mono est aussi le choix le plus sûr pour tout ce qui sera lu sur un seul haut-parleur : un téléphone, la plupart des enceintes Bluetooth, une sonorisation, une vidéo qui démarre seule dans un fil d’actualité. Ces appareils réduisent en mono eux-mêmes, sans rien demander. Le faire volontairement à l’avance vous permet de découvrir une annulation tant que vous pouvez encore la corriger, et non après la publication.</p>
<h2>Séparer les canaux n’est pas séparer les sources</h2>
<p>Le mode de séparation écrit chaque canal dans son propre fichier. C’est vraiment utile quand les deux canaux n’ont jamais formé une image stéréo : une interview à deux avec un micro par canal, un enregistreur de terrain avec un micro-cravate à gauche et un micro canon à droite, ou une piste d’accompagnement avec une voix guide d’un seul côté. Chaque source devient un fichier que vous pouvez couper, régler et nettoyer séparément.</p>
<p>Ce n’est pas une séparation d’instruments. Gauche et droite sont la seule division que contient un fichier stéréo : il n’y a pas de canal de batterie ou de voix caché dans un fichier de musique ordinaire, et aucun filtre ne peut en inventer un. Pour cela, il faut un outil d’IA comme celui pour <a href="/vocal-remover">supprimer la voix d’une chanson</a>. La même limite vaut dans l’autre sens. Dupliquer un enregistrement mono sur deux canaux identiques donne un fichier stéréo dans sa structure et mono dans son contenu. C’est exactement ce qu’exigent certains logiciels et appareils, et rien de plus.</p>`,
} satisfies ToolLocale<Ui>;
