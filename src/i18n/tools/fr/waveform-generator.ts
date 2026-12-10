import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/waveform-generator.strings';

export default {
  slug: "forme-d-onde",
  name: "Créer une image de forme d’onde",
  title: "Forme d’onde audio en image PNG : générateur en ligne",
  description:
    "Transformez un fichier audio en image PNG de forme d’onde pour une vidéo, une miniature ou un post. Couleurs, taille et style au choix, gratuit.",
  tagline: "Transformez un morceau en image de forme d’onde vraiment utilisable.",
  short: "Créez une image PNG de forme d’onde à partir de n’importe quel audio.",
  keywords: [
    "forme d'onde audio",
    "forme d onde audio",
    "image de forme d'onde",
    "générateur de forme d'onde",
    "generateur forme d'onde",
    "waveform png",
    "waveform",
    "onde sonore image",
  ],
  steps: [
    "Déposez un fichier audio sur la page. La forme d’onde est dessinée à partir des échantillons décodés, pas d’une image d’aperçu : c’est la vraie forme de l’enregistrement.",
    "Choisissez une taille. Les préréglages couvrent les formats courants (bannière large, post carré, image vidéo complète), et vous pouvez aussi saisir vos propres dimensions.",
    "Choisissez un style, Barres, Pleine ou Ligne, puis réglez les deux couleurs. Activez le fond transparent si l’image doit être posée sur autre chose.",
    "L’aperçu se met à jour à chaque réglage et correspond exactement à l’image finale. Quand le résultat vous convient, cliquez sur « Télécharger le PNG ».",
  ],
  faq: [
    {
      q: "Quelle taille exporter ?",
      a: "Celle de l’endroit où l’image va servir. 1600 × 400 convient à un en-tête de page ou à une bannière de podcast, 1080 × 1080 à un post carré sur les réseaux sociaux, et 1920 × 1080 à une image vidéo complète pour un logiciel de montage. Exportez à la taille d’affichage finale ou plus grand. Agrandir un petit PNG après coup donne des bords flous, alors que réduire un grand PNG ne pose aucun problème.",
    },
    {
      q: "Le fond transparent est-il vraiment transparent ?",
      a: "Oui. Le PNG possède un canal alpha et le fond n’est pas peint : la forme d’onde se superpose à ce qui se trouve derrière dans un logiciel de montage ou de graphisme. Deux points d’attention : convertir le résultat en JPEG remplace la transparence par du noir, et une forme d’onde claire disparaît sur un fond clair. Choisissez la couleur pour la destination, pas pour l’aperçu de cette page.",
    },
    {
      q: "L’image montre-t-elle les canaux gauche et droit séparément ?",
      a: "Non. Chaque colonne prend le minimum et le maximum sur tous les canaux, donc un fichier stéréo donne une seule forme combinée. C’est ce que font presque toutes les images de forme d’onde. Pour dessiner les canaux séparément, divisez le fichier avec l’outil pour convertir la stéréo en mono, puis créez une image par canal.",
    },
    {
      q: "Pourquoi tout le morceau est-il tassé dans une seule image ?",
      a: "L’image couvre toujours tout le fichier, d’un bord à l’autre, quelle que soit sa durée. Un enregistrement d’une heure donne donc une image dans laquelle chaque mot occupe une fraction de pixel. Pour avoir du détail, coupez d’abord le passage qui vous intéresse, puis créez l’image à partir de lui.",
    },
    {
      q: "Quelle différence entre les trois styles ?",
      a: "Barres dessine une colonne arrondie par tranche, avec un espace entre chacune : c’est l’aspect familier des applications audio, et le plus lisible en petite taille. Pleine dessine une forme pleine qui passe par chaque crête, plus lisible en grand format et à l’impression. Ligne ne trace que l’enveloppe supérieure avec un trait : c’est le style le plus léger, idéal sur une photo ou une vidéo.",
    },
    {
      q: "Quelle taille maximale peut avoir l’image ?",
      a: "Cette page accepte jusqu’à 4000 pixels de côté, ce qui reste bien dans ce que les navigateurs peuvent allouer à un canvas. Au-delà d’environ 16384 pixels, un canvas échoue sans prévenir dans la plupart des navigateurs et produit une image vide. La limite fixée ici vous garde loin de ce seuil.",
    },
    {
      q: "Puis-je l’animer ou en faire une vidéo ?",
      a: "Pas ici. Cet outil produit une seule image PNG fixe. C’est en revanche un bon point de départ : exportez à la résolution de votre vidéo avec un fond transparent, placez l’image dans votre logiciel de montage, et animez-y un masque ou une tête de lecture.",
    },
  ],
  ui: {
    suffix: "forme-d-onde",
    presetBanner: "1600 × 400, bannière",
    presetSquare: "1080 × 1080, post carré",
    presetVideo: "1920 × 1080, image vidéo",
    presetLink: "1200 × 630, aperçu de lien",
    presetStrip: "800 × 200, petit bandeau",
    presetCustom: "Taille personnalisée",
    title: "Image",
    hint: "L’aperçu est le fichier que vous téléchargez, au pixel près.",
    sizePreset: "Taille prédéfinie",
    width: "Largeur (px)",
    height: "Hauteur (px)",
    style: "Style",
    bars: "Barres",
    filled: "Pleine",
    line: "Ligne",
    waveColour: "Couleur de la forme d’onde",
    backgroundColour: "Couleur du fond",
    background: "Fond",
    transparent: "Transparent",
    transparentHint:
      "L’aperçu s’affiche sur le fond de cette page : une forme d’onde claire y paraîtra pâle, mais elle se superposera correctement sur une vidéo sombre.",
    downloadPng: "Télécharger le PNG",
    previewAria: "Aperçu de l’image de forme d’onde",
  },
  prose: `<h2>Ce que montre une image de forme d’onde</h2>
<p>Une image de forme d’onde audio n’est pas le son dessiné en petit. Un enregistrement contient bien plus d’échantillons que l’image n’a de pixels en largeur : un morceau stéréo de trois minutes en compte environ seize millions. Chaque colonne de l’image doit donc résumer des milliers d’échantillons à la fois. Cet outil exporte ce résumé en PNG, prêt pour une vidéo, une miniature ou un post.</p>
<p>Le résumé utilisé ici est la paire des extrêmes : pour chaque colonne, l’échantillon le plus bas et le plus haut de la tranche. Tracer entre les deux fait qu’une attaque brève et isolée produit quand même un pic visible au lieu d’être noyée dans le calme qui l’entoure. C’est pour cela que ces images ont cet aspect. Cela veut aussi dire que l’image montre l’amplitude et rien d’autre. Vous y lisez où sont les passages forts, où tombent les silences et à peu près à quel point le son est compressé. Vous n’y lisez ni la hauteur des notes, ni la tonalité, ni les instruments, ni les mots, quoi qu’en disent les films.</p>
<p>Une conséquence surprend souvent : un master moderne très limité ressemble à une brique pleine, alors qu’un enregistrement dynamique paraît vivant et varié. C’est une vraie différence dans l’audio, pas un défaut de rendu, et c’est le moyen le plus rapide de voir à quel point un fichier est écrasé. Pour une mesure chiffrée, utilisez l’outil pour <a href="/loudness-meter">mesurer les LUFS</a>.</p>
<h2>Choisir une taille qui résiste à la plateforme</h2>
<p>Exportez à la taille d’affichage de l’image, ou plus grand. Agrandir un PNG après coup adoucit tous les bords, et une forme d’onde n’est faite que de bords. Réduire ne pose aucun problème.</p>
<p>Le rapport largeur sur hauteur compte plus que le nombre de pixels. Dans un carré de 1080 × 1080, la forme d’onde est courte et massive, ce qui donne un effet marqué. Le même audio en 1600 × 400 devient un ruban fin, plus décoratif. Aucun n’est meilleur, mais ce sont deux images différentes : choisissez la forme avant de vous soucier des couleurs. Si l’image va dans une vidéo, reprenez exactement la taille d’image de la vidéo et laissez le logiciel de montage la placer. Vous évitez ainsi un rééchantillonnage qui rendrait les barres floues.</p>
<p>L’image couvre toujours tout le fichier. Pour un extrait précis, <a href="/audio-trimmer">coupez l’audio</a> avant de créer l’image.</p>
<h2>Barres, pleine ou ligne</h2>
<p>Le style <strong>Barres</strong> laisse un espace entre les colonnes : il sacrifie du détail pour gagner en lisibilité. En petite taille, c’est le seul style qui reste lisible, car une forme pleine de 200 pixels de haut se transforme en tache. C’est aussi le style que tout le monde reconnaît comme « audio », puisque les éditeurs et les lecteurs de podcasts l’utilisent tous.</p>
<p>Le style <strong>Pleine</strong> trace une forme continue qui passe par chaque crête, en haut comme en bas. Il garde plus de détail et rend mieux à mesure que l’image grandit : c’est le bon choix pour l’impression, les grandes bannières et tous les visuels dont la texture de la forme d’onde est le sujet.</p>
<p>Le style <strong>Ligne</strong> ne trace que l’enveloppe supérieure, avec un trait dont l’épaisseur suit la hauteur de l’image. C’est de loin le plus léger visuellement : il fonctionne sur une photo ou une image vidéo où une forme pleine prendrait toute la place. Avec un fond transparent, c’est ce qui se rapproche le plus d’un habillage graphique en surimpression.</p>`,
} satisfies ToolLocale<Ui>;
