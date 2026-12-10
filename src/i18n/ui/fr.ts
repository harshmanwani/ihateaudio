/**
 * Shared French copy (vous). Mirrors src/i18n/ui/en.ts key for key.
 */
import type { SharedStrings } from './en';

export default {
  site: {
    privacyLine: 'Votre fichier reste sur votre appareil. Toujours.',
    skipLink: 'Aller directement à l’outil',
    homeLabel: 'ihateaudio, accueil',
  },
  categories: {
    cut: {
      name: 'Couper et assembler',
      blurb:
        'Raccourcir, diviser, recoller des morceaux, supprimer les blancs. Tout se fait dès que vous le demandez.',
    },
    convert: {
      name: 'Convertir',
      blurb:
        'Mettez votre fichier dans le format qu’exige l’application que vous utilisez. MP3 et WAV sont immédiats ; pour les formats plus rares, un convertisseur se télécharge une fois, puis tout va vite.',
    },
    send: {
      name: 'Envoyer un fichier',
      blurb:
        'Chaque application a une limite de taille, et aucune ne dit quoi faire quand on la dépasse. Ces outils calculent ce qui passe, puis le font passer.',
    },
    volume: {
      name: 'Volume et niveau sonore',
      blurb:
        'Pour les enregistrements trop faibles, trop forts ou irréguliers. Avec les vraies mesures de niveau sonore que Spotify et les hébergeurs de podcasts vérifient.',
    },
    speed: {
      name: 'Vitesse et tonalité',
      blurb:
        'Plus vite, plus lent, plus aigu, plus grave. Les outils qui gardent la tonalité utilisent un vrai étirement temporel, donc personne ne finit avec une voix de dessin animé.',
    },
    effects: {
      name: 'Effets',
      blurb:
        'Réverbération, écho, égaliseur, l’effet 8D qui tourne autour de la tête. Calculés par le moteur audio de votre navigateur, qui s’en sort mieux qu’on ne le croit.',
    },
    utility: {
      name: 'Utilitaires et analyse',
      blurb:
        'Sonneries, enregistrement direct depuis le micro, et analyse de ce que contient vraiment un fichier.',
    },
    ai: {
      name: 'Studio IA',
      blurb:
        'Retirer la voix d’une chanson, séparer les pistes ou transformer la parole en texte. Les modèles se téléchargent une fois puis tournent sur votre machine : c’est pour cela que ces outils sont gratuits et que rien de ce que vous leur donnez n’est envoyé.',
    },
  },
  header: {
    menuLabel: 'Menu de tous les outils',
    allTools: 'Tous les outils',
    loudnessTargets: 'Niveaux cibles',
    formatGuide: 'Guide des formats',
    about: 'À propos',
    menuPrivacy: 'Rien de ce que vous ouvrez ici n’est envoyé',
    install: 'Installer',
    mainNav: 'Principal',
  },
  footer: {
    reference: 'Références',
    loudnessTargets: 'Niveaux sonores cibles par plateforme',
    formatGuide: 'Guide des formats audio',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    support: 'Aide',
    about: 'À propos',
    brokenTitle: 'Quelque chose ne marche pas ?',
    brokenText: 'Dites-le-nous et nous le corrigerons.',
    builtBy: 'Créé par',
    languages: 'Langues',
  },
  toolPage: {
    breadcrumb: 'Fil d’Ariane',
    allTools: 'Tous les outils',
    howToUse: 'Mode d’emploi',
    howToName: 'Comment utiliser l’outil {name}',
    questions: 'Questions',
    worksWellWith: 'Va bien avec',
    moreIn: 'Plus d’outils : {category}',
    reference: 'Références',
    loudnessTargets: 'Niveaux sonores cibles par plateforme',
    formatGuide: 'Quel format choisir ?',
    englishOnly: 'en anglais',
    webBrowser: 'Un navigateur web',
    operatingSystem: 'N’importe quel navigateur',
    features: [
      'Fonctionne entièrement dans le navigateur',
      'Aucun envoi de fichier',
      'Aucun compte nécessaire',
      'Aucune limite de taille de fichier',
    ],
  },
  shell: {
    dropOne: 'Déposez un fichier audio ici',
    dropMany: 'Déposez vos fichiers audio ici',
    dropVideo: 'Déposez un fichier vidéo ou audio ici',
    dropHint: 'ou collez-en un depuis le presse-papiers',
    chooseOne: 'Choisir un fichier',
    chooseMany: 'Choisir des fichiers',
    formatsAudio: 'MP3 · WAV · M4A · AAC · OGG · FLAC et plus',
    formatsVideo: 'MP4 · MOV · MKV · WEBM · MP3 · WAV et plus',
    dismiss: 'Fermer',
    addFiles: 'Ajouter des fichiers',
    addFilesLong: 'Ajouter d’autres fichiers à ceux déjà chargés',
    clear: 'Effacer',
    clearLong: 'Retirer le fichier et recommencer',
    waveform: 'Forme d’onde audio',
    selectionStart: 'Début de la sélection',
    selectionEnd: 'Fin de la sélection',
    cutPoints: 'Points de coupe',
    play: 'Lire',
    pause: 'Pause',
    jumpStart: 'Aller au début',
    jumpEnd: 'Aller à la fin',
    loop: 'Lire en boucle',
    keysPlay: 'lire',
    keysZoom: 'molette pour zoomer',
    keysCut: 'double-clic pour couper',
    zoom: 'Zoom',
    zoomOut: 'Zoom arrière',
    zoomOutTitle: 'Zoom arrière (-)',
    zoomFitTitle: 'Afficher tout le fichier (0)',
    zoomIn: 'Zoom avant',
    zoomInTitle: 'Zoom avant (+)',
    zoomSelection: 'Zoomer sur la sélection',
    zoomSelectionTitle: 'Zoomer sur la sélection (S)',
    format: 'Format',
    quality: 'Qualité',
    download: 'Télécharger',
    chainLabel: 'Enregistré. On continue ?',
    dropOverlay: 'Déposez le fichier n’importe où',
  },
  conversion: {
    have: 'Vous avez',
    get: 'Vous obtiendrez',
    length: 'Durée',
    sampleRate: 'Fréquence d’échantillonnage',
    channels: 'Canaux',
    size: 'Taille',
  },
  send: {
    title: 'Passer sous la limite',
    yourLimit: 'Votre limite réelle',
    waiting: 'En attente d’un fichier.',
    howToSend: 'Comment l’envoyer',
    hearFirst: 'Écouter d’abord',
    hearFirstNote:
      'Encode quinze secondes avec ces réglages exacts, pour vérifier avant de vous lancer.',
  },
  runner: {
    busy: 'Traitement en cours',
    done: 'Terminé. Écoutez ci-dessous, puis téléchargez.',
    stale: 'Les réglages ont changé. Relancez le rendu pour les entendre.',
    cancel: 'Annuler',
    again: 'Relancer',
  },
  ai: {
    needsDownload: 'Cet outil demande un téléchargement de {mb} MB, une seule fois',
    runsOnDevice: 'Cet outil utilise une IA qui tourne sur votre appareil',
    savedOnce:
      'Elle est ensuite enregistrée : cela n’arrive qu’une fois, et l’outil fonctionne dès lors même sans connexion internet.',
    setUp: 'Installer',
    setUpSize: 'Installer ({mb} MB)',
    settingUp: 'Installation du studio audio IA',
    oneTime:
      'Une seule fois. Rien n’est envoyé : c’est le modèle d’IA qui se télécharge sur votre appareil.',
    ready:
      'L’IA est prête sur votre appareil. Elle fonctionne sans connexion internet, et rien de ce que vous ouvrez ici ne quitte votre navigateur.',
  },
  stems: {
    playAll: 'Lire toutes les pistes',
    timeline:
      'Chronologie des pistes. Les touches fléchées parcourent l’audio, les touches Début et Fin vont au début et à la fin.',
    soloHint:
      'Passez une piste en solo pour l’écouter seule. Ce que vous entendez est ce qui sera mixé.',
    downloadFormat: 'Format de téléchargement',
    downloadMix: 'Télécharger le mixage',
  },
  install: {
    title: 'Gardez-le sur votre écran d’accueil',
    text: 'S’ouvre comme une vraie application, et chaque outil fonctionne même sans connexion internet.',
    textIos:
      'Touchez Partager, puis Sur l’écran d’accueil. Chaque outil continue de fonctionner sans connexion internet.',
    install: 'Installer',
    notNow: 'Pas maintenant',
  },
  home: {
    agentFailed: 'Les outils pour agents n’ont pas pu s’enregistrer',
    agentReady: '{n} outils pour agents prêts',
  },
  runtime: {
    readingFile: 'Lecture du fichier',
    readingNamed: 'Lecture de {name}',
    processing: 'Traitement en cours',
    starting: 'Démarrage',
    encoding: 'Encodage',
    encodingPart: 'Encodage {i} sur {n}',
    loadingConverter: 'Chargement du convertisseur (une seule fois, ~10 MB)',
    loadingDecoder: 'Chargement du décodeur {name} (une seule fois, ~10 MB)',
    audioDecoder: 'audio',
    decoding: 'Décodage',
    decodingNamed: 'Décodage de {name}',
    preview: 'Aperçu',
    files: '{n} fichiers',
    mono: 'Mono',
    stereo: 'Stéréo',
    aboutSize: 'environ {size}',
    notInBrowser: '{format} (pas dans ce navigateur)',
    cutPoint: 'Point de coupe {n}',
    removeCutPoint: 'Supprimer le point de coupe {n}',
    play: 'Lire',
    pause: 'Pause',
    runAgain: 'Relancer',
    previewOfBitrate: 'Aperçu à {kbps}k',
  },
  formats: {
    m4rLabel: 'M4R (sonnerie iPhone)',
  },
  errors: {
    codes: {
      'unsupported-format': {
        message: 'Ce navigateur ne sait pas lire ce type de fichier.',
        fix: 'Convertissez-le d’abord en MP3 ou en WAV, ou ouvrez cette page dans Chrome ou Firefox.',
      },
      'decode-failed': {
        message: 'Le fichier n’a pas pu être décodé.',
        fix: 'Il est peut-être endommagé ou téléchargé en partie seulement. Exportez ou téléchargez à nouveau l’original.',
      },
      'drm-protected': {
        message: 'Ce fichier est protégé contre la copie.',
        fix: 'Les morceaux achetés sur iTunes et Apple Music sont chiffrés, et aucun outil de navigateur ne peut les modifier.',
      },
      'empty-file': {
        message: 'Ce fichier est vide.',
        fix: 'Vérifiez que le fichier a été transféré en entier, puis déposez-le à nouveau.',
      },
      'too-large': {
        message: 'Ce fichier est trop volumineux pour cet appareil.',
        fix: 'Un téléphone manque de mémoire plus vite qu’un ordinateur portable. Essayez un fichier plus court, ou le même fichier sur un ordinateur.',
      },
      'too-long': {
        message: 'Cet enregistrement est trop long pour tenir en mémoire.',
        fix: 'Divisez-le d’abord en parties plus courtes, puis traitez chaque partie.',
      },
      'out-of-memory': {
        message: 'Le navigateur manque de mémoire.',
        fix: 'Fermez les autres onglets et réessayez, ou utilisez un fichier plus court.',
      },
      'no-audio-track': {
        message: 'Ce fichier ne contient aucun son.',
        fix: 'Si c’est une vidéo, vérifiez qu’elle a bien une piste sonore.',
      },
      'encode-failed': {
        message: 'Un problème est survenu pendant l’écriture du fichier de sortie.',
        fix: 'Essayez un autre format de sortie : le WAV est le plus fiable.',
      },
      'ffmpeg-load-failed': {
        message: 'Le convertisseur n’a pas pu se charger.',
        fix: 'Vérifiez votre connexion et rechargez la page. Rien n’est envoyé : seul le code du convertisseur est téléchargé.',
      },
      'ffmpeg-unsupported': {
        message: 'Ce navigateur ne peut pas faire tourner le convertisseur nécessaire pour ce format.',
        fix: 'MP3 et WAV fonctionnent ici sans lui. Pour les autres formats, utilisez une version récente de Chrome, Firefox, Edge ou Safari.',
      },
      'model-load-failed': {
        message: 'Le modèle d’IA n’a pas pu se charger.',
        fix: 'Vérifiez votre connexion et rechargez la page. Rien n’est envoyé : seul le modèle est téléchargé.',
      },
      cancelled: {
        message: 'Annulé.',
        fix: 'Rien n’a été modifié.',
      },
      'unknown-error': {
        message: 'Un problème est survenu pendant le traitement de ce fichier.',
        fix: 'Essayez un autre fichier, ou rechargez la page et réessayez.',
      },
    },
    fallbackFix: 'Essayez de recharger la page.',
    fixes: {
      lowMemory:
        'Cet appareil n’a pas assez de mémoire pour le convertisseur. MP3 et WAV fonctionnent ici sans lui.',
      iosVersion:
        'Le convertisseur demande iOS 16.4 ou plus récent. MP3 et WAV fonctionnent sur cet iPhone sans lui.',
      converterStalled:
        'Le téléchargement du convertisseur s’est arrêté. Vérifiez votre connexion et appuyez à nouveau sur le bouton. Rien n’est envoyé : seul le code du convertisseur est téléchargé.',
      converterWontStart:
        'Le convertisseur est téléchargé mais ne démarre pas sur cet appareil. MP3 et WAV fonctionnent sans lui.',
      converterDidNotStart:
        'Le convertisseur est téléchargé mais n’a pas démarré. Appuyez à nouveau sur le bouton pour réessayer : il ne sera pas téléchargé une deuxième fois. MP3 et WAV fonctionnent sans lui.',
      mp3EncoderLoad: 'L’encodeur MP3 n’a pas pu se charger. Vérifiez votre connexion et rechargez la page, ou exportez en WAV.',
      wavTooBig: 'Un fichier WAV ne peut pas dépasser 4 GB. Exportez en MP3, ou découpez le fichier avant.',
      aacLoad:
        'L’encodeur AAC n’a pas pu se charger. Vérifiez votre connexion et appuyez à nouveau sur le bouton, ou choisissez plutôt MP3.',
      browsersCantDecode:
        'Les navigateurs ne savent pas décoder directement le format .{ext}. Utilisez le convertisseur audio, qui charge un décodeur plus complet à la demande.',
      browserCouldNotDecode:
        'Ce navigateur n’a pas pu décoder ce fichier .{ext}. Ouvrez-le dans Chrome ou Firefox sur un ordinateur, ou convertissez-le d’abord en MP3.',
      tooLongForDevice:
        'Cet appareil peut garder en mémoire environ {canHold} minutes de ce fichier à la fois, et il dure {minutes} minutes. Divisez-le d’abord en parties plus courtes.',
      overBudget:
        'Avec ces réglages, le fichier ne passerait pas sous {size}. Baissez le débit binaire ou choisissez un format plus compact.',
    },
    ai: {
      denoiseSilence:
        'Le débruiteur a produit du silence au lieu d’un son nettoyé, donc rien n’a été modifié. Le problème vient de l’outil, pas de votre fichier.',
      separationStalled:
        'La séparation a cessé de répondre en cours de route. Sur un long morceau, c’est presque toujours le navigateur qui manque de mémoire. Essayez un passage plus court, ou fermez les autres onglets et recommencez.',
      engineNoStart:
        'Le moteur d’IA n’a pas démarré. C’est en général un manque de mémoire ou une extension qui bloque WebAssembly. Fermez les autres onglets et réessayez.',
      engineFailed: 'Le moteur d’IA n’a pas réussi à démarrer.',
      handBackFailed: 'L’audio séparé n’a pas pu être récupéré auprès du processus de calcul.',
      transcriberFailed: 'Le transcripteur n’a pas réussi à démarrer.',
      checksum:
        '{file} ne s’est pas téléchargé correctement (somme de contrôle incorrecte). Vérifiez votre connexion et réessayez.',
      stemEncode: 'Impossible d’encoder cette piste.',
      stemMix: 'Impossible de mixer ces pistes ensemble.',
      outOfMemory: 'La mémoire a manqué en cours de route. Le morceau est trop long pour que le navigateur le garde en entier. Essayez un passage plus court ou fermez d’autres onglets.',
      wasmBlocked: 'Le moteur d’IA n’a pas pu démarrer dans ce navigateur. Il a besoin de WebAssembly, présent dans tous les navigateurs récents, donc une extension le bloque le plus souvent.',
      separationFailed: 'La séparation a échoué. Réessayez, ou essayez un passage plus court.',
      transcriptionFailed: 'La transcription a échoué. Réessayez, ou essayez un fichier plus court.',
      download: 'Impossible de télécharger {file} (HTTP {status}). Vérifiez votre connexion et réessayez.',
      denoiserLoad: 'Impossible de charger le réducteur de bruit (HTTP {status}). Vérifiez votre connexion et réessayez.',
      nothingAudible: 'Rien n’est audible pour le mixage. Réactivez au moins une piste.',
    },
  },
  aiPanel: {
    checking: 'Vérification de {file}',
    stored: 'Enregistré sur cet appareil. La prochaine fois, le démarrage est immédiat.',
    running:
      'Traitement sur votre machine. Rien n’est envoyé, et c’est aussi pour cela que cela prend un moment.',
  },
  stemsRuntime: {
    mute: 'Couper le son de {name}',
    solo: '{name} en solo',
    hearAlone: 'Écouter {name} seul',
    level: 'Niveau de {name}',
    download: 'Télécharger {name}',
    pauseAll: 'Mettre en pause toutes les pistes',
    playAll: 'Lire toutes les pistes',
  },
  sendRuntime: {
    recommended: 'Recommandé',
    whatYouHave: 'Ce que vous avez',
    whatYouWouldSend: 'Ce que vous enverriez',
    nothingFits:
      'Aucun réglage ne fait passer ce fichier sous {budget} sans dégrader le son. Mieux vaut le raccourcir d’abord.',
    theLimit: 'La limite',
    tax: 'La limite de {name} est de {size}, mais les pièces jointes sont encodées à l’envoi, donc le vrai plafond est de {budget}.',
    alreadyUnder: 'Ce fichier fait déjà moins de {budget}.',
    parts: '{n} fichiers, chacun sous {budget}, coupés aux pauses pour qu’aucun ne commence au milieu d’un mot.',
    oneFile: 'Un seul fichier d’environ {size}, sous les {budget} qui passent.',
    overBudget: 'au-dessus des {budget} qui passent',
    smallEnough: 'déjà assez petit',
    soundsLike: 'Ressemble à de la {kind} : {reasons}.',
    notSure:
      'Impossible de savoir s’il s’agit de parole ou de musique, donc le fichier est traité comme de la {kind}.',
    speech: 'parole',
    music: 'musique',
    itsMusic: 'C’est de la musique',
    itsSpeech: 'C’est de la parole',
    findingPauses: 'Recherche des pauses',
    ranLarger:
      'L’encodeur a produit plus que prévu sur cet audio : le résultat arrive en {n} fichiers au lieu de {planned}, chacun sous {budget}.',
    one: 'un',
    previewFailed:
      'Cet aperçu n’a pas pu être décodé pour la lecture, mais le téléchargement fonctionne quand même.',
    hearFirst: 'Écouter d’abord',
    reasons: {
      'short gaps between words': 'de courts silences entre les mots',
      'no gaps in the sound': 'aucun silence dans le son',
      'a steady beat': 'un rythme régulier',
      'a bass line': 'une ligne de basse',
      'real stereo width': 'une vraie largeur stéréo',
      'too short to tell': 'trop court pour en juger',
      'too quiet to tell': 'trop faible pour en juger',
      'not certain': 'pas certain',
      'you said so': 'vous l’avez indiqué',
    },
    routes: {
      oneFile: 'Un seul fichier',
      parts: '{n} parties',
      mono: 'mono',
      asIs: 'L’envoyer tel quel',
      asIsWhy: 'Déjà assez petit. Il n’y a rien à faire.',
      rough: 'Passe, mais à ce débit le son sera dégradé.',
      onlyWay: 'Le seul moyen de tout faire tenir en un fichier.',
      instantOne: 'Tient en un seul fichier, rien à télécharger.',
      smaller: 'Plus petit, mais télécharge d’abord un convertisseur.',
      better: 'Meilleur son pour la même taille, après un téléchargement unique.',
      instantParts: 'Rien à télécharger, mais arrive en {n} fichiers.',
      betterParts: 'Meilleur son, mais arrive en {n} fichiers.',
      noneFit: 'Rien ne tient en un seul fichier. {n} parties, coupées aux pauses.',
    },
    destinations: {
      whatsapp: {
        hint: 'WhatsApp limite l’audio à 16 MB. Au-delà, il faut réduire le fichier ou l’envoyer en plusieurs morceaux.',
        escapeTitle: 'L’envoyer comme document',
        escapeReason:
          'Intact, mais il arrive sous forme de fichier joint, et non de message que l’on peut lire directement.',
      },
      discord: {
        hint: 'Votre limite dépend de votre abonnement Nitro et du niveau de boost du serveur. Choisissez-la d’abord.',
      },
      email: {
        hint: 'Les pièces jointes sont encodées à l’envoi, donc le vrai plafond est environ un quart plus bas que la limite annoncée.',
      },
    },
    ceilings: {
      media: {
        label: 'Envoyé comme audio, 16 MB',
        note: 'La limite pour tout ce qui arrive comme un message que l’on touche pour l’écouter.',
      },
      free: { label: 'Gratuit, 10 MB', note: '' },
      boost2: {
        label: 'Serveur au niveau de boost 2, 50 MB',
        note: 'Un serveur boosté relève la limite pour tous ses membres, qu’ils paient ou non.',
      },
      basic: { label: 'Nitro Basic, 50 MB', note: '' },
      boost3: {
        label: 'Serveur au niveau de boost 3, 100 MB',
        note: 'Un serveur boosté relève la limite pour tous ses membres, qu’ils paient ou non.',
      },
      nitro: { label: 'Nitro, 500 MB', note: '' },
      gmail: { label: 'Gmail, 25 MB', note: '' },
      outlook: { label: 'Outlook, 20 MB', note: '' },
      work: {
        label: 'Une adresse professionnelle, comptez 10 MB',
        note: 'Les serveurs de messagerie d’entreprise sont souvent plus stricts que les grands fournisseurs, et ils le disent rarement.',
      },
    },
  },
} satisfies SharedStrings;
