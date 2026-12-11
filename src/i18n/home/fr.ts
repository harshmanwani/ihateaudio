/**
 * Home page copy in French (vous). Mirrors src/i18n/home/en.ts.
 */
import type { HomeCopy } from './en';

export default {
  title: 'ihateaudio : outils audio en ligne, dans votre navigateur',
  description:
    '49 outils audio en ligne qui tournent dans votre navigateur : couper, convertir, fusionner, augmenter le volume. Rien n’est envoyé, sans inscription.',
  crosspromo: 'Besoin de monter une vidéo ? Essayez {site}',
  h1: 'Éditer de l’audio est pénible. Nous le rendons plus simple.',
  lede: '{n} outils qui tournent ici, dans votre navigateur. Déposez un fichier, récupérez-le corrigé. Aucun envoi, aucune inscription, tout est gratuit.',
  claude: 'Vous utilisez Claude ? Ajoutez ces outils comme connecteur',
  searchPlaceholder: 'Rechercher parmi {n} outils…',
  searchLabel: 'Rechercher un outil',
  filterLabel: 'Filtrer les outils par catégorie',
  all: 'Tous',
  searchEmpty: 'Aucun résultat. Essayez « couper », « mp4 en mp3 », « plus fort » ou « sonnerie ».',
  toolCount: '{n} outils',
  itemListName: 'Outils audio gratuits dans le navigateur',
  trust: {
    heading: 'Votre audio ne quitte jamais votre appareil.',
    lede: 'Chaque outil ici fonctionne dans votre navigateur, sur votre propre appareil. Vous n’avez pas à nous croire sur parole. La vérification prend une trentaine de secondes, et nous préférons que vous la fassiez.',
    steps: [
      {
        title: 'Déposez votre fichier',
        body: 'Il est lu directement depuis votre appareil. Rien à transférer, pas de file d’attente, pas de limite de taille. Un enregistrement de deux heures s’ouvre à peu près aussi vite que votre appareil peut le lire.',
      },
      {
        title: 'Faites ce que vous avez à faire',
        body: 'Votre navigateur contient depuis des années un vrai moteur audio, le même qui fait tourner les jeux en ligne et les appels vidéo. Nous lui avons simplement donné de bons boutons. C’est votre appareil qui travaille, donc rien n’attend un serveur à l’autre bout du monde.',
      },
      {
        title: 'Récupérez le résultat',
        body: 'Le fichier final est écrit par la même page et arrive dans vos téléchargements. Fermez l’onglet, et toute trace de votre audio disparaît avec lui. Il ne se passe rien d’autre.',
      },
    ],
    facts: [
      {
        title: 'Zéro envoi, vérifiable',
        body: 'Surveillez l’onglet Réseau pendant que vous travaillez. Aucune requête n’emporte votre fichier nulle part.',
      },
      {
        title: 'Marche même avec le wifi d’un avion',
        body: 'Chargez un outil, passez hors ligne, continuez à travailler. Aucun site qui envoie vos fichiers sur un serveur ne peut en faire autant.',
      },
      {
        title: 'Aucun compte',
        body: 'Il n’y a aucun compte ici, donc aucun mot de passe, aucun profil et aucune liste de diffusion qui pourrait se retrouver là où il ne faut pas.',
      },
    ],
    cared: {
      title: 'Fait avec soin',
      body: 'Nous avons passé un nombre d’heures déraisonnable sur des détails comme la précision de la forme d’onde, pour que vous n’ayez jamais à y penser.',
      about: 'Ce qu’il y a derrière',
      and: 'et',
      privacy: 'ce que nous faisons de vos données',
    },
  },
  faqHeading: 'Questions fréquentes',
  faq: [
    {
      q: 'Est-ce vraiment gratuit, ou y a-t-il un piège ?',
      a: 'Vraiment gratuit. Pas d’essai qui expire, pas de formule « pro » qui cache les bonnes fonctions, pas de filigrane sur votre fichier, pas de limite quotidienne, pas de compte. Personne ne vous demandera votre adresse e-mail. Il n’y a tout simplement rien à acheter en plus.',
    },
    {
      q: 'Mon fichier est-il envoyé quelque part ?',
      a: 'Non. Votre navigateur lit le fichier directement sur votre appareil et fait tout le travail sur place. Vous n’avez pas à nous croire là non plus : ouvrez l’onglet Réseau pendant que vous éditez, ou activez le mode avion une fois la page chargée. Tout continue de fonctionner, parce qu’il n’y a jamais eu personne à l’autre bout.',
    },
    {
      q: 'Quelle taille de fichier puis-je utiliser ?',
      a: 'Nous ne fixons aucune limite, puisqu’il n’y a aucun envoi à limiter. La vraie limite, c’est votre appareil : environ 40 minutes d’audio à la fois sur un téléphone, quelques heures sur un ordinateur portable. Si votre fichier est trop gros, l’outil vous le dit dès le départ au lieu de s’arrêter à mi-chemin.',
    },
    {
      q: 'Quels formats sont pris en charge ?',
      a: 'MP3, WAV, M4A, AAC, OGG, Opus, FLAC et WebM s’ouvrent directement. WMA, AIFF et les autres formats moins courants passent par le convertisseur, qui télécharge un décodeur plus complet la première fois que vous en avez besoin. Les fichiers vidéo fonctionnent aussi si vous voulez seulement en extraire le son.',
    },
    {
      q: 'Puis-je l’utiliser sur mon téléphone ?',
      a: 'Oui, et il est pensé pour cela. Chaque commande est à la taille du pouce, la forme d’onde réagit bien au glissement du doigt, et les outils de sonnerie partent du principe que vous êtes sur le téléphone qui recevra la sonnerie. Vous pouvez aussi l’installer sur votre écran d’accueil.',
    },
    {
      q: 'Est-ce que cela fonctionne hors ligne ?',
      a: 'Oui, une fois la page chargée. Dans un avion, sur le wifi d’un hôtel qui marche à peine, peu importe. La seule exception est le convertisseur de formats, qui demande un téléchargement unique la première fois que vous voulez un format inhabituel.',
    },
    {
      q: 'Pourquoi croire que rien n’est envoyé ?',
      a: 'Parce que vous pouvez le vérifier en une trentaine de secondes, sans nous croire sur parole. Ouvrez les outils de développement de votre navigateur, surveillez l’onglet Réseau et éditez un fichier. Rien ne sort. Coupez ensuite le wifi et continuez à éditer. Aucun site qui envoie votre audio sur un serveur ne peut en faire autant.',
    },
  ],
} satisfies HomeCopy;
