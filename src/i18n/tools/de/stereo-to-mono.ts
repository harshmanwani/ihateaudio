import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-to-mono.strings';

export default {
  slug: 'stereo-in-mono',
  name: 'Stereo in Mono umwandeln',
  title: 'Stereo in Mono umwandeln: online und kostenlos',
  description:
    'Wandle Stereo in Mono um, Mono in Stereo oder teile die Kanäle in zwei Dateien. Mit Warnung vor Phasenauslöschung, im Browser und ohne Hochladen.',
  tagline: 'Leg zwei Kanäle zu einem zusammen, oder teile sie in zwei Dateien.',
  short: 'Stereo zu Mono, Mono zu Stereo oder linken und rechten Kanal trennen.',
  keywords: [
    'stereo in mono umwandeln',
    'stereo zu mono konverter',
    'mp3 in mono umwandeln',
    'stereo in mono umwandeln online',
    'mono in stereo umwandeln',
    'kanäle trennen',
    'kanaele trennen',
  ],
  steps: [
    'Zieh die Datei auf die Seite. Das Werkzeug liest, wie viele Kanäle sie wirklich enthält, und schaltet die Umwandlungen ab, die für sie keinen Sinn ergeben.',
    'Wähl eine Richtung: Stereo in Mono zusammenlegen, Mono in ein Stereopaar verdoppeln oder eine Stereodatei in zwei einzelne Einkanaldateien teilen.',
    'Hör es dir vor dem Speichern an. Ein Downmix bringt manchmal eine Phasenauslöschung zutage, die in Stereo völlig unhörbar war, und die Wiedergabe spielt die umgewandelte Version.',
    'Wähl ein Format und lade herunter. Beim Teilen entstehen zwei Dateien, jede steht darunter mit ihrem eigenen Knopf zum Herunterladen.',
  ],
  faq: [
    {
      q: 'Halbiert Mono die Dateigröße?',
      a: 'Bei unkomprimierten Formaten wie WAV ja, fast genau: halb so viele Kanäle, halb so viele Samples. Bei MP3, AAC und Opus ist die Ersparnis kleiner, meist 30 bis 45 Prozent, weil diese Encoder die Ähnlichkeit der beiden Kanäle schon ausnutzen. Der größere Gewinn ist die Qualität: Eine Mono-Datei verwendet bei gleicher Bitrate die ganze Bitrate auf einen Kanal.',
    },
    {
      q: 'Kann beim Downmix etwas verloren gehen?',
      a: 'Ja. Mono ist die Summe der Kanäle. Jeder Klang, der in beiden Kanälen mit umgekehrter Polarität vorkommt, löscht sich aus. Breite Synth-Flächen, manche Hallfahnen und alles, was durch einen Stereoverbreiterer gelaufen ist, können leiser werden oder ganz verschwinden. Hör dir den Downmix vor dem Download an. Das ist der einzige verlässliche Test.',
    },
    {
      q: 'Wozu brauche ich überhaupt Mono?',
      a: 'Eine einzelne Stimme, mit einem Mikrofon aufgenommen, hat keine Stereoinformation, die sich zu behalten lohnt, und die meisten Podcast-Plattformen bevorzugen deshalb Mono. Es ist auch die sicherere Wahl für alles, was über einen einzigen Lautsprecher läuft, also Handys, die meisten Bluetooth-Lautsprecher und Durchsageanlagen. Diese Geräte summieren ohnehin auf Mono, und wenn du es selbst machst, hörst du das Ergebnis zuerst.',
    },
    {
      q: 'Bekomme ich mit Mono zu Stereo echten Stereoklang?',
      a: 'Nein. Dabei wird dasselbe Audio in zwei Kanäle geschrieben. Die Datei ist also in der Struktur Stereo und im Inhalt Mono. Das stellt Software und Geräte zufrieden, die keine Einkanaldateien annehmen, aber am Klang ändert sich nichts. Auch ein Stereoverbreiterer hilft bei einer Mono-Quelle nicht, denn es gibt keine Seiteninformation, die er verbreitern könnte.',
    },
    {
      q: 'Wann ist das Trennen der Kanäle nützlich?',
      a: 'Wenn die beiden Kanäle nie ein Stereobild waren: ein Interview mit zwei Personen und je einem Mikrofon pro Kanal, ein Feldrekorder mit Ansteckmikrofon links und Richtmikrofon rechts oder ein Playback mit einer Führungsstimme auf einer Seite. Durch das Trennen bekommst du jede Quelle als eigene Datei und kannst sie einzeln bearbeiten.',
    },
    {
      q: 'Kann das Werkzeug Gesang und Instrumental trennen?',
      a: 'Nein. Links und rechts sind die einzige Aufteilung, die eine Stereodatei enthält, einen Gesangskanal gibt es darin nicht. Der alte Trick, einen Kanal vom anderen abzuziehen, entfernt alles, was genau in der Mitte liegt, und das nimmt meist Bass und Kick mit dem Gesang weg. Übrig bleibt etwas Unbrauchbares. Dafür brauchst du ein ganz anderes Werkzeug.',
    },
    {
      q: 'Was passiert mit einer Datei mit mehr als zwei Kanälen?',
      a: 'Beim Zusammenlegen zu Mono wird über alle Kanäle gemittelt. Beim Trennen bekommst du die ersten beiden, in der üblichen Kanalreihenfolge vorne links und vorne rechts. Surround-Dateien sind in den Formaten, die diese Werkzeuge exportieren, selten. Wenn du eine hast, wandle sie zuerst in einem richtigen Editor in Stereo um, dann hast du mehr Kontrolle über den Downmix.',
    },
  ],
  ui: {
    suffix: 'mono',
    suffixStereo: 'stereo',
    suffixLeft: 'links',
    suffixRight: 'rechts',
    title: 'Kanäle',
    titleHint: 'Die Vorschau spielt die umgewandelte Version.',
    conversion: 'Umwandlung',
    modeMono: 'Stereo in Mono',
    modeStereo: 'Mono in Stereo',
    modeSplit: 'Kanäle trennen',
    thisFile: 'Diese Datei',
    reading: 'Kanalaufteilung wird gelesen…',
    plotCorrelation: 'Phasenkorrelation über die Datei',
    plotBands: 'Anteil jedes Bands, den ein Downmix verwirft',
    readoutMono:
      'Diese Datei ist Mono, ein Kanal. Sie lässt sich zu einem Stereopaar verdoppeln, aber das fügt Struktur hinzu, keine Stereoinformation.',
    readoutStereo:
      'Diese Datei ist Stereo, zwei Kanäle. Sie lässt sich zu Mono zusammenlegen oder so teilen, dass links und rechts eigene Dateien werden.',
    readoutMany:
      'Diese Datei hat {n} Kanäle. Beim Zusammenlegen zu Mono wird über alle gemittelt, beim Trennen bekommst du die ersten beiden, vorne links und vorne rechts.',
    verdictSame:
      'Die beiden Kanäle sind fast identisch. Mono ändert also nichts Hörbares und halbiert die Datei.',
    verdictNarrow:
      'Etwa {percent} % dieser Datei sind Unterschied zwischen den Kanälen. Beim Zusammenlegen geht die Breite verloren und wenig sonst.',
    verdictCancel:
      '{percent} % dieser Datei stecken im Unterschied zwischen den Kanälen, und die Korrelation wird stellenweise negativ. Diese Passagen löschen sich teilweise aus, statt nur schmaler zu werden. Am stärksten betroffen ist das Band bei {band}.',
    verdictWide:
      '{percent} % dieser Datei stecken im Unterschied zwischen den Kanälen, das meiste um {band}. Dieser Teil verschwindet beim Downmix. Trennen behält beides, oder du behältst einen Kanal, statt zu mitteln.',
    verdictOtherMode:
      '{verdict} In diesem Modus geht nichts verloren. Die Angabe beschreibt, was das Zusammenlegen kosten würde.',
  },
  prose: `<h2>Was ein Downmix tatsächlich macht</h2>
<p>Wenn du Stereo in Mono umwandelst, wird addiert. Jedes Sample im linken Kanal wird zum passenden Sample im rechten addiert, und das Ergebnis wird halbiert, damit der Gesamtpegel bleibt, wo er war. Das klingt harmlos, und meistens ist es das auch. Aber Addition hat eine Schwachstelle: Wo beide Kanäle denselben Klang mit umgekehrter Polarität enthalten, ergibt die Summe Stille.</p>
<p>In der Praxis verschwinden dann still und leise Teile. Breite Synthesizer-Flächen, alles, was durch einen Stereoverbreiterer gelaufen ist, manche Hallfahnen und jeder Effekt, der links und rechts bewusst gegensätzlich macht, hängen davon ab, dass dieser Unterschied erhalten bleibt. Fällt er weg, geht der Teil mit. Teilweise Auslöschung ist häufiger als vollständige: Ein Mikrofon, das mit einem kleinen Zeitversatz auf zwei Kanäle aufgenommen wurde, löscht sich bei manchen Frequenzen aus und verstärkt sich bei anderen. Das klingt hohl und kammgefiltert, nicht nur schmaler. Klingt ein Downmix dünn, liegt es daran. Die Lösung ist dann, einen Kanal zu behalten, statt beide zu mitteln, und genau das bietet der Modus zum Trennen.</p>
<h2>Wann Mono die richtige Antwort ist</h2>
<p>Bei Sprache fast immer. Eine einzelne Stimme, mit einem Mikrofon aufgenommen, hat keine Stereoinformation, die erhalten werden müsste. Sie als zwei identische Kanäle zu speichern, verdoppelt die Daten für gar nichts. Die meisten Podcast-Plattformen bevorzugen deshalb Mono, und verlustbehaftete Encoder belohnen diese Wahl: Bei fester Bitrate verwendet eine Mono-Datei das ganze Budget auf einen Kanal und klingt hörbar sauberer als die Stereoversion mit derselben Einstellung. Wenn du eine Sprachaufnahme danach kleiner machen willst, geht das mit <a href="/audio-compressor">Audio komprimieren</a>.</p>
<p>Mono ist auch die sicherere Wahl für alles, was über einen einzigen Lautsprecher läuft: ein Handy, die meisten Bluetooth-Lautsprecher, eine Durchsageanlage, ein Video, das in einem Feed automatisch startet. Diese Geräte summieren selbst auf Mono, ohne zu fragen. Machst du es vorher bewusst, entdeckst du jede Auslöschung, solange du noch etwas dagegen tun kannst, und nicht erst nach dem Veröffentlichen.</p>
<h2>Trennen ist nicht Separieren</h2>
<p>Der Modus zum Trennen schreibt jeden Kanal als eigene Datei. Das ist wirklich nützlich, wenn die beiden Kanäle nie ein Stereobild waren: ein Interview mit zwei Personen und je einem Mikrofon pro Kanal, ein Feldrekorder mit Ansteckmikrofon am linken Eingang und Richtmikrofon am rechten oder ein Playback mit einer Führungsstimme auf einer Seite. Jede Quelle wird zu einer Datei, die du einzeln schneiden, pegeln und säubern kannst.</p>
<p>Instrumente trennt es aber nicht. Links und rechts sind die einzige Aufteilung, die eine Stereodatei enthält. In einer normalen Musikdatei versteckt sich kein Schlagzeug- oder Gesangskanal, und kein Filter kann einen erfinden. Dafür gibt es <a href="/vocal-remover">Gesang entfernen</a>. Die gleiche Grenze gilt umgekehrt: Wenn du eine Mono-Aufnahme in zwei identische Kanäle verdoppelst, entsteht eine Datei, die in der Struktur Stereo und im Inhalt Mono ist. Das ist genau das, was manche Software und manche Geräte verlangen, und nicht mehr.</p>`,
} satisfies ToolLocale<Ui>;
