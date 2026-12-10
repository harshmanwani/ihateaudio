import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/echo-adder.strings';

export default {
  slug: 'ajouter-echo',
  name: "Ajouter de l’écho",
  title: 'Effet écho audio en ligne : ajouter un écho ou un delay',
  description:
    "Ajoutez un écho ou un delay à un fichier audio. Réglez le temps entre les répétitions, leur nombre et leur volume. Écoute immédiate, sans envoi.",
  tagline: 'Ajoutez des répétitions. Vous choisissez combien, et à quel intervalle.',
  short: 'Ajoutez un écho ou un delay sur un morceau ou une voix.',
  keywords: [
    'effet écho audio',
    'effet echo audio',
    "ajouter de l'écho",
    'ajouter echo',
    'effet écho voix',
    'ajouter un écho en ligne',
    'delay audio',
    'slapback',
  ],
  steps: [
    "Déposez un fichier audio sur la page. Votre navigateur le décode sur place : rien ne quitte votre ordinateur et il n’y a pas de file d’attente.",
    "Partez d’un préréglage. Slapback donne une seule répétition serrée, Écho classique l’effet que tout le monde connaît, et Dub répète jusqu’à ce que les répétitions se dissolvent.",
    "Réglez le temps de délai (l’écart entre deux répétitions), puis utilisez la réinjection pour choisir le nombre de répétitions. L’affichage indique combien resteront audibles.",
    "Dosez le mélange pour que les répétitions restent derrière l’original sans lui faire concurrence, appuyez sur Lire pour vérifier, puis choisissez un format et téléchargez.",
  ],
  faq: [
    {
      q: "Quelle différence entre l’écho et la reverb ?",
      a: "Un écho est un nombre limité de répétitions distinctes, que l’on entend une par une. La reverb est faite de milliers de réflexions si denses qu’elles se fondent en un seul ensemble. La limite se situe autour de 50 millisecondes d’écart : en dessous, l’oreille fusionne les copies avec l’original, au-dessus, elle les perçoit comme des événements séparés. Si vous voulez de l’espace plutôt que des répétitions, utilisez plutôt l’outil pour ajouter de la reverb.",
    },
    {
      q: 'Comment calculer le bon temps de délai pour une chanson ?',
      a: "Divisez 60 par le tempo en BPM et vous obtenez la durée d’un temps en secondes : à 120 BPM, c’est 0,5 s, et chaque répétition tombe sur le temps suivant. Divisez par deux pour des croches, ou multipliez par 0,75 pour la croche pointée, qui décale légèrement les répétitions par rapport au groove. Le détecteur de BPM de ce site vous donne le tempo de départ.",
    },
    {
      q: 'Que règle exactement la réinjection ?',
      a: "C’est la part de chaque répétition renvoyée dans la ligne de délai pour former la suivante. À 0,5, chaque répétition a la moitié du niveau de la précédente : vous en entendez trois ou quatre avant qu’elles disparaissent. À 0,85, la décroissance est assez lente pour qu’environ dix-huit répétitions restent audibles, et c’est de là que vient le son dub. L’outil limite la réinjection à 0,85, car à 1,0 la boucle ne s’éteint jamais et le niveau monte jusqu’à saturer.",
    },
    {
      q: "Pourquoi le fichier exporté est-il plus long que l’original ?",
      a: "Les dernières répétitions doivent se terminer. Le rendu est prolongé du temps de délai multiplié par le nombre de répétitions nécessaires pour descendre sous environ −60 dB. Un délai de 600 ms avec une forte réinjection peut donc ajouter dix secondes ou plus. Arrêter le fichier à sa durée d’origine couperait la dernière répétition en pleine note.",
    },
    {
      q: "Puis-je faire rebondir l’écho entre la gauche et la droite ?",
      a: "Pas ici. L’outil applique une seule ligne de délai, à position fixe, aux deux canaux : les répétitions restent à la place du son d’origine. Un delay ping-pong demande deux lignes de délai avec des réinjections croisées. Si vous voulez du mouvement, passez ensuite le résultat dans l’élargisseur stéréo ou dans l’outil audio 8D.",
    },
    {
      q: 'Les répétitions sonnent dures et encombrées. Que faut-il changer ?',
      a: "En général le temps de délai, pas le mélange. Des répétitions qui tombent sur de nouveaux mots se disputent la même place : allongez le délai jusqu’à ce qu’elles tombent dans les silences, ou raccourcissez-le sous 100 ms pour qu’elles épaississent le son au lieu de s’entendre comme des échos. Retirer un peu d’aigus à la source avec l’égaliseur empêche aussi les répétitions d’accumuler les sifflantes.",
    },
    {
      q: "Un écho slapback, est-ce la même chose qu’un effet de doublage ?",
      a: "C’est proche, mais pas identique. Le slapback est une seule répétition à environ 60 à 120 millisecondes : assez courte pour sembler faire partie de l’original, assez longue pour s’entendre comme un contour distinct. C’est le son de la plupart des voix rockabilly des années 1950. Un vrai doublage utilise une seconde prise, ou un délai inférieur à 30 ms avec une légère variation de hauteur, ce qui épaissit le son au lieu de créer un écho.",
    },
  ],
  ui: {
    suffix: 'echo',
    delay: 'Délai',
    delayHint: 'Chaque répétition produite, et le volume de chacune.',
    audibleRepeats: 'Répétitions audibles',
    echoLasts: "Durée de l’écho",
    preset: 'Préréglage',
    presetSlapback: 'Slapback',
    presetClassic: 'Écho classique',
    presetDub: 'Dub',
    delayTime: 'Temps de délai',
    delayTimeNum: 'Temps de délai en millisecondes',
    feedback: 'Réinjection',
    feedbackNum: 'Réinjection en pourcentage',
    mix: 'Mélange',
    mixNum: 'Mélange du signal traité en pourcentage',
    repeatsNone: "Aucune répétition. La réinjection est coupée : vous obtenez l’original avec une seule copie retardée.",
    repeatsOne: 'Environ {n} répétition audible, qui s’éteint environ {time} secondes après chaque son.',
    repeatsOther: 'Environ {n} répétitions audibles, qui s’éteignent environ {time} secondes après chaque son.',
    mapDry: 'sec',
    verdictFeedback:
      "Avec une réinjection aussi forte, l’écho met longtemps à s’éteindre, et les répétitions s’empilent avant que la précédente soit terminée.",
    verdictSlapback: 'Une seule copie retardée, rien après : un slapback plutôt qu’un écho.',
    verdictTempo:
      "À cet écart, les répétitions tombent environ {bpm} fois par minute : les caler sur le tempo du morceau permet à l’écho de rester en rythme au lieu de brouiller le son.",
  },
  prose: `<h2>Une ligne de délai, et ce que fait la réinjection</h2>
<p>Cet outil ajoute un effet écho à un audio : des répétitions distinctes que l’on peut compter. Pour un espace continu autour du son, utilisez plutôt l’outil pour <a href="/reverb-adder">ajouter de la reverb</a>.</p>
<p>L’écho est l’effet le plus simple de l’audio : gardez une copie du signal pendant un nombre fixe de millisecondes, puis rejouez-la. C’est une <strong>ligne de délai</strong>, et seule, elle donne exactement une répétition. Tout le reste dépend de ce que l’on fait de sa sortie.</p>
<p>Renvoyez une partie du signal retardé vers l’entrée et la répétition est retardée encore, puis encore. C’est la réinjection (feedback), et c’est le seul réglage qui décide du nombre de répétitions entendues. Chaque passage est multiplié par la valeur de réinjection, et les niveaux forment une suite géométrique : à 0,4, les répétitions arrivent à 40, 16 puis 6 % de l’original avant de devenir inaudibles. À 0,8, la suite décroît si lentement qu’une quinzaine de répétitions restent audibles, et c’est pour cela que les ingénieurs du son dub jouent de ce réglage comme d’un instrument. L’outil s’arrête volontairement à 0,85 : en réinjectant tout le signal, la boucle ne perd jamais d’énergie, et le niveau monte à chaque passage jusqu’à saturer le fichier.</p>
<h2>Choisir le temps de délai</h2>
<p>Trois zones se comportent de façon très différente :</p>
<ul>
<li><strong>Sous 40 millisecondes environ</strong>, on n’entend aucune répétition. La copie se fond dans l’original et l’épaissit, parfois avec le son creux d’un flanger.</li>
<li><strong>Entre 60 et 150 millisecondes</strong>, on obtient le slapback : une réflexion nette qui s’entend comme de l’énergie plutôt que comme un événement séparé. C’est le son de toutes les voix rockabilly enregistrées au Sun Studio.</li>
<li><strong>Au-delà de 200 millisecondes environ</strong>, les répétitions deviennent séparées et rythmiques, et le temps de délai doit alors s’accorder avec la musique.</li>
</ul>
<p>Pour cela, partez du tempo. Un temps dure 60 divisé par le BPM, en secondes : 500 millisecondes à 120 BPM. Réglez le délai sur cette valeur et les répétitions tombent sur les temps. Divisez-la par deux et elles tombent à contretemps. Prenez-en les trois quarts et vous obtenez le motif en croche pointée, qui donne l’impression que le delay tire contre le groove au lieu de le renforcer. Le <a href="/bpm-detector">détecteur de BPM</a> vous donne le tempo de départ. La parole n’a pas de tempo : choisissez un délai assez long pour que la répétition tombe dans une pause naturelle plutôt que sous le mot suivant.</p>
<h2>Garder les répétitions à leur place</h2>
<p>Le mélange n’est pas vraiment un réglage de volume, c’est un réglage de profondeur. Des répétitions fortes repoussent l’original vers l’arrière, car l’oreille juge la distance d’après le rapport entre le son direct et le son retardé. Si l’effet doit rester une texture plutôt qu’un élément principal, 20 à 35 % placent clairement les répétitions derrière la source.</p>
<p>Une chose à vérifier avant l’export : une forte réinjection associée à un mélange élevé ajoute de l’énergie réelle, et un fichier dont les crêtes étaient juste sous le maximum peut saturer quand les répétitions s’accumulent. Si le résultat grésille sur les passages forts, baissez d’abord le niveau de la source de quelques décibels avec l’outil de <a href="/volume-booster">volume</a>, ajoutez l’écho, puis <a href="/audio-normalizer">normalisez</a> à la fin.</p>`,
} satisfies ToolLocale<Ui>;
