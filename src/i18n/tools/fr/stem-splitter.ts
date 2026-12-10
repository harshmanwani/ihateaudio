import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stem-splitter.strings';

export default {
  slug: "separer-pistes",
  name: "Séparer les pistes d’une chanson",
  title: "Séparer les pistes d’une chanson : voix, batterie, basse",
  description:
    "Séparez une chanson en voix, batterie, basse et autres instruments. Écoutez chaque piste, coupez-en, puis téléchargez. Gratuit, rien n’est envoyé.",
  tagline: "Démontez une chanson et écoutez chaque partie seule.",
  short: "Séparez une chanson en voix, batterie, basse et autres instruments.",
  keywords: [
    "séparer les pistes d'une chanson",
    "separer les pistes d'une chanson",
    "séparateur de pistes audio",
    "séparer les instruments d'une musique",
    "separer instruments musique",
    "séparer pistes audio ia",
    "stem splitter",
    "multipiste",
  ],
  steps: [
    "Déposez la chanson, puis cochez les pistes que vous voulez vraiment. Chacune est un modèle d’IA séparé de 28 Mo et un passage séparé sur l’audio : en demander deux au lieu de quatre divise par deux le téléchargement et l’attente.",
    "Coupez d’abord le morceau si vous n’avez besoin que d’une partie. L’outil travaille sur ce qui est chargé, et séparer un seul refrain prend une fraction du temps d’une chanson entière.",
    "Cliquez sur « Séparer les pistes ». Les pistes sont produites l’une après l’autre et le compteur indique laquelle est en cours.",
    "À la fin, vous obtenez une table de mixage : lisez tout ensemble, coupez une piste, ou écoutez-en une seule. Jugez la séparation à l’oreille avant de télécharger, puis prenez des pistes séparées ou un mix avec l’équilibre que vous avez réglé.",
  ],
  faq: [
    {
      q: "Combien de temps cela prend-il vraiment ?",
      a: "À peu près la durée du morceau pour chaque piste demandée, sur un cœur de processeur. Quatre pistes d’une chanson de quatre minutes représentent donc environ un quart d’heure sur un ordinateur portable, moins si votre navigateur peut utiliser plusieurs cœurs. C’est le vrai prix d’un calcul sur votre appareil plutôt que sur une carte graphique louée, et c’est pour cela que les pistes se choisissent une par une : la plupart des gens veulent la batterie ou la basse, pas les quatre.",
    },
    {
      q: "Pourquoi les quatre pistes additionnées ne redonnent-elles pas l’original ?",
      a: "Pour deux raisons, dont la première est voulue. Chaque modèle ne lit qu’une partie des fréquences : le modèle de basse regarde sous 5,5 kHz environ, car c’est là que vit la basse et que la résolution est la plus utile, et le modèle « autres » s’arrête vers 11 kHz. Ce qui dépasse ces limites ne se trouve dans aucune piste. La seconde raison est que les quatre modèles ont été entraînés séparément, sans jamais devoir s’accorder : ils se chevauchent et divergent sur les bords. Les additionner donne un résultat proche de l’original, pas identique.",
    },
    {
      q: "Quelles pistes valent la peine, et pour quoi faire ?",
      a: "La batterie et la basse sont les plus fiables, car toutes deux ont un rythme et un spectre très reconnaissables, et les modèles les trouvent facilement. La voix est bonne. « Autres » est la plus faible, et c’est inévitable : cette piste est définie comme tout ce qui n’est pas dans les trois premières, donc guitares, claviers, cordes, cuivres et synthés à la fois, identifiés par exclusion plutôt que par ce qu’ils sont. Si vous voulez un accompagnement sans le chanteur, l’outil pour supprimer la voix d’une chanson fait mieux que l’addition de trois pistes.",
    },
    {
      q: "Puis-je obtenir la guitare seule ?",
      a: "Pas avec ces modèles. La séparation en quatre pistes est un standard issu d’un banc d’essai de recherche, et « autres » est la case où tombe tout le reste. Il existe des modèles qui isolent un instrument précis, mais ils sont entraînés instrument par instrument et demanderaient chacun un téléchargement de plus, pour un résultat nettement moins fiable que les quatre pistes d’ici.",
    },
    {
      q: "La mémoire a manqué en cours de route.",
      a: "Quatre pistes, c’est quatre résultats de toute la durée, plus l’original, plus les spectrogrammes de travail. Sur un morceau long, cela monte vite, et le modèle de basse est le plus gourmand des quatre car sa transformée est la plus grande. Demandez moins de pistes à la fois (elles sont enregistrées une par une, vous pouvez donc faire la batterie maintenant et la basse plus tard sans rien retélécharger), ou coupez d’abord le morceau.",
    },
    {
      q: "Est-ce les mêmes modèles que dans les articles de recherche ?",
      a: "Oui. C’est l’ensemble à quatre pistes de KUIELab issu du Music Demixing Challenge, et chaque piste utilise la taille de transformée avec laquelle elle a été entraînée, différente pour chacune : 6144 pour la voix, 4096 pour la batterie, 16384 pour la basse et 8192 pour « autres ». Ces valeurs ont été vérifiées ici par la mesure plutôt que supposées, car une mauvaise taille de transformée ne provoque pas d’erreur : elle sépare juste moins bien, sans rien dire.",
    },
  ],
  ui: {
    suffix: "piste",
    title: "Pistes",
    hint: "Un modèle d’IA et un passage par piste. Choisissez seulement ce dont vous avez besoin : c’est la différence entre quelques minutes et un quart d’heure.",
    vocals: "Voix",
    drums: "Batterie",
    bass: "Basse",
    other: "Autres",
    vocalsLower: "voix",
    drumsLower: "batterie",
    bassLower: "basse",
    otherLower: "autres",
    aiWhat:
      "Chaque piste cochée est un téléchargement séparé de 28 MB, enregistré ensuite pour n’avoir lieu qu’une fois. Ce sont des modèles d’IA qui ont appris à reconnaître une voix, une batterie ou une basse seules, et ils tournent sur votre appareil, pas sur un serveur.",
    aiSpeed: "Comptez à peu près la durée de la chanson pour chaque piste choisie.",
    runLabel: "Séparer les pistes",
    runBusy: "Séparation en cours",
    runHint: "Rien n’est téléchargé avant que vous ayez écouté le résultat.",
    runDone: "Séparation terminée. Écoutez les pistes ci-dessous, puis téléchargez celles que vous voulez.",
    settingUp: "Préparation du studio audio IA",
    starting: "Démarrage du moteur",
    splitting: "Séparation en cours",
    pickOne: "Choisissez au moins une piste.",
    pickOneFirst: "Choisissez d’abord au moins une piste.",
    costPaidOne: "{n} piste : {size} à télécharger, puis environ {duration} de traitement.",
    costPaidOther: "{n} pistes : {size} à télécharger, puis environ {duration} de traitement.",
    costFreeOne: "{n} piste : rien à télécharger, environ {duration} de traitement.",
    costFreeOther: "{n} pistes : rien à télécharger, environ {duration} de traitement.",
    stemProgress: "{stem}, {i} sur {n}",
    separatingStem: "Séparation : {label}",
    downloadingStem: "Téléchargement du modèle « {stem} »",
    loadingStem: "Chargement du modèle « {stem} »",
    writingStem: "Écriture : {stem}",
    failedOneError:
      "La piste « {stem} » n’a pas pu être séparée. En général, le navigateur a manqué de mémoire. Essayez un passage plus court, ou fermez d’autres onglets.",
    failedAllError:
      "Aucune piste n’a pu être séparée. En général, le navigateur a manqué de mémoire sur un morceau long. Coupez-le d’abord, ou demandez moins de pistes.",
    joiner: " et ",
    failedOneNote:
      "Échec de la séparation pour {stems} : cette piste manque ci-dessous. Les autres sont arrivées. Relancer cette piste seule, ou sur un passage plus court, fonctionne en général.",
    failedOtherNote:
      "Échec de la séparation pour {stems} : ces pistes manquent ci-dessous. Les autres sont arrivées. Relancer ces pistes seules, ou sur un passage plus court, fonctionne en général.",
  },
  prose: `<h2>Ce qu’est une piste séparée, et ce que ces pistes ne sont pas</h2>
<p>Cet outil sert à séparer les pistes d’une chanson : voix, batterie, basse et autres instruments. Si vous voulez seulement retirer le chant pour garder l’accompagnement, l’outil pour <a href="/vocal-remover">supprimer la voix d’une chanson</a> donne un meilleur résultat. Pour garder la voix seule, utilisez l’outil pour <a href="/acapella-extractor">extraire la voix</a>.</p>
<p>En studio, les pistes séparées (les « stems ») sont les vraies : les enregistrements distincts, exportés de la session avant que quiconque les mixe. Elles sont parfaites parce qu’elles n’ont jamais été mélangées.</p>
<p>Ce que produit cet outil est une estimation de ces enregistrements, reconstruite à partir du mix final par un modèle d’IA qui a appris à quoi ressemblent une batterie, une basse et une voix. C’est vraiment utile, mais ce n’est pas le même objet. Pour un remix officiel, demandez les vraies pistes. Pour apprendre une ligne de basse, faire un mashup, jouer par-dessus un morceau ou comprendre ce qu’a fait un producteur, une estimation suffit largement.</p>
<h2>Pourquoi les limites de fréquence comptent plus ici qu’ailleurs</h2>
<p>Chaque modèle lit un nombre fixe de bandes de fréquences, et comme la taille de transformée diffère selon la piste, le plafond diffère aussi. La basse est analysée avec une fenêtre très longue, ce qui donne une excellente résolution dans le grave (exactement ce qu’il faut pour distinguer une note de basse d’une grosse caisse), au prix de ne couvrir que le quart inférieur du spectre. Rien au-dessus de 5,5 kHz environ n’apparaît dans la piste de basse, ce qui ne pose pas de problème : rien de ce que vous attendez d’une basse ne se trouve là-haut.</p>
<p>Cela se remarque quand on additionne les pistes et que les aigus manquent. Ce n’est pas un bug à contourner : c’est la nature de ces modèles. Si vous avez besoin du complément exact d’une piste, soustrayez cette piste de l’original vous-même plutôt que d’additionner les trois autres.</p>
<h2>Obtenir un meilleur résultat</h2>
<p>Partez de la meilleure source que vous avez. Un MP3 à 320 kbps ou un fichier sans perte donne aux modèles des détails qu’un fichier à 128 kbps a déjà jetés, et une partie de ces détails est ce qui distingue un charleston d’une sifflante.</p>
<p>Séparez un passage plutôt que le morceau entier quand c’est possible. Ce n’est pas seulement plus rapide : le résultat est identique, car les modèles travaillent par petits blocs et n’ont aucune mémoire du reste de la chanson. Vous ne perdez donc rien à <a href="/audio-trimmer">couper l’audio</a> d’abord.</p>
<p>Attendez-vous à ce que la batterie soit la piste la plus convaincante, et jugez l’outil sur la piste dont vous avez vraiment besoin plutôt que sur la plus faible. Que la piste « autres » soit moyenne ne dit presque rien de la qualité de la batterie.</p>
<p>Pour connaître ensuite le tempo du morceau, utilisez le <a href="/bpm-detector">détecteur de BPM</a>.</p>`,
} satisfies ToolLocale<Ui>;
