import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-reverser.strings';

export default {
  slug: 'inverser-audio',
  name: 'Inverser un audio',
  title: 'Inverser audio en ligne : mettre un son à l’envers',
  description:
    'Inversez un audio pour l’écouter à l’envers, en entier ou sur une seule partie. Gratuit, sans perte de qualité, rien n’est envoyé sur un serveur.',
  tagline: 'Lisez n’importe quel son à l’envers, en entier ou sur un passage.',
  short: 'Mettez une musique, une voix ou un effet sonore à l’envers, en entier ou en partie.',
  keywords: [
    'inverser audio',
    'mettre un audio à l\'envers',
    'lire une musique à l\'envers',
    'inverser son en ligne',
    'ecouter une musique a l\'envers',
    'son a l\'envers',
    'audio a l\'envers',
  ],
  steps: [
    'Déposez le fichier sur la page. Il est décodé et inversé dans l’onglet : rien n’est envoyé et aucun encodeur n’est téléchargé.',
    'Pour inverser tout le fichier, ne touchez pas à la sélection : par défaut, elle couvre le fichier entier.',
    'Pour n’inverser qu’un passage, faites glisser sur la forme d’onde pour le sélectionner. Les poignées répondent aussi aux flèches du clavier, par pas d’un vingtième de seconde.',
    'La version inversée apparaît dans son propre lecteur sous les réglages. Écoutez-la, choisissez un format, puis cliquez sur Télécharger l’audio inversé.',
  ],
  faq: [
    {
      q: 'L’inversion fait-elle perdre de la qualité ?',
      a: 'Aucune. L’inversion écrit les mêmes valeurs d’échantillon dans l’ordre inverse. Aucun filtrage, aucun rééchantillonnage, aucune interpolation. La crête, le niveau RMS et le contenu en fréquences du résultat sont identiques à ceux de la source. La seule question de qualité est le format d’export, comme pour toute autre modification.',
    },
    {
      q: 'Si j’inverse deux fois, est-ce que je retrouve l’original ?',
      a: 'Exactement, tant que vous restez sans perte. Inversez en WAV ou en FLAC, inversez ce fichier une seconde fois, et les échantillons correspondent à l’original bit pour bit. En passant deux fois par le MP3, le son reste le même à l’oreille mais subit deux générations d’encodage : le fichier ne sera pas identique, même si l’inversion elle-même était parfaite.',
    },
    {
      q: 'Pourquoi un son à l’envers a-t-il cet effet de souffle qui gonfle ?',
      a: 'Parce que presque tous les sons réels sont asymétriques dans le temps. Une note de piano ou un coup de batterie commence par une attaque nette et s’éteint lentement. À l’envers, cela devient une montée lente suivie d’un arrêt brutal. La réverbération renforce l’effet : la traîne qui suivait le son arrive maintenant avant lui, et vous entendez la pièce avant ce qui a produit le son. C’est tout le secret des cymbales inversées qui annoncent un refrain.',
    },
    {
      q: 'Écouter une musique à l’envers révèle-t-il un message caché ?',
      a: 'Cela révèle exactement ce qui est enregistré, lu à l’envers. Si un producteur a volontairement enregistré quelque chose à l’envers, vous l’entendrez clairement. Le plus souvent, la parole lue à l’envers produit des syllabes que le cerveau assemble en mots qu’il s’attendait déjà à entendre. C’est le même phénomène qui fait voir des visages dans les nuages.',
    },
    {
      q: 'Les canaux gauche et droit sont-ils échangés ?',
      a: 'Non. Chaque canal est inversé séparément dans le temps : ce qui était mixé à gauche reste à gauche. Si vous voulez vraiment échanger les canaux, c’est une autre opération, proposée par les outils stéréo.',
    },
    {
      q: 'Puis-je inverser le son d’une vidéo ?',
      a: 'Extrayez d’abord la bande son avec l’outil pour extraire l’audio d’une vidéo, puis inversez l’audio obtenu. Cet outil ne produit que des fichiers audio. Il ne peut pas réécrire le son inversé dans une vidéo, et il n’inverse pas l’image.',
    },
  ],
  ui: {
    suffix: 'inverse',
    action: 'Télécharger l’audio inversé',
    dropHint: 'l’inversion est instantanée une fois le fichier chargé',
    range: 'Plage',
    rangeHint: 'Faites glisser sur la forme d’onde pour n’inverser qu’une partie du fichier.',
    scopeInitial: 'Inversion du fichier entier.',
    scopeWhole: 'Inversion du fichier entier, {duration}.',
    scopePart: 'Inversion de {start} à {end}. Le reste est lu à l’endroit.',
  },
  prose: `<h2>Ce que fait réellement l’inversion</h2>
<p>Un fichier audio est une suite de nombres, une suite par canal, avec des dizaines de milliers de valeurs par seconde, chacune indiquant où doit se trouver la membrane du haut-parleur à cet instant. Inverser un audio, c’est lire cette liste de la fin vers le début et la réécrire. Le dernier échantillon devient le premier, et rien d’autre ne change. Aucune valeur n’est modifiée, moyennée, filtrée ou interpolée. C’est pour cela que l’opération est parfaitement sans perte et qu’elle finit presque instantanément, même sur un long fichier.</p>
<p>Comme les valeurs d’échantillon restent intactes, toutes les mesures du fichier donnent le même résultat : même crête, même niveau RMS, même niveau sonore, même spectre. Un analyseur de fréquences est incapable de distinguer les deux versions, car la transformée de Fourier d’un signal et celle de son inverse ont les mêmes amplitudes. Tout ce qui rend un son à l’envers reconnaissable tient dans l’ordre des échantillons, pas dans leur contenu.</p>
<h2>Pourquoi on le reconnaît tout de suite</h2>
<p>Les sons réels sont asymétriques dans le temps. Une corde frappée, une guitare pincée, une caisse claire, une consonne : presque tout commence brusquement et s’éteint peu à peu. À l’envers, l’enveloppe s’inverse : une montée lente à partir de rien, puis un arrêt net. L’oreille se sert de la forme de l’attaque pour reconnaître un instrument. L’inverser rend donc étrange même un son familier, alors que sa hauteur et son timbre restent intacts.</p>
<p>La réverbération amplifie fortement l’effet. Dans un enregistrement normal, la réponse de la pièce suit ce qui l’a provoquée. À l’envers, cette traîne arrive en premier : on entend d’abord une nappe de réverbération qui gonfle, puis seulement la source du son, un ordre qui n’existe jamais dans le monde physique. Les producteurs s’en servent depuis soixante ans. Une cymbale inversée donne la montée classique avant un refrain, un accord de piano inversé donne l’impression que quelque chose arrive. Pour accentuer encore l’effet, vous pouvez ajouter de la réverbération avant d’inverser, avec l’outil pour <a href="/reverb-adder">ajouter de la réverbération</a>.</p>
<h2>N’inverser qu’un passage</h2>
<p>Quand la sélection ne couvre qu’une partie du fichier, l’audio hors sélection est copié sans changement et seul le passage choisi est retourné. Cela crée deux jonctions, et les jonctions provoquent des clics : à chaque limite, un signal qui était continu saute d’une valeur à une autre en un seul échantillon. Un mélange à puissance constante de cinq millisecondes est appliqué à chaque jonction pour supprimer ce saut. C’est bien trop court pour s’entendre comme un fondu enchaîné, assez long pour empêcher le clic, et le résultat dure environ un centième de seconde de moins que la source.</p>
<p>Un conseil pratique : un passage inversé au milieu d’un audio à l’endroit s’entend comme un effet, pas comme une coupe que l’on peut cacher. Pour qu’il paraisse voulu, placez les limites là où la musique change déjà : le début d’une mesure, un temps, le blanc entre deux mots. Évitez le milieu d’une note tenue. Si vous voulez ensuite répéter le passage, l’outil pour <a href="/audio-looper">mettre un audio en boucle</a> s’en charge.</p>`,
} satisfies ToolLocale<Ui>;
