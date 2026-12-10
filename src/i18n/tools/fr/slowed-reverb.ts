import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/slowed-reverb.strings';

export default {
  slug: 'slowed-reverb',
  name: 'Créer un slowed + reverb',
  title: 'Slowed reverb en ligne : créer une version slowed + reverb',
  description:
    "Transformez une chanson en version slowed + reverb, avec ralentissement et réverbération réglables. Gratuit, sans filigrane, sans compte et sans envoi.",
  tagline: 'Le son slowed + reverb, en une dizaine de secondes.',
  short: 'Créez la version slowed + reverb que tout le monde publie.',
  keywords: [
    'slowed reverb',
    'slowed and reverb maker',
    'slowed + reverb',
    'musique slowed reverb',
    'slowed reverb en ligne',
    'ralentir une musique avec reverb',
    'daycore',
    'slowed tiktok',
  ],
  steps: [
    "Déposez la chanson sur la page. Elle est lue directement depuis votre appareil. Rien n’est envoyé : pas de file d’attente, pas de filigrane.",
    "Choisissez un préréglage ou déplacez le curseur Intensité. Un seul réglage agit à la fois sur le ralentissement et sur la réverbération, car c’est ainsi que les deux se comportent dans ce style.",
    "Cliquez sur Écouter pour lancer le calcul, puis écoutez le résultat sous les réglages. Écoutez un refrain plutôt que l’intro : c’est là qu’un excès de reverb s’entend en premier.",
    "Ouvrez les Réglages avancés si vous voulez séparer les deux : la vitesse seule, la quantité de reverb seule, et la durée de la queue de réverbération.",
    'Téléchargez le fichier en MP3. Il est nommé chanson-slowed-reverb.mp3, prêt à glisser dans un logiciel de montage vidéo.',
  ],
  faq: [
    {
      q: "Qu’est-ce qui fait d’une chanson un « slowed and reverb » ?",
      a: "Deux choses, et rien d’autre. Le morceau est lu à environ 80 à 90 % de sa vitesse d’origine, ce qui baisse la tonalité de deux ou trois demi-tons au passage. Ensuite, on ajoute de la reverb pour flouter les contours et donner l’impression d’une grande pièce vide. Tout le reste (basses renforcées, craquements de vinyle, son étouffé) est de la décoration ajoutée à ces deux gestes.",
    },
    {
      q: 'La tonalité doit-elle baisser, ou faut-il la garder ?',
      a: "Elle doit baisser. La voix plus grave fait partie du son, ce n’est pas un défaut à corriger. Cet outil ralentit l’audio à l’ancienne, exactement comme un disque lu à la mauvaise vitesse : la tonalité descend avec le tempo. Si vous gardez la tonalité et étirez seulement le minutage, vous obtenez un son traité avec soin plutôt que nostalgique, soit l’inverse de l’effet recherché.",
    },
    {
      q: 'Quelle vitesse la plupart des versions utilisent-elles ?',
      a: "Environ 0,85x, c’est le point central. Assez lent pour s’entendre dès les deux premières secondes, sans que la voix commence à traîner. 0,9x donne un effet discret qui fonctionne bien sous une vidéo face caméra. Sous 0,8x, la voix commence à baver et le morceau change presque de genre : c’est le domaine des versions « deep » et « super slowed ».",
    },
    {
      q: 'Combien de reverb, est-ce trop ?',
      a: "Écoutez les consonnes. Quand vous n’entendez plus nettement la fin des mots, le mélange est trop élevé pour cette chanson. Un morceau aéré, avec beaucoup d’espace, supporte 45 % et une longue queue. Un mix dense, avec une production en couches, se défait en général au-delà de 30 % environ, car la reverb n’a pas de place et ne fait que remonter le bruit de fond.",
    },
    {
      q: 'Pourquoi le fichier exporté est-il plus long que l’original ?',
      a: "Les deux effets ajoutent de la durée. Ralentir à 0,85x rallonge la chanson d’environ 18 % à lui seul, et la queue de reverb doit continuer de résonner après la dernière note, sinon elle serait coupée en pleine décroissance. Une chanson de trois minutes à 0,85x avec une queue de trois secondes dure environ trois minutes et demie.",
    },
    {
      q: "Puis-je n’appliquer qu’un seul des deux effets ?",
      a: "Oui. Ouvrez les Réglages avancés. Mettez le mélange de reverb à 0 et vous obtenez un simple ralentissement. Mettez la vitesse à 1,00 et vous obtenez la reverb seule. Si c’est la reverb seule qui vous intéresse, l’outil dédié pour ajouter de la reverb vous donne plus de contrôle sur la pièce que cette page.",
    },
    {
      q: 'Une version slowed évite-t-elle une réclamation pour droits d’auteur sur TikTok ou YouTube ?',
      a: "Ne comptez pas dessus. Les systèmes de détection automatique gèrent les changements de vitesse et de tonalité depuis des années, et les versions slowed sont reconnues couramment. Qu’une détection mène à un son coupé, à une réclamation ou à rien du tout dépend du choix de l’ayant droit pour cet enregistrement, pas du degré de ralentissement.",
    },
  ],
  ui: {
    suffix: 'slowed-reverb',
    intensity: 'Intensité',
    intensityHint: 'Un seul réglage pour le ralentissement et la reverb.',
    howSlowed: 'Degré de ralentissement',
    intensityNum: 'Intensité de 0 à 100',
    presets: 'Préréglages',
    presetSubtle: 'Discret, 0,92x avec une reverb légère',
    presetClassic: 'Slowed classique, 0,85x avec une reverb moyenne',
    presetDeep: 'Slowed profond, 0,80x avec une reverb forte',
    levelBarely: 'À peine perceptible',
    levelSubtle: 'Discret',
    levelClassic: 'Classique',
    levelDeep: 'Profond',
    levelVeryDeep: 'Très profond',
    newLength: 'Nouvelle durée',
    dropHint: 'La tonalité descend avec la vitesse.',
    dropNone: 'Pas de ralentissement. La tonalité ne bouge pas.',
    dropAmount: 'La tonalité descend d’environ {n} demi-tons. Avant : {time}.',
    runLabel: 'Écouter',
    runBusy: 'Calcul en cours',
    runHint:
      "Ralentir et réverbérer un morceau entier demande beaucoup de calcul : cela se lance quand vous le demandez. Le téléchargement fonctionne dans tous les cas.",
    runDone: "Calcul terminé. La version ralentie a son propre lecteur ci-dessous, l’original reste au-dessus.",
    previewLabel: 'Slowed + reverb',
    advancedShow: 'Réglages avancés',
    advancedHide: 'Masquer les réglages avancés',
    advanced: 'Avancé',
    advancedHint: 'Le curseur Intensité réécrit ces trois valeurs. Modifier l’une d’elles ici la remplace.',
    speed: 'Vitesse',
    speedNum: 'Multiplicateur de vitesse de lecture',
    reverbMix: 'Mélange de reverb',
    reverbMixNum: 'Mélange de reverb en pourcentage',
    tailLength: 'Durée de la queue',
    tailLengthNum: 'Durée de la queue de reverb en secondes',
  },
  prose: `<h2>D’où vient ce son</h2>
<p>Ralentir des disques n’est pas une invention de TikTok. DJ Screw le faisait déjà à Houston au début des années 1990 : il ralentissait les cassettes jusqu’à les faire ramper et créait le style « chopped and screwed », qui a marqué toute une génération de rap du sud des États-Unis. La vaporwave a repris l’idée dans les années 2010 et l’a appliquée à la vieille pop et à la musique d’ambiance. La version « slowed + reverb » proprement dite (une chanson normale, ralentie d’environ quinze pour cent, noyée dans la réverbération d’une pièce, publiée en entier) s’est répandue sur SoundCloud et YouTube vers 2016, puis elle est devenue l’une des façons habituelles de donner une ambiance aux vidéos courtes.</p>
<p>Le point commun de tous ces styles : la tonalité descend. C’est tout l’intérêt. Une voix baissée de quelques demi-tons paraît plus lourde, plus fatiguée, plus lointaine. La reverb fait le reste du travail : elle sort l’enregistrement de votre casque pour le placer dans une pièce dont vous seriez au fond. Ensemble, les deux effets transforment une chanson connue en quelque chose qui sonne comme un souvenir plutôt que comme une écoute.</p>
<p>Pour l’effet inverse, plus rapide et plus aigu, utilisez l’outil <a href="/nightcore-maker">nightcore</a>.</p>
<h2>Ce que font les réglages</h2>
<p>La vitesse est ici un vrai changement de vitesse de lecture, la même opération qu’une platine qui tourne trop lentement. À 0,85x, chaque fréquence de l’enregistrement descend à 85 % de sa valeur, soit une baisse d’environ 2,8 demi-tons, un peu moins qu’une tierce mineure. À 0,8x, c’est environ 3,9 demi-tons, presque une tierce majeure. Rien n’est étiré ni reconstruit, il n’y a donc aucun artefact de traitement : c’est simplement une version plus grave et plus longue du même fichier.</p>
<p>La reverb est une <strong>réverbération par convolution</strong>. Un court bruit qui décroît et s’assombrit peu à peu joue le rôle de la réponse impulsionnelle d’une pièce, et chaque échantillon de votre chanson passe à travers. Le <em>mélange</em> règle la part de ce signal réverbéré ajoutée au signal d’origine : 20 % suggère un espace, 45 % sonne comme une vraie caverne. La <em>durée de la queue</em> règle combien de temps la pièce continue de résonner après l’arrêt d’un son. Les queues longues conviennent aux chansons lentes et dépouillées. Un morceau chargé demande une queue courte, sinon la reverb d’une mesure s’entend encore sur la suivante.</p>
<h2>Obtenir un résultat qui sonne bien, pas seulement lent</h2>
<p>L’erreur la plus courante consiste à pousser les deux réglages en pensant que plus, c’est mieux. Au-delà d’environ 45 %, la reverb ne crée plus d’ambiance : elle sonne comme un mauvais enregistrement de salle, car les consonnes qui portent les mots disparaissent sous la queue. Si la voix devient difficile à comprendre, baissez le mélange avant de remonter la vitesse. C’est le ralentissement qui fait l’essentiel du travail, la reverb est là pour l’accompagner.</p>
<p>Un audio ralenti sort aussi plus faible, en partie parce que la reverb étale l’énergie dans le temps. Si le résultat paraît faible à côté de l’original, passez-le ensuite dans l’outil pour <a href="/audio-normalizer">normaliser l’audio</a> au lieu d’ajouter de l’effet. Et écoutez le calcul avant de télécharger : un réglage parfait sur l’intro est souvent trop fort une fois que tous les instruments arrivent. Pour une reverb seule, avec plus de contrôle sur la pièce, passez par l’outil pour <a href="/reverb-adder">ajouter de la reverb</a>.</p>`,
} satisfies ToolLocale<Ui>;
