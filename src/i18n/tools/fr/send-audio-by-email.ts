import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-by-email.strings';

export default {
  slug: 'envoyer-audio-par-mail',
  name: 'Envoyer un fichier audio lourd par mail',
  title: 'Envoyer un fichier audio lourd par mail, sous la limite',
  description:
    'Envoyez un fichier audio lourd par mail : l’outil le fait tenir sous la vraie limite de Gmail ou d’Outlook. Gratuit, dans votre navigateur, rien n’est envoyé.',
  tagline: 'Faites passer un enregistrement sous la limite de pièce jointe, sans l’envoyer sur un serveur.',
  short: 'Faites tenir un audio dans une pièce jointe Gmail, Outlook ou de messagerie pro.',
  keywords: [
    'envoyer un fichier audio lourd par mail',
    'envoyer fichier audio par mail',
    'envoyer fichier mp3 par mail',
    'comment envoyer un fichier audio trop lourd par mail',
    'envoyer un gros fichier audio',
    'pièce jointe audio trop lourde',
    'piece jointe trop lourde gmail',
  ],
  steps: [
    'Choisissez la limite qui vous bloque vraiment. Votre fournisseur limite ce que vous envoyez, celui du destinataire limite ce qui arrive, et c’est la plus petite des deux qui décide.',
    'Déposez l’enregistrement sur la page. Le budget affiché est le vrai, déjà corrigé du surcoût d’encodage qui fait qu’une limite de 25 Mo se comporte comme une limite de 18 Mo.',
    'Vérifiez si le fichier a été lu comme de la voix ou de la musique. Un enregistrement de voix supporte bien plus de compression qu’un mixage, et un seul appui suffit pour corriger une mauvaise supposition.',
    'Choisissez une option, et utilisez « Écouter d’abord » pour vérifier quinze secondes avec ces réglages si le fichier est important.',
    'Téléchargez puis joignez le fichier. Si le résultat est en plusieurs parties, envoyez-les dans des messages séparés : un seul message qui les contient toutes dépasse de nouveau la limite.',
  ],
  faq: [
    {
      q: 'Pourquoi un fichier de 25 Mo est-il trop lourd pour une limite de 25 Mo ?',
      a: 'Parce que les pièces jointes ne partent pas sous forme d’octets bruts. Le mail a été conçu pour transporter du texte, donc tout fichier binaire est réencodé en texte avec le base64 avant l’envoi, ce qui l’alourdit d’environ un tiers. Un fichier de 25 Mo devient un message d’environ 33 Mo, au-dessus de la limite qu’il semblait respecter. Le plafond réel de Gmail est plutôt de 18 Mo, et c’est ce chiffre que cette page utilise.',
    },
    {
      q: 'Quelle limite compte, la mienne ou celle du destinataire ?',
      a: 'Les deux, et c’est la plus petite qui gagne. Votre fournisseur décide si le message part, le sien décide s’il arrive. Gmail accepte 25 Mo en envoi et 50 Mo en réception, Outlook 20 Mo, et les serveurs de messagerie d’entreprise sont souvent réglés à 10 Mo sans que personne ne le sache. Si vous ne savez pas où va le message, l’option adresse professionnelle est l’hypothèse sûre. Un message rejeté alors que vous êtes passé à autre chose est pire qu’un fichier un peu plus petit que nécessaire.',
    },
    {
      q: 'Gmail propose de le mettre sur Drive. Pourquoi ne pas accepter ?',
      a: 'Souvent, c’est une bonne idée. Mais cela transforme ce que vous envoyez : ce n’est plus un fichier, c’est une autorisation. Et une autorisation expire, peut être retirée, et échoue pour les personnes hors de votre organisation ou qui lisent sur téléphone. Un lien Drive ne survit pas non plus au transfert vers quelqu’un à qui vous n’avez pas donné accès. Quand le destinataire a besoin de l’audio lui-même, un client, un monteur, une personne qui transcrit ou toute personne qui l’ouvrira dans un autre logiciel, une pièce jointe qui arrive est plus fiable.',
    },
    {
      q: 'Faut-il le zipper d’abord ?',
      a: 'Cela n’aide pas. Le zip fonctionne en trouvant des répétitions, et l’encodeur a déjà retiré toute redondance d’un MP3, d’un M4A ou d’un Opus. Zipper un tel fichier fait gagner en général moins de 2 %, et l’archive est quand même encodée en base64 à l’envoi, donc le surcoût revient. Seuls le réencodage ou le raccourcissement réduisent vraiment un fichier audio compressé.',
    },
    {
      q: 'Quel format est le plus sûr pour un destinataire que je ne connais pas ?',
      a: 'Le MP3. Ce n’est pas le plus efficace, le M4A fait mieux à taille égale et l’Opus encore mieux, mais c’est le seul que vous pouvez joindre sans vous demander ce que le destinataire a installé. Cette page propose le M4A et le MP3 pour le mail et laisse volontairement l’Opus de côté. Une pièce jointe s’ouvre avec ce qui se trouve sur l’ordinateur de l’autre personne, et le .opus reste le format qui a le plus de chances de laisser perplexe sur un ordinateur de bureau.',
    },
    {
      q: 'L’outil a découpé mon enregistrement en trois fichiers. Puis-je les joindre au même mail ?',
      a: 'Pas au même message. La limite s’applique au message entier : trois parties de 17 Mo dans un seul mail font un message de 51 Mo, qui sera rejeté comme l’original. Envoyez-les dans trois messages, numérotés comme les noms des fichiers. Les parties sont coupées sur des pauses naturelles, et non à intervalles fixes, pour que chacune commence et finisse à un endroit logique.',
    },
  ],
  ui: {
    suffix: 'envoi',
    action: 'Faire tenir',
    dropTitle: 'Déposez la pièce jointe refusée',
    dropHint: 'toutes les tailles. Il est lu sur votre appareil, pas envoyé',
  },
  prose: `<h2>Le tiers qui disparaît</h2>
<p>Les limites de pièces jointes sont les seules sur internet qui vous mentent, et pour une raison vieille de presque cinquante ans. Le mail, ou courriel, a été conçu pour transporter du texte, plus précisément de l’ASCII sur sept bits, et c’est toujours ce qu’il est en dessous. Tout ce qui n’est pas du texte doit être traduit en texte avant de voyager. Le procédé utilisé, le base64, représente chaque groupe de trois octets de votre fichier par quatre caractères.</p>
<p>Cela fait 33 % de plus, avant les en-têtes. Un fichier audio de 25 Mo quitte donc votre boîte d’envoi sous la forme d’un message d’environ 33 Mo, refusé par un serveur qui aurait volontiers accepté 25 Mo. La limite ne mentait pas sur son chiffre : elle mesurait le message, et vous mesuriez le fichier. Le vrai plafond derrière les 25 Mo de Gmail est d’environ 18 Mo d’audio, et derrière les 20 Mo d’Outlook, plutôt 14 Mo.</p>
<p>Cette page calcule à partir du vrai chiffre et non du chiffre annoncé. C’est pourquoi la limite affichée est plus petite que celle de votre fournisseur. C’est le même calcul que pour les autres destinations du site, comme <a href="/send-audio-on-whatsapp">envoyer un long audio sur WhatsApp</a>, avec un multiplicateur en plus.</p>
<h2>Deux limites, dont une invisible</h2>
<p>L’autre piège, c’est qu’envoyer un mail met en jeu deux règles, pas une. Votre fournisseur décide si le message peut partir. Celui du destinataire décide s’il peut arriver. Elles sont fixées séparément, et vous ne voyez que l’une des deux.</p>
<p>Gmail et Outlook sont généreux pour l’époque. Les serveurs de messagerie d’entreprise, souvent pas. Une limite de 10 Mo en réception est courante, et elle s’applique en silence : vous l’apprenez par un message de rejet quelques heures plus tard, ou jamais. Si vous écrivez à une adresse d’entreprise que vous ne gérez pas, viser 10 Mo vous coûte un fichier un peu plus petit et vous garantit un message qui arrive.</p>
<p>Pour l’audio, c’est moins pénible qu’il n’y paraît, car la voix se compresse extrêmement bien. Une heure d’interview ou de dictée tient dans 18 Mo à un débit qui reste parfaitement intelligible, et souvent dans 10 Mo. La musique est le cas difficile : elle demande plusieurs fois ce débit avant de ne plus sonner dégradée. Un mixage complet ne peut donc souvent pas être joint du tout sans le découper ou accepter une vraie perte de qualité. Dans ce cas, un lien est vraiment la meilleure réponse, et il vaut mieux le dire que faire semblant. Pour régler vous-même débit et format, utilisez l’outil pour <a href="/audio-compressor">compresser un audio</a>. Pour gagner de la durée sur une interview, commencez par <a href="/silence-remover">supprimer les silences</a>.</p>`,
} satisfies ToolLocale<Ui>;
