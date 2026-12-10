import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-discord.strings';

export default {
  slug: 'envoyer-audio-discord',
  name: 'Envoyer un audio sur Discord',
  title: 'Envoyer un audio sur Discord : passer la limite de 10 Mo',
  description:
    'Envoyez un audio sur Discord malgré la limite de 10 Mo : l’outil fait tenir le fichier ou le découpe. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Faites passer un morceau ou un enregistrement sous la limite d’envoi de Discord, sans l’envoyer sur un serveur.',
  short: 'Faites tenir un audio sous la limite de Discord, selon votre Nitro et votre serveur.',
  keywords: [
    'envoyer un audio sur discord',
    'envoyer audio discord',
    'fichier trop volumineux discord',
    'envoyer un fichier trop volumineux sur discord',
    'limite de taille discord',
    'discord 10 mo',
    'limite discord nitro',
  ],
  steps: [
    'Réglez d’abord votre vraie limite. C’est le seul réglage que la page ne peut pas deviner, car il dépend de votre abonnement Nitro et du serveur où vous publiez.',
    'Déposez le morceau sur la page. Sa durée et sa taille réelle s’affichent tout de suite, comparées à la limite choisie.',
    'Jetez un œil à la ligne voix ou musique. Un morceau produit et un enregistrement de voix n’ont pas du tout le même débit plancher, et un seul appui suffit pour corriger une mauvaise supposition.',
    'Choisissez une option, puis utilisez « Écouter d’abord » si vous voulez vérifier quinze secondes avec ces réglages exacts avant de traiter tout le fichier.',
    'Téléchargez le résultat et glissez-le dans le salon. Tout ce que Discord sait lire apparaît avec un lecteur intégré, et non comme une simple pièce jointe.',
  ],
  faq: [
    {
      q: 'Quelle est la limite d’envoi de Discord aujourd’hui ?',
      a: 'Dix mégaoctets avec un compte gratuit. Elle a été de 8 Mo pendant des années, brièvement de 25 Mo, puis fixée à 10 Mo en septembre 2024, ce qui explique que tant de conseils soient périmés. Nitro Basic la porte à 50 Mo et Nitro complet à 500 Mo. C’est la limite la plus serrée des grandes plateformes, et c’est pourquoi un morceau de cinq minutes à un débit normal ne passe pas.',
    },
    {
      q: 'Pourquoi la limite semble-t-elle changer d’un serveur à l’autre ?',
      a: 'Parce que deux choses distinctes la relèvent, et pas de la même façon. Nitro est lié à vous et vous suit dans tous les serveurs. Les boosts de serveur sont liés au serveur et s’appliquent à tous ceux qui y publient, abonnés ou non. Le niveau 2 porte un serveur à 50 Mo, le niveau 3 à 100 Mo. Le même fichier peut donc passer dans un salon et être refusé dans le suivant. La limite qui compte est la plus haute des deux, là où vous publiez.',
    },
    {
      q: 'Pourquoi ne pas utiliser un hébergeur de fichiers et coller un lien ?',
      a: 'Pour un gros fichier de projet, c’est vraiment la meilleure réponse. Pour de l’audio, rarement : un lien est une chose sur laquelle les gens doivent décider de cliquer, alors qu’un fichier envoyé a un lecteur intégré qu’ils lancent sans quitter la conversation. Dans un salon où vous partagez un travail en cours en espérant des réactions, cette différence compte beaucoup. Le lien vaut le coup quand le fichier est vraiment gros et que l’autre choix serait de massacrer la qualité.',
    },
    {
      q: 'Quel format envoyer pour avoir des retours sur un mix ?',
      a: 'Celui qui passe la limite avec le débit le plus haut, et pour de la musique, c’est en général l’Opus. Entre 96 et 128 kbps, il tient assez bien pour que les choix de mixage restent audibles, alors qu’un MP3 de même taille a des aigus nettement plus ternes. Évitez d’envoyer un fichier tellement compressé que les gens commentent les défauts de compression au lieu de votre mix : c’est exactement ce que cette page cherche à éviter.',
    },
    {
      q: 'Discord réencode-t-il ce que j’envoie ?',
      a: 'Non. Contrairement aux images et aux vidéos, une pièce jointe audio est stockée et servie avec exactement les octets envoyés, et le lecteur intégré lit ce fichier. Ce que vous faites ici est ce que tout le salon entend, sans seconde perte de qualité à prévoir.',
    },
    {
      q: 'L’option en parties me donne quatre fichiers. Est-ce vraiment mieux ?',
      a: 'Parfois, et la page montre les deux pour que vous jugiez. Quatre fichiers à un débit qui sonne juste, c’est la meilleure réponse pour quelque chose que les gens vont vraiment écouter : un set, un podcast, une longue prise. Un seul fichier très compressé convient mieux quand il s’agit d’une référence rapide qui doit juste être audible. La liste d’options est classée par nombre de fichiers, mais un fichier unique de qualité moyenne est toujours proposé aussi, car « assez bien tout de suite » est un besoin légitime.',
    },
  ],
  ui: {
    suffix: 'envoi',
    action: 'Faire tenir',
    dropTitle: 'Déposez le fichier refusé par Discord',
    dropHint: 'toutes les tailles. Il est lu sur votre appareil, pas envoyé',
  },
  prose: `<h2>La limite la plus serrée de toutes les plateformes, et la plus confuse</h2>
<p>La limite d’envoi de Discord est inhabituelle sur deux points. Elle est vraiment petite : dix mégaoctets avec un compte gratuit, moins d’un tiers de ce qu’accepte Gmail et bien moins que les seize de WhatsApp. Et c’est la seule qui change selon l’endroit où vous êtes. Le même fichier, depuis le même compte, peut passer dans un serveur et échouer dans le suivant.</p>
<p>C’est parce que deux choses indépendantes relèvent le plafond. Nitro appartient au compte : Basic vous porte à 50 Mo, Nitro complet à 500 Mo, partout. Les boosts appartiennent au serveur : au niveau de boost 2, la limite passe à 50 Mo pour tous ceux qui y publient, et au niveau 3 à 100 Mo, y compris pour ceux qui n’ont jamais rien payé à Discord. Votre limite réelle est la plus haute des deux. C’est pourquoi le sélecteur en haut de cette page est la première chose à régler. Tout ce qui suit n’est que du calcul à partir de ce chiffre.</p>
<p>L’historique explique la confusion. La limite gratuite a été de 8 Mo pendant des années, puis brièvement de 25 Mo, avant d’être ramenée à 10 Mo en septembre 2024. La plupart des conseils en ligne datent d’une époque antérieure, et on trouve souvent un guide très sûr de lui qui cite un chiffre faux depuis longtemps.</p>
<h2>Ce que permettent dix mégaoctets</h2>
<p>À 128 kbps, le débit que la plupart des gens considèrent comme normal, 10 Mo représentent environ dix minutes d’audio. Un morceau passe en général. Un set de DJ, un épisode de podcast, une répétition ou une longue prise ne passent pas, et aucun réglage n’y change rien, car la taille d’un fichier avec perte est son débit multiplié par sa durée, rien d’autre.</p>
<p>Ce qui change, c’est la qualité que chaque bit achète. Là, le choix du codec n’est plus un détail : l’Opus à 96 kbps est plus proche de l’original que le MP3 à 160 kbps, et pour la voix l’écart est encore plus grand. Sur une plateforme aussi contrainte, le meilleur codec fait souvent la différence entre un seul fichier propre et trois fichiers dégradés. En échange, l’Opus demande de télécharger un convertisseur une fois avant de fonctionner. C’est pourquoi chaque liste d’options contient aussi un MP3 qui fonctionne tout de suite.</p>
<p>Pour la musique, il existe un plancher à respecter. Sous 96 kbps environ, les défauts de compression ne sont plus discrets et deviennent le sujet des commentaires. Si vous publiez un mix pour avoir des retours, des remarques sur votre encodeur ne servent à rien. Quand le calcul montre qu’un fichier unique tomberait sous ce plancher, cette page recommande de découper. Plusieurs fichiers qui sonnent comme votre travail valent mieux qu’un seul qui ne lui ressemble pas. Pour choisir vous-même les points de coupe, utilisez l’outil pour <a href="/audio-splitter">diviser un audio</a>. Pour régler le débit à la main, passez par l’outil pour <a href="/audio-compressor">compresser un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
