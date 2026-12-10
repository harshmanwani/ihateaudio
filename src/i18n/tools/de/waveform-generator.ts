import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/waveform-generator.strings';

export default {
  slug: 'wellenform-erstellen',
  name: 'Wellenform-Bild erstellen',
  title: 'Audio-Wellenform erstellen: Waveform als PNG-Bild',
  description:
    'Audio-Wellenform erstellen und als PNG speichern: Balken, Fläche oder Linie, eigene Farben und transparenter Hintergrund. Kostenlos, ohne Upload.',
  tagline: 'Mach aus einer Audiodatei ein Wellenform-Bild als PNG, in der Größe, die du brauchst.',
  short: 'Erstelle ein PNG-Bild der Wellenform, mit eigenen Farben und Größen.',
  keywords: [
    'audio wellenform erstellen',
    'waveform bild',
    'wellenform generator',
    'soundwave bild',
    'waveform png',
    'audio wellenform bild',
    'wellenform erstellen',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite. Die Wellenform wird aus den dekodierten Abtastwerten gezeichnet, nicht aus einem Vorschaubild, also zeigt sie die echte Form der Aufnahme.',
    'Wähle eine Größe. Die Vorlagen decken die Formate ab, die man wirklich braucht (ein breites Banner, ein quadratischer Post, ein ganzes Videobild), oder du gibst eigene Maße ein.',
    'Wähle Balken, Fläche oder Linie und lege die beiden Farben fest. Schalte den transparenten Hintergrund ein, wenn das Bild über etwas anderem liegen soll.',
    'Die Vorschau ändert sich mit jeder Einstellung und ist genau das Bild, das du bekommst. Passt alles, klick auf „PNG herunterladen“.',
  ],
  faq: [
    {
      q: 'Welche Größe soll ich exportieren?',
      a: 'Richte dich nach dem Ort, an dem das Bild landet. 1600 × 400 passt für einen Seitenkopf oder ein Podcast-Banner, 1080 × 1080 für einen quadratischen Social-Media-Post und 1920 × 1080 als ganzes Videobild für ein Schnittprogramm. Exportiere in der endgültigen Anzeigegröße oder größer. Ein kleines PNG nachträglich zu vergrößern macht die Kanten sichtbar weich, ein großes zu verkleinern sieht dagegen gut aus.',
    },
    {
      q: 'Ist der transparente Hintergrund wirklich transparent?',
      a: 'Ja. PNG hat einen Alphakanal, und der Hintergrund wird gar nicht gemalt. Die Wellenform liegt also in einem Videoschnitt- oder Grafikprogramm über allem, was dahinter ist. Zwei Dinge solltest du beachten: Wandelst du das Ergebnis in JPEG um, wird die Transparenz schwarz. Und eine helle Wellenform verschwindet auf hellem Hintergrund. Wähle die Farbe also für den Zielort, nicht für die Vorschau hier.',
    },
    {
      q: 'Zeigt das Bild den linken und rechten Kanal getrennt?',
      a: 'Nein. Jede Spalte nimmt Minimum und Maximum über alle Kanäle, eine Stereodatei ergibt also eine gemeinsame Form. So macht es fast jede Wellenform-Grafik, die du kennst. Brauchst du die Kanäle getrennt, teile die Datei mit dem Werkzeug Stereo in Mono umwandeln auf und erstelle für jeden Kanal ein eigenes Bild.',
    },
    {
      q: 'Warum ist der ganze Song in ein Bild gequetscht?',
      a: 'Das Bild zeigt immer die ganze Datei von Rand zu Rand, egal wie lang sie ist. Eine Aufnahme von einer Stunde ergibt also ein Bild, in dem ein einzelnes Wort nur einen Bruchteil eines Pixels breit ist. Willst du Details sehen, schneide zuerst den Teil aus, der dich interessiert, und erstelle das Bild daraus.',
    },
    {
      q: 'Was ist der Unterschied zwischen den drei Stilen?',
      a: 'Balken zeichnen eine abgerundete Säule pro Abschnitt mit einer Lücke dazwischen. Das ist der bekannte Look aus Audio-Apps und bei kleinen Größen am besten lesbar. Fläche zeichnet eine durchgehende Form durch alle Spitzen und wirkt bei großen Formaten und im Druck besser. Linie zieht nur die obere Hüllkurve als Strich nach. Das ist am leichtesten und passt gut über ein Foto oder ein Video.',
    },
    {
      q: 'Wie groß kann das Bild sein?',
      a: 'Diese Seite erlaubt bis zu 4000 Pixel pro Seite, das liegt sicher innerhalb dessen, was Browser für ein Canvas bereitstellen können. Ab etwa 16384 Pixeln scheitert ein Canvas in den meisten Browsern ohne Fehlermeldung und liefert ein leeres Bild. Das Limit hier hält dich weit davon entfernt.',
    },
    {
      q: 'Kann ich die Wellenform animieren oder ein Video daraus machen?',
      a: 'Nicht hier. Dieses Werkzeug erstellt ein einzelnes, stehendes PNG. Es ist aber ein guter Ausgangspunkt: Exportiere in deiner Videoauflösung mit transparentem Hintergrund, leg das Bild in dein Schnittprogramm und animiere dort eine Maske oder einen Abspielkopf darüber.',
    },
  ],
  ui: {
    suffix: 'wellenform',
    presetBanner: '1600 × 400, Banner',
    presetSquare: '1080 × 1080, quadratischer Post',
    presetVideo: '1920 × 1080, Videobild',
    presetLink: '1200 × 630, Linkvorschau',
    presetStrip: '800 × 200, schmaler Streifen',
    presetCustom: 'Eigene Größe',
    title: 'Bild',
    hint: 'Die Vorschau ist die Datei, die du herunterlädst, Pixel für Pixel.',
    sizePreset: 'Größenvorlage',
    width: 'Breite (px)',
    height: 'Höhe (px)',
    style: 'Stil',
    bars: 'Balken',
    filled: 'Fläche',
    line: 'Linie',
    waveColour: 'Farbe der Wellenform',
    backgroundColour: 'Hintergrundfarbe',
    background: 'Hintergrund',
    transparent: 'Transparent',
    transparentHint:
      'Die Vorschau liegt auf dieser Seite, also wirkt eine helle Wellenform hier blass und liegt trotzdem sauber über dunklem Video.',
    downloadPng: 'PNG herunterladen',
    previewAria: 'Vorschau des Wellenform-Bilds',
  },
  prose: `<h2>Was ein Wellenform-Bild zeigt</h2>
<p>Ein Wellenform-Bild ist nicht einfach das Audio in klein. Eine Aufnahme hat viel mehr Abtastwerte, als ein Bild Pixel in der Breite hat. Ein Stereosong von drei Minuten enthält rund sechzehn Millionen davon. Jede Spalte muss also Tausende Abtastwerte auf einmal zusammenfassen, wenn du eine Audio-Wellenform erstellen willst.</p>
<p>Die Zusammenfassung hier sind die beiden Extreme: Für jede Spalte zählt der niedrigste und der höchste Abtastwert in diesem Abschnitt. Wird dazwischen gezeichnet, ergibt auch ein einzelner scharfer Transient eine sichtbare Spitze, statt im leisen Umfeld unterzugehen. Deshalb sehen diese Bilder so aus, wie sie aussehen. Es bedeutet auch, dass das Bild nur die Amplitude zeigt und sonst nichts. Du siehst, wo die lauten Stellen sind, wo die Pausen liegen und ungefähr, wie stark das Material komprimiert ist. Tonhöhe, Tonart, Instrumente oder Wörter siehst du nicht, auch wenn Wellenformen im Film das gern andeuten.</p>
<p>Eine Folge überrascht viele: Ein stark limitierter moderner Master sieht aus wie ein massiver Block, eine dynamische Aufnahme wirkt lebendig und abwechslungsreich. Das ist ein echter Unterschied im Audio und kein Fehler beim Zeichnen. Es ist der schnellste Blick darauf, wie platt gedrückt eine Datei ist. Wie laut sie wirklich ist, misst du mit <a href="/loudness-meter">LUFS messen</a>.</p>
<h2>Eine Größe wählen, die die Plattform übersteht</h2>
<p>Exportiere in der Größe, in der das Bild angezeigt wird, oder größer. Ein PNG nachträglich zu vergrößern macht jede Kante weich, und eine Wellenform besteht nur aus Kanten. Verkleinern schadet dagegen nicht.</p>
<p>Das Seitenverhältnis ist wichtiger als die Pixelzahl. Eine Wellenform in einem Quadrat von 1080 × 1080 ist kurz und breitschultrig und wirkt kräftig. Dasselbe Audio in 1600 × 400 wird ein dünnes Band und wirkt dekorativ. Keins ist besser, aber es sind verschiedene Bilder. Entscheide dich also zuerst für die Form und dann für die Farben. Kommt das Bild in ein Video, nimm genau die Bildgröße des Videos und lass das Schnittprogramm es platzieren. So vermeidest du eine Neuberechnung, die die Balken unscharf machen würde.</p>
<h2>Balken, Fläche und Linie</h2>
<p>Balken lassen eine Lücke zwischen den Spalten. Das kostet Details und bringt Lesbarkeit. Bei kleinen Größen ist das der einzige Stil, der lesbar bleibt, denn eine volle Fläche von 200 Pixeln Höhe verschwimmt zu einem Fleck. Es ist auch der Stil, den man sofort als „Audio“ erkennt, weil jeder Editor und jeder Podcast-Player ihn verwendet.</p>
<p>Fläche zeichnet eine durchgehende Form durch alle Spitzen, oben und unten. Sie behält mehr Details und sieht umso besser aus, je größer sie wird. Damit ist sie die richtige Wahl für den Druck, für große Banner und für alles, wo die Struktur der Wellenform im Mittelpunkt steht.</p>
<p>Linie zeichnet nur die obere Hüllkurve, mit einer Strichstärke, die mit der Bildhöhe wächst. Sie ist optisch mit Abstand am leichtesten und passt deshalb über ein Foto oder ein Videobild, wo eine Fläche alles dominieren würde. Mit transparentem Hintergrund ist sie hier das, was einer Overlay-Grafik am nächsten kommt.</p>
<p>Willst du nur einen Teil der Aufnahme zeigen, kürze die Datei vorher mit <a href="/audio-trimmer">Audio schneiden</a>. Dann füllt genau dieser Abschnitt das ganze Bild.</p>`,
} satisfies ToolLocale<Ui>;
