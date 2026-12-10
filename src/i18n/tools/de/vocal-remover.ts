import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/vocal-remover.strings';

export default {
  slug: 'gesang-entfernen',
  name: 'Gesang entfernen',
  title: 'Gesang entfernen: Instrumental aus jedem Song, kostenlos',
  description:
    'Gesang entfernen mit KI direkt in deinem Browser: Du bekommst ein Instrumental oder eine Karaoke-Version. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Entferne die Stimme aus einem Song und behalte das Instrumental. Die KI läuft auf deinem Gerät.',
  short: 'Entferne mit KI den Gesang aus einem Song und behalte das Instrumental.',
  keywords: [
    'gesang entfernen',
    'stimme aus lied entfernen',
    'vocal remover online kostenlos',
    'karaoke version erstellen',
    'gesang entfernen online kostenlos',
    'instrumental erstellen',
    'gesang entfernen ki',
  ],
  steps: [
    'Zieh den Song auf die Seite. Beim ersten Mal lädt das Werkzeug ein KI-Modell von 64 MB herunter, einmalig, und speichert es. Danach funktioniert es auch ohne WLAN.',
    'Klick auf „Gesang trennen“. Das KI-Modell geht den Song in Abschnitten durch, und der Fortschrittsbalken zählt sie mit. So siehst du, wie lange es noch dauert, statt zu raten.',
    'Hör dir das Ergebnis an, bevor du dich entscheidest. Du bekommst beide Hälften als kleinen Mixer: Spiel sie zusammen ab, schalte den Gesang stumm, um zu prüfen, ob er wirklich weg ist und nicht nur leiser, oder hör ihn solo, um genau zu hören, was entfernt wurde.',
    'Wähle ein Format und lade herunter. Nimm WAV, wenn die Datei in einen Editor kommt. MP3 reicht, wenn sie direkt in ein Video oder zum Karaoke-Abend geht.',
  ],
  faq: [
    {
      q: 'Wie gut ist das im Vergleich zu bezahlten Seiten?',
      a: 'Es nutzt dieselbe Klasse von Modell. Das hier ist UVR-MDX-NET-Inst_HQ_3, eines der besten frei verfügbaren Trennmodelle, und viele bezahlte Dienste setzen still und leise genau dieses ein. In einem kontrollierten Test (ein bekanntes Instrumental mit einer bekannten Stimme darüber gemischt) gewann es die Begleitung mit etwa 14 dB Signal-zu-Verzerrung zurück. In diesem Bereich merkt ein Hörer nicht mehr, dass die Stimme fehlt. Was du hier nicht bekommst, ist eine Serverfarm, also dauert es Minuten statt Sekunden.',
    },
    {
      q: 'Warum dauert es ein paar Minuten?',
      a: 'Weil es auf deinem Gerät läuft und nicht auf unserem. Das Modell braucht ungefähr eine Sekunde Rechenzeit pro Sekunde Audio und Prozessorkern, ein Song von vier Minuten ist also ein paar Minuten Arbeit. Ein bezahlter Dienst wirkt schneller, weil er auf einem Rechner mit großer GPU läuft und dich dafür bezahlen lässt. Hier tauschst du Zeit gegen Geld und Privatsphäre, und an einem Laptop am Netzteil ist das ein vernünftiger Tausch.',
    },
    {
      q: 'Wird meine Musik irgendwo hochgeladen?',
      a: 'Nein. Über das Netz geht nur das Modell selbst, und zwar zu dir hin. Es kommt von unserer eigenen Domain, nicht von einem Drittanbieter. Das Audio wird im Browser-Tab dekodiert, getrennt und kodiert. Du kannst das prüfen: Lass das Werkzeug einmal laufen, damit das Modell gespeichert ist, schalte dann das WLAN aus und trenne einen anderen Song. Es funktioniert trotzdem.',
    },
    {
      q: 'In leisen Stellen ist noch etwas Gesang übrig.',
      a: 'Das ist die übliche Schwachstelle, und es lohnt sich zu wissen, warum. Das Modell arbeitet mit dem Spektrogramm und entscheidet für jeden Moment und jede Frequenz, wie viel davon zur Stimme gehört. Steht eine Stimme allein über einem sparsamen Arrangement, wird sie kaum verdeckt, und die Trennung ist sauber. Liegt sie unter einem dichten Mix auf denselben Frequenzen (ein lauter Refrain mit geschichteten Gitarren), muss das Modell raten, und übrig bleibt meist ein leiser Schatten statt einer hörbaren Gesangslinie. Hallfahnen sind der schwerste Fall, weil der Raum der Aufnahme über den ganzen Mix verteilt ist.',
    },
    {
      q: 'Kann ich stattdessen den Gesang bekommen?',
      a: 'Ja, und ohne zweiten Download. Das Werkzeug Gesang extrahieren nutzt dasselbe Modell und behält die andere Hälfte. Weil das Modell direkt das Instrumental vorhersagt, entsteht der Gesang als Differenz zwischen Original und Instrumental. Das ist etwas rauer als ein direkt vorhergesagter Gesang, für einen Referenztrack oder einen Remix aber gut brauchbar.',
    },
    {
      q: 'Was ist mit den hohen Frequenzen?',
      a: 'Dieses Modell arbeitet über das volle Frequenzband, deshalb ist es 64 MB groß und nicht 28. Viele Trennmodelle betrachten nur Frequenzen unter etwa 15 kHz und werfen alles darüber weg. Instrumentals klingen dann dumpf, wie unter einer Decke. Dieses hier behält jedes Frequenzband bis zur Grenze der Datei, also bleiben Becken und Luft erhalten.',
    },
    {
      q: 'Es meldet, dass der Speicher nicht reicht.',
      a: 'Ein langer Song braucht viel Platz: Das Audio liegt als 32-Bit-Gleitkommazahlen mit 44,1 kHz im Speicher, und die Trennung braucht Original, Ergebnis und die Spektrogramme gleichzeitig. Eine Datei von einer Stunde kann ein paar Gigabyte wollen. Schließ andere Tabs oder schneide vorher den Teil aus, den du wirklich brauchst: Ein Ausschnitt von drei Minuten geht schneller und braucht viel weniger Speicher als ein ganzes DJ-Set.',
    },
    {
      q: 'Warum ist die Datei größer als das Original?',
      a: 'Wenn du WAV exportiert hast, weil WAV unkomprimiert ist. Es gibt auch einen echten Grund, hier möglichst nicht neu in MP3 zu kodieren: Das Ergebnis der Trennung enthält schon kleine Artefakte, und verlustbehaftete Kompression ist genau bei dieser Art von verschmiertem, rauschartigem Inhalt am schlechtesten. Bleib bei WAV, solange du noch daran arbeitest, und komprimiere erst am Ende einmal.',
    },
  ],
  ui: {
    suffix: 'instrumental',
    title: 'Trennung',
    hint: 'Läuft auf deinem Gerät. Rechne mit ungefähr der Länge des Songs, mit vielen freien Kernen auch weniger.',
    aiWhat:
      'Das ist ein KI-Modell, das gelernt hat, eine Singstimme von den Instrumenten dahinter zu unterscheiden, und es läuft auf deinem Gerät statt auf einem Server. Das Werkzeug Gesang extrahieren nutzt dasselbe Modell.',
    aiSpeed:
      'Das Trennen dauert ungefähr so lange wie der Song selbst, ein Song von vier Minuten braucht also etwa vier Minuten.',
    runLabel: 'Gesang trennen',
    runBusy: 'Wird getrennt',
    runHint: 'Heruntergeladen wird erst, wenn du das Ergebnis gehört hast.',
    runDone: 'Getrennt. Hör dir unten beide Hälften an und lade dann herunter.',
    settingUp: 'KI-Audiostudio wird eingerichtet',
    starting: 'Engine wird gestartet',
    separating: 'Wird getrennt',
    downloadingModel: 'KI-Modell wird heruntergeladen (einmalig)',
    writing: 'Audio wird geschrieben',
    longTrack:
      'Diese Datei ist {duration} lang, die Trennung dauert also eine Weile und braucht viel Speicher. Meist ist es besser, vorher auf den Teil zuzuschneiden, den du wirklich brauchst.',
    stemMusic: 'Musik',
    stemVocal: 'Gesang',
  },
  prose: `<h2>Was beim Gesang entfernen wirklich passiert</h2>
<p>Dieses Werkzeug entfernt die Stimme und behält das Instrumental. Willst du umgekehrt nur die Stimme behalten, nutze <a href="/acapella-extractor">Gesang extrahieren</a>. Beide arbeiten mit demselben Modell.</p>
<p>Ein Mix ist eine Summe. Sind eine Stimme und eine Gitarre einmal zu einer Wellenform addiert, holt keine Rechnung die Originale zurück, denn unendlich viele Paare ergeben dieselbe Summe. Trennen heißt also nicht, den Mix rückgängig zu machen. Es ist eine Schätzung, gemacht von einem KI-Modell, das mehrere Tausend Songs gesehen hat, bei denen Mix und Einzelspuren bekannt waren. Es hat gelernt, wie eine Stimme aussieht, wenn man sie als Bild von Frequenz über Zeit zeichnet.</p>
<p>Dieses Bild ist der Schlüssel. Der Song wird in kurze, überlappende Fenster zerlegt, jedes Fenster wird in ein Spektrum umgerechnet, und es entsteht ein Bild: Zeit auf der einen Achse, Tonhöhe auf der anderen, Helligkeit für Energie. In diesem Bild ist ein gesungener Ton ein Stapel waagerechter Linien, die gemeinsam schwanken, eine Trommel ist ein senkrechter Strich, ein Basston ein dickes Band ganz unten. Die Aufgabe des Modells ist, für jeden Punkt dieses Bilds zu entscheiden, welcher Anteil zur Stimme gehört. Danach wird das Bild wieder in Klang umgerechnet.</p>
<p>Deshalb hängt die Qualität so stark vom Song ab und weniger vom Werkzeug. Eine Stimme allein über einem Klavier sind zwei Dinge, die sich im Bild kaum überlappen, und jedes ordentliche Modell trennt sie sauber. Ein geschriener Refrain über verzerrten Gitarren sind zwei Dinge auf denselben Pixeln, und das Modell muss Energie aufteilen, die von beiden stammen könnte. Wo es falsch rät, hörst du einen leicht wässrigen Klang, weil sich der Fehler dünn über viele Frequenzen verteilt.</p>
<h2>Warum der alte Phasentrick etwas anderes ist</h2>
<p>Es gibt eine viel ältere Methode, die noch oft empfohlen wird: einen Kanal invertieren, zum anderen addieren, und alles, was genau in der Mitte des Stereobilds liegt, löscht sich aus. Gesang ist meist mittig, also verschwindet er größtenteils. Das kostet nichts und geht sofort.</p>
<p>Leider verschwinden dabei auch Bass, Bassdrum und Snare, denn die liegen ebenfalls in der Mitte. Übrig bleiben Hall und Gitarren, in Mono, wie eine Probe durch die Wand gehört. Der Trick trennt nichts, er löscht die Mitte des Stereobilds und hofft, dass dort nur die Stimme war. Ein Modell, das gelernt hat, wie eine Stimme aussieht, entfernt den mittigen Gesang und lässt die mittige Bassdrum genau, wo sie war.</p>
<h2>Die ehrlichen Grenzen</h2>
<p>Hall und Delay sind das schwerste Problem. Wird eine Stimme in einem Raum aufgenommen oder mit Hall versehen, verteilt sich ihre Energie über die Zeit und den ganzen Song. Das Modell kann die direkte Stimme sauber erkennen und trotzdem ihre Hallfahne zurücklassen. Deshalb verschwindet ein stark produzierter Popgesang manchmal, während ein leiser Schimmer davon bleibt.</p>
<p>Backgroundgesang ist eine echte Mehrdeutigkeit und kein Fehler. Ein Modell, das die Stimme entfernen soll, entfernt meist auch die Harmonien, denn das sind ebenfalls Stimmen. Eine Einstellung, um sie zu behalten, gibt es nicht. Brauchst du Schlagzeug, Bass und Rest einzeln, hilft <a href="/stem-splitter">Song in Spuren zerlegen</a>.</p>
<p>Stark komprimiertes Material lässt sich schlechter trennen. Ein MP3 mit niedriger Bitrate hat feine Details schon verloren, und genau diese Details nutzt das Modell, um Stimme und Instrument zu unterscheiden. Nimm die beste Kopie, die du hast: Eine Datei mit 96 kbps ergibt ein hörbar raueres Ergebnis als derselbe Song mit 320 kbps.</p>`,
} satisfies ToolLocale<Ui>;
