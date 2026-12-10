import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/loudness-meter.strings';

export default {
  slug: "mesure-lufs",
  name: "Mesurer les LUFS d’un audio",
  title: "Mesure LUFS en ligne : niveau sonore et crête réelle",
  description:
    "Mesurez les LUFS intégrés, la plage de niveau sonore et la crête réelle selon ITU-R BS.1770-4, puis comparez aux cibles de Spotify et YouTube. Gratuit.",
  tagline: "LUFS, plage de niveau sonore et crête réelle, mesurés selon la norme.",
  short: "Vérifiez le niveau sonore comme le font les plateformes de streaming.",
  keywords: [
    "mesure lufs en ligne",
    "mesurer lufs",
    "lufs meter",
    "analyseur lufs",
    "mesurer niveau sonore",
    "true peak",
    "crête réelle",
    "lufs spotify",
    "lufs youtube",
  ],
  steps: [
    "Déposez le fichier sur la page. La mesure démarre seule dès que l’audio est décodé, et prend une ou deux secondes pour un morceau entier.",
    "Lisez d’abord le niveau sonore intégré. Ce chiffre en LUFS est celui que chaque plateforme de streaming compare à sa propre cible, et c’est lui qui décide si votre fichier sera baissé.",
    "Vérifiez la crête réelle. Si elle dépasse -1 dBTP, le fichier peut saturer une fois encodé en MP3 ou en AAC, même s’il ne saturait jamais dans votre logiciel.",
    "Comparez le tableau avec la plateforme où vous publiez, puis utilisez l’outil pour normaliser l’audio afin d’amener le fichier à cette cible en gardant la crête sous son plafond.",
  ],
  faq: [
    {
      q: "Que sont les LUFS, et pourquoi ne pas simplement utiliser les dB ?",
      a: "Les LUFS mesurent un niveau sonore pondéré selon l’oreille humaine, moyenné sur tout le programme, avec un seuil qui écarte les silences pour que les pauses ne fassent pas baisser la mesure. Une simple mesure de crête en dB donne la hauteur de l’échantillon le plus haut, qui dit mal à quel point un son paraît fort. Deux fichiers peuvent avoir la même crête à 0 dBFS et 12 LUFS d’écart.",
    },
    {
      q: "Pourquoi mon logiciel donne-t-il un chiffre un peu différent ?",
      a: "Presque toujours à cause du seuil ou d’une autre fenêtre de mesure. Cet outil applique ITU-R BS.1770-4 avec les deux seuils (le seuil absolu à -70 LUFS et le seuil relatif 10 LU sous la moyenne sans seuil), c’est-à-dire la méthode de Spotify, YouTube et des hébergeurs de podcasts. Un outil sans seuil relatif donne une valeur plus basse sur une musique avec des passages calmes. Un écart de moins de 0,3 LU environ est normal et sans conséquence.",
    },
    {
      q: "La crête réelle est plus haute que la crête d’échantillon. Est-ce un bug ?",
      a: "Non, c’est la raison d’être de la crête réelle. L’audio numérique stocke des échantillons séparés, mais la lecture reconstruit une courbe continue qui passe par eux, et cette courbe peut monter au-dessus de chaque échantillon. Cet outil suréchantillonne quatre fois pour estimer la crête reconstruite. Un fichier à 0,0 dBFS en crête d’échantillon et +0,8 dBTP en crête réelle saturera sur certains appareils.",
    },
    {
      q: "Qu’est-ce que la plage de niveau sonore, et quelle valeur viser ?",
      a: "La plage de niveau sonore (LRA), en LU, est l’écart entre les parties calmes et fortes du programme, mesuré entre le 10e et le 95e centile de blocs de trois secondes. Il n’y a pas de bonne valeur, seulement des valeurs inadaptées à un usage : un master pop actuel tourne autour de 3 à 6 LU, un podcast autour de 5 à 8, un enregistrement d’orchestre au-delà de 15. Un podcast avec une plage de 18 LU est inécoutable en voiture.",
    },
    {
      q: "Plus fort, c’est mieux ?",
      a: "Plus depuis que la normalisation est activée par défaut. Si vous masterisez quatre décibels au-dessus de la cible, la plateforme baisse le fichier de quatre décibels à la lecture : vous avez écrasé la dynamique sans rien gagner en volume perçu. La seule chose à éviter est d’arriver très en dessous de la cible sur YouTube, qui baisse les fichiers trop forts mais ne remonte jamais les fichiers trop faibles.",
    },
    {
      q: "L’outil mesure-t-il tout le fichier ou seulement une partie ?",
      a: "Tout le fichier, car c’est le sens même du niveau sonore intégré. Les blocs plus faibles que les seuils sont exclus de la moyenne : un long silence au début ou un fondu à la fin ne fausse pas le résultat. La plage de niveau sonore et les deux crêtes sont elles aussi mesurées sur l’ensemble du fichier.",
    },
    {
      q: "Mon fichier est indiqué comme silencieux, ou aucun chiffre n’apparaît.",
      a: "Cela arrive quand chaque bloc de 400 ms passe sous le seuil absolu de -70 LUFS. Le fichier est soit vraiment silencieux, soit si faible qu’il ne se distingue pas du silence. Regardez la forme d’onde au-dessus des résultats. Si elle est plate, c’est l’enregistrement qui a échoué, pas la mesure.",
    },
  ],
  ui: {
    suffix: "mesure",
    integratedLabel: "Niveau sonore intégré",
    integratedNote: "Moyenne avec seuil sur tout le fichier",
    rangeLabel: "Plage de niveau sonore",
    rangeNote: "Écart entre passages calmes et forts",
    truePeakLabel: "Crête réelle",
    truePeakNote: "Crête reconstruite, suréchantillonnage x4",
    samplePeakLabel: "Crête d’échantillon",
    samplePeakNote: "Échantillon le plus haut du fichier",
    ebuName: "EBU R128 (diffusion)",
    overTime: "Niveau sonore dans le temps",
    momentary: "Momentané",
    integrated: "Intégré",
    peakTitle: "La crête réelle dépasse -1 dBTP",
    platform: "Plateforme",
    target: "Cible",
    difference: "Écart",
    whatHappens: "Ce qui arrive à votre fichier",
    waiting: "En attente d’une mesure",
    linksBefore:
      "Pour amener le fichier à l’une de ces cibles en gardant la crête réelle sous son plafond, utilisez l’outil pour",
    normalizerLink: "normaliser l’audio",
    linksMiddle:
      ". Il applique la même mesure BS.1770 en sens inverse. Consultez aussi les",
    targetsLink: "cibles de niveau sonore",
    linksAfter: "pour la référence complète : plafonds de crête et sort réservé par chaque service aux fichiers hors cible.",
    verdictNone: "Rien de mesurable dans ce fichier.",
    verdictOn: "Dans la cible. Rien à changer.",
    verdictLoud: "{lu} LU trop fort. La normalisation à la lecture le baissera d’autant.",
    verdictQuiet: "{lu} LU sous la cible. Certains services le remontent, d’autres non.",
    markSpotify: "Spotify, YouTube",
    markApple: "Apple, podcasts",
    markEbu: "EBU R128",
    measuringLoudness: "Mesure du niveau sonore",
    peakBody:
      "La forme d’onde reconstruite atteint {peak} dBTP, au-dessus du plafond de -1 dBTP demandé par toutes les plateformes de streaming. Le fichier peut passer en WAV et saturer quand même une fois encodé en MP3 ou en AAC. Une normalisation avec plafond de crête règle le problème.",
    captionFlat:
      "Le niveau bouge à peine (plage de {lu} LU) : le chiffre intégré décrit tout le fichier. C’est typique d’un morceau masterisé ou très compressé.",
    captionWide:
      "Le niveau varie beaucoup (plage de {lu} LU). Le chiffre intégré est la moyenne de passages très différents : après normalisation, les parties fortes et calmes resteront éloignées.",
    captionMid:
      "Une plage de {lu} LU : un peu de mouvement entre les passages, ce qui est normal pour une musique qui n’a pas été écrasée.",
  },
  prose: `<h2>Ce que mesure vraiment le niveau sonore intégré</h2>
<p>Cette page sert à mesurer les LUFS d’un fichier, sans le modifier. Pour changer son niveau et l’amener à une cible, utilisez l’outil pour <a href="/audio-normalizer">normaliser l’audio</a>.</p>
<p>Un crêtemètre répond à une question que personne ne pose. Savoir que l’échantillon le plus haut d’un fichier a atteint -0,1 dBFS ne dit presque rien du niveau sonore perçu, car celui-ci dépend de l’énergie dans le temps et des fréquences qui portent cette énergie. Un morceau chargé en basses et un morceau brillant peuvent avoir la même crête et quatre décibels d’écart à l’oreille.</p>
<p>La norme ITU-R BS.1770 corrige cela en trois étapes. D’abord, la pondération K : un filtre en plateau dans les aigus qui imite l’effet d’une tête humaine dans un champ sonore, suivi d’un passe-haut qui écarte les grondements, sans effet sur le volume perçu. Ensuite, la mesure de l’énergie moyenne sur des blocs de 400 millisecondes qui se chevauchent à 75 %. Enfin, les seuils : les blocs sous -70 LUFS sont écartés comme silence, et les blocs à plus de 10 LU sous la moyenne de ce qui reste sont écartés aussi.</p>
<p>Ce second seuil est celui qu’on oublie quand on écrit son propre outil de mesure. Sans lui, un morceau aux couplets calmes et longs paraît bien plus faible qu’il ne sonne, et une normalisation sur ce chiffre rend les parties fortes désagréables. Le résultat avec seuil est celui que calculent Spotify, YouTube, Apple et tous les hébergeurs de podcasts, et c’est celui qu’affiche cette page.</p>
<h2>Deux crêtes, et l’écart entre elles</h2>
<p>La crête d’échantillon est la plus grande valeur absolue stockée dans le fichier. La crête réelle (true peak) est une estimation de la plus haute valeur atteinte par le signal une fois qu’un convertisseur a reconstruit la forme d’onde continue qui passe par ces échantillons, et cette courbe peut dépasser chacun d’eux. Le suréchantillonnage par quatre, utilisé ici, capte l’essentiel de la différence.</p>
<p>Cet écart compte, car c’est de là que vient la distorsion inexpliquée. Un master affiché à 0,0 dBFS pile dans un éditeur peut mesurer +0,9 dBTP, saturer sur le convertisseur d’un téléphone, et saturer davantage une fois qu’un encodeur MP3 ou AAC a déplacé la forme d’onde. Un encodage avec perte ne conserve pas les crêtes : il conserve le rendu sonore, et le résultat décodé dépasse souvent l’original d’un demi-décibel ou plus. Chaque plateforme fixe donc un plafond sous zéro, en général -1 dBTP. Ce plafond est une assurance, pas une manie.</p>
<h2>Lire le tableau de comparaison</h2>
<p>La colonne « Écart » est votre niveau sonore mesuré moins la cible de la plateforme. Un chiffre positif veut dire que le fichier est plus fort que ce que veut la plateforme, et la normalisation à la lecture le baissera d’autant. Rien n’est abîmé. Mais si vous avez beaucoup compressé pour atteindre ce niveau, vous avez sacrifié de la dynamique pour rien.</p>
<p>Un chiffre négatif veut dire que le fichier est plus faible que la cible. La suite dépend du service. Spotify remonte les morceaux trop faibles, mais seulement pour les auditeurs en réglage « Fort ». YouTube ne remonte jamais rien : y arriver trop bas vous coûte du niveau face au reste de la plateforme. À un demi-décibel près dans un sens ou dans l’autre, il n’y a rien à corriger. Les valeurs de chaque service sont détaillées sur la page des <a href="/loudness-targets">cibles de niveau sonore</a>.</p>`,
} satisfies ToolLocale<Ui>;
