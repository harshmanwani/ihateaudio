import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-compressor.strings';

export default {
  slug: 'audio-komprimieren',
  name: 'Audio komprimieren',
  title: 'Audio komprimieren: MP3 verkleinern, online und kostenlos',
  description:
    'Mach eine zu große Audiodatei kleiner, direkt in deinem Browser. Bitrate wählen, Zielgröße sehen, herunterladen. Kostenlos und ohne Hochladen.',
  tagline: 'Mach eine Audiodatei klein genug für das Limit, an dem sie gerade scheitert.',
  short: 'MP3 und andere Audiodateien verkleinern, bis sie unter ein Limit passen.',
  keywords: [
    'audio komprimieren',
    'mp3 verkleinern',
    'audiodatei verkleinern',
    'mp3 komprimieren',
    'mp3 komprimieren ohne qualitätsverlust',
    'audio datei mb verkleinern',
    'audio komprimieren online',
  ],
  steps: [
    'Zieh die Datei, die zu groß ist, auf die Seite. Ihre echte Größe erscheint in der Tabelle darunter, sobald sie dekodiert ist.',
    'Senk die Zielbitrate, bis die voraussichtliche Größe unter das Limit passt, an dem du hängst. Die Zahl ändert sich direkt mit.',
    'Ist die Aufnahme Sprache, stell auf Mono und senk die Abtastrate. Beides lässt dieselbe Bitrate viel weniger beschreiben, das Ergebnis klingt also besser, als die Zahl vermuten lässt.',
    'Hör es dir vor dem Speichern an. Harte Einstellungen fallen bei Musik viel früher auf als bei einer Stimme.',
    'Klick auf Kleinere Datei herunterladen, wenn Größe und Klang beide passen.',
  ],
  faq: [
    {
      q: 'Warum wird die MP3 nicht kleiner, wenn ich die Abtastrate senke?',
      a: 'Weil eine verlustbehaftete Datei mit konstanter Bitrate genau Bitrate mal Dauer geteilt durch acht groß ist, egal, was drinsteckt. Eine niedrigere Abtastrate spart keine Bytes. Sie verkleinert den Frequenzbereich, den der Encoder mit den vorhandenen Bytes beschreiben muss, und so klingt dieselbe Dateigröße sauberer. Nutze sie für Qualität, nicht für Größe.',
    },
    {
      q: 'Wie klein wird eine einstündige Aufnahme?',
      a: 'Eine Stunde Sprache mit 64 kbps in Mono hat etwa 29 MB und ist gut verständlich. Mit 96 kbps sind es rund 43 MB, und es klingt gut. Musik braucht mehr: 128 kbps ergeben etwa 58 MB pro Stunde, und ab da merken die meisten keinen Unterschied mehr. Unter 64 kbps bricht MP3 deutlich ein, dann ist Opus die einzige vernünftige Wahl.',
    },
    {
      q: 'Ist das dasselbe wie ein Kompressor in einer DAW?',
      a: 'Nein, und das gemeinsame Wort sorgt ständig für Verwirrung. Diese Seite verkleinert die Datei in Bytes. Ein Dynamikkompressor gleicht laute und leise Stellen einer Aufnahme an und ändert die Dateigröße überhaupt nicht. Wenn deine Aufnahme gleichmäßiger klingen soll, statt weniger Platz zu brauchen, ist der Audio-Kompressor (Dynamik) das richtige Werkzeug.',
    },
    {
      q: 'Soll ich auf Mono umstellen?',
      a: 'Bei Interviews, Vorlesungen, Sprachnachrichten und den meisten Podcasts ja. Dort gibt es meist keine nennenswerte Stereoinformation, und der Encoder kann jedes Bit auf einen Kanal statt auf zwei verwenden. Bei gleicher Bitrate ist das ein großer Qualitätsgewinn. Bei Musik nein: Mischungen leben von der Stereoverteilung, und beim Zusammenlegen können Instrumente verschwinden, wo sich die beiden Kanäle aufheben.',
    },
    {
      q: 'Welches Format ergibt die kleinste brauchbare Datei?',
      a: 'Opus, mit großem Abstand, vor allem bei Sprache. Opus mit 32 kbps ist verständlicher als MP3 mit 96 kbps. Danach kommt M4A. MP3 ist das am wenigsten effiziente der drei, aber das einzige, das du jedem schicken kannst, ohne zu prüfen, was er abspielen kann. Wähl das Format nach dem Ziel der Datei und stell dann die Bitrate passend ein.',
    },
    {
      q: 'Die Datei ist immer noch zu groß. Was kann ich noch tun?',
      a: 'Sie kürzer machen. Die Dauer vervielfacht alles andere, eine halb so lange Aufnahme spart also mehr als jede Bitrate, die du noch akzeptieren würdest. Schneide Teile weg, die niemand braucht, oder entferne die stillen Pausen aus einem Interview. Danach komprimierst du den Rest.',
    },
    {
      q: 'Wird eine schon komprimierte Datei durch erneutes Komprimieren schlechter?',
      a: 'Ja. Wenn du eine MP3 mit niedrigerer Bitrate neu kodierst, kommen zu den alten Artefakten neue hinzu. Das Ergebnis ist schlechter als eine Datei, die einmal mit der niedrigeren Bitrate kodiert wurde. Bei einem festen Größenlimit ist das trotzdem oft der richtige Kompromiss. Nimm nur die Originalaufnahme, wenn du sie noch hast.',
    },
  ],
  ui: {
    suffix: 'kleiner',
    action: 'Kleinere Datei herunterladen',
    dropTitle: 'Zu große Datei hierher ziehen',
    dropHint: 'jede Größe, es gibt keinen Upload, der begrenzt',
    title: 'Größe einstellen',
    titleHint: 'Die Bitrate ist der Hebel, der die Byte-Zahl ändert.',
    waiting: 'Warte auf eine Datei.',
    targetBitrate: 'Zielbitrate',
    sampleRate: 'Abtastrate',
    keepOriginal: 'Original behalten',
    rate48000: '48 kHz, Video und Rundfunk',
    rate44100: '44,1 kHz, CD-Standard',
    rate32000: '32 kHz, etwa UKW-Radio',
    rate22050: '22,05 kHz, reicht für Sprache',
    rate16000: '16 kHz, Breitband-Sprache',
    rate11025: '11,025 kHz, sehr grob',
    rate8000: '8 kHz, Telefonqualität',
    channels: 'Kanäle',
    unchanged: 'Unverändert',
    mono: 'Mono',
    originalFile: 'Originaldatei',
    projectedOutput: 'Voraussichtliches Ergebnis',
    saved: 'Gespart',
    byteNote:
      'Abtastrate und Kanalzahl ändern die Byte-Zahl einer verlustbehafteten Datei nicht, das entscheidet allein die Bitrate. Sie ändern, wie viel der Encoder mit diesen Bytes beschreiben muss. Darum klingt eine Sprachaufnahme in Mono mit 16 kHz bei 64 kbps viel besser als eine in Stereo mit 44,1 kHz.',
    plotSize: 'Ausgabegröße',
    plotBitrate: 'Bitrate, kbps',
    plotOriginal: 'Original',
    mailServer: 'Mailserver',
    sourceInfo: 'Quelle: {rate} kHz, {channels}.',
    sourceMono: 'Mono',
    sourceStereo: 'Stereo',
    limitAttached: '{label} {nominal} (als Anhang {limit})',
    fitsUpTo: '{name}: bis {kbps} kbps',
    outOfReach: '{name}: bei keiner Bitrate erreichbar, die Datei ist zu lang',
    fitsSummary: 'Höchste Einstellung, die noch passt: {lines}.',
    underEvery:
      'Diese Datei liegt schon unter jedem üblichen Limit. Entscheide also nach Qualität, nicht nach Größe.',
    aboutSize: 'etwa {size}',
    smaller: '{n} % kleiner',
    same: 'etwa gleich',
    larger: '{n} % größer',
  },
  prose: `<h2>Audio komprimieren heißt hier: weniger Bytes</h2>
<p>Diese Seite macht eine Audiodatei kleiner, damit sie durch ein Upload-Formular, in eine E-Mail oder in einen Chat passt. Wenn du stattdessen laute und leise Stellen einer Aufnahme angleichen willst, brauchst du den <a href="/dynamic-compressor">Audio-Kompressor (Dynamik)</a>. Das ist ein anderes Werkzeug mit einem ähnlichen Namen.</p>
<h2>Vier Dinge bestimmen, wie groß eine Audiodatei ist</h2>
<p>Dauer, Bitrate, Abtastrate und Kanalzahl. Bei einem verlustbehafteten Format ist die Rechnung schlicht: Bytes sind Bitrate mal Sekunden geteilt durch acht, plus ein Header. Eine Datei mit 128 kbps hat 16 Kilobyte pro Sekunde Audio, ob darin eine Sinfonie steckt oder ein Husten. Damit ist die Bitrate der einzige Regler auf dieser Seite, der die Zahl direkt bewegt, und die Dauer das Einzige, was sie noch stärker bewegt.</p>
<p>Die anderen beiden wirken indirekt, und das ist kein Nachteil. Die Abtastrate legt die höchste Frequenz fest, die die Datei darstellen kann, nach dem Nyquist-Theorem die Hälfte der Rate. Ein Wechsel von 44,1 kHz auf 16 kHz sagt dem Encoder also, dass er oberhalb von 8 kHz nichts mehr beschreiben muss. Mono halbiert die Zahl der Signale, die er überhaupt beschreiben muss. Keins von beiden spart ein einziges Byte, aber beide machen die Aufgabe des Encoders viel leichter, und bei fester Bitrate klingt eine leichtere Aufgabe besser. Darum übersteht Sprache in Telefonqualität Bitraten, die Musik zerstören würden.</p>
<h2>Vom Limit aus rückwärts rechnen</h2>
<p>Die meisten landen hier, weil irgendwo eine Datei abgelehnt wurde. Gmail hört bei 25 MB pro Nachricht auf, viele Firmen-Mailserver bei 10 MB, und Lernplattformen oder Foren setzen oft noch kleinere Grenzen. Rückwärts zu rechnen ist einfach: 10 MB für eine Aufnahme von 40 Minuten sind 10 Megabyte geteilt durch 2400 Sekunden, etwa 4,2 Kilobyte pro Sekunde, also 33 kbps. Zu wenig für MP3, bequem für Opus, und ein klares Zeichen, dass Mono und 16 kHz Pflicht sind. Bei E-Mail solltest du noch etwa ein Viertel tiefer zielen. Das Limit zählt den Anhang, nachdem er für den Versand kodiert wurde, und das macht ihn um rund ein Drittel größer. In die 25 MB von Gmail passt also eine Datei von etwa 18 MB.</p>
<p>Ein paar Richtwerte bei normalen Einstellungen: Eine Stunde Sprache in Mono hat bei 64 kbps etwa 29 MB und bei 96 kbps etwa 43 MB. Eine Stunde Musik in Stereo hat bei 128 kbps rund 58 MB und bei 192 kbps rund 86 MB. Reicht das nicht, um unter das Limit zu kommen, mach die Aufnahme kürzer, statt die Bitrate immer weiter zu senken. Wenn du mit <a href="/silence-remover">Stille entfernen</a> die Pausen aus einem Interview holst, fällt oft ein Fünftel der Länge weg, ohne dass die Qualität leidet. Für einzelne Abschnitte hilft <a href="/audio-trimmer">Audio schneiden</a>.</p>
<h2>Zwei verschiedene Dinge namens Kompression</h2>
<p>Das Wort hat in der Audiowelt zwei Bedeutungen, die nichts miteinander zu tun haben. Diese Seite macht Datenkompression: weniger Bytes auf der Festplatte, dafür etwas weniger Klangtreue. Ein Dynamikkompressor ist ein Mischwerkzeug. Er verkleinert den Abstand zwischen den lautesten und leisesten Stellen, damit eine Aufnahme gleichmäßiger klingt. Er ändert den Klang und lässt die Dateigröße genau, wie sie war.</p>
<p>Schwankt deine Sprachaufnahme zwischen Schreien und Flüstern, ist der Dynamikkompressor das richtige Werkzeug. Hat ein Upload-Formular deine Datei abgelehnt, bist du hier richtig. Beides nacheinander ist ein sinnvoller Ablauf: erst angleichen, dann verkleinern, denn eine Aufnahme mit geringerer Dynamik lässt sich auch etwas günstiger kodieren.</p>`,
} satisfies ToolLocale<Ui>;
