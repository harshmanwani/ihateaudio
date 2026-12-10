import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/key-finder.strings';

export default {
  slug: "trouver-tonalite",
  name: "Trouver la tonalité d’une chanson",
  title: "Trouver la tonalité d’une chanson en ligne",
  description:
    "Trouvez la tonalité d’une chanson, avec le code Camelot pour les DJ et un indice de confiance. Gratuit, sans inscription, rien n’est envoyé.",
  tagline: "Déposez un morceau et découvrez dans quelle tonalité il est écrit.",
  short: "Trouvez la tonalité d’un morceau et son code Camelot.",
  keywords: [
    "trouver la tonalité d'une chanson",
    "trouver la tonalite d'une chanson",
    "détecteur de tonalité",
    "detecteur de tonalite",
    "trouver tonalité musique en ligne",
    "tonalité d'une musique",
    "code camelot",
    "mix harmonique",
    "majeur mineur",
  ],
  steps: [
    "Déposez le morceau. Rien n’est envoyé et il n’y a rien à télécharger d’abord : c’est un simple calcul, pas un modèle d’IA, donc l’analyse démarre tout de suite.",
    "Lisez la tonalité. Vous obtenez le nom qu’utilisent les musiciens, le code Camelot qu’attendent les logiciels de DJ, et un indice de confiance.",
    "Regardez la tonalité en deuxième place quand la confiance est faible. Certaines musiques se situent vraiment entre deux réponses, et l’outil le dit au lieu d’en choisir une avec une fausse assurance.",
    "Consultez le graphique « Notes de ce morceau » si quelque chose vous semble bizarre. Il montre sur quelles notes le morceau passe vraiment son temps, ce qui explique en général la réponse.",
  ],
  faq: [
    {
      q: "Comment l’outil trouve-t-il la tonalité ?",
      a: "En deux étapes. D’abord, il ramène tout le morceau sur les douze notes de la gamme, sans tenir compte de l’octave, ce qui donne un profil du temps passé sur chaque note. Ensuite, il compare ce profil aux vingt-quatre tonalités possibles à l’aide de profils de référence issus d’une expérience d’écoute connue : on faisait entendre une tonalité à des auditeurs, puis ils notaient à quel point chaque note s’y accordait. La tonalité dont le profil ressemble le plus à votre morceau l’emporte.",
    },
    {
      q: "Pourquoi la confiance est-elle faible ?",
      a: "Parce que les deux meilleures candidates ont obtenu presque le même score, ce qui tient à la musique elle-même et pas à un défaut de l’outil. Le cas le plus courant est une paire relative majeur et mineur, comme Do majeur et La mineur, qui contiennent exactement les sept mêmes notes. Rien dans le profil des notes ne les sépare. Seul l’endroit où la musique se pose le fait, et un histogramme de notes ne le voit pas. Quand la confiance est faible, regardez la deuxième tonalité et fiez-vous à vos oreilles.",
    },
    {
      q: "À quoi sert le code Camelot ?",
      a: "C’est la notation des logiciels de DJ pour mixer en harmonie sans réfléchir. Les tonalités sont placées sur une roue numérotée de 1 à 12, avec A pour mineur et B pour majeur, de sorte que deux cases voisines sonnent bien ensemble : le même numéro avec l’autre lettre, ou un cran plus loin sur la roue. Ainsi 8A se mixe bien avec 8B, 7A et 9A. Le code contient exactement la même information que le nom de la tonalité, sous une forme directement utilisable.",
    },
    {
      q: "L’outil s’est trompé de tonalité.",
      a: "Les causes habituelles valent la peine d’être connues. Un morceau qui module en cours de route reçoit une seule réponse pour l’ensemble, qui mélange les deux tonalités. Une musique très percussive avec peu de contenu tonal donne peu de matière à l’analyse. Et un morceau écrit dans un mode plutôt qu’en majeur ou en mineur (dorien, mixolydien, beaucoup de folk et de jazz) sera donné comme la tonalité majeure ou mineure qui partage ses notes, car ce sont les vingt-quatre seules réponses possibles.",
    },
    {
      q: "Le tempo change-t-il le résultat ?",
      a: "Non, et l’arrangement non plus. L’analyse ne regarde que les hauteurs présentes et leur durée : une ballade lente et un remix rapide de la même chanson donnent la même tonalité. Pour connaître aussi le tempo, utilisez le détecteur de BPM, juste à côté de cet outil.",
    },
    {
      q: "Puis-je m’y fier pour mixer un set ?",
      a: "Pour la plupart des musiques électroniques et pop, oui, et l’indice de confiance vous dit quand vérifier. Soyez prudent avec les morceaux qui modulent, les morceaux modaux et ceux qui sont surtout de la batterie. Une écoute rapide avec une note de référence règle la question, et le graphique des notes montre en général ce qui a trompé l’analyse.",
    },
  ],
  ui: {
    suffix: "tonalite",
    title: "Tonalité",
    hint: "Mesurée à partir des notes de l’enregistrement. Rien n’est envoyé, aucun modèle à télécharger.",
    key: "Tonalité",
    camelot: "Camelot",
    confidence: "Confiance",
    notesInTrack: "Notes de ce morceau",
    listening: "Écoute des notes sur lesquelles le morceau passe son temps.",
    finding: "Recherche de la tonalité",
    close:
      "Résultat serré. {name} obtient presque le même score. Si les deux forment une paire relative, elles partagent toutes leurs notes, et seul l’endroit où la musique se pose permet de les distinguer.",
    next: "La suivante la plus proche est {name}.",
    noteTitle: "{note} : {pct} % de la note la plus forte",
    wheelCaption:
      "{code} se mixe avec {relative}, {down} et {up}. L’anneau extérieur est majeur, l’anneau intérieur mineur, et la case en pointillés est la deuxième place.",
    keyName: "{note} {mode}",
    major: "majeur",
    minor: "mineur",
    notes: ["Do", "Do♯", "Ré", "Ré♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"],
    flats: ["Do", "Ré♭", "Ré", "Mi♭", "Mi", "Fa", "Sol♭", "Sol", "La♭", "La", "Si♭", "Si"],
  },
  prose: `<h2>Ce qu’est vraiment une tonalité</h2>
<p>Cet outil sert à trouver la tonalité d’une chanson, pas à la modifier. Pour transposer un morceau vers une autre tonalité, utilisez l’outil pour <a href="/pitch-shifter">changer la tonalité</a>.</p>
<p>Une tonalité n’est la propriété d’aucun son isolé. C’est une attente qui se construit dans le temps. Quand un morceau revient sans cesse à la même note, et que les accords autour se résolvent vers elle, l’auditeur finit par l’entendre comme le point de repos. Tout le reste s’entend par rapport à elle : certaines notes semblent stables, d’autres tendues, d’autres clairement en dehors.</p>
<p>C’est pour cela qu’un détecteur de tonalité compte au lieu d’écouter quelque chose de précis. Un morceau en Ré majeur passe plus de temps sur Ré, Fa♯ et La que sur les autres notes, non parce que le compositeur l’a décidé, mais parce que c’est ce que veut dire être en Ré majeur. Additionnez les notes sur lesquelles un enregistrement s’attarde, et la forme de la tonalité apparaît dans le total.</p>
<h2>Pourquoi les tonalités relatives sont vraiment ambiguës</h2>
<p>Do majeur et La mineur utilisent exactement les sept mêmes notes. Pas des notes proches : les mêmes. Une méthode qui compte les notes ne peut donc pas les distinguer, puisqu’il n’y a rien de différent à compter.</p>
<p>Ce qui les sépare, c’est l’endroit où la musique se pose : l’accord du début, l’accord de la fin, celui qui donne une impression d’arrivée. C’est une question de structure et de placement dans le temps, pas de contenu en notes. Voilà pourquoi un indice de confiance faible est ici une réponse honnête et non une esquive. Les profils de référence aident, car les auditeurs ne donnent pas le même poids à la tonique et à la tierce en majeur et en mineur, mais sur une musique qui hésite entre les deux, l’écart reste mince, et l’outil le dit.</p>
<h2>Obtenir un résultat fiable</h2>
<p>Analysez un passage plutôt que le morceau entier quand la musique module. Une chanson qui commence en Mi mineur et monte en Fa♯ mineur pour le dernier refrain n’a pas une seule tonalité, et la moyenne des deux donne une réponse qui n’appartient à aucune. <a href="/audio-trimmer">Coupez l’audio</a> pour garder une seule partie, puis relancez l’analyse.</p>
<p>Si le morceau est surtout composé de percussions, prenez la partie qui a le plus de contenu tonal. La batterie est un bruit large bande qui remplit à peu près toutes les cases de notes de façon égale, ce qui aplatit le profil et laisse moins de matière à la comparaison.</p>
<p>Pour un morceau avec une voix forte sur un arrangement léger, il peut être utile de <a href="/vocal-remover">supprimer la voix</a> d’abord et d’analyser l’accompagnement : une voix glisse entre les notes bien plus qu’un instrument, et ce glissement apparaît dans le profil comme de l’énergie sur des notes que personne n’a jouées.</p>
<p>Une fois la tonalité connue, le tempo est souvent la question suivante. Le <a href="/bpm-detector">détecteur de BPM</a> le mesure de la même façon, dans votre navigateur.</p>`,
} satisfies ToolLocale<Ui>;
