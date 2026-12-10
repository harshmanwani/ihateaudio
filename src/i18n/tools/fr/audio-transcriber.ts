import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-transcriber.strings';

export default {
  slug: "transcrire-audio",
  name: "Transcrire un audio en texte",
  title: "Transcrire un audio en texte en ligne, sans envoi",
  description:
    "Transformez la parole d’un fichier audio en texte à copier ou télécharger. Whisper tourne dans votre navigateur, rien n’est envoyé. Gratuit, sans limite.",
  tagline: "La parole entre, le texte sort, rien n’est envoyé.",
  short: "Transformez l’enregistrement d’une personne qui parle en texte.",
  keywords: [
    "transcrire audio en texte",
    "convertir audio en texte",
    "transcription audio gratuite",
    "transcription audio en texte français",
    "audio en texte",
    "transcrire un audio whatsapp",
    "speech to text",
    "whisper",
  ],
  steps: [
    "Déposez l’enregistrement. La première fois, l’outil télécharge le modèle d’IA, environ 41 Mo, une seule fois. Ensuite, il fonctionne sans aucune connexion internet.",
    "Vérifiez la langue parlée dans la liste (français par défaut), puis cliquez sur « Transcrire ». Le modèle écoute par fenêtres de trente secondes qui se chevauchent un peu, pour que les mots ne soient pas coupés en deux aux jonctions.",
    "Relisez le texte et corrigez ce qui doit l’être. Les noms propres, le jargon et les sigles sont les points faibles de toute reconnaissance vocale, et il est plus rapide de corriger quatre mots que d’en retaper quatre cents.",
    "Copiez le texte dans le presse-papiers ou téléchargez-le en fichier texte. Si vous voulez les horodatages plutôt que du texte suivi, le générateur de sous-titres produit la même transcription au format SRT.",
  ],
  faq: [
    {
      q: "La transcription est-elle précise ?",
      a: "Sur une parole claire dans une pièce calme, elle approche celle d’une personne attentive pour les mots courants. Sur un enregistrement de téléphone dans un café, elle est nettement moins bonne. L’outil utilise le petit modèle Whisper multilingue (tiny), choisi parce qu’avec 41 Mo il tient dans un téléchargement unique au lieu de décourager tout le monde. Il est plus faible que les grands modèles sur les accents, le bruit de fond, les voix qui se chevauchent et les noms propres. Ces grands modèles pèsent plusieurs centaines de mégaoctets, ce qui en fait un autre produit.",
    },
    {
      q: "Mon enregistrement est-il envoyé sur un serveur ?",
      a: "Non. La seule requête réseau est le modèle qui descend vers vous, servi depuis ce domaine et non par Hugging Face ou un autre tiers. Rien de l’audio, de son contenu, ni même le fait que vous avez ouvert cette page, n’arrive chez qui que ce soit. C’est la raison d’utiliser cet outil pour un rendez-vous médical, un appel juridique, une interview sous embargo ou tout ce que vous ne colleriez pas dans un site web.",
    },
    {
      q: "Quelles langues l’outil comprend-il ?",
      a: "Sur cette page, le modèle transcrit le français par défaut. La liste « Langue parlée » permet de choisir l’anglais, l’espagnol, le portugais ou l’allemand, ou de laisser le modèle détecter la langue. Indiquer la bonne langue donne en général un meilleur résultat que la détection automatique, surtout sur un extrait court. Gardez en tête que ce petit modèle fait plus d’erreurs que les grands sur les accents marqués, le bruit de fond et les noms.",
    },
    {
      q: "Le modèle a inventé une phrase que personne n’a dite.",
      a: "C’est un comportement connu, un peu troublant, appelé hallucination, et il se produit surtout dans les silences. Whisper a été entraîné sur de la parole : quand on lui donne un passage sans parole (une longue pause, un ronflement de fond, de la musique), il produit parfois la phrase la plus probable qu’une personne aurait pu dire. Passer l’enregistrement dans l’outil pour supprimer les silences avant aide vraiment, car il retire les passages où il n’y a rien à transcrire.",
    },
    {
      q: "Deux personnes parlent et leurs phrases sont mélangées.",
      a: "Whisper transcrit la parole, il n’identifie pas qui parle. Séparer un enregistrement par locuteur est une autre tâche, appelée diarisation, qui demande un autre modèle. Vous obtenez ici un compte rendu fidèle de ce qui a été dit, sans indication de qui l’a dit : pour une interview, vous ajouterez vous-même le nom des intervenants.",
    },
    {
      q: "Quelle durée peut avoir l’enregistrement ?",
      a: "Il n’y a pas de limite fixe, et l’audio est traité par blocs pour que la mémoire reste stable quelle que soit la durée. La vraie contrainte est le temps : la transcription va plusieurs fois plus vite que le temps réel, donc une heure d’audio demande quelques minutes, pas une heure. Les enregistrements longs sont le cas où l’outil se compare le mieux aux services payants, puisqu’il n’y a ni facturation à la minute ni envoi.",
    },
    {
      q: "Puis-je transcrire une vidéo ?",
      a: "Oui, déposez directement le fichier vidéo et l’audio en est extrait. Si le fichier est très lourd, il est plus rapide de passer d’abord par l’outil pour extraire l’audio d’une vidéo, puis de transcrire le résultat, ce qui évite de décoder la vidéo deux fois.",
    },
  ],
  ui: {
    suffix: "transcription",
    action: "Transcrire",
    title: "Transcription",
    hint: "Fonctionne sur votre appareil. Un enregistrement de dix minutes prend quelques minutes.",
    paragraphs: "Créer des paragraphes aux pauses de la personne qui parle",
    paragraphsHint:
      "Désactivé, vous obtenez un seul bloc continu, plus simple à coller dans un document qui le remettra en forme de toute façon.",
    aiWhat:
      "C’est un modèle d’IA qui écoute la parole et écrit ce qu’il entend. Il tourne sur votre appareil, pas sur un serveur. C’est le même que celui du générateur de sous-titres.",
    aiSpeed: "La transcription est rapide : un enregistrement de dix minutes prend quelques minutes.",
    runLabel: "Transcrire",
    runBusy: "Écoute en cours",
    runHint: "Fonctionne sur votre appareil. Rien n’est téléchargé avant que vous copiiez ou enregistriez le texte.",
    runDone: "Terminé. La transcription est ci-dessous. Relisez-la, puis copiez-la ou enregistrez-la.",
    copy: "Copier",
    downloadTxt: "Télécharger le .txt",
    settingUp: "Préparation du studio audio IA",
    starting: "Démarrage du moteur",
    listening: "Écoute en cours",
    listeningRecording: "Écoute de l’enregistrement",
    noSpeech:
      "Aucune parole trouvée dans ce fichier. S’il s’agit de musique ou de bruit plutôt que de quelqu’un qui parle, il n’y a rien à transcrire.",
    meta: "{words} mots, {segments} segments",
    copied: "Transcription copiée dans le presse-papiers.",
    copyFailed: "Le navigateur n’a pas autorisé l’écriture dans le presse-papiers. Sélectionnez le texte et copiez-le.",
    language: "Langue parlée",
    detectLanguage: "Détecter automatiquement",
  },
  prose: `<h2>Ce que fait vraiment le modèle</h2>
<p>Cet outil sert à transcrire un audio en texte : vous déposez un enregistrement de parole, vous obtenez du texte à relire et à copier. Pour changer le format d’un fichier audio sans toucher à son contenu, c’est le <a href="/audio-converter">convertisseur audio</a> qu’il vous faut.</p>
<p>Whisper ne reconnaît pas les mots comme les anciens systèmes, en comparant des sons à un dictionnaire de prononciations. Il a été entraîné sur une très grande quantité d’audio accompagné de sa transcription, et ce qu’il a appris ressemble plutôt à de la traduction : pour ce passage sonore, quel texte l’accompagne le plus probablement. C’est pour cela qu’il met la ponctuation, les majuscules et écrit les nombres sans qu’on le lui demande : tout cela figurait dans les transcriptions dont il a appris.</p>
<p>Cela explique aussi sa force et son défaut typiques. Comme il prédit un texte probable au lieu de décoder des sons un par un, il s’en sort plutôt bien avec les marmonnements et un peu de bruit, en complétant à partir du contexte comme le ferait un auditeur. Et comme il prédit un texte probable, il prédit quelque chose même quand il n’y a rien à entendre. L’entrée dangereuse, c’est le silence, pas le bruit.</p>
<p>Sur les pages en français, l’outil utilise la version multilingue du petit modèle Whisper, qui comprend le français, l’anglais, l’espagnol, le portugais et l’allemand. Elle est plus faible que les grands modèles sur les accents prononcés, le bruit de fond et les noms propres : comptez sur une relecture.</p>
<h2>Obtenir une meilleure transcription</h2>
<p>Nettoyez l’audio avant de transcrire, pas après. Tout ce qui rend la parole plus facile à suivre pour une personne la rend plus facile pour le modèle : l’outil pour <a href="/noise-remover">supprimer le bruit de fond</a> pour un enregistrement qui souffle ou résonne, l’outil pour <a href="/silence-remover">supprimer les silences</a> pour retirer les passages où personne ne parle, et l’outil pour <a href="/volume-booster">augmenter le volume</a> si l’enregistrement est si faible que la parole frôle le bruit de fond.</p>
<p>Si une musique accompagne la parole, <a href="/vocal-remover">séparer la voix et la musique</a> d’abord peut sembler étrange, mais fonctionne étonnamment bien, car cet outil est fait pour isoler une voix d’un arrangement.</p>
<p>Inutile de convertir l’audio vers un débit binaire ou une fréquence d’échantillonnage plus élevés. Le modèle travaille en mono à 16 kHz et l’audio est ramené à cette valeur dans tous les cas : tout ce qui dépasse est jeté avant qu’il ne le voie. Un fichier parfait à 96 kHz et un MP3 correct donnent la même transcription.</p>
<h2>Ce qu’il faut vérifier avant de s’y fier</h2>
<p>Les noms propres d’abord. Les noms de personnes, de lieux, d’entreprises et de produits concentrent les erreurs, car le modèle choisit l’orthographe la plus probable d’un son, et un nom rare n’est par définition pas probable.</p>
<p>Les nombres ensuite, surtout quand ils comptent. « Seize » et « treize », « cent » et « sans » se ressemblent à l’oreille : un chiffre dans une transcription mérite d’être vérifié dans l’audio si quelque chose en dépend.</p>
<p>Enfin, relisez tout passage étonnamment fluide pour sa place dans l’enregistrement. Une phrase nette et bien construite là où vous vous souvenez d’une longue pause est la signature d’un modèle qui comble un vide au lieu de le signaler.</p>`,
} satisfies ToolLocale<Ui>;
