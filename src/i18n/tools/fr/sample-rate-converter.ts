import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/sample-rate-converter.strings';

export default {
  slug: 'frequence-echantillonnage',
  name: 'Changer la fréquence d’échantillonnage',
  title: 'Fréquence d’échantillonnage : convertir en 44,1 ou 48 kHz',
  description:
    'Changez la fréquence d’échantillonnage d’un audio, de 8 à 96 kHz, avec un filtre anti-repliement. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Passez un audio en 16, 44,1 ou 48 kHz sans repliement, directement dans votre navigateur.',
  short: 'Convertissez un audio en 44,1 kHz, 48 kHz, 16 kHz ou une autre fréquence.',
  keywords: [
    'fréquence d’échantillonnage',
    'frequence d’echantillonnage',
    'convertir 44100 en 48000',
    'convertir un audio en 48 kHz',
    'convertir audio 44100 hz',
    'rééchantillonnage audio',
    'reechantillonnage audio',
    'changer fréquence d’échantillonnage',
  ],
  steps: [
    'Déposez votre fichier audio sur la page. Sa fréquence d’échantillonnage actuelle est lue dans l’en-tête du fichier et affichée en dessous.',
    'Choisissez la fréquence dont le système de destination a besoin : 16 kHz pour les modèles de reconnaissance vocale, 44,1 kHz pour le CD et la musique, 48 kHz pour tout ce qui part dans une vidéo.',
    'Lisez les avertissements. Choisir une fréquence plus haute que l’original n’ajoute aucun détail, et la page vous le dit clairement.',
    'Exportez en WAV ou en FLAC pour garder exactement la fréquence choisie, puis cliquez sur Convertir et télécharger. Le MP3 n’accepte qu’une liste fixe de fréquences et vous ramène à la plus proche.',
  ],
  faq: [
    {
      q: 'Passer à une fréquence plus haute améliore-t-il la qualité ?',
      a: 'Non. Suréchantillonner calcule des valeurs entre des échantillons qui existent déjà : on invente des valeurs plausibles, on ne récupère rien. Un enregistrement à 22 kHz converti en 96 kHz ne contient toujours rien au-dessus de 11 kHz, car rien au-dessus de 11 kHz n’a jamais été capté. La seule raison de suréchantillonner, c’est qu’un logiciel ou un appareil refuse la fréquence plus basse.',
    },
    {
      q: 'Quelle fréquence attendent les modèles de reconnaissance vocale ?',
      a: '16 kHz en mono, presque partout. Whisper et la plupart des autres modèles de voix rééchantillonnent tout en 16 kHz dès la première étape. Leur donner un fichier stéréo à 48 kHz leur fait seulement faire le travail. Convertir avant rend le fichier trois à six fois plus petit, sans effet sur la transcription.',
    },
    {
      q: 'Pourquoi 44,1 kHz, un chiffre aussi étrange ?',
      a: 'Il vient de la bande vidéo. Avant les enregistreurs audio numériques, les ingénieurs stockaient l’audio numérique comme une fausse image vidéo sur bande U-matic, à l’aide d’un adaptateur PCM. Trois échantillons par ligne utile donnaient 245 lignes à 60 trames par seconde en NTSC et 294 lignes à 50 trames en PAL. Les deux calculs donnent exactement 44 100. Le standard du CD l’a repris en 1980 et il est resté.',
    },
    {
      q: 'Qu’est-ce que le repliement, et cet outil l’évite-t-il ?',
      a: 'Quand vous baissez la fréquence d’échantillonnage, les fréquences au-dessus du nouveau plafond n’ont plus de place et se replient dans la zone audible sous forme de sifflements et de grain. Un bon convertisseur applique d’abord un filtre passe-bas raide pour les supprimer, et c’est le cas ici : un filtre sinc fenêtré, plat à 0,05 dB près jusqu’à 18 kHz aux fréquences du CD. Ce qui dépasse le nouveau plafond est supprimé. Un mixage brillant passé en 22,05 kHz perd sa dernière octave, mais elle ne se transforme pas en bruit.',
    },
    {
      q: 'Changer la fréquence change-t-il la hauteur ou la durée ?',
      a: 'Pas ici. Le rééchantillonnage recalcule les échantillons pour que l’audio dure le même temps à la nouvelle fréquence. Ce à quoi on pense souvent, c’est lire un fichier à une autre fréquence sans le recalculer, ce qui change à la fois la hauteur et la durée. C’est le rôle de l’outil pour changer la vitesse d’un audio, une autre page.',
    },
    {
      q: 'J’ai choisi 96 kHz, mais le MP3 sort en 48 kHz. Pourquoi ?',
      a: 'Le MP3 n’autorise que neuf fréquences : 8 ; 11,025 ; 12 ; 16 ; 22,05 ; 24 ; 32 ; 44,1 et 48 kHz. Toute autre valeur est ramenée à la fréquence autorisée la plus proche pendant l’encodage, et 96 kHz devient 48 kHz. Exportez en WAV ou en FLAC pour garder la fréquence exacte : les deux acceptent toutes les fréquences.',
    },
    {
      q: 'Qu’attendent les moteurs de jeu et les systèmes de téléphonie ?',
      a: 'Unity et Godot acceptent 44,1 ou 48 kHz et réduisent souvent eux-mêmes la fréquence des effets courts pour économiser la mémoire. Asterisk et la plupart des systèmes de VoIP veulent 8 kHz pour les codecs bande étroite ou 16 kHz pour la large bande. Les appareils embarqués et les bibliothèques audio pour microcontrôleurs exigent souvent 22,05 kHz ou 16 kHz en mono, et refusent tout le reste.',
    },
  ],
  ui: {
    suffix: 'reechantillonne',
    action: 'Convertir et télécharger',
    title: 'Fréquence d’échantillonnage',
    titleHint: 'Lue dans le fichier au chargement.',
    readingSpectrum: 'Lecture du spectre…',
    convertTo: 'Convertir en',
    rate8000: '8 kHz, téléphone, VoIP bande étroite',
    rate16000: '16 kHz, modèles vocaux, voix large bande',
    rate22050: '22,05 kHz, moitié du CD, audio embarqué',
    rate32000: '32 kHz, diffusion et DAT longue durée',
    rate44100: '44,1 kHz, standard du CD et de la musique',
    rate48000: '48 kHz, vidéo, cinéma et audio pro',
    rate96000: '96 kHz, production haute résolution',
    highestFrequency: 'Fréquence la plus haute possible',
    nyquist: 'La moitié de la fréquence d’échantillonnage, soit {half} à {rate}.',
    upsampleTitle: 'C’est un suréchantillonnage',
    mp3Title: 'Le MP3 ne peut pas stocker cette fréquence',
    ceilingLabel: 'plafond à {value} kHz',
    thisFileIs: 'Ce fichier est en {rate}.',
    emptyRoom:
      'Ce fichier ne contient rien au-dessus de {half}, donc la place en plus offerte par {ceiling} reste vide. Rien n’est perdu, rien n’est gagné.',
    notMoving: 'Le plafond ne bouge pas, le spectre reste intact.',
    sharedAbove:
      '{percent} % de ce fichier se trouve au-dessus de {ceiling}. Le convertisseur le filtre avant de rééchantillonner : il est supprimé au lieu de se replier dans la zone audible. {verdict}',
    inaudibleLoss: 'À ce niveau, rien d’audible ne disparaît. C’est pourquoi la voix se convertit proprement.',
    audibleLoss: 'C’est assez pour entendre des aigus plus ternes.',
    upsampleText:
      'Le fichier a été enregistré en {source}, il ne contient donc rien au-dessus de {half}. Le convertir en {rate} calcule de nouveaux échantillons entre ceux qui existent. Le fichier grossit, sans aucun détail qui n’a jamais été enregistré. Faites-le seulement si un logiciel ou un appareil exige la fréquence plus haute.',
    mp3Text:
      'Le MP3 n’accepte qu’une liste fixe de fréquences, et {rate} n’en fait pas partie. L’encodeur va rééchantillonner votre fichier une nouvelle fois, en {nearest}. Choisissez WAV ou FLAC dans la barre d’export pour garder la fréquence choisie.',
  },
  prose: `<h2>Ce que ce chiffre veut vraiment dire</h2>
<p>Un enregistrement numérique est une liste de mesures d’amplitude prises à intervalles fixes. La fréquence d’échantillonnage, c’est le nombre de mesures par seconde, et le théorème de Nyquist-Shannon en fixe la conséquence : la fréquence la plus haute qu’un enregistrement peut contenir vaut exactement la moitié de sa fréquence d’échantillonnage. À 44,1 kHz, le plafond est à 22,05 kHz, bien au-dessus des 20 kHz environ qu’entend une jeune oreille en bonne santé. À 8 kHz, le plafond est à 4 kHz. C’est pourquoi au téléphone le « s » et le « f » se ressemblent tant : l’énergie qui les distingue se trouve au-dessus de 4 kHz, et elle n’est tout simplement pas là.</p>
<p>Tout le reste en découle. Doubler la fréquence ne rend pas l’audio deux fois meilleur. Cela déplace un plafond déjà au-dessus de votre audition, en doublant la place sur le disque et le coût du traitement. Les fréquences élevées servent vraiment en production : les effets qui créent de nouvelles harmoniques, distorsion, saturation, compression agressive, ont alors de la place avant de se replier vers le bas.</p>
<h2>Pourquoi les fréquences standard ont ces valeurs</h2>
<p>Le 44,1 kHz est un héritage du matériel vidéo des années 1970. Les enregistreurs audio numériques n’existaient pas, et les ingénieurs écrivaient l’audio numérique sur des bandes vidéo U-matic, comme une image, à l’aide d’un adaptateur PCM. Trois échantillons par ligne utile donnaient 44 100 échantillons par seconde, en NTSC comme en PAL. Quand le standard du Compact Disc a été écrit en 1980, il a repris la fréquence des masters existants.</p>
<p>Le 48 kHz vient de la vidéo professionnelle et du cinéma, où il se divise bien par les fréquences d’images et laisse un peu plus de place aux filtres anti-repliement. C’est toujours la valeur par défaut de tous les logiciels de montage vidéo. Le 32 kHz a servi à la diffusion et au mode longue durée du DAT. Le 22,05 kHz, exactement la moitié de 44,1, a été le cheval de trait du multimédia des années 1990 et se retrouve encore dans les systèmes embarqués. Le 16 kHz est la fréquence de la voix large bande, adoptée par l’AMR-WB puis par presque tous les modèles de reconnaissance vocale, comme celui de l’outil pour <a href="/audio-transcriber">transcrire un audio</a>. Et le 8 kHz, c’est le réseau téléphonique, inchangé depuis l’arrivée des liaisons numériques dans les années 1960.</p>
<h2>Ce que coûte une baisse de fréquence</h2>
<p>Baisser la fréquence a un prix. Tout ce qui dépasse le nouveau plafond doit d’abord être supprimé. Sinon, ce contenu ne disparaît pas : il se replie dans la zone audible sous forme de tons sans rapport avec la musique. Une cymbale scintillante devient un trémolo métallique, les sifflantes deviennent du grain. Un bon convertisseur applique un filtre passe-bas raide avant de supprimer des échantillons, précisément pour éviter cela.</p>
<p>Cet outil le fait. Il rééchantillonne avec un filtre sinc fenêtré, plat à 0,05 dB près jusqu’à 18 kHz aux fréquences du CD, qui supprime ce que la nouvelle fréquence ne peut pas contenir avant de retirer le moindre échantillon. Ce qu’il ne peut pas faire, c’est garder cette bande : une musique brillante passée en 22,05 kHz ou moins perd tout ce qui dépasse environ 10 kHz. Pour la voix, les messages vocaux et tout ce qui part vers un modèle de transcription, il n’y a rien à perdre là-haut. Si vous cherchez à changer la durée ou la hauteur d’un fichier, c’est un autre travail : utilisez l’outil pour <a href="/speed-changer">changer la vitesse d’un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
