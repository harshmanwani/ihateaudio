import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/crossfade-joiner.strings';

export default {
  slug: 'fondu-enchaine',
  name: 'Fondu enchaîné entre deux musiques',
  title: 'Fondu enchaîné en ligne : enchaîner deux musiques',
  description:
    'Enchaînez deux musiques ou plus avec un fondu enchaîné à puissance constante, sans creux de volume. Gratuit, rien n’est envoyé sur un serveur.',
  tagline: 'Faites passer une musique à la suivante en douceur, sans trou ni creux de volume.',
  short: 'Mixez deux musiques ou plus avec une transition douce entre chaque morceau.',
  keywords: [
    'fondu enchaîné',
    'enchaîner deux musiques',
    'transition entre deux musiques',
    'mixer deux musiques en ligne',
    'fondu enchaine',
    'enchainer 2 musiques',
    'crossfade',
  ],
  steps: [
    'Déposez les fichiers à enchaîner. Ils sont décodés sur votre machine, donc des morceaux complets s’ouvrent aussi vite que de courts extraits, et Ajouter des fichiers en ajoute d’autres sans changer l’ordre déjà réglé.',
    'Rangez-les dans l’ordre de lecture. Faites glisser une ligne par sa poignée, ou déplacez-la avec les boutons Monter et Descendre, qui fonctionnent au clavier.',
    'Réglez la durée du fondu enchaîné. Chaque jonction se chevauche de cette durée, donc le fichier final est plus court que la somme des parties. Le total affiché indique de combien.',
    'Choisissez un format et cliquez sur Télécharger le fichier enchaîné. Chaque jonction utilise un mélange à puissance constante, et le niveau reste stable pendant toute la transition.',
  ],
  faq: [
    {
      q: 'Que veut dire « à puissance constante », et pourquoi ne pas simplement baisser l’un pendant que l’autre monte ?',
      a: 'Cette méthode plus simple (à gain constant) met les deux morceaux à 50 % au milieu. Pour des sons sans rapport entre eux, ce sont les puissances qui s’additionnent et non les amplitudes : 0,5 plus 0,5 donne la moitié de la puissance de départ, soit un creux audible de 3 dB au milieu de chaque transition. Un fondu enchaîné à puissance constante utilise des courbes en cosinus et en sinus. Comme cos² plus sin² vaut toujours 1, la puissance totale reste constante. Vous entendez un morceau devenir l’autre, sans creux entre les deux.',
    },
    {
      q: 'Pourquoi le fichier final est-il plus court que la somme des parties ?',
      a: 'Parce que les morceaux se chevauchent au lieu de se suivre. Chaque jonction retire une durée de fondu du total. Quatre morceaux de quatre minutes avec un fondu enchaîné de huit secondes donnent 16 minutes moins trois fois huit secondes, soit 15 minutes 36 secondes. Le total affiché dans le panneau en tient déjà compte.',
    },
    {
      q: 'Quelle durée donner au fondu enchaîné ?',
      a: 'Pour de la musique de danse calée sur le tempo, de quatre à douze secondes, soit environ huit à seize mesures aux tempos de club. Pour des ambiances et des nappes, de trois à cinq secondes, assez pour qu’aucun instant précis ne soit la transition. Pour la voix et les segments de podcast, de 0,3 à 1 seconde. Au-delà, deux personnes parlent en même temps, ce qui sonne comme une erreur et non comme une transition.',
    },
    {
      q: 'L’outil cale-t-il les tempos pour moi ?',
      a: 'Non. Le fondu enchaîné n’agit que sur le niveau : il n’analyse pas le tempo, ne détecte pas les premiers temps et n’étire rien. Si deux morceaux ont des tempos différents, vous entendrez les deux tempos en même temps pendant le chevauchement. Mesurez le tempo de chacun avec le détecteur de BPM, alignez-les avec l’outil pour changer le tempo, puis revenez ici.',
    },
    {
      q: 'Et si le fondu enchaîné est plus long qu’un de mes fichiers ?',
      a: 'Le curseur ne vous laisse pas aller jusque-là. Son maximum est fixé à la moitié de la durée de votre fichier le plus court, une fois tout décodé, car un chevauchement plus long que le fichier n’a pas de sens : le morceau commencerait à disparaître avant d’avoir fini d’apparaître. Si vous voulez un long fondu enchaîné, c’est le fichier court qu’il faut changer.',
    },
    {
      q: 'Quand utiliser plutôt l’outil de fusion simple ?',
      a: 'Chaque fois que la limite doit rester une limite. Les pistes d’un album, les chapitres d’un livre audio, des prises séparées et tout ce qui comporte des applaudissements ou des annonces entre les segments demandent une jonction franche, parfois avec une pause. Le fondu enchaîné sert aux contenus qui doivent paraître continus : sets, mixes, ambiances et montages.',
    },
    {
      q: 'Le chevauchement sonne creux ou métallique au lieu d’être fluide.',
      a: 'Cela arrive quand les deux fichiers contiennent le même enregistrement ou un enregistrement très proche : deux exports d’un même mix, ou deux prises du même instrument. En se chevauchant, les copies interfèrent, annulent certaines fréquences et en renforcent d’autres. C’est un filtrage en peigne, et il sonne métallique. Le fondu enchaîné fonctionne mieux entre des sons vraiment différents. Si les deux côtés viennent de la même source, faites une coupe franche.',
    },
  ],
  ui: {
    suffix: 'enchaine',
    action: 'Télécharger le fichier enchaîné',
    dropTitle: 'Déposez les fichiers à enchaîner',
    dropHint: 'choisissez-les tous d’un coup, vous pourrez changer l’ordre ensuite',
    order: 'Ordre et fondu',
    orderHint: 'Faites glisser une ligne, ou utilisez les flèches.',
    listLabel: 'Fichiers à enchaîner, dans l’ordre de lecture',
    previewNote: 'Le lecteur ci-dessus ne lit que le premier fichier. Le résultat enchaîné est créé au moment du téléchargement.',
    fade: 'Durée du fondu enchaîné',
    fadeNum: 'Durée du fondu enchaîné en secondes',
    endToEnd: 'Placés bout à bout',
    overlap: '{n} × {fade} s de chevauchement, {shorter} de moins que la somme',
    dip: 'creux de −3 dB, fondu droit',
    holds: 'le niveau tient pendant la jonction',
    outgoing: 'sortant',
    incoming: 'entrant',
    track: 'Piste {n}',
    trackGeneric: 'piste',
    oneFile: 'Un seul fichier, ajoutez-en d’autres pour les enchaîner.',
    totalOne: '{files} fichiers · {length} après {n} fondu enchaîné',
    totalOther: '{files} fichiers · {length} après {n} fondus enchaînés',
    moveUp: 'Monter {name}',
    moveDown: 'Descendre {name}',
  },
  prose: `<h2>Puissance constante, pas gain constant</h2>
<p>Il y a deux façons de faire passer un son à un autre, et la plus évidente est mauvaise. Le fondu enchaîné à gain constant baisse le morceau sortant en ligne droite pendant qu’il monte le morceau entrant selon la ligne inverse : au milieu, les deux sont à 50 %. Cela paraît équilibré, et ça l’est, en amplitude. Le problème, c’est que le volume perçu suit la puissance et non l’amplitude, et que pour deux signaux sans rapport, ce sont les puissances qui s’additionnent. La moitié plus la moitié donne la moitié de la puissance de départ : un trou de 3 dB au milieu de chaque transition. Cet outil sert à enchaîner deux musiques qui se chevauchent. Pour les coller simplement bout à bout, utilisez l’outil pour <a href="/audio-joiner">fusionner des fichiers audio</a>. Pour un fondu au début ou à la fin d’un seul fichier, utilisez le <a href="/fade-in-out">fondu audio</a>.</p>
<p>Un fondu enchaîné à puissance constante remplace les lignes droites par un quart de cosinus et un quart de sinus. Le morceau sortant est multiplié par cos(t·π/2) et le morceau entrant par sin(t·π/2), pendant que <em>t</em> va de 0 à 1. Comme cos² plus sin² vaut 1 pour toute valeur de t, la puissance totale reste constante sur tout le chevauchement. C’est le fondu enchaîné que tous les logiciels de musique utilisent par défaut pour des sons sans rapport, et c’est celui appliqué à chaque jonction ici.</p>
<p>L’exception à connaître concerne les sons corrélés : deux copies du même enregistrement, ou deux prises de la même partie. Là, ce sont les amplitudes qui s’additionnent, et la puissance constante produit une <em>bosse</em> de 3 dB au lieu d’un creux, plus un filtrage en peigne dû aux deux signaux presque identiques. Aucun réglage ne corrige cela : c’est le signe qu’un fondu enchaîné n’est pas la bonne jonction.</p>
<h2>La durée est le seul choix créatif</h2>
<p>Tout le reste d’un fondu enchaîné est du calcul, et c’est donc sur la durée que porte le jugement. La bonne question est : combien de temps l’auditeur doit-il hésiter sur le morceau qu’il entend ? Dans un mix de danse, huit à seize mesures d’hésitation sont le but, cette ambiguïté fait partie du métier, et à 128 BPM seize mesures durent trente secondes. Entre deux ambiances, trois à cinq secondes suffisent pour qu’aucun instant précis ne marque la jonction.</p>
<p>La voix est le cas inverse. Deux voix qui se chevauchent plus d’une seconde environ ne sonnent plus comme une transition mais comme une erreur de montage. Les jonctions de podcast et d’entretien demandent donc 300 millisecondes à une seconde au maximum : assez pour supprimer le clic, assez court pour que personne ne le remarque.</p>
<h2>Ce que coûte le chevauchement</h2>
<p>Chaque jonction retire une durée de fondu du total, car la fin d’un morceau et le début du suivant occupent les mêmes secondes. Avec <em>n</em> fichiers, il y a <em>n</em>−1 jonctions, et le résultat dure la somme des parties moins la durée du fondu multipliée par <em>n</em>−1. Vérifiez-le si vous visez une durée précise. C’est aussi pour cela qu’un long fondu enchaîné sur beaucoup de courts extraits peut retirer une quantité surprenante de matière.</p>
<p>Cela veut aussi dire que l’audio dans la zone de chevauchement n’existe plus seul. Si les huit dernières secondes d’un morceau contiennent quelque chose qu’il faut entendre clairement, un fondu enchaîné de huit secondes le noiera sous le morceau suivant. Coupez les morceaux pour que les zones qui se chevauchent soient celles que vous acceptez de perdre. Les intros et les outros s’y prêtent en général, et c’est justement pour cela qu’elles existent.</p>`,
} satisfies ToolLocale<Ui>;
