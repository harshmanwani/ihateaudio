import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/wav-converter.strings';

export default {
  slug: 'convertir-en-wav',
  name: 'Convertir en WAV',
  title: 'Convertir MP3 en WAV en ligne : 16, 24 ou 32 bits',
  description:
    'Convertissez un MP3, M4A, OGG ou FLAC en WAV gratuitement, en 16, 24 ou 32 bits. Le fichier est écrit dans votre navigateur, rien n’est envoyé.',
  tagline: 'Obtenez un WAV non compressé, prêt pour n’importe quel logiciel ou appareil.',
  short: 'Convertissez un MP3, M4A ou FLAC en WAV non compressé, en 16, 24 ou 32 bits.',
  keywords: [
    'convertir mp3 en wav',
    'convertir en wav',
    'convertir m4a en wav',
    'convertisseur wav',
    'mp3 en wav',
    'convertir mp3 en wav 16 bit',
    'convertir en wav gratuit',
  ],
  steps: [
    'Déposez un fichier MP3, M4A, OGG, FLAC ou Opus sur la page. Il est décodé dans l’onglet, rien n’est envoyé.',
    'Choisissez une résolution. 16 bits correspond au CD et à ce qu’attendent la plupart des logiciels, 24 bits à la pratique en studio, 32 bits écrit des valeurs en virgule flottante IEEE.',
    'Regardez la taille prévue. Le WAV n’est pas compressé, il grossit donc vite, et le chiffre affiché vous dit exactement à quelle vitesse.',
    'Cliquez sur Convertir en WAV. Le WAV ne demande aucun encodeur : le fichier est écrit dès le clic, sans attente.',
  ],
  faq: [
    {
      q: 'Convertir un MP3 en WAV améliore-t-il le son ?',
      a: 'Non, c’est impossible. Le WAV stocke exactement les échantillons qu’on lui donne, et les échantillons qui sortent d’un décodeur MP3 gardent tous les défauts ajoutés par l’encodeur MP3. Vous obtenez un fichier environ dix fois plus gros qui sonne exactement pareil. Convertissez en WAV parce qu’un logiciel l’exige, pas pour réparer quoi que ce soit.',
    },
    {
      q: 'Faut-il choisir 16, 24 ou 32 bits ?',
      a: 'Choisissez 16 bits sauf demande précise : c’est compatible partout et c’est la résolution du CD. Choisissez 24 bits pour envoyer des fichiers à un studio ou à un ingénieur de mastering, c’est la norme professionnelle. Choisissez 32 bits flottant quand le fichier repart directement dans un logiciel de musique et que vous voulez conserver exactement les valeurs internes du moteur, y compris ce qui dépasse la pleine échelle.',
    },
    {
      q: 'Exporter une source 16 bits en 24 bits l’améliore-t-il ?',
      a: 'Non. Les bits en plus ne sont que du remplissage. La résolution fixe la finesse avec laquelle les amplitudes sont décrites, et le détail qu’un fichier 24 bits pourrait contenir a été perdu à la création de la source. Une résolution plus élevée n’aide que pour un audio qui doit encore être traité, où la marge supplémentaire empêche les erreurs d’arrondi de s’accumuler.',
    },
    {
      q: 'Quelle taille aura le fichier ?',
      a: 'En stéréo non compressée à 44,1 kHz, comptez environ 10,1 Mo par minute en 16 bits, 15,1 Mo en 24 bits et 20,2 Mo en 32 bits flottant. Cela fait environ 600 Mo pour un entretien d’une heure en qualité CD. Si vous avez seulement besoin d’un format sans perte, et pas forcément non compressé, le FLAC contient exactement le même audio dans environ la moitié de la place.',
    },
    {
      q: 'Pourquoi mon WAV échoue-t-il au-delà d’environ 4 Go ?',
      a: 'Le WAV hérite ses tailles de blocs du conteneur RIFF, et ces tailles sont des entiers non signés de 32 bits. Le format plafonne donc juste sous 4 Go, soit environ six heures trois quarts en stéréo 16 bits à 44,1 kHz. Des extensions comme RF64 et Wave64 repoussent cette limite, mais elles sont peu prises en charge. Pour un enregistrement aussi long, divisez-le ou utilisez le FLAC.',
    },
    {
      q: 'Mes tags et ma pochette sont-ils conservés ?',
      a: 'Non. Le WAV n’a pas de système de tags standard fiable. Quelques programmes écrivent des blocs ID3 ou LIST, la plupart les ignorent. Le fichier produit ici contient l’audio et un en-tête de 44 octets, rien d’autre. Si les métadonnées comptent, le FLAC ou le M4A sont de bien meilleurs conteneurs.',
    },
    {
      q: 'La fréquence d’échantillonnage est-elle conservée ?',
      a: 'Oui. Le WAV accepte toutes les fréquences : celle de la source est celle du fichier obtenu, 44,1 kHz reste à 44,1 kHz et 96 kHz reste à 96 kHz. C’est une des raisons pour lesquelles le WAV est un format intermédiaire sûr, contrairement au MP3, limité à 48 kHz et moins.',
    },
  ],
  ui: {
    suffix: 'wav',
    action: 'Convertir en WAV',
    title: 'Réglages WAV',
    titleHint: 'PCM non compressé. Pas d’encodeur, pas d’attente.',
    bitDepth: 'Résolution',
    depth16: '16 bits',
    depth24: '24 bits',
    depth32: '32 bits flottant',
    dynamicRange: 'Plage dynamique',
    note16:
      'Entier 16 bits. Environ 96 dB de plage, la résolution du CD audio. Le choix sûr pour tout fichier destiné à un autre logiciel.',
    note24:
      'Entier 24 bits. Environ 144 dB de plage. La norme pour les échanges en studio, à choisir quand le fichier doit encore être traité.',
    note32:
      'Virgule flottante IEEE 32 bits. Stocke exactement ce que contient le moteur audio du navigateur, y compris tout ce qui dépasse la pleine échelle, mais certains appareils et anciens logiciels ne l’ouvrent pas.',
  },
  prose: `<h2>Le WAV est une enveloppe, pas un codec</h2>
<p>Un fichier WAV, c’est un en-tête de 44 octets suivi des échantillons bruts, dans l’ordre, sans aucune modification. Microsoft et IBM l’ont défini en 1991 dans la spécification Multimedia PC, à partir du RIFF, une variante du format IFF d’Electronic Arts. L’en-tête indique le nombre de canaux, le nombre d’échantillons par seconde et le nombre de bits par échantillon. Ensuite, ce ne sont que des nombres. Cette page sert surtout à convertir un MP3 en WAV, mais elle accepte aussi le M4A, l’OGG, le FLAC et l’Opus. Pour un fichier sans perte plus léger, utilisez la page pour <a href="/flac-converter">convertir en FLAC</a>.</p>
<p>C’est pour cela que le WAV s’ouvre partout et qu’il s’écrit instantanément : pas de compression à défaire, pas de codec à négocier. C’est aussi pour cela qu’il est peu pratique sur tout le reste. Il n’a pas d’emplacement reconnu pour le titre ou l’artiste, pas de pochette, pas d’indication pour la lecture sans blanc, et un plafond strict vers 4 Go, car les longueurs de blocs RIFF sont des entiers non signés de 32 bits.</p>
<h2>Ce que règle vraiment la résolution</h2>
<p>La résolution (bit depth) est la précision de chaque mesure d’amplitude, et elle correspond presque exactement à la plage dynamique : environ 6,02 dB par bit. Seize bits donnent environ 96 dB entre le signal le plus fort possible et le bruit de fond, bien plus que ce que permet tout lieu d’écoute en dehors d’une chambre anéchoïque. Vingt-quatre bits donnent environ 144 dB, ce qu’aucun micro ni convertisseur ne peut fournir non plus. Leur intérêt est la marge pendant la production, pas la fidélité à l’écoute.</p>
<p>Le 32 bits flottant est un cas à part. Au lieu d’entiers, il stocke des valeurs en virgule flottante IEEE : un échantillon peut dépasser la pleine échelle puis redescendre sans être écrêté. C’est exactement ainsi que fonctionnent les moteurs audio numériques, y compris celui de votre navigateur. Un WAV 32 bits flottant est donc une copie exacte, bit pour bit, de ce que contenait le moteur. C’est le bon choix pour un logiciel de musique, et le mauvais pour un sampler matériel, dont la moitié refusera le fichier.</p>
<h2>Quand le WAV vaut sa taille, et quand il ne la vaut pas</h2>
<p>Utilisez le WAV quand un logiciel ou un appareil exige du PCM non compressé : la plupart des samplers et boîtes à rythmes, les anciens serveurs vocaux et standards téléphoniques, la gravure de CD, les moteurs de jeu qui chargent de courts effets sonores sans vouloir dépenser de processeur pour les décoder, et les chaînes de diffusion basées sur le BWF, un WAV avec un bloc en plus pour le timecode et l’origine. Utilisez-le aussi comme format de travail entre deux modifications : l’absence de compression devient un avantage, rien ne se dégrade, peu importe le nombre d’enregistrements.</p>
<p>Ne l’utilisez pas pour diffuser. Dix mégaoctets par minute, c’est trop pour tout ce qui doit passer par un réseau, et le FLAC fournit les mêmes échantillons, vérifiables bit pour bit, dans environ la moitié de la place, avec de vraies métadonnées. Aujourd’hui, le seul argument du WAV face au FLAC est la compatibilité avec des appareils anciens ou exigeants, et cet argument reste valable assez souvent pour que le format soit partout.</p>`,
} satisfies ToolLocale<Ui>;
