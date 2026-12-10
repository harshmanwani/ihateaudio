import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-converter.strings';

export default {
  slug: 'convertisseur-audio',
  name: 'Convertisseur audio',
  title: 'Convertisseur audio en ligne : MP3, WAV, M4A, FLAC, OGG',
  description:
    'Convertisseur audio gratuit : convertissez un fichier audio en MP3, WAV, M4A, OGG, FLAC ou Opus dans votre navigateur, sans rien envoyer.',
  tagline: 'Convertissez un fichier audio d’un format à l’autre, sans quitter votre navigateur.',
  short: 'Convertissez un audio en MP3, WAV, M4A, OGG, FLAC, Opus et d’autres formats.',
  keywords: [
    'convertisseur audio',
    'convertir audio',
    'convertir un fichier audio en ligne',
    'convertisseur audio gratuit',
    'convertir format audio',
    'convertisseur de fichier audio',
    'changer format audio',
  ],
  steps: [
    'Déposez votre fichier audio sur la page, ou cliquez pour le choisir. Le fichier est lu directement depuis votre disque et n’est jamais envoyé sur un serveur.',
    'Regardez la forme d’onde et écoutez le fichier, pour vérifier qu’il a été bien décodé avant de lancer l’encodage.',
    'Choisissez le format de sortie. MP3 et WAV s’encodent immédiatement. Les autres formats chargent un convertisseur une seule fois, et la page vous prévient avant.',
    'Pour les formats avec perte, choisissez un débit binaire. La taille estimée du fichier se met à jour quand vous le changez.',
    'Cliquez sur Convertir et télécharger. Le fichier est écrit dans l’onglet et enregistré directement dans votre dossier de téléchargements.',
  ],
  faq: [
    {
      q: 'Quels formats peut-il ouvrir, et lesquels peut-il écrire ?',
      a: 'Il ouvre tout ce que votre navigateur sait décoder : MP3, WAV, M4A, AAC, OGG, Opus, FLAC, WebM, et la piste audio de la plupart des fichiers MP4 et MOV. Il écrit en MP3, WAV, M4A, AAC, OGG, Opus, FLAC, AIFF, WMA et M4R. Quelques formats d’entrée (WMA, AIFF, AMR, APE) ne sont décodables par aucun navigateur : ils sont refusés avec une explication, pas avec un échec silencieux.',
    },
    {
      q: 'Pourquoi certains formats téléchargent-ils un convertisseur et d’autres non ?',
      a: 'Les navigateurs n’intègrent aucun encodeur MP3, mais le WAV est très simple à écrire, et le MP3 dispose d’un petit encodeur en JavaScript d’environ 110 Ko. Tous les autres (AAC, Vorbis, Opus, FLAC, WMA) demandent un vrai codec, fourni par une version WebAssembly de ffmpeg d’environ 31 Mo. Elle se télécharge une fois par session, puis sert à tous les exports suivants.',
    },
    {
      q: 'Convertir un MP3 vers un autre format avec perte fait-il perdre de la qualité ?',
      a: 'Oui, et on ne peut pas l’éviter. Le MP3 est décodé en échantillons bruts, défauts compris, puis un second encodeur supprime un autre ensemble d’informations. C’est la perte de génération. Un MP3 converti en M4A au même débit binaire sonne toujours un peu moins bien que le MP3 d’origine, jamais mieux.',
    },
    {
      q: 'Peut-on récupérer de la qualité en convertissant un fichier avec perte en FLAC ou en WAV ?',
      a: 'Non. Les formats sans perte conservent exactement ce que vous leur donnez, et ce que vous leur donnez est un audio déjà dégradé. Vous obtenez un fichier trois à huit fois plus gros qui sonne exactement comme le MP3 de départ. Convertissez en FLAC seulement si la source est elle-même sans perte, ou si un appareil l’exige.',
    },
    {
      q: 'Y a-t-il une limite de taille de fichier ?',
      a: 'Aucune limite n’est imposée, car rien n’est envoyé. Le plafond est la mémoire de votre appareil : l’audio décodé occupe environ 0,35 Mo par seconde en stéréo à 44,1 kHz, soit environ 40 minutes sur un téléphone et plusieurs heures sur un ordinateur. La page vérifie la durée avant le décodage et refuse poliment au lieu de faire planter l’onglet.',
    },
    {
      q: 'Les tags, la pochette et les chapitres sont-ils conservés ?',
      a: 'Non. La conversion décode puis réencode : le fichier obtenu ne contient que l’audio. Pas de tags ID3, pas de pochette, pas de chapitres, pas de valeurs ReplayGain. Ajoutez de nouveau les tags dans votre lecteur de musique ou dans un éditeur de tags.',
    },
    {
      q: 'Faut-il utiliser cet outil ou les pages dédiées à chaque format ?',
      a: 'Utilisez celui-ci si vous ne savez pas encore quel format choisir, ou pour essayer deux formats et comparer les tailles. Les pages dédiées au MP3, WAV, M4A, OGG et FLAC font le même encodage, mais expliquent en détail les avantages et les limites de leur format.',
    },
  ],
  ui: {
    suffix: 'converti',
    action: 'Convertir et télécharger',
    panelHint:
      'Changez le format dans la barre ci-dessous et ce panneau se met à jour. WAV et MP3 ne demandent aucun téléchargement, les autres formats chargent un convertisseur une seule fois.',
    output: 'Sortie',
    outputHint: 'Choisissez le format et le débit binaire dans la barre ci-dessous.',
    tierTitle: '{label} demande le convertisseur',
    tierText:
      'Aucun navigateur ne sait encoder ce format seul. Le premier export de votre session télécharge donc depuis ce site un convertisseur d’environ 31 MB. Il sert ensuite à toutes les conversions suivantes, et votre fichier n’est jamais envoyé. Choisissez MP3 ou WAV si vous préférez éviter ce téléchargement.',
    instantTitle: '{label} s’encode immédiatement',
    instantWav:
      'Le WAV est écrit directement à partir des échantillons décodés : le fichier apparaît aussi vite que votre disque peut l’enregistrer. Rien à télécharger, rien à attendre.',
    instantMp3:
      'L’encodeur MP3 pèse environ 110 KB et se charge à la demande : l’encodage commence un instant après le clic. Ce format ne demande aucun gros téléchargement de convertisseur.',
  },
  prose: `<h2>Ce que fait réellement une conversion</h2>
<p>On ne change jamais le format d’un fichier audio sur place. Toute conversion se fait en deux opérations distinctes : un décodeur transforme le flux compressé en une simple liste de nombres, une valeur d’amplitude par canal, des dizaines de milliers de fois par seconde, puis un encodeur recompresse ces nombres selon des règles entièrement différentes. L’étape du milieu est le même signal brut quel que soit le format de départ. C’est pour cela qu’un fichier passé par plusieurs formats garde les traces de chacun. Ce convertisseur audio accepte n’importe quel format de sortie. Si vous voulez simplement un MP3, la page pour <a href="/mp3-converter">convertir en MP3</a> explique en détail le choix du débit binaire.</p>
<p>Cette étape du milieu explique aussi pourquoi le fichier obtenu n’a pas de métadonnées. Les tags, la pochette, les chapitres et les indications de lecture sans blanc vivent dans le conteneur, pas dans l’audio, et le conteneur est abandonné au décodage. Rien ici ne les lit et rien ne les écrit. Si un épisode de podcast arrive avec des chapitres et que vous le convertissez, les chapitres disparaissent.</p>
<h2>Avec perte, sans perte, et le sens de la conversion</h2>
<p>Le WAV, l’AIFF et le FLAC sont sans perte : décodez-en un et vous retrouvez exactement les nombres de départ. Le MP3, l’AAC, le Vorbis, l’Opus et le WMA sont avec perte. Ils modélisent ce que l’oreille humaine ne perçoit pas, surtout les sons faibles proches de sons forts dans des fréquences voisines, et ne le stockent tout simplement pas. Ce qui est supprimé l’est pour toujours.</p>
<p>Le sens de la conversion compte donc beaucoup. Du sans perte vers l’avec perte, c’est une opération normale : vous choisissez combien vous acceptez de perdre. De l’avec perte vers le sans perte, c’est presque toujours une erreur, car le fichier conserve fidèlement les défauts tout en devenant bien plus gros. D’un format avec perte vers un autre, c’est le pire cas : le second encodeur gaspille des bits à décrire les défauts du premier comme s’ils faisaient partie de la musique. Si vous devez le faire, donnez plus de marge au second encodeur qu’au premier : un MP3 à 128 kbps réencodé en AAC à 192 kbps s’en sort mieux qu’à 128.</p>
<h2>Pourquoi certains formats sont instantanés et un téléchargement ne l’est pas</h2>
<p>Le WAV n’a besoin d’aucun encodeur. C’est un en-tête de 44 octets suivi des échantillons bruts, écrit à l’instant où vous cliquez. Le MP3 utilise une version JavaScript compacte de l’encodeur LAME, d’environ 110 Ko, qui se charge plus vite que la plupart des images d’une page web.</p>
<p>L’AAC, le Vorbis, l’Opus, le FLAC, l’AIFF et le WMA n’ont pas d’équivalent aussi léger. Pour les encoder dans un navigateur, il faut une version WebAssembly de ffmpeg d’environ 31 Mo. Elle est servie depuis le domaine de ce site, téléchargée une seule fois et gardée en mémoire pour le reste de votre session : les conversions suivantes sont aussi rapides que la première était lente. Choisir un format qui en a besoin est toujours un choix explicite de votre part, et la page vous prévient avant le téléchargement, pas après. Pour en savoir plus sur chaque format, consultez le <a href="/audio-formats">guide des formats audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
