import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/android-ringtone-maker.strings';

export default {
  slug: 'sonnerie-android',
  name: 'Créer une sonnerie Android',
  title: 'Mettre une musique en sonnerie Android : MP3 en ligne',
  description:
    "Coupez une chanson pour en faire une sonnerie Android et téléchargez-la en MP3, avec les étapes pour Samsung, Pixel et les autres. Gratuit, sans envoi.",
  tagline: 'Coupez une sonnerie, enregistrez le MP3, c’est fait. Pas de limite de durée ici.',
  short: 'Créez une sonnerie MP3 pour n’importe quel téléphone Android.',
  keywords: [
    'mettre une musique en sonnerie android',
    'créer sonnerie android',
    'creer sonnerie android',
    'mettre une musique en sonnerie samsung',
    'sonnerie personnalisée android',
    'sonnerie mp3',
    'sonnerie samsung',
    'sonnerie pixel',
  ],
  steps: [
    "Déposez le morceau sur la page. Le fichier est décodé par le navigateur lui-même : rien n’est envoyé et il n’y a pas de file d’attente.",
    "Faites glisser les poignées sur le passage qui vous intéresse. Android n’impose aucune limite de durée, mais un appel ne sonne qu’environ 25 secondes avant de basculer sur la messagerie : la suite n’est jamais entendue.",
    "Écoutez la sélection en boucle et vérifiez la première seconde. C’est la partie qui doit être reconnaissable depuis une poche.",
    "Ajoutez un fondu en sortie si l’extrait se termine brusquement, puis cliquez sur Télécharger la sonnerie pour enregistrer un MP3.",
    "Copiez le MP3 sur votre téléphone et ajoutez-le depuis les Paramètres. Le chemin exact des menus pour Samsung, Pixel et les autres téléphones Android s’affiche sous l’outil une fois le fichier enregistré.",
  ],
  faq: [
    {
      q: 'Y a-t-il une limite de durée sur Android ?',
      a: "Non. Android accepte sans problème un fichier de dix minutes comme sonnerie. La limite pratique, c’est qu’un appel sans réponse sonne environ 25 à 30 secondes avant de basculer sur la messagerie : la fin n’est donc jamais jouée. Visez entre 15 et 30 secondes.",
    },
    {
      q: 'Pourquoi du MP3 et pas du M4R ?',
      a: "Le M4R est une convention propre à Apple, et les sélecteurs de sonnerie Android ne l’affichent en général pas. Android lit le MP3, l’OGG, le M4A, le WAV et le FLAC pour les sonneries, et le MP3 fonctionne sans discussion sur tous les téléphones sortis depuis quinze ans. Il s’encode aussi instantanément ici, sans télécharger de convertisseur.",
    },
    {
      q: "J’ai copié le fichier sur mon téléphone, mais il n’apparaît pas dans la liste des sonneries.",
      a: "Deux causes probables. Soit l’analyseur de médias ne l’a pas encore indexé (un redémarrage force une nouvelle analyse), soit le fichier se trouve dans un dossier que le sélecteur ne parcourt pas. La solution fiable consiste à oublier les dossiers et à utiliser le bouton plus, ou « Ajouter une sonnerie », dans le sélecteur de sonnerie : il ouvre un explorateur de fichiers qui vous laisse choisir le fichier où qu’il soit, en général dans Téléchargements.",
    },
    {
      q: 'Quelle différence entre un Samsung et un Pixel ?',
      a: "Seulement le vocabulaire. Sur un Samsung sous One UI, le chemin est Paramètres → Sons et vibrations → Sonnerie, puis le bouton plus en haut à droite. Sur un Pixel, c’est Paramètres → Son et vibreur → Sonnerie du téléphone → Mes sons, puis le bouton plus. Les deux ouvrent le même sélecteur de fichiers du système.",
    },
    {
      q: 'Puis-je choisir une sonnerie différente pour un contact ?',
      a: "Oui, et c’est l’usage le plus utile d’une sonnerie personnalisée. Ouvrez l’app Contacts, choisissez la personne, touchez Modifier ou le menu à trois points, puis l’option de sonnerie. Une sonnerie propre à un contact remplace celle par défaut, et vous savez qui appelle sans regarder.",
    },
    {
      q: 'Puis-je utiliser le même fichier pour les notifications ou les alarmes ?',
      a: "Oui. Android n’associe pas un fichier à un usage : un même MP3 peut servir de sonnerie, de son de notification et d’alarme. Coupez cependant un extrait bien plus court pour les notifications. Deux à quatre secondes, c’est bien : au-delà, le son devient pénible dès le dixième message de la journée.",
    },
    {
      q: 'Un téléphone double SIM permet-il une sonnerie par carte SIM ?',
      a: "Sur la plupart des versions d’Android, oui. Quand les deux cartes sont actives, l’entrée Sonnerie des Paramètres se divise en une ligne par SIM, et chaque ligne accepte son propre fichier. Les étapes pour ajouter le fichier sont par ailleurs identiques.",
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
    lengthHint: "Pas de limite, mais un appel s’arrête de sonner au bout d’environ 25 secondes.",
    fadeOut: 'Fondu en sortie à la fin',
    fadeLength: 'Durée du fondu',
    fadeLengthAria: 'Durée du fondu en sortie, en secondes',
    longNote:
      "Cette sélection dure plus longtemps qu’un appel ne sonne. Android l’accepte, mais la dernière partie ne s’entendra que si l’on laisse sonner jusqu’à la messagerie.",
    installHeading: 'Définir le MP3 comme sonnerie',
    installGet:
      "Copiez le fichier sur le téléphone. Si vous l’avez téléchargé sur le téléphone, il est déjà dans Téléchargements. Depuis un ordinateur, utilisez un câble USB, Google Drive, le Partage à proximité, ou envoyez-le-vous par e-mail : tout ce qui laisse un vrai fichier dans le stockage, et pas un lien de streaming.",
    installOpen: 'Ouvrez le réglage de sonnerie de votre téléphone :',
    samsungLabel: 'Samsung (One UI) :',
    samsungPath: 'Paramètres → Sons et vibrations → Sonnerie.',
    pixelLabel: 'Pixel (Android standard) :',
    pixelPath: 'Paramètres → Son et vibreur → Sonnerie du téléphone → Mes sons.',
    otherLabel: 'Xiaomi, OnePlus, Motorola et les autres :',
    otherPath:
      "Paramètres → Son (ou Son et vibration) → Sonnerie. Les mots changent, l’écran reste le même.",
    installAdd:
      "Touchez le bouton plus, en général en haut à droite sur Samsung, en bas de la liste sur Pixel, et choisissez le MP3 dans Téléchargements. C’est l’étape qui compte : elle copie le fichier dans la bibliothèque de sonneries du système. C’est pour cela qu’elle fonctionne même si le fichier se trouve dans un dossier que le sélecteur n’aurait jamais parcouru.",
    installSave:
      "Sélectionnez la nouvelle sonnerie et confirmez avec Enregistrer ou le geste de retour. Elle apparaît désormais dans la liste de façon permanente, à côté des sonneries intégrées.",
    installHint:
      "Pour un seul contact : Contacts → la personne → Modifier ou le menu à trois points → l’option de sonnerie. Pour un son de notification, le même fichier apparaît dans le réglage du son des notifications, dans la même section Son des Paramètres.",
  },
  prose: `<h2>Android se moque du nom du fichier</h2>
<p>Cette page sert à mettre une musique en sonnerie Android. Pour un iPhone, qui demande un fichier M4R et une limite de 30 secondes, utilisez l’outil pour <a href="/ringtone-maker">créer une sonnerie iPhone</a>.</p>
<p>Une sonnerie Android n’est qu’un fichier audio. Pas de conteneur spécial, pas d’extension réservée, rien qui ressemble au tour de passe-passe du M4R qu’exigent les iPhone. Le système lit le MP3, l’OGG, le M4A, le WAV et le FLAC pour les sonneries, et il identifie un fichier en interrogeant son décodeur, pas en lisant les trois dernières lettres du nom.</p>
<p>C’est pour cela que cette page exporte uniquement du MP3. Il s’encode instantanément dans le navigateur, sans convertisseur à télécharger, il se lit sur toutes les versions d’Android encore utilisées, et un extrait de 30 secondes à 192 kbps pèse moins d’un mégaoctet. Une sonnerie sans perte n’aurait aucun intérêt : aucun haut-parleur de téléphone ne rend la différence, et le fichier serait vingt fois plus lourd pour un son que l’on entend à l’autre bout d’une pièce.</p>
<h2>Quelle durée pour une sonnerie</h2>
<p>Il n’y a pas de limite technique, et c’est justement pour cela que l’on se trompe souvent. L’opérateur bascule un appel sans réponse sur la messagerie au bout d’environ 25 secondes, et la plupart des gens attrapent leur téléphone en cinq. Une sonnerie de 90 secondes n’est pas une sonnerie plus longue : c’est une sonnerie de 25 secondes suivie d’une minute d’audio que personne n’a jamais entendue.</p>
<p>Coupez entre 15 et 30 secondes, et placez la partie reconnaissable au début. Les refrains chantés et les riffs fonctionnent. Les intros d’ambiance et les montées lentes non, car l’appel est décroché avant qu’elles arrivent. Écoutez la sélection en boucle et prêtez attention au raccord. Une sonnerie se répète jusqu’à ce qu’on décroche : le passage de la fin au début s’entend aussi souvent que l’extrait lui-même. Un court <a href="/fade-in-out">fondu audio</a> en sortie adoucit ce raccord et fait paraître voulue une coupe arbitraire.</p>
<h2>Où Android range les sonneries, et pourquoi cela a changé</h2>
<p>Les anciennes versions d’Android attendaient les sonneries dans un dossier <code>Ringtones</code> du stockage interne ou d’une carte SD, et un analyseur de médias indexait tout ce qu’il y trouvait. Beaucoup de guides conseillent encore de créer ce dossier. Cela fonctionne en général, mais ce n’est plus le mécanisme sur lequel le système s’appuie.</p>
<p>Android 10 a introduit le stockage cloisonné (scoped storage), qui empêche les apps de parcourir tout le système de fichiers et confie le choix des sonneries au sélecteur de fichiers du système. Le bouton plus de la liste des sonneries ouvre ce sélecteur, copie votre fichier dans la bibliothèque de sonneries du téléphone et l’enregistre correctement. C’est une étape de plus, et elle supprime toutes les questions de dossier, tous les « pourquoi mon fichier n’apparaît pas », et toute attente de l’analyseur de médias. Utilisez-la même si l’astuce du dossier aurait fonctionné.</p>
<p>Une conséquence utile à connaître : comme le fichier est copié dans la bibliothèque de sonneries, supprimer ensuite l’original de Téléchargements ne retire pas la sonnerie. Vous pouvez faire le ménage dans vos téléchargements sans risque.</p>`,
} satisfies ToolLocale<Ui>;
