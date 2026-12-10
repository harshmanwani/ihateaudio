import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-compressor.strings';

export default {
  slug: 'compresser-audio',
  name: 'Compresser un fichier audio',
  title: 'Compresser audio en ligne : réduire la taille d’un MP3',
  description:
    'Compressez un fichier audio dans votre navigateur et réduisez sa taille pour un mail ou un formulaire. Gratuit, sans inscription, rien n’est envoyé.',
  tagline: 'Réduisez la taille d’un fichier audio trop lourd, sans l’envoyer sur un serveur.',
  short: 'Réduisez la taille d’un MP3 ou d’un enregistrement pour qu’il passe une limite.',
  keywords: [
    'compresser audio',
    'compresser mp3',
    'compresser un fichier audio',
    'compresser un fichier audio en ligne',
    'réduire la taille d’un fichier audio',
    'reduire la taille d’un fichier audio',
    'reduire taille mp3',
    'compresser m4a',
  ],
  steps: [
    'Déposez le fichier trop lourd sur la page. Sa taille réelle s’affiche dans le tableau dès qu’il est décodé.',
    'Baissez le débit cible jusqu’à ce que la taille prévue passe sous la limite qui vous bloque. Le chiffre se met à jour à chaque changement.',
    'Si l’enregistrement est de la voix, passez-le en mono et baissez la fréquence d’échantillonnage. Avec le même débit, l’encodeur a bien moins à décrire, et le résultat sonne mieux que le chiffre ne le laisse penser.',
    'Écoutez le résultat avant de valider. Des réglages agressifs s’entendent sur la musique bien avant de s’entendre sur une voix.',
    'Cliquez sur Télécharger un fichier plus léger quand la taille prévue et le son vous conviennent.',
  ],
  faq: [
    {
      q: 'Pourquoi baisser la fréquence d’échantillonnage ne réduit-il pas le MP3 ?',
      a: 'Parce qu’un fichier avec perte à débit constant pèse exactement le débit multiplié par la durée, divisé par huit, quel que soit son contenu. Baisser la fréquence d’échantillonnage n’économise aucun octet. Elle réduit la plage de fréquences que l’encodeur doit décrire avec les octets dont il dispose, donc la même taille sonne plus proprement. Servez-vous-en pour gagner en qualité, pas en taille.',
    },
    {
      q: 'Jusqu’où peut descendre un enregistrement d’une heure ?',
      a: 'Une heure de voix à 64 kbps en mono pèse environ 29 Mo et reste parfaitement intelligible. À 96 kbps, c’est environ 43 Mo, avec un bon son. La musique demande plus : 128 kbps, soit environ 58 Mo par heure, c’est le niveau où la plupart des gens ne remarquent plus la différence. Sous 64 kbps, le MP3 se dégrade fortement et l’Opus est le seul choix raisonnable.',
    },
    {
      q: 'Est-ce la même chose qu’un compresseur dans un logiciel de musique ?',
      a: 'Non, et le mot commun crée une confusion permanente. Cette page réduit la taille du fichier en octets. Un compresseur de dynamique réduit l’écart entre les passages forts et les passages faibles d’un enregistrement, sans changer la taille du fichier. Si vous voulez un son plus régulier plutôt qu’un fichier plus léger, utilisez le compresseur de dynamique.',
    },
    {
      q: 'Faut-il passer en mono ?',
      a: 'Pour les interviews, les cours, les messages vocaux et la plupart des podcasts, oui. Il n’y a en général aucune information stéréo utile, et l’encodeur consacre chaque bit à un seul canal au lieu de deux : à débit égal, le gain de qualité est net. Pour la musique, non. Un mixage repose sur la place des sons dans la stéréo, et le réduire à un canal peut faire disparaître des instruments là où les deux canaux s’annulent.',
    },
    {
      q: 'Quel format donne le plus petit fichier utilisable ?',
      a: 'L’Opus, et de loin, surtout pour la voix. Un Opus à 32 kbps est plus intelligible qu’un MP3 à 96 kbps. Le M4A vient ensuite. Le MP3 est le moins efficace des trois, mais c’est le seul que vous pouvez envoyer à n’importe qui sans vérifier ce qu’il peut lire. Choisissez selon la destination du fichier, puis réglez le débit pour qu’il passe.',
    },
    {
      q: 'Le fichier est encore trop lourd. Que faire d’autre ?',
      a: 'Le raccourcir. La durée multiplie tout le reste : couper un enregistrement de moitié fait gagner plus que n’importe quelle baisse de débit acceptable. Supprimez les passages inutiles, ou retirez les blancs d’une interview, puis revenez compresser ce qui reste.',
    },
    {
      q: 'Compresser un fichier déjà compressé le dégrade-t-il ?',
      a: 'Oui. Réencoder un MP3 à un débit plus bas ajoute une seconde couche de défauts à la première, et le résultat est moins bon qu’un fichier encodé une seule fois au débit le plus bas. C’est souvent le bon compromis quand la limite de taille est stricte. Partez simplement de l’enregistrement d’origine si vous l’avez encore.',
    },
  ],
  ui: {
    suffix: 'plus-leger',
    action: 'Télécharger un fichier plus léger',
    dropTitle: 'Déposez le fichier trop lourd',
    dropHint: 'toutes les tailles. Rien n’est envoyé, donc rien à limiter',
    title: 'Réglages de taille',
    titleHint: 'Le débit est le réglage qui change le nombre d’octets.',
    waiting: 'En attente d’un fichier.',
    targetBitrate: 'Débit cible',
    sampleRate: 'Fréquence d’échantillonnage',
    keepOriginal: 'Garder l’original',
    rate48000: '48 kHz, vidéo et diffusion',
    rate44100: '44,1 kHz, standard du CD',
    rate32000: '32 kHz, qualité radio FM',
    rate22050: '22,05 kHz, correct pour la voix',
    rate16000: '16 kHz, voix large bande',
    rate11025: '11,025 kHz, très dégradé',
    rate8000: '8 kHz, qualité téléphone',
    channels: 'Canaux',
    unchanged: 'Inchangé',
    mono: 'Mono',
    originalFile: 'Fichier d’origine',
    projectedOutput: 'Taille prévue',
    saved: 'Gain',
    byteNote:
      'La fréquence d’échantillonnage et le nombre de canaux ne changent pas le nombre d’octets d’un fichier avec perte : seul le débit le décide. Ils changent ce que l’encodeur doit décrire avec ces octets. C’est pourquoi un enregistrement de voix en mono à 16 kHz sonne bien mieux à 64 kbps qu’un enregistrement stéréo à 44,1 kHz.',
    plotSize: 'Taille du fichier',
    plotBitrate: 'débit, kbps',
    plotOriginal: 'Original',
    mailServer: 'Serveur de messagerie',
    sourceInfo: 'Source : {rate} kHz, {channels}.',
    sourceMono: 'mono',
    sourceStereo: 'stéréo',
    limitAttached: '{label} {nominal} ({limit} une fois en pièce jointe)',
    fitsUpTo: '{name} : jusqu’à {kbps} kbps',
    outOfReach: '{name} : hors d’atteinte à tout débit, le fichier est trop long',
    fitsSummary: 'Réglage le plus haut qui passe encore : {lines}.',
    underEvery:
      'Ce fichier est déjà sous toutes les limites de partage courantes. Choisissez selon la qualité plutôt que selon la taille.',
    aboutSize: 'environ {size}',
    smaller: '{n} % plus léger',
    same: 'à peu près pareil',
    larger: '{n} % plus lourd',
  },
  prose: `<h2>Quatre éléments décident de la taille d’un fichier audio</h2>
<p>Cette page réduit la taille d’un fichier en octets. Si vous cherchez plutôt à égaliser le volume entre les passages forts et faibles d’une voix, c’est le travail du <a href="/dynamic-compressor">compresseur de dynamique audio</a>, un autre outil.</p>
<p>La taille dépend de la durée, du débit, de la fréquence d’échantillonnage et du nombre de canaux. Pour un format avec perte, le calcul est brut : les octets valent le débit multiplié par les secondes, divisé par huit, plus un en-tête. Un fichier à 128 kbps pèse 16 kilooctets par seconde d’audio, qu’il contienne une symphonie ou une toux. Le débit est donc le seul réglage de cette page qui fait bouger directement le chiffre, et la durée la seule chose qui le fait bouger plus fort.</p>
<p>Les deux autres agissent de manière indirecte, et ce n’est pas un défaut. La fréquence d’échantillonnage fixe la fréquence la plus haute que le fichier peut contenir, la moitié de cette fréquence selon le théorème de Nyquist. Passer de 44,1 kHz à 16 kHz dit donc à l’encodeur qu’il n’a plus rien à décrire au-dessus de 8 kHz. Passer en mono divise par deux le nombre de signaux à décrire. Aucun des deux n’économise un octet, mais les deux simplifient beaucoup le travail de l’encodeur, et à débit fixe, un travail plus simple sonne mieux. C’est pourquoi une voix de qualité téléphone survit à des débits qui détruiraient de la musique.</p>
<h2>Partir de la limite et remonter</h2>
<p>La plupart des gens arrivent ici parce qu’un service a refusé leur fichier. Gmail s’arrête à 25 Mo par message, beaucoup de serveurs de messagerie d’entreprise à 10 Mo, et les plateformes de cours ou les forums fixent souvent leurs propres limites, plus basses. Pour WhatsApp ou un envoi par mail, il existe des pages dédiées : <a href="/send-audio-on-whatsapp">envoyer un long audio sur WhatsApp</a> et <a href="/send-audio-by-email">envoyer un fichier audio lourd par mail</a>.</p>
<p>Le calcul à rebours est simple. Viser 10 Mo pour un enregistrement de 40 minutes, c’est 10 mégaoctets divisés par 2 400 secondes, soit environ 4,2 kilooctets par seconde, donc 33 kbps. Trop peu pour du MP3, confortable pour de l’Opus, et le signe que le mono et une fréquence de 16 kHz deviennent obligatoires. Pour un mail, visez encore un quart plus bas : la limite compte la pièce jointe après son encodage pour l’envoi, qui ajoute environ un tiers. Les 25 Mo de Gmail acceptent donc un fichier d’environ 18 Mo.</p>
<p>Quelques repères avec des réglages courants : une heure de voix en mono pèse environ 29 Mo à 64 kbps et 43 Mo à 96 kbps. Une heure de musique en stéréo pèse environ 58 Mo à 128 kbps et 86 Mo à 192 kbps. Si ces chiffres ne suffisent pas, raccourcissez l’enregistrement au lieu de baisser encore le débit. <a href="/silence-remover">Supprimer les silences</a> d’une interview enlève souvent un cinquième de sa durée sans toucher à la qualité.</p>
<h2>Deux choses différentes qui s’appellent compression</h2>
<p>En audio, le mot a deux sens qui n’ont rien à voir. Cette page fait de la compression de données : moins d’octets sur le disque, au prix d’un peu de fidélité. Un compresseur de dynamique est un outil de mixage qui réduit l’écart entre les passages les plus forts et les plus faibles, pour que l’enregistrement reste à un niveau plus régulier. Il change le son et laisse la taille du fichier exactement où elle était.</p>
<p>Si votre enregistrement de voix passe du cri au murmure, c’est le compresseur de dynamique qu’il vous faut. Si un formulaire a refusé votre fichier, vous êtes au bon endroit. Faire les deux est une bonne méthode : égalisez d’abord, réduisez ensuite, car une dynamique compressée s’encode aussi un peu plus facilement.</p>`,
} satisfies ToolLocale<Ui>;
