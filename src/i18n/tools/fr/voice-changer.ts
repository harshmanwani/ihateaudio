import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-changer.strings';

export default {
  slug: 'modificateur-de-voix',
  name: 'Modificateur de voix',
  title: 'Modificateur de voix en ligne : grave, aiguë, robot',
  description:
    "Modifiez une voix enregistrée : plus grave, plus aiguë, robot, téléphone ou radio. Gratuit, résultat immédiat, et le fichier n’est jamais envoyé.",
  tagline: 'Plus grave, plus aiguë, robot, téléphone. Choisissez un effet et écoutez.',
  short: 'Déguisez ou transformez une voix enregistrée.',
  keywords: [
    'modificateur de voix',
    'changeur de voix',
    'changer sa voix',
    'transformer sa voix',
    'voix robot',
    'voix grave',
    'voix de chipmunk',
    'modificateur de voix gratuit en ligne',
  ],
  steps: [
    "Déposez un enregistrement sur la page : une note vocale, une prise faite au téléphone, tout ce que votre navigateur sait décoder. Le fichier reste sur votre appareil.",
    "Choisissez un préréglage. La ligne en dessous indique ce qu’il fait au son et s’il change la durée de l’enregistrement.",
    "Ajoutez une transposition manuelle si le préréglage seul ne suffit pas. Elle s’applique après le préréglage : vous pouvez rendre Téléphone plus grave ou monter légèrement Radio.",
    "Cliquez sur Écouter la voix pour lancer le calcul. Le résultat apparaît dans son propre lecteur sous les réglages. La transposition demande beaucoup de calcul, elle se lance donc à votre demande et pas à chaque changement.",
    "Téléchargez le résultat. Le nom du fichier indique le préréglage utilisé : une version Robot est enregistrée sous le nom votre-fichier-robot.mp3.",
  ],
  faq: [
    {
      q: 'Est-ce que cela me rend méconnaissable ?',
      a: "Pas de façon fiable. Une transposition change le registre d’une voix, mais laisse en place ce qui permet de vous reconnaître : le rythme, l’accent, la façon de phraser, la respiration, le choix des mots et la pièce où vous avez enregistré. Une transposition simple peut aussi être annulée en transposant dans l’autre sens. Utilisez ces effets pour créer du contenu, pas pour rester anonyme quand c’est important.",
    },
    {
      q: 'Pourquoi Chipmunk et Géant changent-ils la durée de l’enregistrement ?',
      a: "Parce que ces deux préréglages changent la vitesse de lecture, comme un magnétophone. Chipmunk lit le fichier à 1,5x : il se termine un tiers plus tôt et chaque fréquence monte d’environ sept demi-tons. Géant le lit à 0,7x : il dure plus longtemps et descend d’environ six demi-tons. Plus grave et Plus aiguë utilisent au contraire un étirement temporel et laissent la durée exactement telle qu’elle était.",
    },
    {
      q: 'Quelle différence entre Plus grave et Géant ?',
      a: "Plus grave déplace seulement la hauteur : les mots arrivent à la même vitesse, quatre demi-tons plus bas, et on entend toujours quelqu’un qui parle normalement dans un registre plus grave. Géant ralentit tout : le débit traîne en plus de descendre. C’est la différence entre une voix grave et une voix énorme et lente. Choisissez Plus grave pour un résultat naturel, et Géant pour créer un personnage.",
    },
    {
      q: "Comment le préréglage Téléphone obtient-il ce son ?",
      a: "Il limite la bande de l’enregistrement à environ 300 Hz à 3,4 kHz, la bande passante réelle d’une ligne téléphonique classique, et ajoute une légère hausse vers 1,8 kHz, là où se joue l’intelligibilité de la parole. Tout ce qui se trouve en dessous et au-dessus disparaît. Ce sont ces graves manquants qui rendent une voix au téléphone si mince, et qui permettent de reconnaître l’effet en une fraction de seconde.",
    },
    {
      q: 'Pourquoi le préréglage Robot sonne-t-il métallique plutôt que simplement retardé ?',
      a: "Il fait passer le signal dans un délai d’environ dix-huit millisecondes, avec une forte réinjection. À cet écart, les répétitions sont bien trop rapprochées pour être entendues comme des échos : elles interfèrent avec l’original et produisent un filtre en peigne, avec des pics tous les cinquante hertz environ. L’oreille interprète ce motif fixe de résonances comme une machine plutôt que comme une gorge.",
    },
    {
      q: 'Puis-je utiliser cet outil pendant un appel ou dans un jeu ?',
      a: "Non. Cette page traite un fichier que vous avez déjà et vous rend un nouveau fichier. Modifier votre voix pendant un appel exige un périphérique audio virtuel installé sur votre ordinateur, ce qu’une page web ne peut pas fournir. Enregistrez d’abord, traitez ici, puis envoyez le résultat.",
    },
    {
      q: "La qualité de l’enregistrement d’origine compte-t-elle ?",
      a: "Beaucoup, surtout pour Radio. Ce préréglage compresse fortement, et la compression remonte les passages faibles : le bruit de la pièce, la climatisation et le souffle montent avec la voix. Enregistrez près du micro, dans l’endroit le plus calme possible. Un enregistrement propre supporte un traitement lourd. Un enregistrement bruyant se dégrade à chaque étape.",
    },
  ],
  ui: {
    suffix: 'voix',
    dropHint: "une note vocale ou un enregistrement de téléphone convient très bien",
    voice: 'Voix',
    voiceHint: "Le préréglage s’applique d’abord, puis la transposition manuelle.",
    preset: 'Préréglage',
    presetDeeper: 'Plus grave',
    presetHigher: 'Plus aiguë',
    presetChipmunk: 'Chipmunk',
    presetGiant: 'Géant',
    presetRobot: 'Robot',
    presetTelephone: 'Téléphone',
    presetRadio: 'Radio',
    presetNone: 'Aucun, transposition manuelle seule',
    noteDeeper: 'Quatre demi-tons plus bas, durée inchangée.',
    noteHigher: 'Quatre demi-tons plus haut, durée inchangée.',
    noteChipmunk: "Lu à 1,5x : plus aigu et environ un tiers plus court.",
    noteGiant: 'Lu à 0,7x : plus grave et nettement plus long.',
    noteRobot: 'Un délai très court réinjecté sur lui-même, plus un filtre passe-bas. Métallique.',
    noteTelephone: "Bande limitée de 300 Hz à 3,4 kHz, comme une ancienne ligne téléphonique.",
    noteRadio: 'Bande resserrée, hausse vers 2 kHz et compression, comme une chaîne de diffusion radio.',
    noteNone: 'Aucun préréglage. Seule la transposition manuelle ci-dessous est appliquée.',
    manualPitch: 'Transposition manuelle',
    manualPitchNum: 'Transposition manuelle en demi-tons',
    semitonesOne: '{n} demi-ton',
    semitonesOther: '{n} demi-tons',
    runLabel: 'Écouter la voix',
    runBusy: 'Calcul de la chaîne d’effets',
    runHint:
      "La chaîne d’effets demande beaucoup de calcul : elle se lance quand vous le demandez, pas à chaque changement. Le téléchargement fonctionne dans tous les cas.",
    runDone: "Calcul terminé. La voix modifiée a son propre lecteur ci-dessous, l’original reste au-dessus.",
    previewLabel: 'Modifiée',
    bandBuzz: 'la vibration : la hauteur se trouve ici',
    bandWords: 'les résonances : les mots se trouvent ici',
    mapStays: 'une voix à {hz} Hz ne bouge pas',
    mapBecomes: 'une voix à {hz} Hz passe à {to} Hz',
    captionMovesUp: 'la vibration monte de {n} demi-tons',
    captionMovesDown: 'la vibration descend de {n} demi-tons',
    captionDiscarded: 'tout ce qui est hors de {low} Hz à {high} est supprimé',
    captionLength: 'et la durée du fichier change avec elle',
    captionNothing: 'Rien ne change pour le moment. Choisissez un préréglage ou modifiez la hauteur.',
    captionBuzzGone:
      "Cette bande commence au-dessus de la fondamentale de la plupart des voix adultes : la vibration elle-même disparaît. Les mots restent compréhensibles, car les résonances qui les portent sont conservées.",
  },
  prose: `<h2>De quoi est faite une voix</h2>
<p>Ce modificateur de voix traite un enregistrement que vous avez déjà. Pour enregistrer votre voix d’abord, utilisez l'<a href="/voice-recorder">enregistreur vocal en ligne</a>. Pour une transposition musicale précise, en demi-tons et en cents, passez par l’outil pour <a href="/pitch-shifter">changer la tonalité</a>.</p>
<p>La parole a deux parties indépendantes, et chaque effet de cette page agit sur l’une ou sur l’autre. La première est la source : les cordes vocales s’ouvrent et se ferment à un certain rythme et produisent une vibration. Ce rythme, c’est la hauteur, en général entre 85 et 180 Hz environ pour un homme adulte et entre 165 et 255 Hz pour une femme adulte. La seconde est le filtre : la gorge, la bouche, la langue et le nez forment des cavités qui renforcent certaines bandes de fréquences et en atténuent d’autres. Ces bandes renforcées sont les <strong>formants</strong>, et ce sont elles qui transforment une vibration en voyelle reconnaissable.</p>
<p>La position des formants dépend surtout de la taille et de la forme des cavités, pas de la note chantée. C’est pour cela que l’on reconnaît la même personne quand elle parle aigu ou grave, et c’est pour cela que déplacer seulement la hauteur ne produit jamais vraiment une autre personne. On obtient la même personne, transposée. C’est un très bon effet, mais ce n’est pas un déguisement.</p>
<h2>Deux familles d’effets</h2>
<p>Plus grave, Plus aiguë, Chipmunk et Géant déplacent la hauteur. Plus grave et Plus aiguë utilisent un étirement temporel : le rythme de la parole ne change pas, seul le registre bouge. Chipmunk et Géant changent au contraire la vitesse de lecture : hauteur et vitesse bougent ensemble, et l’enregistrement devient plus court ou plus long. C’est ce lien qui rend Chipmunk caricatural plutôt que simplement aigu : le débit s’accélère en même temps qu’il monte, exactement comme sur une bande qui tourne trop vite.</p>
<p>Téléphone, Radio et Robot laissent la hauteur en place et modifient le filtre :</p>
<ul>
<li><strong>Téléphone</strong> supprime tout ce qui est hors de la plage 300 Hz à 3,4 kHz, la bande réelle d’une ligne téléphonique. La résonance de poitrine disparaît, et il reste ce son mince et proche que tout le monde reconnaît.</li>
<li><strong>Radio</strong> resserre la bande de façon moins brutale, renforce la zone de présence puis compresse fortement, comme une chaîne de diffusion qui garde la voix à un niveau constant.</li>
<li><strong>Robot</strong> ajoute un délai très court avec une forte réinjection. Il en résulte un peigne fixe de résonances que l’oreille attribue à une machine plutôt qu’à une bouche.</li>
</ul>
<h2>Combiner les effets sans brouiller le son</h2>
<p>La transposition manuelle s’applique après le préréglage, ce qui permet de combiner les familles. Téléphone avec quatre demi-tons de moins donne la voix d’une personne nettement plus grande sur une mauvaise ligne. Radio avec deux demi-tons de plus place un narrateur un peu plus en avant. Gardez une transposition manuelle faible si vous avez déjà choisi un préréglage basé sur la hauteur, car deux étirements successifs additionnent leurs artefacts.</p>
<p>Au-delà d’environ sept demi-tons dans un sens ou dans l’autre, le résultat cesse d’être une personne et devient un effet. C’est souvent ce que l’on cherche, mais décidez-le volontairement au lieu d’y arriver en empilant les réglages. Et faites d’abord le nettoyage habituel : coupez le silence du début, réglez le niveau et supprimez le <a href="/noise-remover">bruit de fond</a> évident avant le traitement. Chaque effet de cette page traite le bruit d’un enregistrement avec autant de soin que la voix.</p>`,
} satisfies ToolLocale<Ui>;
