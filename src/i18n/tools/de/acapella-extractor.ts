import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/acapella-extractor.strings';

export default {
  slug: 'gesang-extrahieren',
  name: 'Gesang extrahieren',
  title: 'Gesang extrahieren: Acapella aus einem Song erstellen',
  description:
    'Gesang extrahieren mit KI in deinem Browser: Isoliere die Stimme eines Songs als Acapella für Remix oder Übung. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Hol die Stimme aus einem Song heraus und lass die Instrumente weg. Die KI läuft auf deinem Gerät.',
  short: 'Isoliere mit KI den Gesang eines Songs und lade ihn als Acapella herunter.',
  keywords: [
    'gesang extrahieren',
    'acapella erstellen online',
    'gesang isolieren',
    'gesang aus lied extrahieren',
    'acapella extractor',
    'vocals extrahieren',
    'acapella aus song',
  ],
  steps: [
    'Zieh den Song auf die Seite. Hast du auf deinem Gerät schon Gesang entfernen benutzt, musst du nichts herunterladen, denn beide Werkzeuge teilen sich ein KI-Modell, und das ist schon da.',
    'Klick auf „Gesang extrahieren“. Das KI-Modell liest den ganzen Song in Abschnitten und ermittelt für jeden Moment, welcher Teil Stimme ist. Der Zähler zeigt dir, wie weit es ist.',
    'Hör dir das Ergebnis vor dem Herunterladen an. Spiel den Gesang solo ab: Eine isolierte Stimme ist am schwersten sauber hinzubekommen, also achte auf durchschimmernde Becken und Hallfahnen, statt einfach davon auszugehen, dass alles passt.',
    'Lade als WAV herunter, wenn die Datei in eine DAW kommt. Dieses Format legt keine zweite Schicht Artefakte über die Trennung.',
  ],
  faq: [
    {
      q: 'Ist der Gesang so sauber wie das Instrumental?',
      a: 'Meist etwas weniger, und es lohnt sich zu wissen, warum. Das Modell sagt direkt das Instrumental vorher. Der Gesang ist also das, was übrig bleibt, wenn man das Instrumental vom Original abzieht. Jeder kleine Fehler beim Instrumental landet damit im Gesang. In der Praxis reicht das gut für einen Referenztrack, einen Remix, eine Transkription oder als Übungshilfe. Ein Release würdest du daraus nicht mastern.',
    },
    {
      q: 'Warum muss hier nichts heruntergeladen werden, bei Gesang entfernen aber schon?',
      a: 'Es ist dasselbe Modell mit 64 MB, einmal gespeichert. Die Trennung erzeugt beide Hälften in einem Durchgang. Welches der beiden Werkzeuge du zuerst nutzt, lädt das Modell herunter, und das andere ist ab dann frei. Das Modell liegt auch unter einem Namen, also löscht das Leeren der Websitedaten es einmal und nicht zweimal.',
    },
    {
      q: 'Im Gesang sind überall Becken zu hören.',
      a: 'Becken sind der klassische schwere Fall. Ein Crash ist breitbandiges Rauschen genau auf den Frequenzen, auf denen ein scharfes S liegt, und im Spektrogramm sehen beide wirklich gleich aus. Modelle, die mit echter Musik trainiert wurden, halten Konsonanten lieber verständlich. Sie lassen also eher etwas Becken durch, als dass die Stimme lispelt. Stört dich das Becken mehr als die Zischlaute, kostet eine sanfte Absenkung der Höhen ab etwa 8 kHz die Stimme sehr wenig.',
    },
    {
      q: 'Kann ich jede Backgroundstimme einzeln bekommen?',
      a: 'Nein, und das kann kein Werkzeug. Das Modell trennt Stimme von Nicht-Stimme, es hat keine Vorstellung davon, welche Stimme es ist. Zwei Sänger oder eine Leadstimme mit ihrer eigenen Doppelung sind für das Modell ein einziges Objekt. Heraus kommen alle Stimmen des Songs zusammen.',
    },
    {
      q: 'Der Gesang klingt dünn oder wässrig.',
      a: 'Das ist ein Artefakt der Trennung mit einer klaren Ursache. Das Modell entscheidet für jede Frequenz in jedem Moment, wie viel davon zur Stimme gehört, und wo es unsicher ist, teilt es auf. Diese Teilentscheidungen, verstreut über das Spektrum und alle paar Millisekunden anders, hört das Ohr als wässrigen, phasigen Klang. Dichtere Mixe erzeugen mehr davon. Eine bessere Quelldatei verringert es, weil das Modell mehr Details hat, mit denen es arbeiten kann.',
    },
    {
      q: 'Funktioniert es auch mit Sprache statt Gesang?',
      a: 'Schlechter, als du hoffen würdest. Das Modell wurde mit Musik trainiert und hat gelernt, wie eine Singstimme über Instrumenten aussieht. Ein Podcast mit Hintergrundmusik wird zwar getrennt, aber ein dafür gebautes Werkzeug zum Entrauschen ist besser. Probier Hintergrundgeräusche entfernen: Das ist dafür gebaut, eine Stimme aus einem lauten Raum zu holen und nicht aus einem Arrangement.',
    },
  ],
  ui: {
    suffix: 'gesang',
    action: 'Gesang herunterladen',
    title: 'Extraktion',
    hint: 'Dasselbe Modell wie bei Gesang entfernen, nur mit der anderen Hälfte. Hast du das Werkzeug schon benutzt, ist kein Download nötig.',
    aiWhat:
      'Das ist ein KI-Modell, das gelernt hat, eine Singstimme von den Instrumenten dahinter zu unterscheiden, und es läuft auf deinem Gerät statt auf einem Server. Das Werkzeug Gesang entfernen nutzt dasselbe Modell.',
    aiSpeed:
      'Das Extrahieren dauert ungefähr so lange wie der Song selbst, ein Song von vier Minuten braucht also etwa vier Minuten.',
    runLabel: 'Gesang extrahieren',
    runBusy: 'Wird extrahiert',
    runHint: 'Heruntergeladen wird erst, wenn du das Ergebnis gehört hast.',
    runDone: 'Extrahiert. Der Gesang hat unten einen eigenen Player. Hör ihn dir an und lade dann herunter.',
    settingUp: 'KI-Audiostudio wird eingerichtet',
    starting: 'Engine wird gestartet',
    extracting: 'Wird extrahiert',
    extractingVocal: 'Gesang wird extrahiert',
    downloadingModel: 'KI-Modell wird heruntergeladen (einmalig)',
    writing: 'Audio wird geschrieben',
    longTrack:
      'Diese Datei ist {duration} lang, die Extraktion dauert also eine Weile und braucht viel Speicher. Meist ist es besser, vorher auf den Teil zuzuschneiden, den du brauchst.',
    stemVocal: 'Gesang',
  },
  prose: `<h2>Gesang extrahieren: warum die Stimme schwerer ist als das Instrumental</h2>
<p>Dieses Werkzeug behält die Stimme und lässt die Instrumente weg. Brauchst du das Gegenteil, also ein Instrumental oder eine Karaoke-Version, nutze <a href="/vocal-remover">Gesang entfernen</a>. Beide Werkzeuge teilen sich ein Modell.</p>
<p>Beide Hälften kommen aus derselben Entscheidung, also sollten sie eigentlich gleich gut sein. Das sind sie nicht, und dieser Unterschied ist wichtig, weil er dir sagt, was du erwarten kannst.</p>
<p>Ein Instrumental ist vor allem eine Subtraktion. Es gibt viel Musik und vergleichsweise wenig Stimme. Wird die Stimme entfernt, liegen die Fehler unter allem, was noch spielt. Ein übersehener Rest Gesang sitzt mitten in einem vollen Arrangement, und du bemerkst ihn vielleicht gar nicht.</p>
<p>Eine isolierte Stimme kann sich nirgends verstecken. Ist das Arrangement weg, liegt jeder Fehler offen vor fast völliger Stille: Ein übrig gebliebenes Stück Snare ist sofort hörbar, und eine Stelle, an der das Modell zu viel entfernt hat, ist ein hörbares Loch. Dieselbe Trennung klingt auf der leiseren Hälfte schlechter, einfach weil nichts mehr da ist, das die Fehler verdeckt.</p>
<h2>Was du mit dem Ergebnis machen kannst</h2>
<p>Zum Lernen einer Gesangsstimme ist das fast ideal. Genau zu hören, was ein Sänger mit Timing und Phrasierung macht, ohne dass etwas anderes im Weg ist, bringt mehr als jedes Notenblatt. Artefakte spielen dafür überhaupt keine Rolle.</p>
<p>Für einen Remix ist das Ergebnis ein Ausgangspunkt, der noch Hilfe braucht. Eine isolierte Stimme profitiert meist von einem Hochpassfilter bei etwa 80 Hz, der tieffrequenten Matsch entfernt, den die Trennung zurückgelassen hat. Dazu passt ein neuer Hall, denn der ursprüngliche Raum ist verschmiert und teilweise verschwunden. Einer eher trockenen Stimme bewusst einen Raum zu geben, klingt viel besser als der Versuch, einen halb entfernten Hall zu retten. Den kannst du mit <a href="/reverb-adder">Hall hinzufügen</a> direkt hier ergänzen.</p>
<p>Für eine Abschrift schick die Stimme danach durch <a href="/audio-transcriber">Audio in Text umwandeln</a>. Spracherkennung ist bei einer Stimme ohne Band deutlich genauer, weil das Modell nicht mehr gegen Instrumente auf denselben Frequenzen ankämpfen muss.</p>
<h2>Bessere Ergebnisse von Anfang an</h2>
<p>Nimm die beste Quelle, die du hast. Ein MP3 mit niedriger Bitrate hat feine Details schon verloren, und genau diese Details helfen dem Modell, eine Stimme von einem Becken zu unterscheiden. Brauchst du nur einen Teil des Songs, schneide ihn vorher aus: Das geht schneller und braucht viel weniger Speicher.</p>`,
} satisfies ToolLocale<Ui>;
