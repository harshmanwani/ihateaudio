import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/m4a-converter.strings';

export default {
  slug: 'convertir-en-m4a',
  name: 'Convertir en M4A',
  title: 'Convertir MP3 en M4A en ligne : convertisseur AAC',
  description:
    'Convertissez un MP3, WAV ou FLAC en M4A (AAC) gratuitement, de 128 à 256 kbps. L’encodage se fait dans votre navigateur, rien n’est envoyé.',
  tagline: 'Créez un fichier M4A en AAC, plus efficace que le MP3 au même débit.',
  short: 'Convertissez un WAV, FLAC ou MP3 en M4A (AAC), le format d’Apple Music.',
  keywords: [
    'convertir mp3 en m4a',
    'convertir en m4a',
    'convertisseur mp3 en m4a',
    'transformer mp3 en m4a',
    'convertir wav en m4a',
    'convertisseur aac',
    'mp3 en m4a',
  ],
  steps: [
    'Déposez un fichier MP3, WAV, FLAC, OGG ou Opus sur la page. Il est décodé dans votre navigateur, sans être envoyé nulle part.',
    'Choisissez un débit binaire dans la barre d’export. L’AAC à 128 kbps vaut à peu près un MP3 à 192 kbps : vous pouvez en général descendre d’un cran par rapport à ce que vous auriez choisi en MP3.',
    'Cliquez sur Convertir en M4A. Le premier M4A de votre session télécharge l’encodeur AAC, environ 31 Mo, et la page l’affiche comme une étape de progression séparée.',
    'Une fois chargé, l’encodeur reste en mémoire : les exports M4A suivants démarrent immédiatement.',
  ],
  faq: [
    {
      q: 'Quelle différence entre M4A, MP4, M4B et M4R ?',
      a: 'Aucune sur le fond. C’est le même conteneur MPEG-4, avec une extension différente selon le contenu. M4A veut dire audio seul. MP4 contient en général aussi de la vidéo. M4B est un livre audio, dont les lecteurs mémorisent la position. M4R est une sonnerie, le seul format qu’iOS accepte pour cet usage. M4P est un achat chiffré par FairPlay, qu’aucun outil ne peut convertir.',
    },
    {
      q: 'L’AAC est-il vraiment meilleur que le MP3, ou est-ce du marketing ?',
      a: 'Il est meilleur de façon mesurable, pour des raisons de conception. L’AAC utilise un seul banc de filtres MDCT propre, là où le MP3 utilise une structure hybride qui laisse fuir de l’énergie entre les bandes. Il dispose d’une mise en forme temporelle du bruit qui limite le pré-écho sur les attaques nettes, et il n’est pas tenu de rester compatible avec une norme de 1991. Dans les tests d’écoute, l’AAC à 128 kbps tient tête au MP3 à 160 ou 192 kbps.',
    },
    {
      q: 'Un M4A se lit-il sur Android et Windows ?',
      a: 'Oui. Le décodage AAC est intégré à toutes les versions d’Android et de Windows encore utilisées, ainsi qu’à tous les navigateurs, consoles de jeu et boîtiers de streaming actuels. Le problème de compatibilité des années 2000 a disparu. Les dernières exceptions sont les baladeurs MP3 bon marché et les autoradios d’avant 2010 environ.',
    },
    {
      q: 'Faut-il convertir ma bibliothèque MP3 en M4A pour gagner de la place ?',
      a: 'Non. L’AAC compresse mieux que le MP3 un enregistrement d’origine, mais vos MP3 ne sont plus des originaux. Les réencoder ajoute une seconde génération de perte à la première, et le résultat sonne moins bien que le MP3, quel que soit le débit binaire. Convertissez en M4A à partir de sources sans perte, ou pas du tout.',
    },
    {
      q: 'Le M4A gère-t-il la lecture sans blanc ?',
      a: 'Oui, et mieux que le MP3. Le conteneur MPEG-4 porte des listes d’édition, et iTunes écrit des valeurs explicites de délai d’encodeur : un lecteur conforme sait exactement quels échantillons sont du remplissage et les ignore. Les albums live et les mix DJ continus passent d’un morceau à l’autre sans le petit clic que produit souvent le MP3.',
    },
    {
      q: 'Quel débit binaire correspond à Apple Music ?',
      a: 'Apple Music diffuse en AAC à 256 kbps, et l’iTunes Store vend de l’AAC à 256 kbps depuis le passage sans DRM « iTunes Plus » en 2007. Choisir 256 ici correspond à ce qu’Apple juge suffisant pour son propre catalogue. 192 suffit à presque tout le monde, et 128 convient à une écoute courante sur le haut-parleur d’un téléphone ou des écouteurs.',
    },
    {
      q: 'Pourquoi la première conversion est-elle si longue ?',
      a: 'Aucun navigateur ne fournit d’encodeur AAC aux pages web, seulement un décodeur. L’encodage demande donc une version WebAssembly de ffmpeg d’environ 31 Mo, servie depuis ce site et non par un tiers. Elle se télécharge une fois par session, et chaque M4A suivant est rapide. Le MP3 et le WAV évitent complètement ce téléchargement.',
    },
  ],
  ui: {
    suffix: 'm4a',
    action: 'Convertir en M4A',
    panelHint:
      'L’AAC résiste mieux que le MP3 au même débit binaire : 128 kbps ici équivaut à peu près à 160 à 192 kbps en MP3.',
    title: 'Sortie AAC',
    titleHint: 'Réglez le débit binaire dans la barre d’export ci-dessous.',
    noteTitle: 'Un seul téléchargement, ensuite c’est rapide',
    noteText:
      'Les navigateurs savent décoder l’AAC mais aucun ne sait l’encoder. Le premier M4A que vous créez charge donc depuis ce site un convertisseur d’environ 31 MB. Votre audio ne quitte jamais l’onglet. Ensuite, le convertisseur reste en mémoire et les exports suivants démarrent immédiatement.',
    ruleOfThumb:
      'En règle générale, l’AAC un cran sous votre débit MP3 habituel sonne à peu près pareil : 128 kbps ici équivaut à un MP3 à 192 kbps, et 256 kbps correspond à ce que diffuse Apple Music.',
  },
  prose: `<h2>L’AAC devait remplacer le MP3, et techniquement il l’a fait</h2>
<p>L’Advanced Audio Coding a été normalisé en 1997 sous le nom MPEG-2 Part 7, puis étendu deux ans plus tard dans MPEG-4 Part 3, par un groupe qui comprenait Fraunhofer IIS, Dolby, Sony, AT&amp;T et Nokia, dont plusieurs des personnes qui avaient créé le MP3. L’objectif était un codec perceptif moderne, sans obligation de compatibilité avec quoi que ce soit, et cette liberté se voit. Cette page sert surtout à convertir un MP3 en M4A, ou mieux, un WAV ou un FLAC en M4A. Si vous voulez l’inverse, utilisez la page pour <a href="/mp3-converter">convertir en MP3</a>.</p>
<p>Le MP3 a hérité d’un banc de filtres polyphase à 32 bandes des couches MPEG précédentes, avec une MDCT ajoutée par-dessus : une structure hybride qui laisse fuir de l’énergie entre bandes voisines et gaspille des bits à se corriger. L’AAC utilise une seule MDCT propre, avec des fenêtres de 1024 échantillons qui passent à 128 quand le signal devient percussif. Il ajoute une mise en forme temporelle du bruit, qui place le bruit de quantification dans la partie forte d’une attaque au lieu de l’étaler vers l’arrière sous forme de pré-écho. Il accepte des fréquences de 8 à 96 kHz et jusqu’à 48 canaux, alors que le MP3 s’arrête en pratique à 48 kHz et deux canaux. Résultat : l’AAC demande environ deux tiers du débit du MP3 pour une qualité perçue équivalente.</p>
<h2>M4A est un nom de fichier, pas un format</h2>
<p>Le fichier écrit par cet outil est un conteneur MPEG-4 Part 14, le format de fichier média de base ISO, qui descend directement de la structure .mov de QuickTime d’Apple. Tout y est rangé dans des boîtes imbriquées : l’une contient les échantillons audio, d’autres la description de la piste, la table de temps, la liste d’édition et les métadonnées.</p>
<p>Apple a introduit l’extension .m4a avec iTunes 4 en 2003, uniquement pour que les gens et les logiciels distinguent un MP4 audio d’un MP4 avec vidéo, et l’habitude est restée. Avec .m4b, le même conteneur indique un livre audio dont il faut mémoriser la position. Avec .m4r, il indique à iOS une sonnerie. Avec .m4p, c’est un achat chiffré par FairPlay. Renommez l’un en l’autre et, hors DRM, les lecteurs l’acceptent en général. C’est exactement ainsi que fonctionnent les outils de création de sonnerie.</p>
<h2>Quand choisir autre chose</h2>
<p>Choisissez plutôt le MP3 si le fichier part vers un autoradio ou un baladeur d’avant 2010 environ, ou si vous ne voulez pas vous demander si l’appareil du destinataire suivra. Choisissez l’OGG Vorbis si l’audio est une ressource d’un projet Unity ou Godot, où c’est le format attendu. Choisissez l’Opus pour de la voix quand vous voulez le fichier le plus léger possible : sous 96 kbps, il fait nettement mieux que l’AAC. Choisissez le FLAC ou l’ALAC pour archiver, car l’AAC supprime définitivement des informations, quel que soit le débit choisi.</p>
<p>Et ne convertissez pas une bibliothèque déjà avec perte en M4A pour gagner de la place. L’avantage d’efficacité vaut pour l’encodage d’un enregistrement d’origine. Appliqué à un MP3, il compresse les défauts avec la musique et vous laisse avec un résultat moins bon qu’au départ.</p>`,
} satisfies ToolLocale<Ui>;
