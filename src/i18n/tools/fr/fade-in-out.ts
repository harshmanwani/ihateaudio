import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/fade-in-out.strings';

export default {
  slug: 'fondu-audio',
  name: 'Ajouter un fondu audio en entrée et en sortie',
  title: 'Fondu audio en ligne : fondu entrant et sortant sur un MP3',
  description:
    'Ajoutez un fondu en entrée et en sortie à un MP3 ou à tout fichier audio, avec quatre courbes au choix. Gratuit, rien n’est envoyé sur un serveur.',
  tagline: 'Faites monter le son au début et descendre à la fin, avec la courbe qui convient.',
  short: 'Ajoutez un fondu entrant et sortant à une musique, un podcast ou un extrait.',
  keywords: [
    'fondu audio',
    'fondu entrant et sortant',
    'fondu en ouverture et en fermeture',
    'ajouter un fondu mp3',
    'fondu entrant',
    'fondu sortant',
    'fade in fade out',
  ],
  steps: [
    'Déposez le morceau sur la page. La forme d’onde est dessinée à partir des vrais échantillons, et la forme du fondu y apparaîtra dès que vous en réglerez un.',
    'Réglez la durée du fondu en entrée et du fondu en sortie. La forme d’onde se redessine avec les rampes appliquées, ce qui suffit souvent pour juger si une durée est bonne.',
    'Choisissez une courbe. Linéaire convient aux fondus très courts. Pour un fondu de plus d’une ou deux secondes, prenez plutôt la courbe en S.',
    'La version avec fondu apparaît dans son propre lecteur sous les réglages, l’original reste intact au-dessus. Écoutez-la, choisissez un format, puis cliquez sur Télécharger l’audio avec fondu.',
  ],
  faq: [
    {
      q: 'Quelle courbe choisir ?',
      a: 'Linéaire pour les fondus de moins d’une demi-seconde environ, trop brefs pour que la forme compte. Courbe en S pour les fondus longs : elle commence et finit à plat, donc on n’entend pas le moment où le fondu démarre. Exponentielle pour une fin de musique qui doit s’éteindre en laissant une traîne. Logarithmique pour un fondu en entrée qui doit devenir audible vite au lieu de monter lentement.',
    },
    {
      q: 'Pourquoi un fondu en sortie linéaire donne-t-il l’impression que rien ne se passe, puis que tout disparaît d’un coup ?',
      a: 'Parce que l’oreille perçoit le volume de façon à peu près logarithmique, et qu’un fondu linéaire ne l’est pas. À mi-parcours, le signal est à la moitié de son amplitude, soit seulement 6 dB plus bas : nettement plus calme, mais loin d’être deux fois moins fort, ce qui demande environ 10 dB. Toute la disparition perçue se concentre dans le dernier quart. La courbe en S ou l’exponentielle corrige cela.',
    },
    {
      q: 'Quelle durée donner à un fondu ?',
      a: 'De 10 à 20 millisecondes, ce n’est pas un fondu mais un anti-clic : assez pour supprimer un claquement, trop court pour s’entendre. Une demi-seconde à une seconde convient à la voix et aux segments de podcast. La plupart des fins de chanson en fondu durent de trois à huit secondes. Une musique de fond pour une vidéo demande en général une à deux secondes, pour que le fondu finisse avant la coupe.',
    },
    {
      q: 'Puis-je placer un fondu au milieu du morceau ?',
      a: 'Pas ici. Cet outil applique le fondu en entrée depuis le tout premier échantillon et le fondu en sortie jusqu’au tout dernier. Pour un fondu à un point intérieur, coupez le fichier à cet endroit, appliquez un fondu à chaque morceau, puis fusionnez-les. Ou utilisez le fondu enchaîné, qui fait tout cela en une étape.',
    },
    {
      q: 'Le fondu en entrée mange le premier mot ou le premier temps.',
      a: 'Le fondu est plus long que l’amorce du morceau. Un fondu en entrée n’atteint le plein niveau qu’à sa fin, donc tout ce qui tombe dans cette fenêtre est atténué. Un fondu d’une seconde sur un morceau où le chant commence à 0,3 seconde sonnera toujours mal. Raccourcissez le fondu, ou coupez d’abord le silence du début pour que le fondu ait de la place.',
    },
    {
      q: 'Un fondu peut-il provoquer de la saturation ?',
      a: 'Non. Un fondu multiplie seulement les échantillons par un nombre entre 0 et 1 : chaque échantillon reste où il est ou se rapproche du silence. Rien ne peut dépasser la crête que le fichier avait déjà. C’est l’inverse d’une amplification du volume, qui peut saturer.',
    },
    {
      q: 'Un fondu jusqu’au silence rend-il le fichier plus léger ?',
      a: 'Un peu, dans un format avec perte. Un quasi-silence coûte peu à encoder, donc le MP3 d’un morceau avec fondu est à peine plus petit que le même morceau sans fondu. En WAV, cela ne change rien : chaque échantillon prend le même nombre d’octets, qu’il soit fort ou à zéro.',
    },
  ],
  ui: {
    suffix: 'fondu',
    action: 'Télécharger l’audio avec fondu',
    fade: 'Fondu',
    fadeHint: 'La version avec fondu se lit sous les réglages, l’original reste au-dessus.',
    fadeIn: 'Fondu en entrée',
    fadeInNum: 'Durée du fondu en entrée en secondes',
    fadeOut: 'Fondu en sortie',
    fadeOutNum: 'Durée du fondu en sortie en secondes',
    curve: 'Courbe',
    linear: 'Linéaire, en ligne droite',
    scurve: 'Courbe en S, plate aux deux bouts',
    exponential: 'Exponentielle, laisse une traîne',
    logarithmic: 'Logarithmique, agit tôt',
    full: 'plein niveau',
    silent: 'silence',
  },
  prose: `<h2>Ce qu’est un fondu, en chiffres</h2>
<p>Un fondu multiplie chaque échantillon par un nombre qui passe progressivement de 0 à 1 sur la durée choisie. C’est toute l’opération. Aucun filtrage, aucun suiveur d’enveloppe, et les échantillons hors de la zone du fondu sont copiés tels quels. La seule vraie question est le chemin que prend ce multiplicateur pour aller de 0 à 1, et c’est ce que règle la courbe. Cet outil ajoute un fondu audio au début et à la fin d’un seul fichier. Pour faire se chevaucher deux musiques, utilisez le <a href="/crossfade-joiner">fondu enchaîné</a>.</p>
<p>Avec <em>t</em> allant de 0 à 1 sur la durée du fondu, les quatre options calculent un gain de <em>t</em>, <em>t²</em>, <em>√t</em> et <em>3t² − 2t³</em>. Cela paraît théorique jusqu’à ce qu’on convertisse ces valeurs en décibels au milieu du fondu, là où se joue la différence. À mi-parcours, le linéaire est 6 dB plus bas, l’exponentielle 12 dB, la logarithmique seulement 3 dB, et la courbe en S est à 6 dB mais y arrive avec une pente nulle aux deux bouts.</p>
<h2>Pourquoi la forme change ce que vous entendez</h2>
<p>La perception du volume est plus proche du logarithmique que du linéaire. Il faut environ 10 dB d’atténuation pour qu’un son paraisse deux fois moins fort. Un fondu linéaire, qui passe la moitié de son temps entre 0 et −6 dB, semble donc ne presque rien faire pendant sa première moitié, puis tout disparaît en vitesse. C’est la plainte la plus fréquente sur les fondus, et ce n’est pas la faute de l’outil : c’est un décalage entre le calcul et l’oreille.</p>
<p>L’exponentielle fait l’inverse : le niveau baisse vite puis s’étire, et une musique en fondu laisse vite la place tout en gardant une longue traîne audible. La logarithmique maintient le niveau puis chute à la fin, ce qu’il faut pour un fondu en entrée qui doit installer le son rapidement. La courbe en S est plate au départ et à l’arrivée : on ne perçoit ni le début ni la fin du fondu. C’est la plus proche d’une main sur un fader, et le choix le plus sûr au-delà d’une seconde.</p>
<h2>Le fondu comme réparation</h2>
<p>Dans le travail professionnel, la plupart des fondus durent 15 millisecondes et personne ne les entend. Ils existent parce qu’un audio qui commence ou s’arrête au milieu d’une onde oblige la membrane du haut-parleur à sauter d’un coup du repos à une autre position, et ce saut couvre toutes les fréquences. On l’entend comme un clic ou un choc sourd. Un fondu de quelques millisecondes supprime cette rupture tout en restant bien trop court pour s’entendre comme un fondu.</p>
<p>C’est pour cela qu’un extrait coupé dans un enregistrement plus long claque souvent aux deux bouts, alors qu’un fichier bien exporté ne claque pas. Si vous êtes ici à cause d’un clic et non pour un fondu musical, réglez les deux champs sur 0,02 seconde et arrêtez-vous là. Plus long fonctionne aussi, mais vous commencerez à l’entendre, et un fondu audible sur un effet sonore de deux secondes est un autre problème que celui que vous vouliez régler. Pour retirer le passage lui-même, passez par l’outil pour <a href="/audio-trimmer">couper un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
