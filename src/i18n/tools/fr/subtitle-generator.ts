import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/subtitle-generator.strings';

export default {
  slug: "generateur-sous-titres",
  name: "Générateur de sous-titres",
  title: "Générateur de sous-titres en ligne : fichier SRT ou VTT",
  description:
    "Générez des sous-titres automatiques SRT ou VTT à partir d’un audio ou d’une vidéo. Whisper tourne dans votre navigateur, rien n’est envoyé. Gratuit.",
  tagline: "Des sous-titres minutés, écrits en écoutant le fichier.",
  short: "Créez un fichier de sous-titres SRT ou VTT à partir de la parole.",
  keywords: [
    "générateur sous-titres",
    "generateur sous titres",
    "sous-titres automatiques",
    "sous titres automatique",
    "générer un fichier srt",
    "générer des sous-titres vidéo gratuit",
    "srt",
    "vtt",
  ],
  steps: [
    "Déposez le fichier audio ou vidéo. La vidéo fonctionne directement : l’audio en est extrait, et la vidéo n’est jamais envoyée ni modifiée.",
    "Vérifiez la langue parlée dans la liste (français par défaut), puis cliquez sur « Générer les sous-titres ». Whisper écoute par fenêtres qui se chevauchent et note quand chaque phrase commence et finit : c’est ce qui transforme une transcription en sous-titres.",
    "Vérifiez les sous-titres dans la liste. Le minutage est le point faible des sous-titres automatiques : cherchez ceux qui se chevauchent et ceux qui passent trop vite pour être lus.",
    "Téléchargez en SRT pour presque tout, ou en VTT pour le web. Les deux contiennent les mêmes sous-titres : seuls la ponctuation et l’en-tête changent.",
  ],
  faq: [
    {
      q: "SRT ou VTT ?",
      a: "SRT en cas de doute. C’est le format le plus ancien et le plus largement reconnu : YouTube, Premiere, Resolve, VLC et tous les réseaux sociaux l’acceptent. VTT est le format attendu par la vidéo HTML : utilisez-le si les sous-titres vont dans un élément track d’une page web. Le contenu est identique dans les deux cas : VTT ajoute un en-tête WEBVTT et sépare les fractions de seconde par un point là où SRT met une virgule.",
    },
    {
      q: "Le minutage est-il précis ?",
      a: "Assez pour lire en suivant, mais pas à l’image près. Whisper produit les horodatages en émettant des marqueurs de temps au fil du texte, avec une résolution d’environ vingt millisecondes, et il est plus sûr de lui sur le début de la parole que sur sa fin. En pratique, les sous-titres arrivent un peu tôt et durent un peu trop, ce qui est le sens le moins gênant : un sous-titre qui apparaît un instant en avance passe presque inaperçu, alors qu’un sous-titre en retard se remarque tout de suite.",
    },
    {
      q: "Les sous-titres sont trop longs à lire.",
      a: "Whisper coupe aux pauses naturelles de la parole, pas à une longueur confortable pour la lecture : une longue phrase sans pause devient un long sous-titre. L’usage en télévision est d’environ deux lignes de quarante caractères, affichées au moins un peu plus d’une seconde. Si vous sous-titrez sérieusement, découper à la main les sous-titres trop longs est l’étape qui sépare des sous-titres lisibles d’une transcription avec des horodatages.",
    },
    {
      q: "Puis-je l’utiliser sur une vidéo sans la réencoder ?",
      a: "Oui, et c’est conseillé. Un fichier de sous-titres se place à côté de la vidéo, pas à l’intérieur : la vidéo n’est pas touchée. La plupart des lecteurs chargent automatiquement un fichier .srt qui porte le même nom que la vidéo et se trouve dans le même dossier. Incruster les sous-titres dans l’image est une autre étape, irréversible, et il vaut mieux être sûr du texte avant.",
    },
    {
      q: "Un sous-titre est apparu pendant un passage silencieux.",
      a: "C’est une hallucination, et le silence est l’endroit où elle se produit. Le modèle a été entraîné sur de la parole et produit parfois la phrase la plus probable qu’une personne aurait pu dire quand on lui donne un passage sans parole. Dans des sous-titres, cela se voit plus que dans une transcription, car le texte s’affiche sur un plan silencieux. Supprimer les silences avant aide, mais décale tous les horodatages : pour des sous-titres, il vaut en général mieux générer d’abord, puis effacer les sous-titres en trop.",
    },
    {
      q: "L’outil indique-t-il qui parle ?",
      a: "Non. Identifier les personnes qui parlent est une autre tâche, appelée diarisation, qui demande un autre modèle. Pour une interview à deux voix, vous ajouterez vous-même les tirets ou les noms, ce qui va vite dans n’importe quel éditeur de texte puisque les sous-titres sont déjà coupés aux pauses, là où les intervenants changent en général.",
    },
    {
      q: "Quelles langues ?",
      a: "Sur cette page, l’outil utilise le petit modèle Whisper multilingue (tiny) et transcrit le français par défaut. La liste « Langue parlée » permet de choisir l’anglais, l’espagnol, le portugais ou l’allemand, ou de laisser le modèle détecter la langue. Ce petit modèle est plus faible que les grands modèles sur les accents marqués, le bruit de fond et les noms propres : relisez les sous-titres avant de les publier.",
    },
  ],
  ui: {
    suffix: "sous-titres",
    action: "Générer les sous-titres",
    title: "Sous-titres",
    hint: "Le fichier ne quitte jamais le navigateur, vidéo comprise.",
    runLabel: "Générer les sous-titres",
    runBusy: "Calcul du minutage",
    runHint: "Fonctionne sur votre appareil. Rien n’est téléchargé avant que vous choisissiez .srt ou .vtt.",
    runDone: "Terminé. Les sous-titres sont ci-dessous. Vérifiez le minutage, puis téléchargez le .srt ou le .vtt.",
    aiWhat:
      "C’est un modèle d’IA qui écoute la parole et écrit ce qu’il entend. Il tourne sur votre appareil, pas sur un serveur. C’est le même que celui de l’outil pour transcrire un audio en texte.",
    aiSpeed: "La création des sous-titres est rapide : un fichier de dix minutes prend quelques minutes.",
    downloadSrt: "Télécharger le .srt",
    settingUp: "Préparation du studio audio IA",
    starting: "Démarrage du moteur",
    listening: "Écoute en cours",
    listeningTimings: "Calcul du minutage",
    noSpeech:
      "Aucune parole avec un minutage utilisable n’a été trouvée. Si le fichier contient de la musique ou du bruit plutôt que quelqu’un qui parle, il n’y a rien à sous-titrer.",
    tooQuick: "Environ {cps} caractères par seconde, trop rapide à lire",
    metaTightOne: "{n} sous-titre, {tight} trop rapide pour une lecture confortable",
    metaTightOther: "{n} sous-titres, {tight} trop rapides pour une lecture confortable",
    metaReadableOne: "{n} sous-titre, lisible",
    metaReadableOther: "{n} sous-titres, tous lisibles",
    language: "Langue parlée",
    detectLanguage: "Détecter automatiquement",
  },
  prose: `<h2>D’où viennent les horodatages</h2>
<p>Ce générateur de sous-titres crée un fichier SRT ou VTT minuté à partir de la parole d’un audio ou d’une vidéo. Si vous voulez seulement le texte, sans horodatage, utilisez l’outil pour <a href="/audio-transcriber">transcrire un audio en texte</a>.</p>
<p>Whisper a été entraîné à écrire non seulement des mots, mais aussi des marqueurs de temps, dans le même flux. Quand il transcrit, il prédit régulièrement « et nous en sommes à peu près ici » en même temps que le texte. C’est pour cela qu’un seul modèle produit à la fois les mots et les sous-titres, sans second passage d’alignement.</p>
<p>Ce fonctionnement a une conséquence à connaître. Comme les horodatages sont des prédictions et non des mesures, ils dépendent de ce que le modèle attend de la parole, pas seulement de ce qu’il a entendu. Les sous-titres dérivent donc un peu sur un contenu inhabituel (parole très rapide, accent marqué, voix qui se chevauchent), comme les mots. Quand la transcription est juste, les horodatages le sont presque toujours aussi, et quand les mots se trompent, les horodatages suivent.</p>
<p>Sur les pages en français, c’est la version multilingue du petit modèle Whisper qui tourne. Elle comprend le français, l’anglais, l’espagnol, le portugais et l’allemand, mais elle reste plus faible que les grands modèles sur les accents, le bruit de fond et les noms propres.</p>
<h2>Des sous-titres lisibles, pas seulement exacts</h2>
<p>La vitesse de lecture est la contrainte à laquelle personne ne pense avant de voir ses propres sous-titres à l’écran. Un sous-titre doit rester affiché assez longtemps pour être lu à environ quinze à vingt caractères par seconde : une ligne de quarante caractères demande au moins deux secondes. Les sous-titres automatiques suivent la parole, donc une phrase dite vite reçoit un sous-titre exact sur le fond et impossible à lire en pratique.</p>
<p>La longueur de ligne est l’autre contrainte. Deux lignes d’environ quarante caractères, c’est l’usage en télévision, parce que l’œil saisit une ligne courte d’un seul coup. Une longue ligne unique oblige à un balayage horizontal qui détourne de l’image.</p>
<p>Aucun modèle ne peut régler cela à votre place, car ce sont deux compromis avec la fidélité : rendre des sous-titres lisibles veut dire condenser ce qui a été dit. C’est une décision éditoriale, et c’est pour cela que le sous-titrage professionnel est un métier et non une simple conversion.</p>
<h2>Soigner le texte d’abord</h2>
<p>Un audio propre donne de meilleurs sous-titres, et les gains les plus simples sont les mêmes que pour la transcription : l’outil pour <a href="/noise-remover">supprimer le bruit de fond</a> si l’enregistrement souffle ou résonne, et l’outil pour <a href="/volume-booster">augmenter le volume</a> si la parole est proche du bruit de fond. Si une musique passe sous les dialogues, l’outil pour <a href="/vocal-remover">séparer la voix et la musique</a> est étonnamment efficace, puisque c’est exactement son travail.</p>
<p>Pour une vidéo très lourde, vous pouvez aussi <a href="/video-to-audio">extraire l’audio de la vidéo</a> d’abord. La transcription en texte suivi, avec des paragraphes, reste le meilleur point de départ pour un article ou des notes.</p>`,
} satisfies ToolLocale<Ui>;
