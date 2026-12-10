import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ogg-converter.strings';

export default {
  slug: 'convertir-en-ogg',
  name: 'Convertir en OGG',
  title: 'Convertir MP3 en OGG en ligne : convertisseur Vorbis',
  description:
    'Convertissez un MP3, WAV ou FLAC en OGG Vorbis gratuitement, prêt pour Unity, Godot ou le web. L’encodage se fait dans votre navigateur.',
  tagline: 'Créez des fichiers OGG Vorbis pour vos jeux, vos sites et les plateformes libres.',
  short: 'Convertissez un MP3, WAV ou FLAC en OGG Vorbis pour Unity, Godot ou le web.',
  keywords: [
    'convertir mp3 en ogg',
    'convertir audio en ogg',
    'convertisseur ogg',
    'convertir wav en ogg',
    'mp3 en ogg',
    'ogg vorbis',
    'convertir en ogg',
  ],
  steps: [
    'Déposez un fichier MP3, WAV, FLAC, M4A ou Opus sur la page. Le décodage se fait dans l’onglet : rien n’est envoyé.',
    'Choisissez un débit binaire cible dans la barre d’export. Le Vorbis est efficace en milieu de plage : 128 à 192 kbps conviennent à la plupart des musiques.',
    'Cliquez sur Convertir en OGG. Le premier OGG de votre session charge l’encodeur Vorbis, environ 31 Mo, affiché comme une étape de progression séparée.',
    'Déposez le .ogg obtenu directement dans Unity, Godot ou un projet web. Les deux moteurs le traitent comme une ressource audio compressée native.',
  ],
  faq: [
    {
      q: 'L’OGG est-il un format ou un conteneur ?',
      a: 'Ogg est un conteneur, et Vorbis est le codec qu’il contient. Les deux vont si souvent ensemble que « OGG » veut dire « Ogg Vorbis » dans le langage courant, mais un fichier .ogg peut aussi contenir de l’Opus, du FLAC, du Speex ou de la vidéo Theora. Cet outil écrit du Vorbis, ce qu’attend presque toujours un programme qui demande un OGG.',
    },
    {
      q: 'Pourquoi l’OGG existe-t-il alors que le MP3 existait déjà ?',
      a: 'Parce que le MP3 était breveté. En septembre 1998, Fraunhofer et Thomson ont annoncé qu’ils feraient payer des redevances sur les encodeurs et décodeurs MP3, ce qui rendait le format inutilisable pour les logiciels libres et coûteux pour tous les autres. Xiph.Org a créé Vorbis comme remplaçant libre de droits et a publié la version 1.0 en juillet 2002, sous une licence de type BSD.',
    },
    {
      q: 'Quels logiciels préfèrent l’OGG ?',
      a: 'Unity compresse par défaut l’audio importé en Vorbis, et Godot utilise l’Ogg Vorbis comme ressource audio compressée standard. Minecraft livre ses sons en .ogg. Wikipédia et Wikimedia Commons exigent des formats sans brevet, donc l’audio y est en Ogg ou en WebM. Spotify diffuse depuis longtemps en Ogg Vorbis, à environ 96, 160 et 320 kbps selon le réglage de qualité.',
    },
    {
      q: 'Un fichier OGG se lit-il sur un iPhone ?',
      a: 'Pas de façon fiable. Apple a été le dernier grand acteur à adopter l’Ogg, et la prise en charge n’est arrivée dans Safari que récemment : les appareils plus anciens refusent le fichier. Si vous envoyez de l’audio à quelqu’un sur un appareil Apple sans savoir quelle version il utilise, envoyez plutôt un M4A ou un MP3.',
    },
    {
      q: 'Le Vorbis est-il meilleur que le MP3 au même débit binaire ?',
      a: 'Oui, en général nettement sous 160 kbps environ, et il n’applique jamais le filtrage passe-bas agressif qui rend le MP3 terne à faible débit. En milieu de plage, il est à peu près comparable à l’AAC. L’Opus fait mieux que les deux, et c’est pourquoi le Vorbis n’évolue plus beaucoup, en dehors des moteurs de jeu qui l’ont adopté comme standard.',
    },
    {
      q: 'Pourquoi le Vorbis est-il normalement à débit variable ?',
      a: 'L’encodeur est conçu autour d’une échelle de qualité de -1 à 10 et non d’un débit fixe : il dépense des bits là où la musique est complexe et en économise ailleurs. Le débit binaire que vous choisissez ici fixe la qualité qui donne ce débit en moyenne sur un audio typique. Une musique dense peut donc dépasser de 28 % au maximum à 44,1 ou 48 kHz, et la voix sort en général plus légère. Le Vorbis peut aussi tenir un débit strict, mais l’encodage était trois à huit fois plus lent dans nos tests, et cette page ne le fait donc pas. La taille affichée avant le téléchargement prévoit le cas le plus lourd.',
    },
  ],
  ui: {
    suffix: 'ogg',
    action: 'Convertir en OGG',
    panelHint:
      'Le Vorbis est proche de l’AAC en qualité. 128 kbps est le choix courant pour l’audio des jeux et du web.',
    title: 'Sortie Vorbis',
    titleHint: 'Le débit binaire se règle dans la barre d’export ci-dessous.',
    noteTitle: 'L’encodeur Vorbis se charge une fois',
    noteText:
      'Aucun navigateur n’intègre d’encodeur Vorbis : le premier OGG de votre session charge depuis ce site un convertisseur d’environ 31 MB. L’audio lui-même ne quitte jamais l’onglet, et chaque OGG suivant s’encode sans autre attente.',
    enginesNote:
      'Les moteurs de jeu sont la destination la plus fréquente de ces fichiers. Unity et Godot acceptent directement les .ogg et ne les recompressent pas : ce que vous exportez ici est ce qui sera livré.',
  },
  prose: `<h2>Un codec conçu pour être libre</h2>
<p>Le Vorbis existe à cause d’une annonce sur les licences. En septembre 1998, Fraunhofer et Thomson ont fait savoir que les encodeurs et décodeurs MP3 étaient soumis à des redevances. Le format audio dominant devenait inaccessible aux logiciels libres et représentait un coût permanent pour tous les autres. Christopher Montgomery, qui travaillait déjà depuis plusieurs années sur le codage audio, a réorienté ses travaux vers un codec volontairement libre de droits, et a fondé autour de lui ce qui est devenu la fondation Xiph.Org. Vorbis 1.0 est sorti en juillet 2002, sous une licence de type BSD et sans aucun brevet. Cette page sert à convertir un MP3 en OGG, ou un WAV ou un FLAC en OGG. Pour la conversion inverse, OGG en MP3, utilisez la page pour <a href="/mp3-converter">convertir en MP3</a>.</p>
<p>Ogg est l’autre moitié : un conteneur de diffusion généraliste issu du même projet, conçu pour qu’un décodeur retrouve les limites des trames dans un flux qu’il a rejoint en cours de route. Il contient le plus souvent du Vorbis, mais aussi de l’Opus, du FLAC sans perte, du Speex et la vidéo Theora. Parler d'« un OGG » est donc un peu imprécis, comme appeler un MP4 « une vidéo ».</p>
<h2>Ce que le Vorbis fait différemment</h2>
<p>Le Vorbis divise chaque bloc de spectre en deux parties codées séparément : un « plancher » grossier qui décrit l’enveloppe spectrale générale, et un « résidu » qui porte la structure fine posée dessus. Les deux sont codés à l’aide de dictionnaires de quantification vectorielle, et, fait rare, ces dictionnaires ne sont pas fixés par la norme : ils sont écrits dans l’en-tête de chaque fichier. Ce choix a permis aux encodeurs de s’améliorer pendant des années sans casser un seul décodeur existant. C’est pour cela qu’un fichier Vorbis créé aujourd’hui se lit dans un décodeur de 2003.</p>
<p>Cela rend aussi le Vorbis naturellement à débit variable. Son réglage natif est un niveau de qualité de -1 à 10, où 3 donne environ 112 kbps, 5 environ 160 et 8 environ 256, selon le contenu. Cette page demande un débit binaire, et l’encodeur le traduit en la qualité qui donne ce débit en moyenne sur un audio typique : le fichier suit donc toujours la musique. Dans nos tests à 44,1 kHz, une musique dense a dépassé le chiffre de 28 % au maximum, et la plupart des voix sont restées en dessous. Le Vorbis a aussi un mode géré qui tient le débit à quelques pourcents près, mais il encodait trois à huit fois plus lentement, et cette page le laisse donc désactivé. La taille affichée avant le téléchargement tient compte de ce dépassement.</p>
<h2>Où l’OGG a sa place, et où il ne l’a pas</h2>
<p>Les moteurs de jeu sont le cas le plus solide. La compression par défaut de Unity pour l’audio importé est le Vorbis, Godot traite l’Ogg Vorbis comme sa ressource audio compressée standard, et les deux le décodent assez facilement pour jouer des dizaines de sons en même temps. Les plateformes ouvertes viennent ensuite : les projets Wikimedia exigent des formats sans brevet, l’Ogg y est donc le format audio courant, et une grande partie des bureaux Linux part du principe qu’il fonctionne.</p>
<p>En dehors de ces usages, réfléchissez avant de choisir l’OGG. Apple a refusé l’Ogg pendant vingt ans, et les iPhone et iPad plus anciens ne peuvent tout simplement pas ouvrir le fichier. Les autoradios et les baladeurs ne le peuvent presque jamais. Les téléphones n’ont pas de décodeur Vorbis matériel, et une longue écoute consomme plus de batterie qu’en AAC. Pour un nouveau projet où vous maîtrisez les deux bouts, l’Opus est meilleur sur presque tous les points. Le vrai avantage du Vorbis aujourd’hui, c’est l’énorme quantité de logiciels déjà conçus pour l’attendre. Pour un appareil Apple, préférez la page pour <a href="/m4a-converter">convertir en M4A</a>.</p>`,
} satisfies ToolLocale<Ui>;
