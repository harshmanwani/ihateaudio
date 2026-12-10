import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/acapella-extractor.strings';

export default {
  slug: "extraire-voix",
  name: "Extraire la voix d’une chanson (a cappella)",
  title: "Extraire la voix d’une chanson en ligne (a cappella)",
  description:
    "Isolez la voix d’une chanson pour obtenir une version a cappella. Un modèle d’IA tourne dans votre navigateur, rien n’est envoyé. Gratuit, sans inscription.",
  tagline: "La voix seule, sans le groupe.",
  short: "Obtenez la voix seule d’une chanson, sans la musique.",
  keywords: [
    "extraire la voix d'une chanson",
    "extraire voix musique",
    "isoler la voix d'une chanson",
    "isoler voix musique",
    "acapella extractor",
    "a cappella",
    "acapella",
    "voix seule",
  ],
  steps: [
    "Déposez la chanson. Si vous avez déjà utilisé l’outil pour supprimer la voix sur cet appareil, il n’y a rien à télécharger : les deux outils partagent le même modèle d’IA, déjà enregistré.",
    "Cliquez sur « Extraire la voix ». Le modèle lit tout le morceau par blocs, en déterminant quelle part de chaque instant est de la voix, et le compteur indique où il en est.",
    "Écoutez avant de télécharger. La voix a son propre lecteur : une voix isolée est le résultat le plus difficile à réussir, alors cherchez les restes de cymbales et les traînes de réverbération au lieu de supposer que tout est propre.",
    "Téléchargez en WAV si la voix part dans un logiciel de production. C’est le format qui n’ajoute pas une seconde couche d’artefacts à ceux de la séparation.",
  ],
  faq: [
    {
      q: "La voix est-elle aussi propre que l’instrumentale ?",
      a: "En général un peu moins, et il est utile de savoir pourquoi. Le modèle prédit directement l’instrumentale : la voix est donc ce qui reste quand on soustrait l’instrumentale de l’original. Chaque petite erreur sur l’instrumentale se retrouve dans la voix. En pratique, le résultat convient très bien pour une piste de référence, un remix, une transcription ou un guide pour répéter, mais pas pour masteriser une sortie officielle.",
    },
    {
      q: "Pourquoi aucun téléchargement ici alors que l’outil pour supprimer la voix en demandait un ?",
      a: "C’est le même modèle de 64 Mo, enregistré une seule fois. La séparation produit les deux moitiés en un seul passage : le premier des deux outils que vous utilisez paie le téléchargement, et l’autre est gratuit ensuite. Le modèle est aussi enregistré sous un seul nom, donc effacer les données du site le supprime une seule fois, pas deux.",
    },
    {
      q: "Il y a des cymbales partout dans la voix.",
      a: "Les cymbales sont le cas difficile classique. Une crash est un bruit large bande qui occupe exactement les fréquences d’un « s » sifflant, et dans le spectrogramme les deux se ressemblent vraiment. Les modèles entraînés sur de la vraie musique apprennent à garder les consonnes intelligibles, et préfèrent donc laisser passer un peu de cymbale plutôt que de faire zozoter la voix. Si les cymbales vous gênent plus que les sifflantes, une légère atténuation des aigus en plateau vers 8 kHz sur le résultat coûte très peu à la voix.",
    },
    {
      q: "Puis-je obtenir chaque voix de chœur séparément ?",
      a: "Non, et aucun outil ne le peut. Le modèle sépare la voix de ce qui n’est pas de la voix. Il n’a aucune notion de quelle voix il s’agit. Deux chanteurs, ou une voix principale doublée par sa propre harmonie, forment pour lui un seul objet. Vous obtenez toutes les voix du morceau mélangées ensemble.",
    },
    {
      q: "La voix sonne maigre ou aqueuse.",
      a: "C’est un artefact de séparation, et il a une cause précise. Le modèle décide quelle part de chaque fréquence, à chaque instant, appartient à la voix, et quand il hésite, il coupe la poire en deux. Ces décisions partielles, dispersées sur tout le spectre et changeant toutes les quelques millisecondes, sont ce que l’oreille entend comme un son aqueux, phasé. Les mix denses en produisent davantage. Un fichier source de meilleure qualité en réduit la quantité, car le modèle a plus de détails pour travailler.",
    },
    {
      q: "Cela fonctionne-t-il sur la parole plutôt que sur le chant ?",
      a: "Moins bien qu’on ne l’espère. Le modèle a été entraîné sur de la musique : il a appris à quoi ressemble une voix chantée sur des instruments. Un podcast avec une musique de fond est bien séparé, mais un outil de débruitage fait mieux ce travail. Essayez l’outil pour supprimer le bruit de fond d’un audio, conçu pour sortir une voix d’une pièce bruyante plutôt que d’un arrangement.",
    },
  ],
  ui: {
    suffix: "voix",
    action: "Télécharger la voix",
    title: "Extraction",
    hint: "Même modèle que l’outil pour supprimer la voix, qui garde l’autre moitié. Si vous l’avez déjà utilisé, rien à télécharger.",
    aiWhat:
      "C’est un modèle d’IA qui a appris à distinguer une voix chantée des instruments qui l’accompagnent. Il tourne sur votre appareil, pas sur un serveur. C’est le même que celui de l’outil pour supprimer la voix.",
    aiSpeed:
      "L’extraction dure à peu près le temps de la chanson : comptez environ quatre minutes pour un morceau de quatre minutes.",
    runLabel: "Extraire la voix",
    runBusy: "Extraction en cours",
    runHint: "Rien n’est téléchargé avant que vous ayez écouté le résultat.",
    runDone: "Extraction terminée. La voix a son propre lecteur ci-dessous. Écoutez, puis téléchargez.",
    settingUp: "Préparation du studio audio IA",
    starting: "Démarrage du moteur",
    extracting: "Extraction en cours",
    extractingVocal: "Extraction de la voix",
    downloadingModel: "Téléchargement du modèle d’IA (une seule fois)",
    writing: "Écriture de l’audio",
    longTrack:
      "Ce fichier dure {duration} : l’extraction va prendre du temps et demander beaucoup de mémoire. Il vaut en général mieux couper d’abord la partie dont vous avez besoin.",
    stemVocal: "Voix",
  },
  prose: `<h2>Pourquoi une voix isolée est plus difficile qu’une instrumentale</h2>
<p>Cet outil sert à extraire la voix d’une chanson pour la garder seule, a cappella. Pour faire l’inverse, c’est-à-dire garder la musique sans le chant, utilisez l’outil pour <a href="/vocal-remover">supprimer la voix d’une chanson</a>. Les deux partagent le même modèle.</p>
<p>Les deux moitiés viennent de la même décision, on pourrait donc croire qu’elles sont aussi bonnes l’une que l’autre. Ce n’est pas le cas, et cette différence mérite d’être comprise, car elle dit à quoi vous attendre.</p>
<p>Une instrumentale relève surtout de la soustraction. Il y a beaucoup de musique et relativement peu de voix : retirer la voix laisse un résultat dont les erreurs sont cachées sous tout ce qui joue encore. Un fragment de voix oublié se trouve au milieu d’un arrangement complet, où vous ne le remarquerez peut-être pas.</p>
<p>Une voix isolée n’a nulle part où se cacher. Une fois l’arrangement retiré, chaque erreur est exposée sur un fond presque silencieux : un reste de caisse claire s’entend tout de suite, et un instant où le modèle a trop retiré devient un trou audible. La même séparation, jugée sur la moitié la plus calme, sonne moins bien simplement parce que plus rien ne masque les défauts.</p>
<h2>Que faire du résultat</h2>
<p>Pour apprendre une partie de chant, c’est presque idéal. Entendre exactement ce que fait un chanteur avec le placement et le phrasé, sans rien d’autre autour, vaut mieux que n’importe quelle partition, et les artefacts n’ont alors aucune importance.</p>
<p>Pour un remix, prenez le résultat comme un point de départ qui aura besoin d’aide. Une voix isolée gagne en général à passer par un filtre passe-haut vers 80 Hz, pour retirer la boue dans les graves laissée par la séparation, et à recevoir une nouvelle réverbération, car la pièce d’origine est étalée et en partie manquante. Ajouter un espace choisi à une voix assez sèche sonne bien mieux que d’essayer de sauver une réverbération à moitié retirée.</p>
<p>Pour une transcription, passez ensuite la voix dans l’outil pour <a href="/audio-transcriber">transcrire un audio en texte</a>. La reconnaissance vocale est nettement plus précise sur une voix sans le groupe, car le modèle de transcription n’est plus en concurrence avec des instruments qui occupent les mêmes fréquences que la voix.</p>
<h2>Une voix ou plusieurs</h2>
<p>Le modèle ne fait pas la différence entre la voix principale, les chœurs et les doublages : tout ce qui chante sort ensemble. Si vous avez besoin de la batterie, de la basse ou des autres instruments à part, l’outil pour <a href="/stem-splitter">séparer les pistes d’une chanson</a> en produit jusqu’à quatre. Pour une interview ou un podcast, l’outil pour <a href="/noise-remover">supprimer le bruit de fond</a> est plus adapté que celui-ci.</p>`,
} satisfies ToolLocale<Ui>;
