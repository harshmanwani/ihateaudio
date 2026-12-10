import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-converter.strings';

export default {
  slug: 'audio-konvertieren',
  name: 'Audio konvertieren',
  title: 'Audio konvertieren: Audiodateien online umwandeln',
  description:
    'Audio konvertieren im Browser: MP3, WAV, M4A, OGG, FLAC, Opus und mehr ineinander umwandeln. Kostenlos, ohne Anmeldung, nichts wird hochgeladen.',
  tagline: 'Wandle Audio in jedes gängige Format um, direkt in deinem Browser.',
  short: 'Audiodateien zwischen MP3, WAV, M4A, OGG, FLAC und weiteren Formaten umwandeln.',
  keywords: [
    'audio konvertieren',
    'audio umwandeln',
    'audio converter online',
    'audio konvertieren kostenlos',
    'audio konverter',
    'audiodatei umwandeln',
    'audioformat ändern',
  ],
  steps: [
    'Ziehe deine Audiodatei auf die Seite oder klicke, um sie auszuwählen. Die Datei wird direkt von deiner Festplatte gelesen und nie an einen Server geschickt.',
    'Sieh dir die Wellenform an und spiel die Datei ab. So weißt du, dass sie richtig dekodiert wurde, bevor du Zeit ins Kodieren steckst.',
    'Wähle das Zielformat. MP3 und WAV werden sofort kodiert, die anderen Formate laden einmal einen Konverter, und die Seite sagt dir das, bevor es losgeht.',
    'Bei verlustbehafteten Formaten wählst du eine Bitrate. Die geschätzte Dateigröße ändert sich, während du sie anpasst.',
    'Klicke auf „Konvertieren und herunterladen“. Die fertige Datei wird im Tab geschrieben und direkt in deinem Download-Ordner gespeichert.',
  ],
  faq: [
    {
      q: 'Welche Formate kann es öffnen, und welche kann es schreiben?',
      a: 'Es öffnet alles, was dein Browser dekodiert: MP3, WAV, M4A, AAC, OGG, Opus, FLAC, WebM und die Tonspur der meisten MP4- und MOV-Dateien. Es schreibt MP3, WAV, M4A, AAC, OGG, Opus, FLAC, AIFF, WMA und M4R. Einige Eingabeformate (WMA, AIFF, AMR, APE) kann kein Browser dekodieren. Sie werden mit einer Erklärung abgelehnt, statt stillschweigend zu scheitern.',
    },
    {
      q: 'Warum laden manche Formate einen Konverter und andere nicht?',
      a: 'Browser bringen keinen Encoder für MP3 mit. WAV lässt sich aber einfach von Hand schreiben, und für MP3 gibt es einen kleinen Encoder in reinem JavaScript mit etwa 110 KB. Alles andere (AAC, Vorbis, Opus, FLAC, WMA) braucht einen echten Codec, und der kommt als WebAssembly-Version von ffmpeg mit rund 31 MB. Er wird einmal pro Sitzung heruntergeladen und dann für jeden weiteren Export genutzt.',
    },
    {
      q: 'Verliert ein MP3 Qualität, wenn ich es in ein anderes verlustbehaftetes Format umwandle?',
      a: 'Ja, und daran führt kein Weg vorbei. Das MP3 wird zu Rohsamples dekodiert, samt seiner Artefakte, und dann wirft ein zweiter Encoder einen anderen Teil der Information weg. Das nennt man Generationsverlust. Ein MP3 bei gleicher Bitrate in M4A umzuwandeln, klingt immer etwas schlechter als das MP3, nie besser.',
    },
    {
      q: 'Bekomme ich Qualität zurück, wenn ich eine verlustbehaftete Datei in FLAC oder WAV umwandle?',
      a: 'Nein. Verlustfreie Formate bewahren genau das, was du ihnen gibst, und das ist hier bereits beschädigtes Audio. Du bekommst eine drei- bis achtmal größere Datei, die genauso klingt wie dein MP3. Wandle nur in FLAC um, wenn die Quelle selbst verlustfrei ist oder ein Gerät es verlangt.',
    },
    {
      q: 'Gibt es ein Limit für die Dateigröße?',
      a: 'Es gibt kein festes Limit, weil nichts hochgeladen wird. Die Grenze ist der Arbeitsspeicher deines Geräts: Dekodiertes Audio braucht etwa 0,35 MB pro Sekunde in Stereo bei 44,1 kHz. Ein Smartphone schafft also etwa 40 Minuten, ein Computer mehrere Stunden. Die Seite prüft die Dauer vor dem Dekodieren und lehnt höflich ab, statt den Tab abstürzen zu lassen.',
    },
    {
      q: 'Bleiben Tags, Cover und Kapitelmarken erhalten?',
      a: 'Nein. Hier wird dekodiert und neu kodiert, das Ergebnis enthält also nur Audio und sonst nichts. Keine ID3-Tags, kein Cover, keine Kapitelmarken, keine ReplayGain-Werte. Trage die Daten danach in deinem Musikplayer oder einem Tag-Editor neu ein.',
    },
    {
      q: 'Soll ich das hier statt der Seiten für einzelne Formate nutzen?',
      a: 'Nutze diese Seite, wenn du noch nicht weißt, was du willst, oder zwei Formate ausprobieren und die Größen vergleichen möchtest. Die eigenen Seiten für MP3, WAV, M4A, OGG und FLAC kodieren genauso, erklären aber die Vor- und Nachteile ihres Formats im Detail.',
    },
  ],
  ui: {
    suffix: 'konvertiert',
    action: 'Konvertieren und herunterladen',
    panelHint:
      'Ändere das Format in der Leiste unten, dann aktualisiert sich das hier. WAV und MP3 brauchen keinen Download, jedes andere Format lädt einmal einen Konverter.',
    output: 'Ausgabe',
    outputHint: 'Wähle Format und Bitrate in der Leiste unten.',
    tierTitle: '{label} braucht den Konverter',
    tierText:
      'Kein Browser kann dieses Format selbst kodieren. Beim ersten Export deiner Sitzung wird deshalb ein Konverter von etwa 31 MB von dieser Website heruntergeladen. Er wird danach für jede Umwandlung wiederverwendet, und hochgeladen wird in keinem Fall etwas. Wähle MP3 oder WAV, wenn du den Download vermeiden willst.',
    instantTitle: '{label} wird sofort kodiert',
    instantWav:
      'WAV wird direkt aus den dekodierten Samples geschrieben, die Datei ist also so schnell da, wie deine Festplatte sie annimmt. Nichts herunterzuladen, nichts abzuwarten.',
    instantMp3:
      'Der MP3-Encoder hat etwa 110 KB und wird bei Bedarf geladen. Das Kodieren beginnt also einen Moment nach dem Klick. Auf diesem Weg gibt es keinen großen Konverter-Download.',
  },
  prose: `<h2>Was eine Umwandlung wirklich tut</h2>
<p>Diese Seite wandelt zwischen allen gängigen Formaten um. Weißt du schon, dass du ein MP3 willst, findest du unter <a href="/mp3-converter">In MP3 umwandeln</a> eine Tabelle zur Wahl der Bitrate. Das Format einer Audiodatei lässt sich nicht an Ort und Stelle ändern. Jede Umwandlung besteht aus zwei getrennten Schritten: Ein Decoder macht aus dem komprimierten Datenstrom wieder eine einfache Liste von Zahlen, ein Amplitudenwert pro Kanal, zehntausende Male pro Sekunde. Dann packt ein Encoder diese Zahlen nach ganz anderen Regeln wieder zusammen. Der Zwischenschritt ist immer dasselbe Rohsignal, egal womit du angefangen hast. Deshalb trägt eine Datei, die durch mehrere Formate gegangen ist, die Spuren aller dieser Formate.</p>
<p>Dieser Zwischenschritt ist auch der Grund, warum die fertige Datei keine Metadaten hat. Tags, Cover, Kapitelmarken und Hinweise für lückenlose Wiedergabe liegen im Container, nicht im Audio, und der Container wird beim Dekodieren verworfen. Nichts hier liest sie, nichts schreibt sie. Wandelst du eine Podcast-Folge mit Kapiteln um, sind die Kapitel danach weg.</p>
<h2>Verlustfrei, verlustbehaftet und die Richtung der Umwandlung</h2>
<p>WAV, AIFF und FLAC sind verlustfrei: Dekodierst du sie, bekommst du genau die Zahlen zurück, die hineingegangen sind. MP3, AAC, Vorbis, Opus und WMA sind verlustbehaftet. Sie modellieren, was das menschliche Gehör nicht wahrnimmt, meist leise Klänge direkt neben lauten in ähnlichen Frequenzen, und speichern es einfach nicht. Diese Information ist dauerhaft weg.</p>
<p>Deshalb spielt die Richtung eine große Rolle. Von verlustfrei zu verlustbehaftet ist ein normaler, sinnvoller Schritt: Du entscheidest, wie viel wegfällt. Von verlustbehaftet zu verlustfrei ist fast immer ein Fehler, weil der Schaden treu bewahrt und die Datei vervielfacht wird. Von einem verlustbehafteten Format in ein anderes ist der schlechteste Fall: Der zweite Encoder verschwendet Bits darauf, die Artefakte des ersten zu beschreiben, als wären sie Musik. Musst du doch zwischen verlustbehafteten Formaten umwandeln, gib dem zweiten Encoder mehr Spielraum als dem ersten. Ein MP3 mit 128 kbps übersteht eine Umwandlung in AAC mit 192 kbps besser als eine mit 128.</p>
<h2>Warum manche Formate sofort fertig sind und eines einen Download braucht</h2>
<p>WAV braucht überhaupt keinen Encoder. Es ist ein Header von 44 Bytes, gefolgt von den Rohsamples, und wird geschrieben, sobald du klickst. MP3 nutzt eine kompakte JavaScript-Version des LAME-Encoders mit etwa 110 KB, die schneller lädt als die meisten Bilder auf einer normalen Webseite.</p>
<p>Für AAC, Vorbis, Opus, FLAC, AIFF und WMA gibt es nichts Vergleichbares. Um sie in einen Browser zu bringen, braucht es eine WebAssembly-Version von ffmpeg mit rund 31 MB. Sie kommt von der eigenen Domain dieser Website, wird einmal heruntergeladen und bleibt für den Rest deiner Sitzung im Speicher. Die zweite und jede weitere Umwandlung sind also so schnell, wie die erste langsam war. Ein Format zu wählen, das den Konverter braucht, ist immer deine bewusste Entscheidung, und die Seite sagt es dir, bevor der Download beginnt. Die Seiten <a href="/wav-converter">In WAV umwandeln</a>, <a href="/m4a-converter">In M4A umwandeln</a> und <a href="/ogg-converter">In OGG umwandeln</a> erklären jedes Format genauer.</p>`,
} satisfies ToolLocale<Ui>;
