import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/vocal-remover.strings';

export default {
  slug: "supprimer-voix",
  name: "Supprimer la voix d’une chanson",
  title: "Supprimer la voix d’une chanson en ligne",
  description:
    "Enlevez la voix d’une chanson et gardez l’instrumentale. Un modèle d’IA tourne dans votre navigateur : rien n’est envoyé, aucune file d’attente. Gratuit.",
  tagline: "Retirez le chanteur, gardez le groupe.",
  short: "Enlevez la voix d’un morceau et gardez la version instrumentale.",
  keywords: [
    "supprimer la voix d'une chanson",
    "enlever la voix d'une chanson",
    "enlever voix chanson",
    "vocal remover gratuit",
    "séparer voix et musique",
    "separer voix et musique",
    "version instrumentale",
    "faire un karaoké",
    "karaoke",
  ],
  steps: [
    "Déposez la chanson sur la page. À la première utilisation, l’outil télécharge un modèle d’IA de 64 Mo, une seule fois, et le garde. Ensuite, il fonctionne même sans Wi-Fi.",
    "Cliquez sur « Séparer la voix ». Le modèle traite le morceau par blocs et la barre de progression les compte : vous voyez le temps restant au lieu de le deviner.",
    "Écoutez avant de valider. Les deux parties arrivent dans une petite table de mixage : lisez-les ensemble, coupez la voix pour vérifier qu’elle a vraiment disparu et pas seulement baissé, ou écoutez-la seule pour entendre exactement ce qui a été retiré.",
    "Choisissez un format et téléchargez. Prenez WAV si le fichier part dans un logiciel de montage. MP3 suffit s’il va directement dans une vidéo ou une soirée karaoké.",
  ],
  faq: [
    {
      q: "Est-ce aussi bon que les sites payants ?",
      a: "L’outil utilise la même catégorie de modèle. Il s’agit d’UVR-MDX-NET-Inst_HQ_3, l’un des meilleurs modèles de séparation en accès libre, et beaucoup de services payants l’utilisent aussi sans le dire. Lors d’un test contrôlé (une instrumentale connue avec une voix connue mixée par-dessus), il a retrouvé l’accompagnement avec un rapport signal sur distorsion d’environ 14 dB, le niveau où l’auditeur ne remarque plus que la voix manque. Ce que vous n’avez pas ici, c’est une ferme de serveurs : il faut donc des minutes et non des secondes.",
    },
    {
      q: "Pourquoi faut-il quelques minutes ?",
      a: "Parce que le calcul se fait sur votre appareil et pas sur nos machines. Le modèle demande environ une seconde de calcul par seconde d’audio et par cœur de processeur : une chanson de quatre minutes représente quelques minutes de travail. Un service payant paraît plus rapide parce qu’il tourne sur une machine avec une grosse carte graphique, et qu’il vous la facture. Ici, vous échangez du temps contre de l’argent et de la confidentialité, et sur un ordinateur portable branché, l’échange est raisonnable.",
    },
    {
      q: "Ma musique est-elle envoyée quelque part ?",
      a: "Non. La seule chose qui passe par le réseau est le modèle lui-même, qui descend vers vous, servi depuis notre propre domaine et non par un tiers. L’audio est décodé, séparé et encodé dans l’onglet du navigateur. Vous pouvez le vérifier : lancez l’outil une fois pour que le modèle soit enregistré, coupez le Wi-Fi, puis relancez-le sur une autre chanson. Il fonctionne toujours.",
    },
    {
      q: "Il reste un peu de voix dans les passages calmes.",
      a: "C’est le défaut normal de la méthode, et il vaut la peine de comprendre pourquoi. Le modèle travaille sur le spectrogramme : il décide, pour chaque instant et chaque fréquence, quelle part appartient à la voix. Quand une voix est seule sur un arrangement léger, rien ne la masque et la séparation est nette. Quand elle est noyée dans un mix dense sur les mêmes fréquences (un refrain fort avec des guitares superposées), le modèle doit deviner, et ce qu’il laisse est en général un léger fantôme plutôt qu’une ligne audible. La réverbération est le cas le plus difficile, car la pièce où la voix a été enregistrée est étalée sur tout le mix.",
    },
    {
      q: "Puis-je récupérer la voix à la place ?",
      a: "Oui, sans second téléchargement. L’outil pour extraire la voix d’une chanson utilise le même modèle et garde l’autre moitié. Comme le modèle prédit directement l’instrumentale, la voix est obtenue par différence entre l’original et l’instrumentale. Elle est un peu moins propre qu’une voix prédite directement, mais tout à fait utilisable comme piste de référence ou pour un remix.",
    },
    {
      q: "Et les aigus ?",
      a: "Ce modèle couvre toute la bande de fréquences, c’est pour cela qu’il pèse 64 Mo et non 28. Beaucoup de modèles de séparation ne regardent que les fréquences sous 15 kHz environ et jettent tout ce qui est au-dessus, ce qui donne des instrumentales ternes, comme sous une couverture. Celui-ci garde toutes les bandes jusqu’à la limite du fichier : les cymbales et l’air sont conservés.",
    },
    {
      q: "Le message indique un manque de mémoire.",
      a: "Un morceau long demande beaucoup de place : l’audio est gardé en nombres flottants 32 bits à 44,1 kHz, et la séparation a besoin en même temps de l’original, du résultat et des spectrogrammes de travail. Un fichier d’une heure peut demander deux gigaoctets. Fermez d’autres onglets, ou coupez d’abord le passage dont vous avez besoin : séparer un extrait de trois minutes est bien plus rapide et plus léger que séparer un set de DJ.",
    },
    {
      q: "Pourquoi le fichier est-il plus lourd que l’original ?",
      a: "Si vous avez exporté en WAV, c’est parce que le WAV n’est pas compressé. Il y a aussi une vraie raison d’éviter de réencoder en MP3 ici : le résultat d’une séparation contient déjà de petits artefacts, et la compression avec perte est la plus mauvaise justement sur ce genre de contenu flou, proche du bruit. Gardez le WAV tant que vous travaillez, et compressez une seule fois à la fin.",
    },
  ],
  ui: {
    suffix: "instrumental",
    title: "Séparation",
    hint: "Fonctionne sur votre appareil. Comptez à peu près la durée du morceau, moins si votre processeur a des cœurs libres.",
    aiWhat:
      "C’est un modèle d’IA qui a appris à distinguer une voix chantée des instruments qui l’accompagnent. Il tourne sur votre appareil, pas sur un serveur. C’est le même que celui de l’outil pour extraire la voix.",
    aiSpeed:
      "La séparation dure à peu près le temps de la chanson : comptez environ quatre minutes pour un morceau de quatre minutes.",
    runLabel: "Séparer la voix",
    runBusy: "Séparation en cours",
    runHint: "Rien n’est téléchargé avant que vous ayez écouté le résultat.",
    runDone: "Séparation terminée. Écoutez les deux parties ci-dessous, puis téléchargez.",
    settingUp: "Préparation du studio audio IA",
    starting: "Démarrage du moteur",
    separating: "Séparation en cours",
    downloadingModel: "Téléchargement du modèle d’IA (une seule fois)",
    writing: "Écriture de l’audio",
    longTrack:
      "Ce fichier dure {duration} : la séparation va prendre du temps et demander beaucoup de mémoire. Il vaut en général mieux couper d’abord la partie dont vous avez besoin.",
    stemMusic: "Musique",
    stemVocal: "Voix",
  },
  prose: `<h2>Ce que fait vraiment l’outil</h2>
<p>Cet outil sert à supprimer la voix d’une chanson pour en garder la version instrumentale, par exemple pour un karaoké. Si vous voulez au contraire garder la voix seule, utilisez l’outil pour <a href="/acapella-extractor">extraire la voix d’une chanson</a>. Pour séparer la batterie, la basse et le reste, passez par l’outil pour <a href="/stem-splitter">séparer les pistes d’une chanson</a>.</p>
<p>Un mix est une somme. Une fois qu’une voix et une guitare ont été additionnées dans une seule forme d’onde, aucun calcul ne retrouve les originaux, car une infinité de paires donnent le même total. Séparer la voix et la musique ne consiste donc pas à défaire le mix : c’est une estimation, faite par un modèle d’IA à qui l’on a montré plusieurs milliers de chansons dont on connaissait à la fois le mix et les parties séparées. Il a appris à quoi ressemble une voix quand on la dessine comme une image des fréquences dans le temps.</p>
<p>Cette image est la clé de tout. Le morceau est découpé en courtes fenêtres qui se chevauchent, chaque fenêtre devient un spectre, et le résultat est une image : le temps sur un axe, la hauteur sur l’autre, la luminosité pour l’énergie. Dans cette image, une note chantée est une pile de lignes horizontales qui ondulent ensemble, un coup de batterie une traînée verticale, une note de basse une bande épaisse en bas. Le travail du modèle est de regarder cette image et de décider, pour chaque point, quelle part appartient à la voix. L’image est ensuite retransformée en son.</p>
<p>C’est pour cela que la qualité dépend autant de la chanson que de l’outil. Une voix seule sur un piano, ce sont deux éléments qui se recouvrent à peine dans l’image, et tout modèle correct les sépare proprement. Un refrain crié sur des guitares saturées, ce sont deux éléments sur les mêmes pixels, et le modèle doit répartir une énergie qui pourrait venir de l’un comme de l’autre. Quand il se trompe, on l’entend comme un léger effet aqueux, car l’erreur est répartie finement sur beaucoup de fréquences.</p>
<h2>Pourquoi ce n’est pas la vieille astuce de l’inversion de phase</h2>
<p>Une méthode bien plus ancienne est encore souvent conseillée : inverser un canal, l’ajouter à l’autre, et tout ce qui est exactement au centre de l’image stéréo s’annule. Les voix sont en général au centre, donc elles disparaissent en grande partie. Cela ne coûte rien et c’est instantané.</p>
<p>Mais la basse, la grosse caisse et la caisse claire partent avec, car elles sont au centre elles aussi. Il reste la réverbération et les guitares, en mono, comme une répétition entendue à travers un mur. L’astuce ne sépare rien : elle efface le centre du champ stéréo en espérant que la voix était seule à s’y trouver. Un modèle qui a appris à quoi ressemble une voix peut retirer une voix centrée en laissant la grosse caisse centrée exactement à sa place. Toute la différence est là.</p>
<h2>Les limites, honnêtement</h2>
<p>La réverbération et le delay sont le problème le plus difficile. Quand une voix est enregistrée dans une pièce, ou reçoit une réverbération, son énergie s’étale dans le temps et se mélange à tout le morceau. Le modèle peut retirer proprement la voix directe et laisser sa traîne : une voix pop très produite peut disparaître en laissant un léger halo.</p>
<p>Les chœurs sont une vraie ambiguïté, pas un échec. Un modèle à qui l’on demande de retirer la voix retire en général aussi les harmonies, puisque ce sont des voix. Aucun réglage ne permet de les garder, car le modèle n’a jamais appris à faire cette distinction.</p>
<p>Un fichier déjà très compressé se sépare moins bien. Un MP3 à faible débit binaire a perdu des détails fins à l’encodage, et une partie de ces détails est justement ce qui permet au modèle de distinguer une voix d’un instrument. Partez de la meilleure copie que vous avez : un fichier à 96 kbps donne un résultat nettement plus rugueux que la même chanson à 320 kbps.</p>`,
} satisfies ToolLocale<Ui>;
