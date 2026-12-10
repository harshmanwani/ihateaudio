import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ringtone-maker.strings';

export default {
  slug: 'sonnerie-iphone',
  name: 'Créer une sonnerie iPhone',
  title: 'Créer une sonnerie iPhone en ligne : fichier M4R gratuit',
  description:
    "Créez une sonnerie iPhone à partir d’une chanson et téléchargez-la en M4R. La limite de 30 secondes est appliquée, avec le guide d’installation pas à pas.",
  tagline: 'Coupez une sonnerie, obtenez un M4R, et suivez le guide pour l’installer.',
  short: "Créez une sonnerie iPhone au format M4R à partir de n’importe quelle chanson.",
  keywords: [
    'créer sonnerie iphone',
    'creer sonnerie iphone',
    'créer une sonnerie',
    'mettre une musique en sonnerie iphone',
    'sonnerie m4r',
    'créer une sonnerie iphone à partir d\'un mp3',
    'sonnerie personnalisée iphone',
  ],
  steps: [
    "Déposez la chanson sur la page. Elle est lue directement depuis votre disque : un mix inédit est ici aussi privé que dans votre propre dossier de musique.",
    "Faites glisser les poignées sur la partie qui vous intéresse. La sélection est limitée à 30 secondes, car iOS refuse d’installer une sonnerie plus longue. L’outil coupe pour vous, au lieu de vous laisser le découvrir après la synchronisation.",
    "Appuyez sur Lire avec la boucle activée et écoutez la première seconde. Une sonnerie se juge presque entièrement à son début : faites-la commencer sur un temps fort, pas au milieu d’un mot.",
    "Activez le fondu en sortie si l’extrait s’arrête au milieu d’une phrase, puis cliquez sur Télécharger la sonnerie pour obtenir un fichier M4R.",
    "Synchronisez le M4R avec l’iPhone par le Finder sur macOS ou par iTunes sur Windows. Les instructions complètes s’affichent sous l’outil une fois le fichier enregistré.",
  ],
  faq: [
    {
      q: 'Pourquoi la limite est-elle de 30 secondes ?',
      a: "C’est iOS qui l’impose, pas cette page. Une sonnerie de plus de 30 secondes est acceptée par la synchronisation mais n’apparaît jamais dans Réglages → Sons et vibrations, et vous finissez par chercher la panne d’un fichier qui ne pouvait pas fonctionner. L’outil limite donc la sélection : c’est pour cela que la poignée de fin cesse de suivre votre curseur à la demi-minute.",
    },
    {
      q: "Qu’est-ce qu’un fichier M4R, au juste ?",
      a: "Un flux audio AAC dans un conteneur MP4, octet pour octet la même chose qu’un M4A. iOS décide si un fichier est une chanson ou une sonnerie uniquement d’après son extension : c’est pour cela que renommer un M4A en M4R fonctionne, et que renommer un MP3 ne fonctionne pas. Le conteneur doit être un MP4 dès le départ.",
    },
    {
      q: 'Puis-je installer la sonnerie directement depuis mon iPhone ?',
      a: "Non, et personne d’autre ne le peut non plus. Safari sur iOS télécharge sans problème le .m4r dans l’app Fichiers, mais iOS ne propose aucun chemin de Fichiers vers la liste des sonneries. Les deux seules méthodes prises en charge sont la synchronisation depuis un ordinateur, ou l’import de l’audio dans GarageBand sur le téléphone avec Partager → Sonnerie. Un site qui affirme le contraire décrit une étape qui n’existe pas.",
    },
    {
      q: "Pourquoi cet outil met-il plus de temps que l’outil pour couper un audio ?",
      a: "Les navigateurs incluent un décodeur AAC, mais pas d’encodeur AAC : écrire un vrai M4R demande donc un encodeur complet. Le premier export télécharge une version WebAssembly de ffmpeg (environ 31 Mo), que le navigateur garde ensuite en cache : une deuxième sonnerie s’exporte immédiatement. Un iPhone antérieur à iOS 16.4 ne peut pas faire tourner cette version : la page utilise alors seulement l’encodeur AAC de ffmpeg, un téléchargement d’environ 200 Ko qui écrit le même M4R. L’audio ne quitte jamais votre appareil : c’est le code qui vient au fichier.",
    },
    {
      q: "D’où vient le nom affiché dans la liste des sonneries ?",
      a: "Du nom du fichier, sans l’extension. Le fichier téléchargé reprend le nom de votre fichier source suivi de « -sonnerie » : renommez-le avant la synchronisation si vous voulez un nom plus propre dans la liste. Le renommer ensuite sur le téléphone est impossible sans refaire une synchronisation.",
    },
    {
      q: 'Un M4R fonctionne-t-il sur un téléphone Android ?',
      a: "Non. Android ne reconnaît pas cette extension, et la plupart des sélecteurs de sonnerie n’affichent même pas le fichier. Utilisez plutôt l’outil pour créer une sonnerie Android, qui produit un MP3 et n’a pas de limite de durée.",
    },
    {
      q: 'Puis-je utiliser le même fichier comme son de SMS ou d’alarme ?',
      a: "Oui. Les sons synchronisés sur un iPhone apparaissent dans toutes les listes de sons : le même M4R peut être choisi pour la sonnerie, le son des SMS ou les nouveaux messages vocaux. Pour un son de SMS, coupez plutôt deux ou trois secondes. Une alerte de 30 secondes répétée toute la journée lasse vite.",
    },
  ],
  ui: {
    suffix: 'sonnerie',
    action: 'Télécharger la sonnerie',
    title: 'Sonnerie',
    selectionHint: 'Faites glisser les poignées ou saisissez les temps exacts.',
    start: 'Début',
    end: 'Fin',
    length: 'Durée',
    lengthHint: "30 secondes maximum. iOS n’affiche pas une sonnerie plus longue.",
    fadeOut: 'Fondu en sortie à la fin',
    fadeLength: 'Durée du fondu',
    fadeLengthAria: 'Durée du fondu en sortie, en secondes',
    limitTitle: 'Limité à 30 secondes',
    limitBody:
      "iOS n’installe que les sonneries de 30 secondes ou moins. Une sonnerie plus longue se synchronise sans erreur puis n’apparaît jamais dans la liste des sons : la sélection est donc limitée ici. Déplacez la poignée de début pour choisir les 30 secondes que vous gardez.",
    encoderNote:
      "Le M4R demande un vrai encodeur AAC, que les navigateurs n’incluent pas. Le premier export en télécharge un (environ 31 MB, ou 200 KB sur les iPhone antérieurs à iOS 16.4) et le garde en cache : la sonnerie suivante est immédiate. Votre audio n’est toujours pas envoyé.",
    installHeading: 'Installer la sonnerie sur votre iPhone',
    installWarn:
      "Il est impossible d’installer une sonnerie personnalisée depuis un navigateur sur iOS. Safari peut enregistrer le .m4r dans Fichiers, mais iOS ne donne à Fichiers aucun accès à la liste des sonneries. Il vous faut un ordinateur ou GarageBand. Les deux méthodes sont décrites ci-dessous.",
    macHeading: 'Avec un Mac (macOS Catalina 10.15 ou plus récent)',
    macSteps: [
      "Copiez le fichier .m4r sur le Mac si vous l’avez téléchargé ailleurs.",
      "Branchez l’iPhone avec un câble et ouvrez le Finder. Le téléphone apparaît dans la barre latérale, sous Emplacements. Cliquez dessus et, si le téléphone vous le demande, confirmez que vous faites confiance à cet ordinateur.",
      "Faites glisser le fichier .m4r depuis le Finder directement sur l’iPhone dans la barre latérale. La copie prend une ou deux secondes. Il n’y a pas d’onglet Sons séparé dans le Finder.",
      'Sur le téléphone, ouvrez Réglages → Sons et vibrations → Sonnerie. La nouvelle sonnerie est en haut de la liste, au-dessus des sonneries intégrées.',
    ],
    windowsHeading: 'Avec Windows, ou macOS Mojave et versions antérieures',
    windowsSteps: [
      "Installez iTunes, ou l’app Appareils Apple sur Windows 11, puis ouvrez-la.",
      "Branchez l’iPhone et cliquez sur l’icône de l’appareil dans la barre d’outils.",
      'Dans la barre latérale, ouvrez la section des sonneries de l’appareil, puis faites glisser le fichier .m4r dans la liste.',
      'Cliquez sur Synchroniser. Une fois terminé, choisissez la sonnerie dans Réglages → Sons et vibrations → Sonnerie sur le téléphone.',
    ],
    phoneHeading: 'Sans aucun ordinateur',
    phoneSteps: [
      "Installez GarageBand depuis l’App Store. L’app est gratuite, et c’est la seule méthode prise en charge par Apple qui se passe de câble.",
      "GarageBand n’importe pas les fichiers .m4r. Convertissez d’abord votre extrait en M4A ou en MP3 avec le convertisseur audio, et enregistrez-le dans Fichiers.",
      "Créez un projet vide avec l’Enregistreur audio, ouvrez le navigateur de boucles (l’icône en forme de boucle), choisissez Fichiers et importez l’extrait.",
      "Revenez à Mes morceaux, maintenez le doigt sur le projet, choisissez Partager → Sonnerie, donnez-lui un nom et touchez Exporter. GarageBand applique la même limite de 30 secondes et propose de couper pour vous.",
    ],
    renameHint:
      "Le nom affiché dans la liste des sonneries est le nom du fichier sans son extension : renommez le fichier avant la synchronisation si vous voulez un nom plus court.",
  },
  prose: `<h2>Ce qu’est vraiment un fichier M4R</h2>
<p>Cet outil sert à créer une sonnerie iPhone. Pour mettre une musique en sonnerie sur un téléphone Samsung, Pixel ou un autre Android, utilisez l’outil pour <a href="/android-ringtone-maker">créer une sonnerie Android</a>, qui exporte un MP3.</p>
<p>Un M4R est un flux audio AAC dans un conteneur MP4, la même chose qu’un M4A, avec trois lettres différentes à la fin. iOS ne regarde jamais l’intérieur du fichier pour savoir ce que c’est : il regarde l’extension. C’est pour cela que renommer un M4A en M4R fonctionne, que renommer un MP3 en M4R ne fonctionne pas, et que le format des sonneries est moins un format qu’une convention de nommage restée en place.</p>
<p>Conséquence : il faut une étape d’encodage. Tous les navigateurs savent décoder l’AAC, puisqu’ils doivent lire des vidéos, mais aucun ne donne accès à un encodeur AAC depuis JavaScript. Produire un vrai M4R demande donc un véritable encodeur, et cette page charge une version WebAssembly de ffmpeg la première fois que vous en exportez un. C’est un téléchargement assez lourd, qui n’a lieu qu’une fois : le navigateur le garde ensuite en cache. Le décodage, la coupe et le fondu se font instantanément avant cette étape, et l’audio ne quitte jamais l’onglet : c’est l’encodeur qui vient à votre fichier, pas votre fichier qui part vers un serveur.</p>
<h2>Choisir 30 secondes qui fonctionnent comme sonnerie</h2>
<p>Une sonnerie n’est pas une chanson courte. On l’entend depuis une poche, souvent à l’autre bout d’une pièce, et presque toujours moins longtemps qu’elle ne dure : la plupart des gens répondent ou coupent la sonnerie en cinq ou six secondes. Tout ce qui compte se trouve au début.</p>
<p>Il vaut donc mieux commencer sur un temps fort, avec quelque chose de reconnaissable tout de suite : un refrain chanté, un riff, un drop. Les longues intros, les notes tenues et les montées lentes sont perdues, car l’appel est décroché avant qu’elles aboutissent. Évitez de commencer sur une respiration ou un blanc : on croirait à un retard du téléphone plutôt qu’à une partie de la musique. Écoutez la sélection en boucle (le bouton de boucle du lecteur sert à cela) et concentrez-vous sur le raccord entre la fin et le début.</p>
<p>Le fondu en sortie compte moins qu’on ne le pense, car la sonnerie va rarement jusqu’au bout, mais il vaut la peine de l’activer quand l’extrait s’arrête au milieu d’une phrase. Deux secondes suffisent pour qu’une coupe arbitraire paraisse voulue, sans avaler la partie choisie. Pour préparer l’extrait plus finement avant, vous pouvez aussi <a href="/audio-trimmer">couper l’audio</a> ou ajouter un <a href="/fade-in-out">fondu audio</a>.</p>
<h2>Pourquoi iOS complique les choses</h2>
<p>Android traite une sonnerie comme un fichier audio ordinaire : placez un MP3 à un endroit que le téléphone voit, choisissez-le dans le sélecteur, c’est fait. iOS traite les sonneries comme une bibliothèque synchronisée : un fichier présent sur le téléphone n’est pas une sonnerie tant que quelque chose ne l’indique pas au système. Et rien dans iOS ne le fait. Ni l’app Fichiers, ni Safari, ni aucune page web, quoi qu’en disent ses instructions.</p>
<p>Les deux méthodes prises en charge par Apple sont la synchronisation depuis un ordinateur, qui fonctionne de la même façon sur Mac et sur PC une fois la bonne fenêtre trouvée, et GarageBand sur le téléphone, qui peut exporter n’importe quel projet en sonnerie. Aucune n’est difficile. Ce sont simplement des étapes en plus, qui existent parce que les sonneries restent l’un des derniers coins d’iOS jamais sortis du modèle de synchronisation avec un ordinateur.</p>`,
} satisfies ToolLocale<Ui>;
