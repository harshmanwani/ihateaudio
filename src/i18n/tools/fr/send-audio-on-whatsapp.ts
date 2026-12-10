import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-whatsapp.strings';

export default {
  slug: 'envoyer-audio-whatsapp',
  name: 'Envoyer un long audio sur WhatsApp',
  title: 'Envoyer un fichier audio volumineux sur WhatsApp (16 Mo)',
  description:
    'Envoyez un fichier audio volumineux sur WhatsApp : l’outil le fait tenir sous 16 Mo, ou le découpe. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Faites passer un long enregistrement sous la limite de 16 Mo de WhatsApp, sans l’envoyer sur un serveur.',
  short: 'Faites tenir un long audio sous les 16 Mo de WhatsApp, en un ou plusieurs fichiers.',
  keywords: [
    'envoyer un fichier audio volumineux sur whatsapp',
    'envoyer audio whatsapp',
    'compresser un fichier audio pour whatsapp',
    'compresser mp3 pour whatsapp',
    'fichier audio trop lourd whatsapp',
    'limite audio whatsapp',
    'whatsapp 16 mo',
  ],
  steps: [
    'Déposez l’enregistrement sur la page. Sa durée et sa taille réelle s’affichent tout de suite, avec l’indication qu’il est déjà ou non sous les 16 Mo de WhatsApp.',
    'Vérifiez la ligne qui dit s’il s’agit de voix ou de musique. Tout le reste en dépend, et si l’outil se trompe, un seul appui suffit pour corriger.',
    'Choisissez une option. Celle qui est présélectionnée donne le moins de fichiers sans mauvais son. Les autres sont listées car un autre compromis est parfois le bon.',
    'Appuyez sur « Écouter d’abord » pour encoder quinze secondes avec exactement ces réglages et les écouter avant de traiter tout le fichier.',
    'Téléchargez, puis joignez le fichier dans WhatsApp avec Audio et non avec Document. Sinon, il arrive comme une fiche de fichier, et non comme un audio que l’on touche pour l’écouter.',
  ],
  faq: [
    {
      q: 'La limite audio de WhatsApp est-elle toujours de 16 Mo ?',
      a: 'Oui. Elle n’a pas bougé, et elle s’applique à tout ce qui est envoyé comme média, photos, vidéos et audio, sur toutes les plateformes. Le chiffre de 2 Go qui circule est réel, mais il concerne un autre chemin : c’est la limite des documents, pas des médias. Rien de ce que vous envoyez comme message audio lisible ne peut dépasser 16 Mo.',
    },
    {
      q: 'Si les documents peuvent faire 2 Go, pourquoi ne pas toujours envoyer l’audio ainsi ?',
      a: 'Vous le pouvez, et pour un fichier que vous ne voulez surtout pas compresser, c’est la bonne réponse. Le prix, c’est la façon dont il arrive. Un document apparaît comme une fiche avec un nom et une taille. Le destinataire la touche, attend le téléchargement, puis l’ouvre dans le lecteur choisi par son téléphone. Un message audio apparaît dans la conversation avec un bouton de lecture et une barre de progression. Pour un extrait de deux minutes, cette différence change tout. C’est pourquoi cette page propose la voie du document comme une option, pas par défaut.',
    },
    {
      q: 'Cet outil peut-il transformer mon fichier en vrai message vocal ?',
      a: 'Non, et aucun outil ne le peut. WhatsApp décide si un fichier est un message vocal selon la façon dont il a été créé, pas selon son contenu. Les messages vocaux sont ceux enregistrés avec le bouton du micro, et l’app les marque comme tels à ce moment-là. Un fichier joint arrive comme un message audio : il se lit toujours dans la conversation avec une forme d’onde, mais il n’a pas le point bleu d’un message enregistré dans l’app. Un outil qui prétend le contraire décrit une ancienne astuce qui ne fonctionne plus.',
    },
    {
      q: 'Pourquoi l’outil veut-il découper mon fichier au lieu de compresser plus fort ?',
      a: 'Parce qu’au-delà d’un certain point, compresser plus fort n’est plus un compromis mais une dégradation. Un fichier avec perte pèse le débit multiplié par la durée. Un enregistrement de trois heures forcé sous 16 Mo tombe vers 12 kbps, en dessous du niveau où même une voix reste compréhensible. Les options de découpe encodent à un débit qui sonne encore comme l’original et acceptent plus de fichiers en échange. Quand un seul fichier est vraiment possible avec un débit correct, c’est lui qui est recommandé.',
    },
    {
      q: 'Un fichier Opus se lira-t-il chez mon destinataire ?',
      a: 'Oui. L’Opus n’a rien d’exotique ici : c’est le codec que WhatsApp utilise déjà pour chaque message vocal, et sa spécification des médias cite explicitement l’OGG/Opus. C’est pourquoi il est proposé. À 32 kbps en mono, il est à peu près aussi intelligible qu’un MP3 trois fois plus lourd, ce qui fait souvent la différence entre un fichier et trois. Si vous préférez ne pas compter dessus, chaque liste d’options contient aussi un MP3, qui ne demande aucun téléchargement de convertisseur.',
    },
    {
      q: 'L’outil a pris mon fichier pour de la musique, mais c’est un podcast. Est-ce grave ?',
      a: 'Oui, et c’est pour cela que la supposition est affichée au lieu d’être appliquée en silence. La musique reste en stéréo avec un débit plancher bien plus haut. Une voix prise pour de la musique donne donc un fichier plus lourd, plus de parties, ou les deux. Toucher la correction relance tout le calcul. L’erreur inverse est plus grave, donc quand le doute est réel, l’outil penche volontairement vers la musique : se tromper dans ce sens coûte de la taille, se tromper dans l’autre coûte un enregistrement au son creux.',
    },
    {
      q: 'WhatsApp recompresse-t-il l’audio après l’envoi ?',
      a: 'Pas les fichiers audio. Les photos et les vidéos sont réencodées au passage, c’est pourquoi une photo envoyée par WhatsApp arrive moins nette que l’original. Les pièces jointes audio passent telles quelles : votre destinataire reçoit le fichier fait ici, octet pour octet. Il n’y a donc pas de seconde perte de qualité à prévoir.',
    },
  ],
  ui: {
    suffix: 'envoi',
    action: 'Faire tenir',
    dropTitle: 'Déposez le fichier refusé par WhatsApp',
    dropHint: 'toutes les tailles. Il est lu sur votre appareil, pas envoyé',
  },
  prose: `<h2>D’où viennent les 16 mégaoctets</h2>
<p>WhatsApp a deux limites complètement séparées, et presque tous les débats sur le sujet viennent de personnes qui ne parlent pas de la même. Tout ce qui est envoyé comme <em>média</em>, c’est-à-dire une photo, une vidéo ou un fichier audio joint avec le bouton Audio, est limité à 16 Mo. Tout ce qui est envoyé comme <em>document</em> peut aller jusqu’à 2 Go. Même app, même conversation, même fichier, et deux réponses différentes selon le menu de pièce jointe utilisé.</p>
<p>Cette limite est ancienne, et elle tient parce qu’elle ne concerne pas vraiment le stockage. WhatsApp livre ses messages à des téléphones sur des réseaux encore lents et facturés au volume dans une grande partie du monde, et 16 Mo correspond à peu près à ce qu’on peut pousser vers un téléphone sans que le transfert devienne un événement. C’est un choix de livraison plus qu’une contrainte technique, ce qui explique aussi qu’elle n’ait pas augmenté comme la limite des documents.</p>
<p>En pratique, cette limite équivaut à environ dix-sept minutes d’audio stéréo ordinaire à 128 kbps. C’est assez pour une chanson, et pas du tout pour un cours, un sermon, une interview ou les autres enregistrements que l’on essaie réellement d’envoyer. Le calcul est sans pitié, car la taille d’un fichier avec perte est simplement son débit multiplié par sa durée : divisez le débit par deux, vous divisez les octets par deux, et il n’existe aucune astuce entre les deux. Pour réduire un fichier sans viser WhatsApp, l’outil pour <a href="/audio-compressor">compresser un audio</a> donne la main sur chaque réglage.</p>
<h2>Pourquoi la voix et la musique sont traitées si différemment</h2>
<p>Le levier le plus important, c’est le type d’enregistrement. La voix occupe une bande de fréquences étroite, contient de longues pauses et ne porte presque rien d’utile dans l’image stéréo. Un encodeur peut donc la décrire avec remarquablement peu de bits. La musique ne fait rien de tout cela. Elle est large, dense, continue, et dépend souvent de la stéréo pour que les instruments restent distincts.</p>
<p>C’est pourquoi passer en mono vaut le coup pour un mémo vocal et abîme une chanson. Le mono ne rend pas un fichier avec perte plus léger, puisque le débit multiplié par la durée reste toute l’histoire. Mais il permet à l’encodeur de consacrer chaque bit à un seul canal au lieu de deux. À bas débit, c’est presque doubler la qualité gratuitement. Sur de la musique, la même opération peut faire disparaître des instruments là où les deux canaux s’annulent. Vous pouvez faire l’essai vous-même avec l’outil pour <a href="/stereo-to-mono">convertir stéréo en mono</a>.</p>
<p>L’effet pratique est un grand écart dans ce qui passe. Une voix encodée en Opus mono reste propre jusqu’à environ 32 kbps, ce qui fait tenir à peu près une heure dans les 16 Mo de WhatsApp. La musique demande plutôt 96 kbps avant de ne plus sonner compressée, ce qui ramène la même limite à une vingtaine de minutes. La découpe ne devient nécessaire qu’au-delà, et c’est alors la réponse honnête : trois fichiers qui sonnent juste valent mieux qu’un seul qui sonne mal. Si vous préférez choisir vous-même les points de coupe, l’outil pour <a href="/audio-splitter">diviser un audio</a> le permet.</p>`,
} satisfies ToolLocale<Ui>;
