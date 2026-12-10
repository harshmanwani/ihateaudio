import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-whatsapp.strings';

export default {
  slug: 'audio-per-whatsapp-senden',
  name: 'Audio per WhatsApp senden',
  title: 'Audiodatei per WhatsApp senden, auch über 16 MB',
  description:
    'Große Audiodatei für WhatsApp zu groß? Bring sie unter 16 MB oder teile sie sauber auf, direkt in deinem Browser. Kostenlos, ohne Hochladen.',
  tagline: 'Bring eine Aufnahme unter das 16-MB-Limit von WhatsApp, ohne dass sie schlecht klingt.',
  short: 'Audio unter 16 MB bringen oder aufteilen, damit WhatsApp es annimmt.',
  keywords: [
    'audiodatei per whatsapp senden',
    'große audiodatei verschicken whatsapp',
    'whatsapp audio senden geht nicht',
    'whatsapp 16 mb limit',
    'audio datei per whatsapp verschicken',
    'whatsapp datei zu groß',
    'whatsapp audio zu gross',
  ],
  steps: [
    'Zieh die Aufnahme auf die Seite. Länge und echte Größe erscheinen sofort, dazu die Angabe, ob sie schon unter den 16 MB von WhatsApp liegt.',
    'Prüf die Zeile zu Sprache oder Musik. Alles darunter hängt davon ab, und wenn die Einschätzung falsch ist, korrigierst du sie mit einem Tippen.',
    'Wähl einen Weg. Vorausgewählt ist der, der mit den wenigsten Dateien auskommt, ohne schlecht zu klingen. Die anderen stehen da, weil manchmal ein anderer Kompromiss der richtige ist.',
    'Tipp auf Erst anhören. Dann werden fünfzehn Sekunden mit genau diesen Einstellungen kodiert und abgespielt, bevor du dich für die ganze Datei entscheidest.',
    'Lade die Datei herunter und häng sie in WhatsApp über Audio an, nicht über Dokument. Sonst kommt sie als Dateikarte an statt als etwas, das man antippen und abspielen kann.',
  ],
  faq: [
    {
      q: 'Liegt das Audio-Limit von WhatsApp immer noch bei 16 MB?',
      a: 'Ja. Es hat sich nicht verändert und gilt für alles, was als Medien verschickt wird: Fotos, Videos und Audio, auf jeder Plattform. Die oft genannten 2 GB gibt es wirklich, sie gehören aber zu einem anderen Weg: Das ist das Limit für Dokumente, nicht für Medien. Nichts, was du als abspielbare Audionachricht schickst, darf größer als 16 MB sein.',
    },
    {
      q: 'Wenn Dokumente 2 GB groß sein dürfen, warum nicht immer so schicken?',
      a: 'Das geht, und für eine Datei, die du auf keinen Fall komprimieren willst, ist es die richtige Antwort. Der Preis ist, wie sie ankommt. Ein Dokument erscheint als Dateikarte mit Name und Größe. Der Empfänger tippt darauf, wartet auf den Download und öffnet sie in irgendeinem Player seines Handys. Eine Audionachricht erscheint im Chat mit Play-Knopf und Zeitleiste. Bei einem Clip von zwei Minuten macht das den ganzen Unterschied, darum ist der Dokument-Weg hier eine Option und nicht die Voreinstellung.',
    },
    {
      q: 'Kann das Werkzeug aus meiner Datei eine echte Sprachnachricht machen?',
      a: 'Nein, und kein anderes Werkzeug kann das. WhatsApp entscheidet anhand der Entstehung, ob etwas eine Sprachnachricht ist, nicht anhand des Inhalts. Sprachnachrichten sind die, die mit der Mikrofontaste aufgenommen wurden, und die App markiert sie in diesem Moment. Eine angehängte Datei kommt als Audionachricht an: Sie spielt weiter direkt im Chat mit Wellenform, verhält sich aber nicht wie eine in der App aufgenommene Sprachnachricht mit blauem Punkt. Wer etwas anderes verspricht, beschreibt einen alten Trick, der nicht mehr funktioniert.',
    },
    {
      q: 'Warum will das Werkzeug meine Datei teilen, statt stärker zu komprimieren?',
      a: 'Weil stärkeres Komprimieren ab einem bestimmten Punkt kein Kompromiss mehr ist, sondern Schaden. Eine verlustbehaftete Datei ist Bitrate mal Dauer. Eine Aufnahme von drei Stunden, die unter 16 MB gepresst wird, landet bei etwa 12 kbps, und dort zerfällt sogar Sprache. Die Wege mit Aufteilung kodieren mit einer Bitrate, die noch nach dem Original klingt, und nehmen dafür mehr Dateien in Kauf. Wenn eine einzelne Datei mit ordentlicher Bitrate wirklich möglich ist, wird genau die empfohlen.',
    },
    {
      q: 'Kann der Empfänger eine Opus-Datei abspielen?',
      a: 'Ja. Opus ist hier keine exotische Wahl. WhatsApp nutzt diesen Codec selbst für jede Sprachnachricht in der App, und die Medienspezifikation nennt OGG/Opus ausdrücklich. Deshalb wird es angeboten: Mit 32 kbps in Mono ist es etwa so verständlich wie eine dreimal so große MP3, und das ist oft der Unterschied zwischen einer Datei und drei. Wenn du dich nicht darauf verlassen willst, enthält jede Liste hier auch einen Weg mit MP3, und MP3 braucht ebenfalls keinen Konverter-Download.',
    },
    {
      q: 'Das Werkzeug hält meine Datei für Musik, aber es ist ein Podcast. Macht das etwas?',
      a: 'Sehr viel, darum wird die Einschätzung angezeigt und nicht still angewendet. Musik bleibt in Stereo und bekommt eine viel höhere Mindestbitrate. Eine Sprachaufnahme, die als Musik erkannt wird, ergibt also eine größere Datei, mehr Teile oder beides. Ein Tippen auf die Korrektur rechnet den ganzen Plan neu. Der umgekehrte Fehler wiegt schwerer. Bei unklaren Fällen entscheidet das Werkzeug deshalb bewusst für Musik: Dieser Irrtum kostet dich Dateigröße, der andere eine Aufnahme, die hohl klingt.',
    },
    {
      q: 'Komprimiert WhatsApp die Datei nach dem Senden noch einmal?',
      a: 'Bei Audiodateien nicht. Fotos und Videos werden unterwegs neu kodiert, darum sieht ein per WhatsApp geschicktes Foto weicher aus als das Original. Audio-Anhänge werden unverändert weitergegeben. Der Empfänger bekommt also Byte für Byte die Datei, die du hier erstellt hast, und du musst keinen zweiten Qualitätsverlust einplanen.',
    },
  ],
  ui: {
    suffix: 'senden',
    action: 'Passend machen',
    dropTitle: 'Datei hierher ziehen, die WhatsApp abgelehnt hat',
    dropHint: 'jede Größe, sie wird auf deinem Gerät gelesen und nicht hochgeladen',
  },
  prose: `<h2>Woher die 16 Megabyte kommen</h2>
<p>Wer eine Audiodatei per WhatsApp senden will, stößt auf zwei völlig getrennte Grenzen, und fast jeder Streit über die Limits entsteht, weil die Leute von verschiedenen Grenzen reden. Alles, was als <em>Medien</em> verschickt wird, also ein Foto, ein Video oder eine über den Eintrag „Audio“ im Anhangmenü angehängte Datei, ist auf 16 MB begrenzt. Alles, was als <em>Dokument</em> verschickt wird, darf bis zu 2 GB groß sein. Gleiche App, gleicher Chat, gleiche Datei, zwei verschiedene Antworten, je nachdem, welches Anhangmenü du benutzt.</p>
<p>Diese Grenze ist alt, und sie hat überlebt, weil es nicht wirklich um Speicher geht. WhatsApp liefert an Handys in Netzen, die in weiten Teilen der Welt noch langsam sind und nach Volumen abgerechnet werden. 16 MB ist ungefähr das, was sich auf ein Handy schieben lässt, ohne dass die Übertragung selbst zum Ereignis wird. Es ist eine Entscheidung über die Zustellung, keine technische. Darum ist dieses Limit auch nicht gewachsen wie das für Dokumente.</p>
<p>In der Praxis entspricht die Grenze etwa siebzehn Minuten normalem Stereo-Audio mit 128 kbps. Das reicht für einen Song, aber bei Weitem nicht für eine Vorlesung, eine Predigt, ein Interview oder all die anderen Dinge, die Leute tatsächlich verschicken wollen. Die Rechnung ist gnadenlos, weil die Größe einer verlustbehafteten Datei einfach Bitrate mal Dauer ist: Halbierst du die Bitrate, halbierst du die Bytes, und dazwischen gibt es keinen Trick.</p>
<h2>Warum Sprache und Musik so unterschiedlich behandelt werden</h2>
<p>Der größte Hebel ist die Art der Aufnahme. Sprache belegt ein schmales Frequenzband, enthält lange Pausen und trägt im Stereobild fast nichts Nützliches. Ein Encoder kann sie deshalb mit erstaunlich wenigen Bits beschreiben. Musik ist das Gegenteil: breit, dicht, durchgehend, und oft hängt die Unterscheidbarkeit der Instrumente von ihrer Position im Stereobild ab.</p>
<p>Darum lohnt sich Mono für eine Sprachnachricht und schadet einem Song. Mono macht eine verlustbehaftete Datei nicht kleiner, denn Bitrate mal Dauer bleibt die ganze Rechnung. Aber der Encoder kann jedes Bit auf einen einzigen Kanal verwenden, statt es auf zwei zu verteilen. Bei niedrigen Bitraten ist das fast eine kostenlose Verdopplung der Qualität. Bei Musik kann derselbe Schritt Instrumente verschwinden lassen, wo sich die beiden Kanäle aufheben.</p>
<p>Im Ergebnis passt sehr unterschiedlich viel hinein. Sprache als Mono-Opus bleibt bis etwa 32 kbps sauber, damit passt ungefähr eine Stunde in die 16 MB von WhatsApp. Musik braucht eher 96 kbps, bevor sie nicht mehr komprimiert klingt, damit sind es etwa zwanzig Minuten. Erst darüber muss geteilt werden, und dann ist Teilen die ehrliche Antwort: Drei Dateien, die richtig klingen, sind besser als eine, die es nicht tut.</p>
<h2>Wenn es trotzdem nicht passt</h2>
<p>Eine sehr lange Aufnahme lässt sich oft zuerst kürzen. Mit <a href="/silence-remover">Stille entfernen</a> holst du lange Pausen heraus, mit <a href="/audio-trimmer">Audio schneiden</a> entfernst du Teile, die niemand braucht. Wenn du die Datei lieber selbst in Abschnitte teilen willst, hilft <a href="/audio-splitter">Audio splitten</a>. Die Datei wird dabei nie hochgeladen: Alles passiert in deinem Browser.</p>`,
} satisfies ToolLocale<Ui>;
