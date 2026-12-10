import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-by-email.strings';

export default {
  slug: 'audio-per-mail-verschicken',
  name: 'Audio per E-Mail verschicken',
  title: 'Audiodatei per Mail verschicken: Anhang zu groß? So passt er',
  description:
    'E-Mail-Anhang zu groß? Bring deine Audiodatei unter das echte Limit von Gmail, Outlook oder Firmen-Mailservern. Im Browser, kostenlos, ohne Hochladen.',
  tagline: 'Bring eine Aufnahme unter das Anhang-Limit, das wirklich gilt.',
  short: 'Audio so verkleinern, dass es als E-Mail-Anhang wirklich ankommt.',
  keywords: [
    'audiodatei per mail verschicken',
    'audio per mail verschicken',
    'email anhang zu groß',
    'große audiodatei verschicken',
    'gmail anhang zu groß',
    'email anhang zu gross',
    'audio per e-mail senden',
  ],
  steps: [
    'Wähl, an wessen Limit du tatsächlich scheiterst. Dein eigener Anbieter begrenzt, was du senden kannst, der des Empfängers begrenzt, was ankommt, und der kleinere Wert entscheidet.',
    'Zieh die Aufnahme auf die Seite. Das angezeigte Budget ist das echte, schon bereinigt um den Kodierungsaufschlag, der ein Limit von 25 MB wie eines von 18 MB wirken lässt.',
    'Prüf, ob die Datei als Sprache oder Musik erkannt wurde. Eine Sprachaufnahme verträgt viel mehr Kompression als ein Mix, und eine falsche Einschätzung korrigierst du mit einem Tippen.',
    'Wähl einen Weg und tipp auf Erst anhören, um fünfzehn Sekunden mit diesen Einstellungen zu prüfen, wenn dir die Datei wichtig ist.',
    'Lade sie herunter und häng sie an. Sind es mehrere Teile, schick sie als einzelne Nachrichten. Eine Nachricht mit allen Teilen liegt wieder über dem Limit.',
  ],
  faq: [
    {
      q: 'Warum ist eine Datei mit 25 MB für ein Limit von 25 MB zu groß?',
      a: 'Weil Anhänge nicht als rohe Bytes verschickt werden. E-Mail wurde für Text gebaut, darum wird alles Binäre vor dem Versand mit Base64 in Text umkodiert, und das macht es um etwa ein Drittel größer. Aus einer Datei mit 25 MB werden rund 33 MB Nachricht, und die liegt über der Grenze, unter die sie scheinbar passte. Die praktische Grenze bei Gmail liegt eher bei 18 MB, und mit dieser Zahl rechnet diese Seite.',
    },
    {
      q: 'Welches Limit zählt, meins oder das des Empfängers?',
      a: 'Beide, und das kleinere gewinnt. Dein Anbieter entscheidet, ob die Nachricht rausgeht, der des Empfängers, ob sie ankommt. Gmail erlaubt 25 MB beim Senden und 50 MB beim Empfangen, Outlook 20 MB, und Firmen-Mailserver stehen oft auf 10 MB, ohne dass es jemand sagt. Wenn du nicht weißt, wohin die Mail geht, ist die Option für eine Firmenadresse die sichere Annahme. Eine Nachricht, die zurückkommt, wenn du längst weitergemacht hast, ist schlimmer als eine, die etwas kleiner ist als nötig.',
    },
    {
      q: 'Gmail bietet an, die Datei in Drive hochzuladen. Warum nicht?',
      a: 'Oft solltest du das tun. Aber dann verschickst du statt einer Datei eine Berechtigung, und Berechtigungen laufen ab, werden entzogen und scheitern bei Leuten außerhalb deiner Organisation oder auf dem Handy. Ein Drive-Link übersteht es auch nicht, an jemanden weitergeleitet zu werden, dem du nie Zugriff gegeben hast. Wenn der Empfänger das eigentliche Audio braucht, etwa ein Kunde, ein Cutter, jemand, der transkribiert, oder jeder, der es in einem anderen Programm öffnet, ist ein Anhang, der einfach ankommt, zuverlässiger.',
    },
    {
      q: 'Soll ich die Datei vorher zippen?',
      a: 'Das bringt nichts. ZIP sucht nach Wiederholungen, und aus einer MP3-, M4A- oder Opus-Datei hat der Encoder schon jede Redundanz herausgeholt. Zippen spart meist weniger als zwei Prozent, und das Archiv wird beim Versand trotzdem mit Base64 kodiert, der Aufschlag kommt also wieder. Eine komprimierte Audiodatei wird nur dann deutlich kleiner, wenn du sie neu kodierst oder kürzt.',
    },
    {
      q: 'Welches Format ist für unbekannte Empfänger am sichersten?',
      a: 'MP3. Es ist nicht das effizienteste: M4A ist bei gleicher Größe besser und Opus noch besser. Aber MP3 ist das einzige, das du anhängen kannst, ohne dich zu fragen, was beim Empfänger installiert ist. Diese Seite bietet für E-Mail M4A und MP3 an und lässt Opus bewusst weg. Ein Mail-Anhang wird mit dem geöffnet, was auf dem anderen Rechner gerade vorhanden ist, und .opus sorgt auf einem Firmenlaptop noch am ehesten für Ratlosigkeit.',
    },
    {
      q: 'Das Werkzeug hat meine Aufnahme in drei Dateien geteilt. Kann ich alle an eine Mail hängen?',
      a: 'Nicht an dieselbe Nachricht. Das Limit gilt für die ganze Nachricht, drei Teile mit je 17 MB in einer Mail sind also eine Nachricht mit 51 MB, die genauso zurückkommt wie das Original. Schick sie als drei Nachrichten, nummeriert wie die Dateinamen. Die Teile werden an natürlichen Pausen geschnitten und nicht nach exakten Zeitabständen, jeder Teil beginnt und endet also an einer sinnvollen Stelle.',
    },
  ],
  ui: {
    suffix: 'senden',
    action: 'Passend machen',
    dropTitle: 'Anhang hierher ziehen, der zurückgekommen ist',
    dropHint: 'jede Größe, sie wird auf deinem Gerät gelesen und nicht hochgeladen',
  },
  prose: `<h2>Das Drittel, das verschwindet</h2>
<p>Wer eine Audiodatei per Mail verschicken will, trifft auf die einzigen Limits im Internet, die dich anlügen, und zwar aus einem Grund, der fast fünfzig Jahre alt ist. E-Mail wurde für Text gebaut, genauer für 7-Bit-ASCII, und darunter ist sie das bis heute geblieben. Alles, was kein Text ist, muss vor dem Versand in Text übersetzt werden. Das Verfahren dafür, Base64, stellt je drei Bytes deiner Datei als vier Zeichen dar.</p>
<p>Das sind 33 Prozent mehr, noch vor den Headern. Eine Audiodatei mit 25 MB verlässt deinen Postausgang also als rund 33 MB Nachricht und wird von einem Server abgelehnt, der 25 MB gern angenommen hätte. Das Limit hat bei seiner Zahl nie gelogen: Es hat die Nachricht gemessen, und du hast die Datei gemessen. Hinter den 25 MB von Gmail stehen tatsächlich etwa 18 MB Audio, hinter den 20 MB von Outlook eher 14.</p>
<p>Diese Seite rechnet mit der echten Zahl und nicht mit der beworbenen. Darum ist das angezeigte Limit kleiner als das, was dein Anbieter nennt. Es ist dieselbe Rechnung wie bei jedem anderen Ziel hier, nur mit einem zusätzlichen Faktor.</p>
<h2>Zwei Limits, und eins davon siehst du nicht</h2>
<p>Die zweite Falle: Beim Senden einer E-Mail gelten zwei Regeln, nicht eine. Dein Anbieter entscheidet, ob die Nachricht hinaus darf. Der Anbieter des Empfängers entscheidet, ob sie hinein darf. Beide werden unabhängig festgelegt, und du siehst nur eine davon.</p>
<p>Gmail und Outlook sind nach heutigen Maßstäben großzügig. Firmen-Mailserver oft nicht. Ein Eingangslimit von 10 MB ist üblich und wird stillschweigend durchgesetzt. Davon erfährst du erst Stunden später durch eine Unzustellbarkeitsnachricht, oder gar nicht. Wenn du an eine Adresse bei einer Firma schreibst, deren Server du nicht kennst, kostet dich die Annahme von 10 MB eine etwas kleinere Datei und bringt dir eine Nachricht, die wirklich ankommt.</p>
<p>Bei Audio ist das weniger schlimm, als es klingt, denn Sprache lässt sich außergewöhnlich gut komprimieren. Eine Stunde Interview oder Diktat passt mit einer gut verständlichen Bitrate in 18 MB und oft sogar in 10 MB. Musik ist schwieriger: Sie braucht ein Vielfaches an Bitrate, bevor sie nicht mehr beschädigt klingt. Ein kompletter Mix lässt sich deshalb oft gar nicht anhängen, ohne ihn zu teilen oder echten Qualitätsverlust zu akzeptieren. Dann ist ein Link wirklich die bessere Lösung, und das sagen wir dir auch so.</p>
<h2>Bevor du teilst</h2>
<p>Eine lange Aufnahme wird oft schon kleiner, wenn du sie kürzt. Mit <a href="/silence-remover">Stille entfernen</a> holst du lange Pausen aus einem Interview, mit <a href="/audio-trimmer">Audio schneiden</a> entfernst du Anfang und Ende, die niemand braucht. Ohne festes Ziel-Limit hilft dir <a href="/audio-compressor">Audio komprimieren</a>. In jedem Fall bleibt deine Datei in deinem Browser und wird nirgendwohin hochgeladen.</p>`,
} satisfies ToolLocale<Ui>;
