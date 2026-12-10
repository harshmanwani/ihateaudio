import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/8d-audio-maker.strings';

export default {
  slug: 'audio-8d',
  name: 'Convertir une musique en 8D',
  title: 'Audio 8D en ligne : convertir une musique en 8D',
  description:
    "Convertissez une chanson en audio 8D : le son tourne autour de votre tête grâce à une vraie spatialisation HRTF. Gratuit, sans envoi. Avec un casque.",
  tagline: 'Le son tourne autour de votre tête. Avec un casque uniquement.',
  short: "Transformez un morceau en musique 8D, l’effet que tout le monde partage.",
  keywords: [
    'audio 8d',
    'convertir musique en 8d',
    'convertisseur 8d',
    'son 8d',
    'musique 8d',
    'convertir en 8d',
    '8d audio converter',
    'son 3d casque',
  ],
  steps: [
    "Mettez un casque avant de commencer. L’effet repose sur la façon dont le son atteint chaque oreille séparément. Des enceintes envoient les deux canaux aux deux oreilles, ce qui annule l’essentiel de l’effet.",
    "Déposez une chanson sur la page. Elle est décodée dans votre navigateur : un morceau complet se charge sans envoi et sans limite de taille.",
    "Réglez la durée d’un tour complet. Douze secondes, c’est la valeur de la plupart des vidéos 8D. Plus lent, le son semble dériver. Plus rapide, il commence à donner le mal de mer.",
    "Réglez la distance pour rapprocher le son de vos oreilles ou l’éloigner, appuyez sur Lire pour entendre la rotation, puis choisissez un format et téléchargez.",
  ],
  faq: [
    {
      q: 'Pourquoi l’effet fonctionne-t-il à peine sur des enceintes ?',
      a: "Parce que chaque enceinte atteint les deux oreilles. L’effet dépend du fait que chaque oreille reçoive un signal différent (l’un retardé et filtré par rapport à l’autre), et avec des enceintes, cette séparation est détruite par la diaphonie avant de vous atteindre. Sur les haut-parleurs d’un ordinateur portable, distants de quelques centimètres, presque rien ne reste. Un casque ou des écouteurs gardent les deux canaux isolés : c’est la seule condition.",
    },
    {
      q: "L’audio 8D existe-t-il vraiment ?",
      a: "Non. Il n’existe pas de format à huit canaux, pas de disposition à huit enceintes, et rien n’est décodé. Le nom est apparu sur YouTube vers 2018 et il est resté parce qu’il sonne comme une amélioration de la 3D. La technique réelle est le panoramique binaural, utilisé dans les fictions radio et la recherche sur l’audition depuis les années 1970. Le fichier produit par cet outil est un fichier stéréo ordinaire.",
    },
    {
      q: "Qu’est-ce que la HRTF, et pourquoi la musique semble-t-elle sortir de ma tête ?",
      a: "Une fonction de transfert relative à la tête (HRTF) décrit comment votre tête, votre torse et les replis de votre oreille externe modifient un son avant qu’il atteigne le tympan, et ces modifications diffèrent pour chaque direction. Web Audio fournit un ensemble mesuré de ces filtres. Un simple panoramique gauche-droite ne change que le niveau, ce que le cerveau interprète comme « dans la tête, sur le côté ». Le filtrage qui dépend de la direction apporte les indices de délai, de niveau et de spectre dont le cerveau a besoin pour placer une source hors du crâne.",
    },
    {
      q: "Pourquoi la voix sonne-t-elle plus mince ou plus lointaine que l’original ?",
      a: "Pour deux raisons. Les filtres HRTF ne sont pas neutres : ils creusent les mêmes creux que l’anatomie de votre oreille, ce qui retire un peu d’énergie. Et le panoramique utilise un modèle de distance inverse : tout ce qui se trouve au-delà de la distance de référence est atténué. Ramener le réglage de distance vers 1 permet de retrouver l’essentiel du niveau et du corps.",
    },
    {
      q: 'Puis-je convertir en 8D un enregistrement mono ?',
      a: "Oui. Un fichier mono est copié sur deux canaux identiques avant le traitement, car le panoramique a besoin d’une sortie stéréo pour écrire les deux signaux d’oreille différents. Le résultat est un fichier stéréo même si l’entrée était mono : il sera environ deux fois plus lourd.",
    },
    {
      q: "Quelle différence avec l’élargisseur stéréo ?",
      a: "L’élargisseur modifie l’écart entre les canaux gauche et droit existants. Il étire une image qui existe déjà et ne déplace rien. Cet outil crée une source virtuelle en mouvement et fabrique les deux canaux à partir de zéro, avec des filtres qui dépendent de la direction. L’élargisseur est subtil et reste compatible avec le mono. Cet outil est spectaculaire et ne fonctionne qu’au casque.",
    },
    {
      q: "L’export en MP3 abîme-t-il l’effet ?",
      a: "Le codage joint stereo à faible débit binaire peut l’abîmer : pour gagner de la place, il traite les deux canaux comme un signal central et un signal latéral, et consacre moins de bits au latéral. Or les indices de direction se trouvent dans les différences entre canaux, c’est-à-dire précisément la partie sacrifiée. Exportez à 192 kbps ou plus, ou en WAV ou FLAC si vous comptez retravailler le fichier.",
    },
  ],
  ui: {
    suffix: '8d',
    headphonesTitle: 'Casque obligatoire',
    headphonesBody:
      "La rotation est créée en envoyant un signal différent à chaque oreille. Des enceintes envoient les deux canaux aux deux oreilles, ce qui annule l’essentiel de l’effet. Sur le haut-parleur d’un téléphone ou d’un ordinateur portable, on aura l’impression que le volume ondule, pas que la musique tourne autour de vous. N’importe quel casque ou paire d’écouteurs, filaire ou sans fil, convient.",
    orbit: 'Rotation',
    orbitHint: 'Douze secondes par tour, c’est le son de la plupart des vidéos 8D.',
    orbitDistance: 'Distance de rotation',
    orbitAway: 'distance {n}',
    turnsAMinute: 'Tours par minute',
    dragHint: 'Faites glisser le point pour régler la distance de rotation. Les touches fléchées fonctionnent aussi.',
    timePerTurn: 'Durée par tour',
    timePerTurnNum: 'Secondes par tour complet',
    distance: 'Distance',
    distanceNum: 'Rayon de rotation',
    orbitNoteDefault: "Environ 5 tours par minute, à peu près à une longueur de bras.",
    orbitNote: 'Environ {n} tours par minute, {distance}.',
    distanceClose: 'assez près pour frôler vos oreilles',
    distanceArm: 'à peu près à une longueur de bras',
    distanceRoom: "à l’autre bout de la pièce",
    distanceFar: 'loin au fond',
    mapFront: 'devant',
    mapBehind: 'derrière',
  },
  prose: `<h2>« Audio 8D » est un nom, pas un format</h2>
<p>Rien ici n’a huit dimensions, et aucun fichier à huit canaux n’est en jeu. Le terme est apparu sur YouTube vers 2018, pour des vidéos où une chanson semblait tourner autour de la tête de l’auditeur, et il s’est répandu parce que huit sonnait mieux que 3D. Ce que vous téléchargez ici est un fichier stéréo ordinaire à deux canaux. Il se lit partout. Rien n’est à décoder et aucun matériel particulier n’est nécessaire, à part un casque, à cause de la façon dont l’effet est construit.</p>
<p>La technique derrière est le <strong>panoramique binaural</strong>, et elle est ancienne. L’enregistrement binaural avec une tête artificielle date des années 1930, et les laboratoires mesurent des fonctions de transfert relatives à la tête depuis les années 1970. La seule nouveauté, c’est qu’un navigateur peut faire ce filtrage en temps réel, ce qui le met à la portée de toute personne qui a un ordinateur portable.</p>
<h2>Ce que fait vraiment le panoramique HRTF</h2>
<p>Le cerveau situe l’origine d’un son à partir de quelques indices physiques :</p>
<ul>
<li>Une source à votre droite atteint l’oreille droite quelques centaines de microsecondes avant la gauche. C’est la différence interaurale de temps.</li>
<li>Elle y arrive aussi plus fort, car la tête projette une ombre acoustique qui augmente avec la fréquence.</li>
<li>Les replis de l’oreille externe filtrent le son différemment selon son angle d’arrivée. Ils créent des creux et des pics dans le spectre, qui lèvent l’ambiguïté entre l’avant et l’arrière que les deux premiers indices laissent ouverte.</li>
</ul>
<p>Une fonction de transfert relative à la tête (HRTF) est la combinaison mesurée de ces trois indices pour une direction. Web Audio en fournit un ensemble et interpole entre les mesures les plus proches quand une source virtuelle se déplace. Cet outil peut donc placer l’audio en un point d’un cercle et faire tourner ce point autour de l’auditeur en continu. C’est tout l’effet : une position qui suit lentement un cercle, et une paire de filtres appliquée à chaque position.</p>
<p>Ce n’est pas la même chose qu’un panoramique ordinaire. Tourner un bouton de panoramique ne change que le niveau relatif, et le cerveau interprète une simple différence de niveau comme un son placé sur une ligne entre les deux oreilles, à l’intérieur de la tête. Rétablissez les indices de temps et de spectre, et la source sort du crâne. Ce passage de « dans ma tête » à « dans la pièce », c’est ce qui frappe les gens quand ils parlent de son 8D. Si vous voulez seulement une image plus large, sans mouvement, utilisez l’outil pour <a href="/stereo-widener">élargir l’image stéréo</a>.</p>
<h2>Choisir la vitesse, et ce que cela coûte</h2>
<p>En dessous d’environ huit secondes par tour, le mouvement fait concurrence à la musique, et chez certaines personnes il provoque le même malaise qu’un horizon qui bouge. Au-delà de seize, il devient une lente dérive que l’on finit par ne plus remarquer. Douze secondes est la convention, car c’est à peu près le point où le mouvement est évident sans jamais devenir pressant.</p>
<p>Il y a un coût réel. Les filtres HRTF ne sont pas neutres, et le modèle de distance atténue tout ce qui dépasse le rayon de référence : une version 8D est donc plus faible et un peu plus terne que l’original. Cela tient au procédé lui-même, pas à cette mise en œuvre. Gardez une distance faible si le morceau sonne déjà mince, et si vous comptez publier le résultat, vérifiez-le ensuite avec le <a href="/loudness-meter">mesureur de LUFS</a> au lieu de supposer qu’il atteint le même niveau que la source.</p>`,
} satisfies ToolLocale<Ui>;
