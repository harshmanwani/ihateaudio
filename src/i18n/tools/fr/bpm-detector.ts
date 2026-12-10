import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bpm-detector.strings';

export default {
  slug: "detecteur-bpm",
  name: "Détecteur de BPM",
  title: "Trouver le BPM d’une musique : détecteur BPM en ligne",
  description:
    "Trouvez le BPM d’une musique en quelques secondes : déposez le fichier et lisez le tempo. Détecteur gratuit, rien n’est envoyé sur un serveur.",
  tagline: "Déposez un morceau et lisez le tempo.",
  short: "Trouvez automatiquement le BPM et le tempo de n’importe quelle chanson.",
  keywords: [
    "trouver bpm musique",
    "détecteur bpm en ligne",
    "detecteur bpm",
    "bpm d'une musique",
    "tempo d'une chanson",
    "trouver le tempo",
    "battements par minute",
  ],
  steps: [
    "Déposez le morceau sur la page. L’analyse démarre dès que le fichier est décodé. Il n’y a aucun bouton sur lequel appuyer et rien à télécharger ensuite.",
    "Lisez le tempo. La ligne en dessous dit en mots simples si le rythme était net, ce qui compte plus que le chiffre lui-même.",
    "Si le résultat semble faux, faites glisser une sélection sur un passage au rythme régulier, porté par la batterie, puis activez « Mesurer seulement la sélection ». Les intros, les breaks et les applaudissements faussent la mesure.",
    "Regardez les lignes « Demi-tempo » et « Double tempo » avant de vous fier au résultat. L’autocorrélation ne distingue pas 87 BPM de 174 BPM : choisissez la valeur qui correspond à votre façon de compter le morceau.",
  ],
  faq: [
    {
      q: "Comment l’outil trouve-t-il le tempo ?",
      a: "Il calcule l’énergie du signal par tranches de 10 millisecondes et ne garde que les hausses, pour que les attaques comptent et pas les décroissances. Ce signal d’attaques est ensuite comparé à une copie de lui-même décalée dans le temps. Le décalage qui aligne le mieux les attaques donne la période du temps. 60 divisé par cette période, en secondes, donne le BPM.",
    },
    {
      q: "Pourquoi le résultat vaut-il la moitié ou le double de ce que j’attendais ?",
      a: "Parce que les deux réponses sont justes du point de vue mathématique. Si les temps tombent toutes les 0,5 seconde, ils s’alignent aussi toutes les 1,0 et toutes les 0,25 seconde, et l’autocorrélation trouve un pic à chaque fois. Le détecteur ramène son résultat entre 70 et 180 BPM, là où se trouve la plupart des musiques. C’est juste pour la pop et la house, faux pour la drum and bass ou une ballade lente. Les lignes demi-tempo et double tempo sont là pour que vous choisissiez la valeur qui correspond à votre façon de compter.",
    },
    {
      q: "Qu’est-ce qu’un bon niveau de confiance ?",
      a: "Une mesure en confiance élevée vient d’un pic net et répété. Sur une musique électronique calée sur une grille, elle est en général exacte. Une confiance moyenne est normalement juste à un battement près. Un résultat incertain veut dire qu’aucun espacement ne ressortait : prenez le chiffre comme une estimation et relancez la mesure sur une sélection avec des percussions bien audibles.",
    },
    {
      q: "L’outil gère-t-il un morceau dont le tempo change ?",
      a: "Pas avec un seul chiffre. La mesure suppose un tempo stable sur tout ce qu’on lui donne et renvoie une seule valeur. Un morceau qui accélère à mi-chemin donne donc un chiffre entre les deux. Sélectionnez chaque partie et mesurez-les l’une après l’autre.",
    },
    {
      q: "Trouve-t-il le premier temps ou la signature rythmique ?",
      a: "Non. Il mesure l’espacement entre les temps et rien d’autre. Il ne sait pas où commence la première mesure, si le morceau est en 4/4 ou en 3/4, ni où tombe le premier coup de grosse caisse. Cela demande une autre analyse. Pour caler deux morceaux, c’est l’espacement qui compte de toute façon.",
    },
    {
      q: "Pourquoi un enregistrement live ou classique donne-t-il un mauvais résultat ?",
      a: "Le rubato, les crescendos d’orchestre et le jeu humain étalent les pics d’attaque dont la méthode a besoin. Un pupitre de cordes n’a pas d’attaque franche à détecter, et un batteur qui respire avec la musique produit un espacement qui varie de plusieurs pour cent. Tout ce qui est programmé sur une grille se mesure bien. Ce qui est joué au ressenti, beaucoup moins.",
    },
    {
      q: "Est-ce assez précis pour caler les morceaux d’un set ?",
      a: "Pour tout ce qui est produit sur une grille, la mesure est en général exacte ou à un dixième de BPM près. Pour un morceau joué en live, vérifiez à l’oreille avant de vous y fier. Dans les deux cas, rien n’est envoyé sur un serveur : vous pouvez analyser une promo qui n’est pas encore sortie.",
    },
  ],
  ui: {
    suffix: "bpm",
    tempo: "Tempo",
    bpmUnit: "battements par minute",
    measuring: "Mesure en cours",
    reading: "Lecture",
    whenToCount: "Quand compter de cette façon",
    halfName: "Demi-tempo",
    halfWhen:
      "Comptez ainsi pour la drum and bass, la jungle et tout ce que vous taperiez un temps sur deux.",
    mainName: "Détecté",
    mainWhen: "L’espacement le mieux corrélé, ramené entre 70 et 180.",
    doubleName: "Double tempo",
    doubleWhen:
      "Comptez ainsi pour le hip-hop lent et les ballades, où la pulsation ressentie vaut la moitié de la grille programmée.",
    whereTitle: "Où mesurer",
    whereHint: "Faites glisser sur la forme d’onde pour choisir un passage.",
    selectionOnly: "Mesurer seulement la sélection",
    selectionOnlyHint:
      "Utile quand une intro, une fin ou un break fausse le résultat. Activez l’option et sélectionnez huit mesures de batterie régulière.",
    noneLabel: "Aucun tempo trouvé",
    noneText:
      "Rien dans cet audio ne se répète assez régulièrement pour être mesuré. C’est normal pour la parole, les nappes d’ambiance et les voix seules.",
    highLabel: "Confiance élevée",
    highText:
      "Un espacement entre les temps ressortait nettement au-dessus de tous les autres. Sur une musique produite sur une grille, une mesure aussi nette est en général exacte.",
    fairLabel: "Confiance moyenne",
    fairText:
      "Le rythme est là, mais pas parfaitement régulier, comme dans une prise live. Le chiffre devrait être juste à un battement près.",
    unclearLabel: "Incertain",
    unclearText:
      "Aucun espacement ne ressortait : prenez ce chiffre comme une estimation. Réessayez sur un passage au rythme régulier et audible avec l’option ci-dessous.",
  },
  prose: `<h2>Comment un ordinateur trouve le tempo d’une musique</h2>
<p>Ce détecteur sert à trouver le BPM d’une musique, pas à le modifier. Pour accélérer ou ralentir un morceau sans toucher à sa tonalité, utilisez l’outil pour <a href="/tempo-changer">changer le tempo</a>.</p>
<p>Un temps n’existe pas dans un fichier audio. Aucune donnée ne dit « grosse caisse ici ». Le fichier ne contient qu’une longue liste d’échantillons. Pour trouver le tempo d’une chanson, il faut déduire la pulsation à partir de la façon dont l’énergie de ces échantillons évolue dans le temps.</p>
<p>La première étape est une <strong>enveloppe d’attaques</strong>. Le fichier est découpé en tranches de 10 millisecondes, l’énergie de chacune est mesurée, et la différence entre deux tranches voisines n’est gardée que si elle est positive. Ce détail fait tout le travail : un coup de batterie est une hausse brutale d’énergie, la décroissance qui suit est une baisse. En ne gardant que les hausses, on transforme une forme d’onde continue en quelque chose de proche d’une liste d’attaques.</p>
<p>La seconde étape est l'<strong>autocorrélation</strong>. Le signal d’attaques est comparé à une copie de lui-même décalée dans le temps, une fois pour chaque espacement plausible entre deux temps. Quand le décalage tombe sur la vraie période, les pics s’alignent sur les pics et le score grimpe. Le décalage au meilleur score est la période du temps, et 60 divisé par cette période donne les battements par minute. L’écart entre ce meilleur score et la moyenne des autres, c’est ce que la ligne de confiance indique.</p>
<h2>Erreurs d’octave : pourquoi 87 et 174 sont la même réponse</h2>
<p>L’autocorrélation a une faiblesse structurelle. Si les attaques se répètent toutes les demi-secondes, elles se répètent aussi tous les quarts de seconde et toutes les secondes, et ces décalages ressortent eux aussi. L’algorithme n’a aucun avis musical sur celui que vous appelleriez le tempo : les trois décrivent la même grille. On parle d’erreur d’octave, et tous les détecteurs de BPM en ont une, y compris ceux des logiciels de production professionnels.</p>
<p>La parade habituelle, utilisée ici, consiste à ramener la réponse dans la plage où se trouve la plupart des musiques, entre 70 et 180 BPM environ. C’est juste bien plus souvent que faux, et faux à des endroits prévisibles : la drum and bass tourne vraiment à 174, pas à 87, et un morceau de hip-hop lent écrit à 140 se compte en général à 70. C’est pour cela que les lignes demi-tempo et double tempo sont affichées à côté du chiffre principal. Choisissez celle qui correspond à la façon dont vous taperiez du pied.</p>
<h2>Quand le chiffre ne veut rien dire</h2>
<p>Certaines musiques n’ont pas de tempo mesurable, et un détecteur qui renvoie quand même un chiffre sûr de lui vous trompe. Le piano seul avec pédale, les cordes d’orchestre, les nappes d’ambiance, la parole et les voix sans accompagnement n’ont pas les attaques franches dont l’enveloppe a besoin. Les applaudissements et le bruit de foule posent le même problème : ils remplissent l’enveloppe de hausses qui n’ont rien à voir avec le rythme.</p>
<p>Les enregistrements live sont une version plus douce du même problème. Un batteur humain dérive d’un ou deux pour cent au fil d’un morceau, le pic de corrélation s’élargit et la réponse devient une moyenne plutôt qu’une valeur. Pour caler un tempo sur un enregistrement live, mesurez un passage court et régulier avec l’option de sélection, puis prenez le résultat comme point de départ pour <a href="/tempo-changer">changer le tempo</a>, pas comme une certitude.</p>`,
} satisfies ToolLocale<Ui>;
