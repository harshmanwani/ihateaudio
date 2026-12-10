import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-recorder.strings';

export default {
  slug: 'enregistreur-vocal',
  name: 'Enregistreur vocal en ligne',
  title: 'Enregistreur vocal en ligne gratuit, dans le navigateur',
  description:
    "Enregistrez votre voix avec le micro et téléchargez le fichier en WebM, MP3 ou WAV. Rien n’est envoyé ni stocké sur un serveur, et sans inscription.",
  tagline: 'Enregistrez avec votre micro. Le son ne quitte jamais cet onglet.',
  short: 'Enregistrez directement avec votre micro et gardez le fichier.',
  keywords: [
    'enregistreur vocal en ligne',
    'enregistreur audio en ligne gratuit',
    'dictaphone en ligne',
    'enregistrer sa voix en ligne',
    'enregistrer audio en ligne',
    'enregistreur vocal',
    'enregistrer micro',
  ],
  steps: [
    "Cliquez sur Démarrer l’enregistrement. Le navigateur demande l’accès au micro à ce moment-là, pas avant. La page ne touche pas à votre micro au chargement : rien n’écoute tant que vous ne l’avez pas décidé.",
    "Surveillez l’indicateur de niveau pendant que vous parlez. Visez environ les deux tiers de la barre sur vos phrases les plus fortes. Un indicateur qui ne bouge jamais signale une mauvaise entrée, un indicateur bloqué tout au bout signale une saturation.",
    "Mettez en pause et reprenez autant de fois que nécessaire. Le compteur ne compte que le temps enregistré : une pause n’apparaît pas dans le fichier final.",
    "Cliquez sur Arrêter. L’enregistrement s’affiche sous forme de forme d’onde, que vous pouvez écouter, parcourir et vérifier avant de le garder.",
    "Téléchargez-le au format WebM d’origine, en MP3 ou en WAV. Vous pouvez aussi le transmettre directement à l’outil pour couper un audio ou pour supprimer les silences, sans l’enregistrer d’abord sur le disque.",
  ],
  faq: [
    {
      q: "Où l’enregistrement est-il stocké ?",
      a: "Dans cet onglet, en mémoire, et nulle part ailleurs. Pas d’envoi, pas de compte, pas de copie sur un serveur. Cela veut aussi dire que fermer ou recharger l’onglet détruit l’enregistrement pour de bon. Téléchargez-le avant de quitter la page.",
    },
    {
      q: "Pourquoi le navigateur demande-t-il l’autorisation à chaque fois ?",
      a: "C’est le navigateur, pas la page. Chrome et Edge retiennent une autorisation par site en HTTPS. Firefox la redemande à chaque session, sauf si vous cochez « Se souvenir de cette décision ». Safari la demande par défaut à chaque session, ce qui se modifie dans les réglages du site web. Dans tous les cas, l’autorisation n’est demandée que lorsque vous appuyez sur le bouton d’enregistrement.",
    },
    {
      q: "Pourquoi l’enregistrement est-il un fichier WebM ?",
      a: "Le WebM avec Opus est ce que Chrome, Edge et Firefox produisent nativement avec l’API d’enregistrement. Il est efficace, de bonne qualité aux débits de la parole, et ne demande aucun réencodage. Safari produit à la place un MP4 avec de l’AAC. Les options MP3 et WAV décodent cet original puis le réencodent, c’est pour cela qu’elles prennent un peu plus de temps.",
    },
    {
      q: "Le message dit que le micro est utilisé par une autre application.",
      a: "Certaines applications prennent le contrôle exclusif du périphérique d’entrée : Zoom, Teams, Discord, OBS et la plupart des logiciels de musique le font. Quittez complètement l’autre application, au lieu de simplement quitter la réunion, puis réessayez. Sur Windows, vérifiez dans Paramètres → Confidentialité → Microphone qu’aucune application en arrière-plan ne garde le périphérique.",
    },
    {
      q: "Peut-il enregistrer le son de l’ordinateur, ou l’autre personne d’un appel ?",
      a: "Non. L’API du micro donne à une page l’entrée du micro et rien d’autre, volontairement. Une page web capable d’enregistrer vos haut-parleurs en silence serait un grave problème de sécurité. Pour enregistrer ce qui joue sur votre ordinateur, il vous faut un périphérique de bouclage comme BlackHole sur macOS ou VB-Cable sur Windows, sélectionné comme entrée.",
    },
    {
      q: 'Y a-t-il une limite de durée ?',
      a: "Pas pour l’enregistrement lui-même : il est écrit en morceaux compressés et ne coûte que quelques mégaoctets par heure. La limite concerne la lecture : pour afficher la forme d’onde et proposer le MP3 ou le WAV, le fichier doit être décodé en mémoire, et au-delà d’environ quarante minutes sur un téléphone ou de quelques heures sur un ordinateur, cela échoue. Dans ce cas, le fichier d’origine reste proposé au téléchargement, intact.",
    },
    {
      q: 'Pourquoi ma voix sonne-t-elle traitée, ou étrangement faible ?',
      a: "Les navigateurs appliquent l’annulation d’écho, la réduction de bruit et le contrôle automatique du gain au flux du micro par défaut. Le contrôle du gain, en particulier, monte et descend votre niveau : c’est utile pendant un appel, et audible dans un enregistrement. Parler à une distance constante d’environ 15 à 20 centimètres lui laisse moins de travail.",
    },
  ],
  ui: {
    suffix: 'enregistrement',
    stateIdle: "Rien n’est encore enregistré",
    stateWaiting: "En attente de l’autorisation du micro",
    stateRecording: 'Enregistrement',
    statePaused: 'En pause',
    statePreparing: "Préparation de l’enregistrement",
    stateDone: 'Enregistré. Appuyez de nouveau sur Enregistrer pour le remplacer.',
    startRecording: "Démarrer l’enregistrement",
    pause: 'Pause',
    resume: 'Reprendre',
    stop: 'Arrêter',
    discardAria: 'Supprimer cet enregistrement et recommencer',
    discard: 'Supprimer',
    decodeTitle: 'Trop long pour être lu',
    decodeBody:
      "L’enregistrement lui-même est intact et peut être téléchargé tel qu’il a été capturé. Il est seulement trop lourd pour être décodé en mémoire sur cet appareil, ce que demandent la lecture, le MP3 et le WAV. Téléchargez l’original et divisez-le avec l’outil pour diviser un audio si vous devez le modifier.",
    waveformAria: "Forme d’onde de l’enregistrement",
    play: 'Lire',
    jumpToStart: 'Aller au début',
    format: 'Format',
    formatOriginal: "Original (sans réencodage)",
    quality: 'Qualité',
    download: 'Télécharger',
    chainLabel: 'Enregistré. Le nettoyer ?',
    mono: 'Mono',
    stereo: 'Stéréo',
    sizeAbout: 'environ {size}',
    blockedTitle: "L’accès au micro a été bloqué.",
    blockedBody:
      "Le navigateur a refusé la demande, soit parce que l’autorisation a été refusée, soit parce qu’elle l’a été ici auparavant et qu’il s’en souvient. Cliquez sur l’icône de cadenas ou de caméra dans la barre d’adresse, réglez Microphone sur Autoriser, puis rechargez la page. Sur macOS, vérifiez aussi dans Réglages Système → Confidentialité et sécurité → Microphone que votre navigateur est dans la liste.",
    notFoundTitle: "Aucun micro n’a été trouvé.",
    notFoundBody:
      "Le navigateur ne voit aucun périphérique d’entrée audio. Branchez un casque micro ou un micro externe, ou vérifiez dans les réglages son de votre système qu’une entrée existe, puis réessayez.",
    inUseTitle: 'Le micro est utilisé par une autre application.',
    inUseBody:
      "Une autre application a pris le contrôle exclusif du périphérique, en général un appel vidéo, un enregistreur ou un logiciel audio. Quittez complètement cette application, au lieu de simplement quitter l’appel, puis réessayez.",
    failedTitle: "L’enregistrement n’a pas pu démarrer.",
    failedBody:
      "Le navigateur a refusé le micro sans donner de raison. Recharger la page règle la plupart des causes passagères. Si le problème persiste, essayez un autre navigateur.",
    insecureTitle: 'Cette page a besoin d’une connexion sécurisée.',
    insecureBody:
      "Les navigateurs ne donnent accès au micro qu’aux pages servies en HTTPS, ou à localhost pendant le développement. Ouvrez la version https:// de cette adresse et réessayez.",
    unsupportedTitle: "Ce navigateur ne peut pas enregistrer de son.",
    unsupportedBody:
      "Il ne fournit pas les API d’enregistrement du micro dont cette page a besoin. Les versions actuelles de Chrome, Edge, Firefox et Safari les fournissent toutes. Mettre à jour le navigateur, ou en changer, règle le problème.",
    recorderBody:
      "Le navigateur a accepté le micro mais a refusé d’ouvrir un enregistreur. Rechargez la page et réessayez.",
    emptyTitle: "Rien n’a été enregistré.",
    emptyBody:
      "Le micro s’est ouvert mais n’a produit aucun son. Vérifiez que la bonne entrée est choisie dans les réglages son de votre système et que le micro n’est pas coupé par un bouton matériel.",
    encodeTitle: "L’enregistrement n’a pas pu être encodé.",
    encodeBody:
      "Télécharger l’original fonctionne toujours, puisqu’il ne demande aucune conversion.",
  },
  prose: `<h2>Ce que fait vraiment le navigateur</h2>
<p>Appuyer sur Enregistrer revient à demander au navigateur un flux du micro. C’est le navigateur, pas cette page, qui décide de l’accorder. C’est pour cela que la demande d’autorisation est affichée par le navigateur lui-même, qu’une page ne peut pas la masquer, et que l’indicateur d’enregistrement dans l’onglet reste allumé tant que le flux est ouvert. Cet enregistreur vocal en ligne ferme le flux dès que vous appuyez sur Arrêter : l’indicateur s’éteint immédiatement.</p>
<p>Le flux alimente deux choses à la fois. Une branche va vers l’enregistreur, qui encode des morceaux compressés au fur et à mesure au lieu de garder l’audio brut : une heure de parole coûte quelques mégaoctets et non plusieurs centaines. L’autre branche va vers un nœud d’analyse qui lit la forme d’onde brute soixante fois par seconde, uniquement pour faire bouger l’indicateur de niveau. Elle n’est jamais reliée à vos haut-parleurs, ce qui évite que l’enregistrement ne se réinjecte dans le micro.</p>
<p>L’accès au micro exige aussi un contexte sécurisé. En HTTP simple, le navigateur ne propose même pas la demande, car une page non chiffrée aurait pu être modifiée en chemin par n’importe qui entre vous et le serveur. HTTPS ou localhost, sinon pas de micro.</p>
<h2>Obtenir un niveau qui vaut la peine d’être gardé</h2>
<p>Le niveau d’enregistrement est l’erreur la plus courante, et c’est presque toujours la même : trop faible, puis corrigé après coup en montant le volume. Amplifier un enregistrement faible amplifie aussi la pièce, le ventilateur et le souffle du préampli en même temps que la voix, et rien de tout cela ne peut être séparé ensuite.</p>
<p>Visez environ les deux tiers de l’indicateur sur vos phrases les plus fortes, avec un mouvement visible sur les plus calmes. Placez-vous à 15 ou 20 centimètres du micro : assez près pour dominer la pièce, assez loin pour que les « p » et les « b » ne claquent pas. Parler à côté du micro plutôt que droit dedans aide aussi pour ces consonnes.</p>
<p>Notez qu’un flux de micro par défaut arrive avec l’annulation d’écho, la réduction de bruit et le contrôle automatique du gain déjà appliqués, avant même que l’audio atteigne la page. Le contrôle du gain est celui que vous remarquerez : il monte les passages calmes et baisse les passages forts, ce qui flatte un appel vidéo mais peut donner à un enregistrement une respiration peu naturelle. Une distance constante et une voix régulière lui laissent moins à corriger.</p>
<h2>Que faire du fichier ensuite</h2>
<p>Gardez l’original si vous voulez seulement archiver ou envoyer l’enregistrement. Ce sont les données capturées, sans aucun réencodage, et le WebM avec Opus est nettement meilleur que le MP3 aux débits de la parole. Choisissez le MP3 quand le logiciel du destinataire est ancien ou inconnu : c’est le format que tout le monde sait ouvrir. Choisissez le WAV quand l’enregistrement part dans un logiciel de montage, pour que chaque modification parte d’un audio sans perte.</p>
<p>La plupart des enregistrements de voix gagnent à passer par deux étapes rapides avant d’être utilisés : <a href="/audio-trimmer">couper l’audio</a> pour retirer les blancs au début et à la fin, quand vous cherchiez la souris, puis <a href="/audio-normalizer">normaliser l’audio</a> pour que le volume soit régulier à la lecture. Ces deux outils sont à un clic sous l’enregistreur, et l’enregistrement leur est transmis directement, sans devoir l’enregistrer puis le rouvrir. Pour aller plus loin, vous pouvez aussi <a href="/silence-remover">supprimer les silences</a> au milieu de l’enregistrement.</p>`,
} satisfies ToolLocale<Ui>;
