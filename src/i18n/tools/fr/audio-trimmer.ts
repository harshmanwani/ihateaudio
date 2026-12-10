import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-trimmer.strings';

export default {
  slug: 'couper-audio',
  name: 'Couper un fichier audio',
  title: 'Couper audio en ligne : couper un MP3 ou une musique',
  description:
    'Coupez un fichier audio gratuitement dans votre navigateur : MP3, WAV ou M4A, au centième de seconde, sans inscription et sans rien envoyer.',
  tagline: 'Coupez n’importe quel audio dans votre navigateur. Le fichier ne quitte jamais votre appareil.',
  short: 'Gardez un extrait ou retirez un passage d’un MP3, d’une musique ou d’une note vocale.',
  keywords: [
    'couper audio',
    'couper mp3',
    'couper une musique',
    'couper un audio en ligne gratuit',
    'couper un fichier audio',
    'decouper audio',
    'rogner audio',
  ],
  steps: [
    'Déposez votre fichier audio sur la page, ou cliquez pour le choisir. Rien n’est envoyé : votre navigateur lit le fichier directement.',
    'Faites glisser les deux poignées sur la forme d’onde pour sélectionner la partie à garder. Vous pouvez aussi saisir les temps exacts sous la forme d’onde.',
    'Cliquez sur Lire pour écouter la sélection seule, puis ajustez-la. Lisez-la en boucle si vous voulez vérifier les bords.',
    'Choisissez Garder la sélection ou Supprimer la sélection, choisissez un format de sortie, puis cliquez sur Télécharger.',
  ],
  faq: [
    {
      q: 'Y a-t-il une limite de taille de fichier ?',
      a: 'Nous n’imposons aucune limite, car le fichier n’est jamais envoyé. La vraie limite est la mémoire de votre appareil : environ 40 minutes d’audio sur un téléphone, plusieurs heures sur un ordinateur. Si un fichier est trop gros, l’outil vous le dit avant d’essayer, au lieu de faire planter l’onglet.',
    },
    {
      q: 'Couper un MP3 fait-il perdre de la qualité ?',
      a: 'Un peu, si vous exportez de nouveau en MP3, car l’audio est décodé puis encodé une seconde fois. À 192 kbps ou plus, la différence ne s’entend pas en pratique. Pour l’éviter complètement, exportez en WAV ou en FLAC : les deux sont sans perte à partir de là.',
    },
    {
      q: 'Puis-je retirer un passage au milieu ?',
      a: 'Oui. Sélectionnez la partie à retirer et choisissez « Supprimer la sélection ». Tout ce qui se trouve hors de la sélection est recollé, avec un fondu enchaîné très court au point de jonction pour éviter un clic.',
    },
    {
      q: 'Quelle précision puis-je obtenir ?',
      a: 'Les champs de temps acceptent les centièmes de seconde, et les flèches du clavier déplacent une poignée de 0,05 seconde (maintenez Maj pour avancer d’une seconde). C’est bien plus fin que ce que l’oreille perçoit à un point de coupe.',
    },
    {
      q: 'Pourquoi est-ce plus rapide que les autres sites pour couper un MP3 ?',
      a: 'La plupart envoient votre fichier sur un serveur, le traitent là-bas, puis vous le renvoient : deux transferts et une file d’attente. Ici, tout se passe dans votre navigateur, et seule la vitesse de votre machine compte. Pour une chanson ordinaire, la coupe prend bien moins d’une seconde.',
    },
    {
      q: 'Quels formats puis-je ouvrir ?',
      a: 'Tout ce que votre navigateur sait décoder : MP3, WAV, M4A, AAC, OGG, Opus, FLAC et WebM. Les formats que les navigateurs ne lisent pas (WMA, AIFF, AMR) doivent d’abord passer par le convertisseur audio, qui charge un décodeur plus complet à la demande.',
    },
  ],
  ui: {
    suffix: 'coupe',
    selection: 'Sélection',
    selectionHint: 'Faites glisser les poignées ou saisissez les temps exacts.',
    start: 'Début',
    end: 'Fin',
    modeLabel: 'Que faire de la sélection',
    keep: 'Garder la sélection',
    cut: 'Supprimer la sélection',
    extras: 'Options',
    fade: 'Adoucir les bords (20 ms)',
  },
  prose: `<h2>Couper un audio sans l’envoyer sur un serveur</h2>
<p>Cet outil sert à couper un audio pour en garder ou en retirer un passage. Pour couper un audio en plusieurs parties d’un coup, utilisez plutôt l’outil pour <a href="/audio-splitter">diviser un audio</a>.</p>
<p>Presque tous les sites gratuits pour couper un MP3 fonctionnent de la même façon : vous confiez votre fichier à un serveur, il fait le travail, puis vous téléchargez le résultat. Il faut attendre deux transferts, faire confiance à un inconnu pour un enregistrement qui est peut-être une note vocale privée ou une musique pas encore publiée, et souvent accepter une taille maximale imposée pour limiter leur facture de bande passante.</p>
<p>Rien de tout cela n’est nécessaire. Les navigateurs intègrent depuis plus de dix ans un moteur audio complet, celui qui fait tourner les jeux web et les appels vidéo. Cet outil décode votre fichier avec ce moteur, dessine la forme d’onde à partir des vrais échantillons et écrit le résultat coupé. Le fichier passe du disque à la mémoire de l’onglet et ne va nulle part ailleurs. Vous pouvez le vérifier en ouvrant l’onglet réseau de votre navigateur pendant que vous travaillez, ou en coupant votre connexion : la page continue de fonctionner.</p>
<p>Pour recoller des extraits ensuite, passez par l’outil pour <a href="/audio-joiner">fusionner des fichiers audio</a>.</p>
<h2>Bien choisir l’endroit de la coupe</h2>
<p>Une coupe sonne plus proprement sur un <strong>passage par zéro</strong>, c’est-à-dire un point où la forme d’onde traverse la ligne centrale. Couper au milieu d’une onde laisse un saut brusque dans le signal, et l’oreille l’entend comme un clic. Si vous entendez un clic à l’un des bords, activez <em>Adoucir les bords</em> : un fondu de 20 millisecondes est bien trop court pour s’entendre comme un fondu, mais il suffit largement à faire disparaître le clic.</p>
<p>Pour la voix, laissez un peu d’air de chaque côté au lieu de couper au ras du premier et du dernier mot. Environ 100 millisecondes d’ambiance avant que la personne parle sonnent naturel. Une coupe sèche sur une consonne paraît brutale, même si le montage est techniquement propre.</p>
<h2>Garder la qualité de départ</h2>
<p>Le MP3 est un format avec perte : le décoder puis le réencoder fait perdre un peu de qualité. C’est une perte de génération, comme la photocopie d’une photocopie. Un seul passage à 192 kbps ou plus est inaudible pour presque tout le monde, et une coupe ne représente qu’un passage. Le problème n’apparaît que si le même fichier traverse beaucoup de modifications avec perte à la suite.</p>
<p>Si vous comptez continuer à le modifier, exportez en WAV ou en FLAC entre les étapes. Les deux sont sans perte : vous pouvez couper, normaliser, ajouter des fondus et convertir sans accumuler de dégradation, puis encoder en MP3 une seule fois à la fin. Le WAV est instantané ici, et le FLAC prend environ deux fois moins de place pour une qualité identique.</p>`,
} satisfies ToolLocale<Ui>;
