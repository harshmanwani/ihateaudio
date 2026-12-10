import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/equalizer.strings';

export default {
  slug: 'egaliseur-audio',
  name: 'Égaliseur audio en ligne',
  title: 'Égaliseur audio en ligne gratuit : 8 bandes pour MP3',
  description:
    "Réglez le timbre d’un fichier audio avec un égaliseur à huit bandes et des préréglages voix, musique ou podcast. Rien n’est envoyé sur un serveur.",
  tagline: 'Huit bandes, des préréglages, et vous entendez le résultat en bougeant les curseurs.',
  short: "Réglez le timbre d’un morceau, bande par bande.",
  keywords: [
    'égaliseur audio',
    'egaliseur audio',
    'égaliseur en ligne',
    'égaliseur mp3 en ligne',
    'égaliseur de son',
    'egaliseur de son',
    'eq en ligne',
    'régler les aigus et les graves',
  ],
  steps: [
    "Déposez un fichier audio sur la page. Il est décodé par votre navigateur : un long set DJ s’ouvre aussi vite qu’une note vocale, et rien n’est envoyé.",
    'Choisissez un préréglage comme point de départ, ou laissez Neutre et passez directement aux curseurs.',
    "Montez ou descendez un curseur entre −12 et +12 dB. La courbe derrière les curseurs montre la réponse réelle du filtre produite par vos réglages. Le champ au-dessus de chaque curseur accepte une valeur exacte, et un double-clic sur un curseur le remet à zéro.",
    "Écoutez et comparez. La version égalisée apparaît dans son propre lecteur sous les curseurs, et l’original intact reste dans le lecteur au-dessus.",
    'Choisissez un format de sortie et cliquez sur Télécharger.',
  ],
  faq: [
    {
      q: "Pourquoi les bandes extrêmes se comportent-elles autrement que les autres ?",
      a: "Les réglages 60 Hz et 16 kHz sont des filtres en plateau (shelving) : ils montent ou baissent tout ce qui se trouve au-delà de leur fréquence de coupure, au lieu de créer une bosse en un point. Les six bandes du milieu sont des filtres en cloche d’environ un tiers d’octave de large : ils agissent autour de leur fréquence centrale et laissent leurs voisines tranquilles. Les égaliseurs matériels utilisent aussi des plateaux aux extrémités, car une cloche étroite à 16 kHz serait presque inaudible.",
    },
    {
      q: 'Faut-il monter ou baisser les bandes ?',
      a: "Baissez quand c’est possible. Une baisse ne coûte rien en marge, alors que chaque décibel de hausse rapproche le fichier de la saturation, et l’oreille remarque moins un changement soustractif qu’un changement additif. Si un mix sonne terne, essayez de baisser 400 Hz avant de monter 12 kHz. Le résultat donne en général la même impression de clarté, avec plus de marge.",
    },
    {
      q: "Pourquoi le fichier sature-t-il quand je monte les basses ?",
      a: "L’audio numérique a un plafond strict à 0 dBFS. Un morceau masterisé près de ce plafond n’a pas la place pour 9 dB de plus à 60 Hz : les crêtes s’écrasent et vous entendez un grésillement à chaque coup de grosse caisse. Baissez plutôt les autres bandes d’une valeur proche au lieu d’en monter une, ou passez ensuite le résultat dans l’outil pour normaliser l’audio afin de ramener tout le fichier sous le plafond.",
    },
    {
      q: 'Monter 16 kHz ne change rien sur mon MP3. Pourquoi ?',
      a: "La plupart des encodeurs avec perte suppriment tout ce qui dépasse une fréquence de coupure pour économiser des bits : environ 16 kHz à 128 kbps, et 19 à 20 kHz à des débits plus élevés. Si ce contenu a été supprimé à l’encodage, il n’y a rien à remonter là-haut, et vous ne gagnez qu’un peu de souffle. Partez d’un fichier sans perte si la dernière octave compte pour vous.",
    },
    {
      q: 'Que fait le préréglage Radio ?',
      a: "Il imite la limitation de bande d’une chaîne de diffusion : une forte baisse dans le grave, une hausse dans la zone de 1 à 2,4 kHz où se joue l’intelligibilité de la parole, et une baisse au-dessus de 12 kHz. C’est un effet de style, pas une correction. Pour un vrai son de téléphone ou de talkie-walkie, le modificateur de voix propose un préréglage à bande plus étroite.",
    },
    {
      q: "L’égaliseur peut-il nettoyer un enregistrement bruyant ?",
      a: "Seulement si le bruit se trouve dans une autre partie du spectre que ce que vous voulez garder. Le ronflement du secteur à 50 ou 60 Hz, le grondement d’une climatisation et le bruit de la circulation se situent sous la voix et peuvent être réduits avec la bande la plus grave. Un souffle large bande recouvre entièrement la voix : le couper retire aussi l’enregistrement. L’égaliseur change l’équilibre entre les fréquences, il ne peut pas séparer deux sons qui partagent la même.",
    },
    {
      q: "L’égalisation modifie-t-elle le minutage de l’audio ?",
      a: "Très légèrement. Ce sont des filtres biquad à phase minimale, le même type que dans tous les égaliseurs analogiques et la plupart des égaliseurs numériques, et ils décalent la phase autour de chaque bande modifiée. Avec les réglages modérés proposés ici, c’est inaudible. Cela ne devient perceptible qu’avec plusieurs fortes hausses qui se chevauchent : une raison de plus de faire de petits réglages sur quelques bandes plutôt qu’un seul réglage extrême.",
    },
  ],
  ui: {
    suffix: 'egalise',
    curve: 'Courbe',
    curveHint: 'Les préréglages sont un point de départ. Bougez une bande et la courbe devient personnalisée.',
    preset: 'Préréglage',
    presetFlat: 'Neutre, aucun changement',
    presetVoice: 'Voix / podcast, clarté de la parole',
    presetMusic: 'Musique, légère courbe en sourire',
    presetBass: 'Basses renforcées, du poids dans le grave',
    presetTreble: "Aigus renforcés, détail et air",
    presetPodcast: 'Podcast, grondement coupé, médiums en avant',
    presetRadio: 'Radio, son de diffusion à bande limitée',
    presetCustom: 'Personnalisé',
    bandGain: 'Gain à {band}, en décibels',
    headroomFlat: "Neutre. L’export sera identique à la source, à part le changement de format.",
    headroomCuts:
      'Uniquement des baisses : aucun risque de saturation, et le fichier sortira un peu moins fort.',
    headroomBoost:
      "La plus forte hausse est de {gain} à {band}. Si la source était déjà proche du niveau maximal, laissez l’option ci-dessous activée pour que la hausse ne puisse pas saturer.",
    level: 'Niveau',
    fit: 'Ramener les crêtes à −1 dBFS si une hausse risque de saturer',
    previewLabel: 'Égalisé',
  },
  prose: `<h2>À quoi sert chaque bande</h2>
<p>Un égaliseur audio à huit bandes couvre la plage audible par pas d’environ une octave et un tiers : assez large pour aller vite, assez fin pour corriger la plupart des problèmes de timbre. Savoir ce qui se trouve où évite beaucoup de réglages à l’aveugle. Si vous cherchez seulement plus de graves, l’outil pour <a href="/bass-booster">booster les basses</a> va plus vite.</p>
<ul>
<li><strong>60 Hz</strong>, c’est le poids : le corps d’une grosse caisse, le bas d’une guitare basse, le grondement d’un camion sous la fenêtre. Les haut-parleurs de téléphone ne le reproduisent pas du tout : le monter n’est utile qu’au casque et sur de vraies enceintes.</li>
<li><strong>150 Hz</strong>, c’est la chaleur, et aussi la zone où une petite pièce ajoute son bourdonnement. Une baisse ici est la correction la plus courante pour un enregistrement qui sonne brouillon.</li>
<li><strong>400 Hz</strong>, c’est la zone du son « en boîte ». Trop présente, elle donne l’impression qu’une voix sort d’un placard.</li>
<li><strong>1 kHz</strong> porte le côté nasillard. On a rarement intérêt à le monter.</li>
<li><strong>2,4 kHz</strong>, c’est la présence. L’oreille y est plus sensible qu’ailleurs : une petite hausse fait avancer une voix, une grande devient fatigante en une minute.</li>
<li><strong>6 kHz</strong> contient le mordant des consonnes et les sifflantes. Entre net et agressif, il y a souvent deux décibels ici.</li>
<li><strong>12 kHz</strong>, c’est l’air, la sensation d’espace autour des cymbales et du souffle.</li>
<li><strong>16 kHz</strong>, c’est la brillance, souvent absente des fichiers compressés avec perte, car les encodeurs suppriment la dernière octave en premier.</li>
</ul>
<h2>Baisser d’abord, monter ensuite</h2>
<p>Pour la plupart des problèmes, deux corrections donnent un résultat qui sonne pareil : monter ce qui manque, ou baisser ce qui le masque. La baisse est presque toujours le meilleur choix. Elle ne coûte aucune marge, donc rien n’est poussé vers le plafond de 0 dBFS. Elle sonne en général moins traitée, car l’oreille remarque une résonance ajoutée plus vite qu’une résonance retirée. Et elle vous laisse la place de remonter tout le fichier ensuite avec l’outil pour <a href="/audio-normalizer">normaliser l’audio</a>, ce qui donne le même changement perçu sans aucun risque.</p>
<p>Procédez par petites touches. Trois décibels sur une bande, c’est un changement nettement audible. Six, c’est un changement important. Douze, c’est un effet spécial. Si une courbe demande plus de quelques décibels sur plusieurs bandes à la fois, le problème vient en général de la source plutôt que du timbre : un micro mal placé, ou une pièce qui aurait eu besoin d’un traitement acoustique.</p>
<h2>Plateaux, cloches, et pourquoi les extrémités sont différentes</h2>
<p>Les six bandes du milieu sont des filtres en cloche. Chacun crée une bosse ou un creux centré sur sa fréquence, qui s’atténue vers les bandes voisines : les bandes se chevauchent un peu, ce qui permet de dessiner une courbe régulière. Les réglages 60 Hz et 16 kHz sont au contraire des plateaux : ils agissent sur tout ce qui se trouve en dessous ou au-dessus de leur fréquence de coupure, et non autour d’un point central.</p>
<p>C’est un choix volontaire, pas un raccourci. Une cloche centrée sur 16 kHz aurait l’essentiel de son énergie au-dessus de la limite de l’audition humaine : elle serait presque inaudible. Un plateau monte toute la dernière octave, et c’est ce que veut vraiment dire « plus d’air ». La même logique s’applique dans le grave, où « plus de basses » veut dire tout ce qui se trouve sous la fréquence de coupure, et non une seule note résonante à 60 Hz. Pour transformer une voix plutôt que corriger un timbre, essayez le <a href="/voice-changer">modificateur de voix</a>.</p>`,
} satisfies ToolLocale<Ui>;
