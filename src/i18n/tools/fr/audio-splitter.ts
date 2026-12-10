import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-splitter.strings';

export default {
  slug: 'diviser-audio',
  name: 'Diviser un fichier audio en plusieurs parties',
  title: 'Diviser audio en ligne : couper un MP3 en plusieurs parties',
  description:
    'Divisez un audio en parties égales, en durées fixes ou à chaque silence. Gratuit et sans inscription, le fichier reste dans votre navigateur.',
  tagline: 'Coupez un long enregistrement en plusieurs morceaux, en une seule fois.',
  short: 'Coupez un audio en deux ou en plusieurs parties : égales, de durée fixe ou aux silences.',
  keywords: [
    'diviser audio',
    'diviser mp3 en plusieurs pistes',
    'couper un audio en plusieurs parties',
    'couper une musique en plusieurs morceaux',
    'couper un audio en deux',
    'diviser audio en 2',
    'decouper mp3 en plusieurs fichiers',
  ],
  steps: [
    'Déposez le fichier à découper. Un enregistrement de deux heures s’ouvre aussi vite qu’un extrait de deux minutes, car il est lu depuis votre disque au lieu d’être envoyé sur un serveur.',
    'Choisissez où placer les coupes : un nombre de parties égales, une durée fixe pour chaque partie, ou une coupe à chaque silence de l’enregistrement.',
    'Lisez le résumé avant de valider. Il indique combien de parties vous obtiendrez et leur durée approximative, et il se met à jour quand vous changez les réglages.',
    'Cliquez sur Diviser le fichier. Chaque partie apparaît dans une liste avec son propre bouton Télécharger, numérotée dans l’ordre de lecture.',
  ],
  faq: [
    {
      q: 'Laquelle des trois méthodes choisir ?',
      a: 'Parties égales quand le total compte plus que l’emplacement des coupes, par exemple pour couper un fichier de 60 minutes en quatre envois de 15 minutes. Durée fixe quand une plateforme impose un maximum strict, comme 10 minutes. Silence quand l’enregistrement a une vraie structure : les questions d’un entretien, ou des morceaux séparés par des applaudissements.',
    },
    {
      q: 'Le mode silence n’a trouvé aucun blanc, ou un seul. Pourquoi ?',
      a: 'Le seuil se mesure en dBFS : 0 est le niveau maximal d’un fichier et tous les niveaux réels sont négatifs. L’ambiance d’une pièce normale se situe vers -50 dBFS. Un seuil de -45 la détecte donc, alors qu’un seuil de -60 ne détecte rien. Montez le seuil jusqu’à obtenir un nombre de parties cohérent, et réduisez la durée minimale du blanc si les pauses de votre enregistrement sont courtes.',
    },
    {
      q: 'Puis-je découper un mix DJ continu en morceaux séparés ?',
      a: 'Par durée, oui. Par silence, non. Un mix calé sur le tempo est justement conçu pour ne jamais s’arrêter, et le détecteur n’a donc rien à trouver. C’est pareil pour un album live avec des applaudissements entre les chansons, car les applaudissements sont bien trop forts pour passer pour un silence. Dans ces cas, repérez les transitions à l’oreille et coupez-les avec l’outil pour couper un audio.',
    },
    {
      q: 'Comment les parties sont-elles nommées ?',
      a: 'Chaque partie reprend le nom du fichier d’origine suivi de « -partie-1 », « -partie-2 », etc. À partir de dix parties, les numéros sont complétés par un zéro (« partie-01 » à « partie-12 ») pour que votre gestionnaire de fichiers et votre lecteur les trient dans le bon ordre, au lieu de placer la partie 10 juste après la partie 1.',
    },
    {
      q: 'Perd-on quelque chose aux points de coupe ?',
      a: 'Non. Les coupes tombent sur des positions d’échantillon exactes, et les parties se suivent sans chevauchement ni trou. Si vous les fusionnez de nouveau dans l’ordre, vous retrouvez l’original échantillon par échantillon, à condition d’avoir exporté sans perte. En MP3, chaque partie subit une génération d’encodage, exactement comme un export MP3 unique.',
    },
    {
      q: 'Puis-je télécharger toutes les parties d’un coup ?',
      a: 'Chaque partie a son propre bouton, donc un clic par fichier. Les navigateurs rendent volontairement les téléchargements en série un peu pénibles : la plupart affichent une demande d’autorisation après le deuxième ou le troisième fichier. Acceptez une fois et le reste passe.',
    },
    {
      q: 'Je voulais séparer les canaux gauche et droit, pas couper dans le temps.',
      a: 'C’est une autre opération, proposée par l’outil stéréo vers mono. Celui-ci coupe dans le temps. L’autre coupe entre les canaux et vous donne un fichier avec tout ce qui était à gauche et un autre avec la droite.',
    },
  ],
  ui: {
    suffix: 'partie',
    action: 'Diviser le fichier',
    howTo: 'Comment diviser',
    howToHint: 'Chaque partie est copiée à partir des échantillons d’origine, sans aucun recalage.',
    method: 'Méthode de division',
    equal: 'Parties égales',
    length: 'Durée fixe',
    silence: 'À chaque silence',
    parts: 'Nombre de parties',
    partLength: 'Durée de chaque partie',
    partLengthNum: 'Durée de chaque partie en secondes',
    threshold: 'Silence en dessous de',
    thresholdNum: 'Seuil de silence en décibels par rapport à la pleine échelle',
    gap: 'Le blanc doit durer au moins',
    gapNum: 'Durée minimale du blanc en secondes',
    planEmpty: 'Rien à diviser avec ces réglages.',
    sizeEach: '{size} chacune',
    sizeRange: 'de {min} à {max} chacune',
    partsOne: '{n} partie',
    partsOther: '{n} parties',
    plan: '{parts}, {sizes}. Faites glisser un point de coupe pour le déplacer, double-cliquez sur la forme d’onde pour en ajouter un, ou cliquez sur × pour en retirer un.',
    crowded: 'Cela fait beaucoup de téléchargements séparés. Votre navigateur peut vous demander une autorisation en cours de route.',
  },
  prose: `<h2>Trois façons de diviser un fichier</h2>
<p>Diviser un audio est un des rares montages où la vraie question n’est pas <em>comment</em> couper, mais <em>où</em>. La coupe elle-même est simple : copier une plage d’échantillons dans un nouveau fichier. Les trois méthodes ne diffèrent donc que par la façon de placer les limites. Cet outil sert à couper un audio en plusieurs parties d’un coup. Pour garder un seul extrait ou retirer un passage, utilisez plutôt l’outil pour <a href="/audio-trimmer">couper un audio</a>.</p>
<p>Les parties égales répondent à « il me faut ce fichier en <em>n</em> morceaux » : vous fixez le nombre et les durées en découlent. La durée fixe répond à « rien ne doit dépasser <em>x</em> » : vous fixez la durée et le nombre en découle, avec un reste plus court à la fin. Le silence répond à « coupez là où l’enregistrement a déjà des pauses ». C’est la seule des trois méthodes qui écoute l’audio au lieu de regarder l’horloge.</p>
<h2>Comment la détection de silence place une coupe</h2>
<p>Le fichier est analysé par fenêtres de 20 millisecondes, et le niveau RMS de chaque fenêtre est comparé à votre seuil. Vingt millisecondes, c’est assez court pour remarquer une respiration, et assez long pour que les passages par zéro d’une forme d’onde normale ne comptent pas comme du silence. Une suite de fenêtres calmes devient un blanc possible, qui n’est retenu que s’il dure au moins la durée minimale choisie. C’est ce qui évite de confondre une pause de deux secondes entre deux personnes avec le dixième de seconde qui sépare deux mots.</p>
<p>La coupe tombe au milieu de chaque blanc, pas à son début ni à sa fin. Ainsi, les deux parties voisines gardent chacune la moitié de la pause : celle d’avant ne s’arrête pas net, et celle d’après ne démarre pas directement sur la première syllabe. Ce petit détail fait sonner les parties comme des enregistrements, pas comme des fragments.</p>
<p>Le seuil est le réglage qui compte. Il s’exprime en dBFS, des décibels par rapport à la pleine échelle : 0 est le maximum qu’un fichier numérique peut contenir et tout niveau réel est négatif. L’ambiance d’une pièce calme tombe vers -50, un enregistrement de téléphone avec du souffle plutôt vers -35, une prise de studio bien isolée sous -60. Si vous n’obtenez aucune coupe, votre seuil est sous le niveau de l’ambiance : montez-le jusqu’à obtenir un nombre de parties plausible.</p>
<h2>Ce que chaque partie conserve</h2>
<p>Chaque partie garde la fréquence d’échantillonnage, la résolution et le nombre de canaux de la source, car les échantillons sont copiés et non retraités. Les parties se réassemblent donc exactement : passez-les dans l’ordre dans l’outil pour <a href="/audio-joiner">fusionner des fichiers audio</a> et vous retrouvez le fichier d’origine, si vous avez exporté sans perte. En MP3, chaque partie subit une seule génération d’encodage, la même qu’un export MP3 normal, pas une par partie.</p>
<p>Un conseil pratique : beaucoup de parties veulent dire beaucoup de téléchargements, et les navigateurs les freinent. Vers vingt parties, l’opération devient pénible. S’il vous faut cent extraits d’un même fichier, divisez par durée en plusieurs passes plutôt qu’en une seule.</p>`,
} satisfies ToolLocale<Ui>;
