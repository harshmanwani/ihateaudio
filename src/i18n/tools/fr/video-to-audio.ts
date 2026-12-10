import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/video-to-audio.strings';

export default {
  slug: 'extraire-audio-video',
  name: 'Extraire l’audio d’une vidéo',
  title: 'Extraire l’audio d’une vidéo en ligne : MP4 en MP3',
  description:
    'Extrayez l’audio d’une vidéo MP4, MOV ou WEBM en MP3 ou WAV, dans votre navigateur. Gratuit, sans inscription, la vidéo n’est envoyée nulle part.',
  tagline: 'Récupérez la bande son d’une vidéo en MP3 ou en WAV, sans envoyer la vidéo sur un serveur.',
  short: 'Convertissez une vidéo MP4 ou MOV en MP3 : seule la bande son est gardée.',
  keywords: [
    'extraire l’audio d’une vidéo',
    'extraire audio video',
    'convertir mp4 en mp3',
    'mp4 en mp3',
    'vidéo en mp3',
    'video en mp3',
    'extraire le son d’une vidéo',
    'convertir vidéo en audio',
    'extraire mp3 de mp4',
  ],
  steps: [
    'Déposez un fichier vidéo sur la page. Les fichiers MP4, MOV, M4V et WEBM passent directement, car votre navigateur sait déjà lire leur piste audio.',
    'La bande son est décodée et affichée sous forme d’onde. L’image est complètement ignorée : seule la piste audio est lue.',
    'Écoutez-la pour vérifier que c’est le bon fichier et la bonne piste avant de lancer l’encodage.',
    'Choisissez un format de sortie et cliquez sur Télécharger. Le MP3 et le WAV s’écrivent tout de suite. Le M4A, l’OGG et le FLAC chargent un convertisseur une seule fois.',
  ],
  faq: [
    {
      q: 'Quelles vidéos fonctionnent sans rien télécharger ?',
      a: 'Toutes celles que votre navigateur sait déjà lire : les MP4, M4V et MOV avec un son AAC, ce qui couvre les vidéos d’iPhone et d’Android, les images de GoPro et de drone, les enregistrements d’écran QuickTime et presque tous les MP4 téléchargés sur le web. Et aussi les WEBM avec du Vorbis ou de l’Opus, ce qui couvre la plupart des enregistreurs d’écran dans le navigateur. Pour ces fichiers, l’audio est extrait tout de suite, sans aucun téléchargement de convertisseur.',
    },
    {
      q: 'Lesquelles demandent le convertisseur ?',
      a: 'Les MKV, AVI, WMV, FLV et les flux MPEG, qu’aucun navigateur ne sait démultiplexer. Ainsi que les MP4 et MOV dont la piste audio sort de l’ordinaire : AC-3 ou E-AC-3 d’une copie de Blu-ray, DTS, ou PCM non compressé dans un master ProRes. Si un fichier ne peut pas être lu, la page le dit au lieu d’échouer en silence, et le convertisseur audio charge à la demande un décodeur plus complet.',
    },
    {
      q: 'La vidéo est-elle envoyée sur un serveur ?',
      a: 'Non. Le fichier est lu depuis votre disque dans cet onglet, et l’audio y est décodé. Pour le vérifier, ouvrez l’onglet réseau de votre navigateur pendant l’utilisation, ou coupez internet : l’extraction fonctionne toujours. C’est encore plus important ici, car les vidéos sont souvent des enregistrements personnels.',
    },
    {
      q: 'Y a-t-il une limite de durée ?',
      a: 'La limite, c’est la mémoire de votre appareil, car l’audio décodé occupe la RAM sans compression, à environ 0,35 Mo par seconde. Un ordinateur gère en général une heure environ. Un iPhone ou un iPad refuse vers huit ou neuf minutes. La page vérifie la durée avant de décoder et vous prévient, au lieu de faire planter l’onglet en cours de route.',
    },
    {
      q: 'Ma vidéo fait plusieurs gigaoctets. Est-ce que ça passe ?',
      a: 'Probablement pas. Tout le fichier doit être lu en mémoire avant de trouver la piste audio, donc une très grosse vidéo coûte sa taille complète en RAM, même si l’image est ignorée. Les fichiers de plus de 2 Go environ sont refusés d’office. Raccourcissez d’abord la vidéo dans un logiciel de montage, ou extrayez l’audio avec un outil de bureau.',
    },
    {
      q: 'L’extraction réencode-t-elle l’audio ?',
      a: 'Oui. La piste audio est décodée en échantillons bruts puis encodée dans le format choisi. Une vidéo avec une bande son AAC à 128 kbps, transformée en MP3 à 128 kbps, perd donc encore un peu. Choisissez un débit égal ou supérieur à celui de la source, ou exportez en WAV ou en FLAC si vous comptez retoucher le résultat avant de le compresser.',
    },
    {
      q: 'L’outil indique qu’il n’y a pas d’audio. Qu’est-ce que cela veut dire ?',
      a: 'Le conteneur a bien été lu, mais il ne contient aucune piste audio. La cause habituelle est un enregistrement d’écran muet : beaucoup d’outils de capture n’enregistrent par défaut ni le son du système ni le micro. Certaines vidéos téléchargées arrivent aussi en flux vidéo seul, avec l’audio dans un fichier séparé qu’il faut d’abord fusionner.',
    },
  ],
  ui: {
    suffix: 'audio',
    action: 'Extraire l’audio',
    dropTitle: 'Déposez un fichier vidéo ici',
    dropHint: 'seule la bande son est lue, l’image est ignorée',
    panelHint:
      'Seule la bande son est lue, l’image est ignorée. La durée du fichier obtenu est exactement celle de la vidéo.',
    title: 'Extraction',
    titleHint: 'L’image est ignorée, seule la piste audio est lue.',
    noteTitle: 'La plupart des vidéos ne demandent aucun téléchargement de convertisseur',
    noteText:
      'Les MP4, M4V, MOV et WEBM sont lus par le moteur multimédia du navigateur, et leur bande son est extraite immédiatement. Ce n’est pas le cas des MKV, AVI, WMV et FLV, ni des MP4 dont l’audio est en AC-3 ou en DTS : pour ceux-là, le convertisseur audio charge à la demande un décodeur plus complet.',
    pickNote:
      'Choisissez le MP3 pour une simple écoute, ou le WAV si l’audio part ensuite dans un logiciel de montage. Les deux s’écrivent sans aucun téléchargement.',
  },
  prose: `<h2>Un fichier vidéo est une boîte avec deux choses dedans</h2>
<p>L’extension d’une vidéo vous renseigne sur le conteneur, pas sur l’audio. Un .mp4 est un fichier au format ISO base media : une structure de boîtes imbriquées qui contient une ou plusieurs pistes, chacune compressée avec son propre codec, plus une table qui indique quel morceau de données correspond à quel instant. Extraire le son, c’est lire cette table, aller à la piste audio et ignorer tout le reste. Les images de la vidéo ne sont jamais décodées. C’est pourquoi sortir l’audio d’un enregistrement de vingt minutes prend une ou deux secondes, et non les minutes d’un transcodage complet.</p>
<p>Les navigateurs contiennent déjà un démultiplexeur et des décodeurs audio, parce que lire de la vidéo sur le web exige les deux. Donner un MP4 à l’interface de décodage audio du navigateur exploite exactement ce mécanisme : elle trouve la piste AAC, la décode et rend des échantillons bruts. Pas de code en plus, rien de lourd à télécharger. C’est la même chose pour le WEBM, où l’audio est en Vorbis ou en Opus.</p>
<h2>Là où le navigateur ne suit plus</h2>
<p>La prise en charge est plus étroite qu’on ne le croit, et ce n’est pas une question de fichier exotique. Le Matroska en est le meilleur exemple. Le WEBM est un sous-ensemble volontairement restreint du Matroska que les navigateurs implémentent, mais un vrai .mkv, le format par défaut de beaucoup d’enregistreurs et de copies de films, n’est ouvert par aucun navigateur, même quand l’audio est un AAC ordinaire. Les AVI, WMV et FLV sont d’anciens conteneurs qu’aucun navigateur n’a jamais lus.</p>
<p>L’autre cas d’échec est un conteneur pris en charge avec un codec qui ne l’est pas. Un MP4 copié d’un Blu-ray contient souvent un son surround AC-3 ou DTS, dont les navigateurs n’ont pas la licence. Un master ProRes sorti d’un logiciel de montage contient en général du PCM non compressé dans un MOV, que certains navigateurs lisent et d’autres non. Dans les deux cas, le conteneur s’ouvre, mais la piste audio reste illisible. La bonne réponse est alors le <a href="/audio-converter">convertisseur audio</a>, qui charge à la demande une version complète de ffmpeg.</p>
<h2>Choisir ce qui sort</h2>
<p>Quel que soit votre choix, la bande son est réencodée : il n’existe aucun moyen de mettre un signal décodé dans un nouveau conteneur sans le compresser à nouveau. Si l’audio de la vidéo était déjà avec perte, ce qui est forcément le cas pour un enregistrement de téléphone ou une vidéo téléchargée, vous en êtes à la deuxième génération. Gardez un débit de sortie égal ou supérieur à celui de la source pour laisser de la marge à ce second passage. Un MP3 à 192 kbps est un plancher sûr pour une vidéo qui contenait de l’AAC à 128 ou 160 kbps.</p>
<p>Si l’audio part ensuite dans un logiciel de montage, un outil de transcription ou la production d’un podcast, exportez plutôt en WAV et compressez une seule fois à la fin. Et si vous n’avez besoin que d’un extrait, une citation, un passage musical, un bruitage, extrayez tout ici puis <a href="/audio-trimmer">coupez l’audio</a> ensuite, plutôt que de deviner les limites sur la timeline de la vidéo. Pour convertir d’autres fichiers audio en MP3, passez par l’outil pour <a href="/mp3-converter">convertir en MP3</a>.</p>`,
} satisfies ToolLocale<Ui>;
