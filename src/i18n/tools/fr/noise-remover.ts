import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/noise-remover.strings';

export default {
  slug: "supprimer-bruit-de-fond",
  name: "Supprimer le bruit de fond d’un audio",
  title: "Supprimer le bruit de fond d’un audio en ligne",
  description:
    "Enlevez le souffle, le ronflement, les ventilateurs et le bruit de pièce d’un enregistrement avec une IA. Rien à télécharger, rien n’est envoyé, gratuit.",
  tagline: "Retirez la pièce, gardez la voix.",
  short: "Nettoyez le souffle, le ronflement et le bruit de pièce d’un enregistrement.",
  keywords: [
    "supprimer bruit de fond audio",
    "enlever bruit de fond audio",
    "réduire bruit audio en ligne",
    "reduire bruit audio",
    "nettoyer un audio",
    "débruitage audio",
    "debruitage",
    "réduction de bruit",
  ],
  steps: [
    "Déposez l’enregistrement. Il n’y a pas de modèle à télécharger pour cet outil : il est assez petit pour être livré avec le site, donc il fonctionne tout de suite.",
    "Cliquez sur « Nettoyer l’enregistrement ». Tout le fichier est traité environ quatre-vingts fois plus vite que le temps réel : même une longue interview est prête en quelques secondes.",
    "Écoutez et comparez. La version nettoyée a son propre lecteur sous les réglages, et l’original reste dans le lecteur du haut : vous pouvez passer de l’un à l’autre et entendre exactement ce qui est parti. La force maximale n’est pas toujours la meilleure : quand la pièce fait partie de l’ambiance, garder un peu de l’original sonne plus naturel.",
    "Téléchargez quand le résultat vous convient. Si l’audio part ensuite vers une transcription, nettoyez-le d’abord : la reconnaissance vocale est nettement plus précise sans le souffle.",
  ],
  faq: [
    {
      q: "Quel type de bruit cet outil supprime-t-il ?",
      a: "Le bruit de fond stable : climatisation, ventilateurs d’ordinateur, bourdonnement de la circulation à travers une fenêtre, souffle de bande, rumeur générale d’une pièce. Il est très bon sur tout ce qui est continu et ne change pas. Il l’est beaucoup moins sur les bruits soudains (une porte qui claque, une toux, une chaise qui racle), car ceux-ci ressemblent à de la parole pour un modèle entraîné à séparer la voix d’un fond stable.",
    },
    {
      q: "Pourquoi rien à télécharger ici, alors que les autres outils d’IA demandent 40 ou 64 Mo ?",
      a: "Parce que ce modèle est minuscule. RNNoise pèse environ 150 Ko, moins que la plupart des photos, et il est livré avec le site comme n’importe quel autre fichier. Il y arrive en restant spécialisé : il fait un seul travail, sur la parole, à une seule fréquence d’échantillonnage, et il a été conçu à une époque où faire tourner un modèle d’IA sur un téléphone voulait dire le rendre assez petit pour y tenir. Les modèles de séparation sont gros parce qu’ils font quelque chose de bien plus difficile.",
    },
    {
      q: "La voix sonne maigre, comme sous l’eau.",
      a: "Baissez la force. Le modèle décide, bande par bande et instant par instant, quelle part de ce qu’il entend est de la voix, et quand il hésite, il atténue. Sur un enregistrement où le bruit et la voix se recouvrent beaucoup, il retire une partie de la voix avec le bruit, d’où ce son creux et traité. Remettre 20 ou 30 % de l’original rend en général du corps à la voix sans ramener le bruit.",
    },
    {
      q: "Peut-il retirer une musique derrière une voix ?",
      a: "Pas bien, car c’est un autre problème. Ce modèle est entraîné à distinguer la voix d’un bruit stable, et la musique n’est ni stable ni du bruit. S’il y a une musique sous les dialogues, l’outil pour supprimer la voix d’une chanson fait bien mieux, puisque séparer une voix d’un arrangement est exactement ce pour quoi il a été conçu.",
    },
    {
      q: "Fonctionne-t-il sur le chant ?",
      a: "Moins bien que sur la parole. RNNoise a été entraîné sur la parole : il a appris à quoi ressemble une voix qui parle, et les notes chantées tenues sont parfois prises pour un bruit tonal et atténuées. Pour la musique, utilisez plutôt les outils de séparation.",
    },
    {
      q: "Pourquoi le fichier revient-il avec une qualité différente ?",
      a: "Il ne devrait pas, mais il y a un petit aller-retour inévitable : le modèle travaille à 48 kHz, donc un enregistrement à 44,1 kHz est rééchantillonné vers le haut, traité, puis ramené à sa fréquence. Les deux conversions utilisent le rééchantillonneur du navigateur avec un vrai filtre : la perte est très loin de ce qui s’entend, mais le résultat n’est pas identique au bit près dans les passages où rien n’a été retiré.",
    },
  ],
  ui: {
    suffix: "nettoye",
    action: "Télécharger l’audio nettoyé",
    title: "Nettoyage",
    hint: "Un débruiteur à base d’IA, qui tourne sur votre appareil. Rien à télécharger d’abord.",
    strength: "Force",
    strengthAria: "Force du nettoyage en pourcentage",
    strengthHint:
      "La force maximale retire le plus de bruit. En la baissant, vous remélangez un peu de l’original, ce qui sonne plus naturel quand la pièce fait partie de l’enregistrement.",
    runLabel: "Nettoyer l’enregistrement",
    runBusy: "Nettoyage en cours",
    runHint:
      "Quelques secondes suffisent. Écoutez avant de télécharger, et changez la force si la voix sonne maigre.",
    runDone:
      "Nettoyage terminé. Le résultat a son propre lecteur ci-dessous. Comparez-le avec l’original au-dessus, puis téléchargez.",
    cleaning: "Nettoyage en cours",
    resultLabel: "Nettoyé",
    reportNothing:
      "Presque rien n’a été retiré. En général, l’enregistrement était déjà propre, ou le bruit n’est pas du type stable que cet outil traite.",
    reportRemoved:
      "Le résultat est environ {db} dB plus faible au total : c’est le bruit qui est parti. Si la voix sonne maigre, baissez la force et relancez.",
  },
  prose: `<h2>Comment un modèle de 150 Ko y arrive</h2>
<p>Cet outil sert à supprimer le bruit de fond d’un audio : souffle, ronflement, ventilation, rumeur de pièce. Il ne retire pas les silences ni les blancs entre les phrases. Pour cela, utilisez l’outil pour <a href="/silence-remover">supprimer les silences d’un audio</a>.</p>
<p>La plupart des réductions de bruit fonctionnent par soustraction : on mesure le bruit pendant un passage silencieux, puis on soustrait ce profil de tout l’enregistrement. Cela marche, et son défaut est célèbre : le bruit musical, un scintillement de petites notes là où la soustraction a laissé des restes inégaux.</p>
<p>RNNoise fait autrement. Il découpe le signal en une vingtaine de bandes de fréquences et, toutes les 10 millisecondes, demande à un petit modèle récurrent quelle part de chaque bande est de la voix. La réponse est un gain par bande, appliqué en douceur. Comme le modèle garde une mémoire d’une tranche à l’autre, il sait s’il se trouve au milieu d’un mot ou dans une pause, une information qu’un profil de bruit fixe n’a pas.</p>
<p>Il est petit parce qu’il n’a jamais eu à produire autre chose que cette vingtaine de gains, au lieu de reconstruire une forme d’onde, et parce qu’il a été conçu pour tourner en temps réel sur du matériel modeste. C’est cette contrainte qui lui permet d’être livré dans une page web au lieu de demander un téléchargement.</p>
<h2>Là où il aide le plus</h2>
<p>Les interviews et les messages vocaux enregistrés dans des pièces ordinaires sont le cas idéal. Tout ce que vous comptez transcrire aussi : la reconnaissance vocale se dégrade vite avec le bruit de fond, et nettoyer d’abord améliore la transcription de façon mesurable. Passez ensuite le résultat dans l’outil pour <a href="/audio-transcriber">transcrire un audio en texte</a>.</p>
<p>Il se combine bien avec l’outil pour <a href="/silence-remover">supprimer les silences</a>. Nettoyer d’abord puis retirer les silences donne un meilleur résultat que l’inverse, car le détecteur de silences cherche les passages sous un seuil de niveau, et il les repère bien plus facilement une fois le bruit de fond descendu.</p>
<p>Si la voix reste faible après le nettoyage, l’outil pour <a href="/volume-booster">augmenter le volume</a> permet de la remonter ensuite.</p>
<h2>Quand ne pas l’utiliser</h2>
<p>Quand le fond est le contenu. Une ambiance enregistrée exprès, une salle dont vous vouliez le son, un enregistrement de terrain : l’outil retirera exactement ce que vous étiez allé chercher.</p>
<p>La musique, comme indiqué plus haut : le modèle a été entraîné sur la parole et se méfie des notes tenues. Pour une musique, les outils de séparation comme celui pour <a href="/vocal-remover">supprimer la voix d’une chanson</a> sont plus adaptés. Et tout ce qui peut servir de preuve, quand l’enregistrement doit rester tel qu’il a été capté plutôt que tel qu’il sonne le mieux.</p>`,
} satisfies ToolLocale<Ui>;
