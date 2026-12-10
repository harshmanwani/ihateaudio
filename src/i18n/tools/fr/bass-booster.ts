import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bass-booster.strings';

export default {
  slug: 'bass-booster',
  name: 'Bass booster : augmenter les basses',
  title: 'Bass booster en ligne : augmenter les basses d’un MP3',
  description:
    'Bass booster en ligne et gratuit : augmentez les basses d’un MP3 ou d’un morceau avec un filtre en plateau, sans saturation. Rien n’est envoyé sur un serveur.',
  tagline: 'Ajoutez du poids dans le grave d’un morceau, et écoutez le résultat avant de télécharger.',
  short: 'Augmentez les basses d’un morceau avec un filtre en plateau réglable.',
  keywords: [
    'bass booster',
    'bass booster en ligne',
    'bass booster mp3',
    'augmenter les basses',
    'booster les basses en ligne',
    'booster basse',
    'renforcer les basses',
  ],
  steps: [
    'Déposez le morceau sur la page. La forme d’onde est redessinée avec les basses renforcées, et la lecture joue cette version : vous écoutez le résultat, pas la source.',
    'Réglez l’intensité. Autour de 6 dB, la hausse est franche et évidente. Au-delà de 10 dB, vous créez un effet plutôt qu’une correction.',
    'Déplacez la fréquence de coupure pour décider de la part de bas médium concernée : plus bas pour le seul sub, plus haut pour le corps et la chaleur.',
    'Laissez l’option de niveau activée, sauf si vous voulez gérer la crête vous-même. Renforcer une bande monte tout le fichier, et ce surplus doit aller quelque part.',
    'Choisissez un format et téléchargez. Le fichier sur votre disque n’est jamais modifié.',
  ],
  faq: [
    {
      q: 'Pourquoi les basses sonnent-elles moins bien sur mon téléphone après le renfort ?',
      a: 'Parce qu’un haut-parleur de téléphone ne peut pas déplacer assez d’air pour reproduire 60 Hz. Lui envoyer un grave renforcé pousse le haut-parleur dans ses limites mécaniques, et ce qui en sort est une distorsion harmonique étalée sur le médium : un grésillement posé sur la voix. Les basses ne sont pas plus fortes, le haut-parleur sature simplement.',
    },
    {
      q: 'Que change vraiment la fréquence de coupure ?',
      a: 'Elle fixe l’endroit où le plateau commence à monter. Tout ce qui est sous la fréquence de coupure reçoit tout le gain. La transition au-dessus est progressive, donc un plateau à 100 Hz ajoute encore plusieurs décibels à 150 Hz. Une fréquence basse garde le renfort dans le sub, une fréquence plus haute inclut le bas médium, que l’on perçoit comme du corps et de la chaleur.',
    },
    {
      q: 'Peut-on ajouter des basses qui n’ont jamais été enregistrées ?',
      a: 'Non. Un filtre ne peut amplifier que ce qui est déjà dans le signal. Si un enregistrement a été fait sur un téléphone avec un filtre passe-haut intégré, il n’y a rien sous 100 Hz à remonter, et monter le plateau ne fait qu’amplifier du bruit. Renforcer une bande vide donne du vide plus fort.',
    },
    {
      q: 'À partir de combien est-ce trop ?',
      a: 'Sur des enceintes pleine bande ou un casque, 3 à 6 dB est un réglage musical et 12 dB un effet assumé. Sur les haut-parleurs d’ordinateur portable et de téléphone, tout ce qui dépasse environ 4 dB sous 100 Hz a tendance à empirer les choses. Un renfort plus faible avec une fréquence plus haute donne plus de poids perçu.',
    },
    {
      q: 'Mon fichier sature après le renfort, même sur de bonnes enceintes. Pourquoi ?',
      a: 'Ajouter du gain à une bande ajoute du gain au fichier. Un morceau qui atteint déjà presque la pleine échelle n’a pas de place pour 9 dB de plus, et les crêtes sont écrêtées à l’export. Gardez l’option de niveau activée : tout le fichier est ramené après le plateau, ce qui garde le changement de timbre et retire seulement le niveau qui n’aurait de toute façon pas pu être stocké.',
    },
    {
      q: 'Pourquoi un plateau plutôt qu’une bande d’égaliseur classique ?',
      a: 'Une bande en cloche est une bosse centrée sur une fréquence, avec un creux de chaque côté. C’est un outil de correction. « Plus de basses » veut dire que tout ce qui est sous un certain point doit être plus fort, et c’est exactement ce que fait un plateau grave : tout le gain sous la fréquence de coupure, plat jusqu’en bas. Pour régler bande par bande, l’égaliseur audio en propose huit.',
    },
    {
      q: 'Est-ce que ça marche sur un autoradio ou un caisson de basses ?',
      a: 'Oui, et c’est là que les renforts profonds ont leur place. Un système avec un vrai haut-parleur de grave reproduit ce que vous ajoutez, donc un plateau à 60–80 Hz fait ce que vous attendez. Gardez en tête que la plupart des autoradios et des téléphones appliquent déjà leur propre réglage des basses : vous risquez d’empiler deux renforts.',
    },
  ],
  ui: {
    suffix: 'basses',
    title: 'Plateau grave',
    titleHint: 'La zone colorée montre ce qui est renforcé, et de combien.',
    amount: 'Intensité',
    amountAria: 'Intensité du renfort des basses en décibels',
    amountHint: '3 à 6 dB, c’est un réglage. 12 dB, c’est un effet.',
    corner: 'Fréquence de coupure',
    cornerAria: 'Fréquence de coupure en hertz',
    cornerHint: '60–80 Hz pour le sub seul, 100 Hz pour du poids en général, 150–250 Hz pour le corps, au risque d’un son boueux.',
    level: 'Niveau',
    fit: 'Ramener le fichier à −1 dBFS après le renfort',
    loudTitle: 'C’est un plateau très marqué',
    loudDetail:
      '{amount} sous {corner} Hz, c’est plus que ce qu’un téléphone, un ordinateur portable ou une petite enceinte Bluetooth peut reproduire. Ces haut-parleurs répondent à un renfort qu’ils ne peuvent pas suivre par une distorsion étalée sur le médium : le morceau sonne crispé plutôt que plus profond. Pas de problème au casque, en voiture ou sur tout système avec un vrai haut-parleur de grave. Écoutez le résultat sur ce que les gens utiliseront vraiment.',
  },
  prose: `<h2>Un plateau, pas une bosse</h2>
<p>La plupart des réglages appelés « bass boost » sont un filtre en cloche : une bosse centrée sur une fréquence, qui retombe des deux côtés. C’est une forme utile pour corriger une résonance précise, mais ce n’est pas ce qu’on veut dire quand un morceau manque de grave. On veut que tout ce qui est en bas soit plus fort, grosse caisse, ligne de basse, ambiance, sub, et non une bosse à 80 Hz entourée de deux creux. Pour un réglage plus fin sur plusieurs bandes, utilisez l’<a href="/equalizer">égaliseur audio</a>.</p>
<p>Un plateau grave fait exactement cela. Sous sa fréquence de coupure, le gain atteint la valeur demandée et reste plat jusqu’en bas. Au-dessus, le gain revient à zéro. La fréquence de coupure n’est pas un mur, c’est le milieu d’une transition progressive : un plateau réglé à 100 Hz ajoute encore plusieurs décibels à 150 Hz et un peu à 250 Hz. Monter la fréquence de coupure inclut davantage de bas médium, perçu comme du poids et de la chaleur. La descendre limite le renfort au grave profond, perçu comme du sub sans épaissir la voix.</p>
<h2>Pourquoi les petits haut-parleurs sonnent pire, et pas plus grave</h2>
<p>Un haut-parleur de téléphone, un ordinateur portable, une petite enceinte Bluetooth de poche : aucun ne peut déplacer assez d’air pour produire 60 Hz à un niveau utile. Leur envoyer un grave renforcé ne rend pas les basses plus fortes, car le haut-parleur ne peut pas les reproduire du tout. Cela le pousse dans ses limites mécaniques, et le résultat audible est une distorsion harmonique étalée sur le médium : un bourdonnement ou un grésillement posé directement sur la voix. Le morceau sonne moins bien, et pas plus profond.</p>
<p>Écoutez donc le renfort sur ce que les gens utiliseront vraiment. Si ce sont des haut-parleurs de téléphone, +3 dB à 150 Hz donnera bien plus de poids perçu que +12 dB à 60 Hz. Le plateau plus haut tombe dans une zone que le haut-parleur sait reproduire, et l’oreille reconstitue la fondamentale manquante à partir de ses harmoniques. Au casque, en voiture ou sur tout système avec un vrai haut-parleur de grave, le renfort profond fait ce que vous attendez, et cet avertissement ne s’applique pas.</p>
<h2>La marge, et l’origine réelle de la distorsion</h2>
<p>Ajouter du gain à une bande ajoute du gain au fichier. Un morceau dont la crête était à −1 dBFS avant un plateau de +9 dB voudra culminer vers +8 dBFS après, et aucun format audio ne peut stocker cela. Le sommet des ondes est aplati à l’export, une distorsion bien plus laide que celle d’un haut-parleur. C’est le rôle de l’option de niveau. Après le plateau, tout le fichier est ramené pour que l’échantillon le plus fort tombe à −1 dBFS. Le changement de timbre reste intact, et seul le niveau qui n’aurait jamais pu être stocké est retiré. Ne la désactivez que si vous comptez régler le niveau vous-même ensuite, avec l’outil pour <a href="/volume-booster">augmenter le volume d’un audio</a> ou pour <a href="/audio-normalizer">normaliser un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
