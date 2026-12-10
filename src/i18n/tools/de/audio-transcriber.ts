import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-transcriber.strings';

export default {
  slug: 'audio-in-text',
  name: 'Audio in Text umwandeln',
  title: 'Audio in Text umwandeln: kostenlos, ohne Upload',
  description:
    'Audio in Text umwandeln mit KI direkt in deinem Browser: Deutsch und weitere Sprachen transkribieren. Kostenlos, ohne Anmeldung, nichts wird hochgeladen.',
  tagline: 'Mach aus einer Aufnahme ein Transkript. Die Spracherkennung läuft auf deinem Gerät.',
  short: 'Transkribiere Aufnahmen auf Deutsch und in weiteren Sprachen, ohne Upload.',
  keywords: [
    'audio in text umwandeln',
    'audio transkribieren',
    'transkription kostenlos',
    'audio in text umwandeln kostenlos ohne anmeldung',
    'sprache in text umwandeln',
    'mp3 in text umwandeln',
    'transkribieren online',
  ],
  steps: [
    'Zieh die Aufnahme auf die Seite. Beim ersten Mal wird das KI-Modell heruntergeladen, etwa 41 MB, einmalig. Danach funktioniert es ganz ohne Internet.',
    'Prüf die gesprochene Sprache im Auswahlfeld. Deutsch ist voreingestellt, du kannst aber auch eine andere Sprache wählen oder sie automatisch erkennen lassen.',
    'Klick auf „Transkribieren“. Das Modell hört in Fenstern von dreißig Sekunden mit etwas Überlappung zu, damit an den Übergängen keine Wörter halbiert werden.',
    'Lies den Text und korrigiere, was nötig ist. Namen, Fachbegriffe und Abkürzungen sind die Stellen, an denen jede Spracherkennung Mühe hat, und vier Wörter zu korrigieren geht schneller, als vierhundert neu zu tippen.',
    'Kopier den Text in die Zwischenablage oder lade ihn als Textdatei herunter. Brauchst du Zeitangaben statt Fließtext, erstellt das Werkzeug Untertitel erstellen dasselbe Transkript als SRT.',
  ],
  faq: [
    {
      q: 'Wie genau ist das?',
      a: 'Bei klarer Sprache in einem ruhigen Raum ist es für normale Wörter brauchbar genau. Bei einer Handyaufnahme im Café wird es deutlich schlechter. Auf dieser Seite läuft das kleinste mehrsprachige Whisper-Modell (tiny), weil es mit rund 41 MB hinter einem einmaligen Download Platz hat, ohne dass der Download selbst der Grund wird, das Werkzeug nicht zu nutzen. Große Modelle sind deutlich besser bei Akzenten und Dialekten, bei Hintergrundgeräuschen und bei Namen. Sie sind aber mehrere Hundert Megabyte groß, und das wäre ein anderes Produkt. Rechne also mit mehr Korrekturen als bei einem großen Modell.',
    },
    {
      q: 'Welche Sprachen kann es?',
      a: 'Das Modell ist mehrsprachig. Deutsch ist auf dieser Seite voreingestellt. Im Auswahlfeld „Gesprochene Sprache“ kannst du auch Englisch, Spanisch, Portugiesisch oder Französisch wählen oder die Sprache automatisch erkennen lassen. Stell die Sprache möglichst fest ein, statt sie erkennen zu lassen: Bei kurzen oder verrauschten Aufnahmen rät die automatische Erkennung manchmal falsch.',
    },
    {
      q: 'Wird meine Aufnahme hochgeladen?',
      a: 'Nein. Über das Netz geht nur das Modell, und zwar zu dir hin. Es kommt von dieser Domain, nicht von Hugging Face oder einem anderen Drittanbieter. Nichts über das Audio, seinen Inhalt oder auch nur die Tatsache, dass du diese Seite geöffnet hast, erreicht irgendwen. Genau deshalb eignet sich das Werkzeug für einen Arzttermin, ein Gespräch mit dem Anwalt, ein Interview mit Sperrfrist oder alles andere, was du nicht in eine Website einfügen würdest.',
    },
    {
      q: 'Es hat einen Satz erfunden, den niemand gesagt hat.',
      a: 'Das ist ein bekanntes und etwas unheimliches Verhalten namens Halluzination, und es passiert vor allem bei Stille. Whisper wurde mit Sprache trainiert. Bekommt es eine Passage ohne Sprache (eine lange Pause, Brummen, Musik), schreibt es manchmal das Wahrscheinlichste hin, was jemand hätte sagen können. Es hilft wirklich, vorher Stille entfernen über die Aufnahme laufen zu lassen, weil dann die Stellen weg sind, an denen es nichts zu transkribieren gibt.',
    },
    {
      q: 'Zwei Personen reden, und es schreibt alles zusammen.',
      a: 'Whisper schreibt Sprache auf, es erkennt nicht, wer spricht. Eine Aufnahme nach Sprechern zu trennen ist eine eigene Aufgabe, Diarisierung genannt, und braucht ein anderes Modell. Du bekommst hier, was gesagt wurde, aber nicht von wem. Bei einem Interview fügst du die Namen der Sprecher also selbst ein.',
    },
    {
      q: 'Wie lang darf die Aufnahme sein?',
      a: 'Es gibt kein festes Limit. Die Aufnahme wird in Stücken verarbeitet, der Speicherbedarf bleibt also unabhängig von der Länge gleich. Die eigentliche Grenze ist die Zeit: Die Transkription läuft mehrfach schneller als Echtzeit, eine Stunde Audio dauert also Minuten und keine Stunde. Gerade bei langen Aufnahmen lohnt sich das gegenüber bezahlten Diensten, denn es gibt keine Kosten pro Minute und keinen Upload.',
    },
    {
      q: 'Kann ich ein Video transkribieren?',
      a: 'Ja, zieh die Videodatei direkt hinein, das Audio wird daraus gelesen. Ist die Datei sehr groß, geht es schneller, wenn du sie zuerst mit dem Werkzeug Audio aus Video extrahieren umwandelst und dann das Ergebnis transkribierst. So muss das Video nicht zweimal dekodiert werden.',
    },
  ],
  ui: {
    suffix: 'transkript',
    action: 'Transkribieren',
    title: 'Transkription',
    hint: 'Deutsch und weitere Sprachen, direkt auf deinem Gerät. Eine Aufnahme von zehn Minuten dauert ein paar Minuten.',
    paragraphs: 'In Absätze teilen, wo die sprechende Person Pausen macht',
    paragraphsHint:
      'Ausgeschaltet bekommst du einen durchgehenden Block. Der lässt sich leichter in ein Programm einfügen, das den Text ohnehin neu umbricht.',
    aiWhat:
      'Das ist ein KI-Modell, das Sprache hört und aufschreibt, was es hört, und es läuft auf deinem Gerät statt auf einem Server. Das Werkzeug Untertitel erstellen nutzt dasselbe Modell.',
    aiSpeed: 'Die Transkription geht schnell: Eine Aufnahme von zehn Minuten dauert ein paar Minuten.',
    runLabel: 'Transkribieren',
    runBusy: 'Hört zu',
    runHint: 'Läuft auf deinem Gerät. Heruntergeladen wird erst, wenn du den Text kopierst oder speicherst.',
    runDone: 'Fertig. Das Transkript steht unten. Lies es und kopiere oder speichere es dann.',
    copy: 'Kopieren',
    downloadTxt: '.txt herunterladen',
    settingUp: 'KI-Audiostudio wird eingerichtet',
    starting: 'Engine wird gestartet',
    listening: 'Hört zu',
    listeningRecording: 'Die Aufnahme wird angehört',
    noSpeech:
      'In dieser Datei wurde keine Sprache gefunden. Ist es Musik oder Rauschen statt Sprechen, gibt es hier nichts zu transkribieren.',
    meta: '{words} Wörter, {segments} Abschnitte',
    copied: 'Transkript in die Zwischenablage kopiert.',
    copyFailed: 'Der Browser hat den Zugriff auf die Zwischenablage nicht erlaubt. Markiere den Text und kopiere ihn selbst.',
    language: 'Gesprochene Sprache',
    detectLanguage: 'Automatisch erkennen',
  },
  prose: `<h2>Audio in Text umwandeln: was das Modell tatsächlich macht</h2>
<p>Dieses Werkzeug macht aus gesprochener Sprache Text. Es wandelt kein Audioformat in ein anderes um, dafür gibt es <a href="/audio-converter">Audio konvertieren</a>. Und brauchst du Untertitel mit Zeitangaben, nimm <a href="/subtitle-generator">Untertitel erstellen</a>.</p>
<p>Whisper erkennt Wörter nicht so wie ältere Systeme, die Klänge mit einem Wörterbuch von Aussprachen abgeglichen haben. Es wurde mit einer sehr großen Menge Audio samt Transkript trainiert, und was es gelernt hat, ähnelt eher einer Übersetzung: Zu diesem Stück Klang, welcher Text gehört am wahrscheinlichsten dazu? Deshalb setzt es Satzzeichen, schreibt Großbuchstaben und Zahlen, ohne dass man es ihm sagt. Das stand alles in den Transkripten, aus denen es gelernt hat.</p>
<p>Das erklärt auch seine typische Stärke und seinen typischen Fehler. Weil es wahrscheinlichen Text vorhersagt, statt Laute zu entschlüsseln, ergänzt es Lücken aus dem Zusammenhang, so wie ein Mensch beim Zuhören. Und weil es wahrscheinlichen Text vorhersagt, sagt es auch dann etwas voraus, wenn es nichts gibt. Das gefährliche Material ist Stille, nicht Rauschen.</p>
<p>Auf dieser Seite läuft die kleinste mehrsprachige Variante, Whisper tiny. Sie ist klein genug für deinen Browser, aber schwächer als große Modelle: Starke Akzente, Dialekt, Hintergrundgeräusche und seltene Namen kosten hier mehr Genauigkeit. Für ein Diktat oder ein ruhiges Gespräch reicht das gut, für ein lautes Gruppengespräch eher nicht.</p>
<h2>So bekommst du ein besseres Transkript</h2>
<p>Bereinige das Audio vor der Transkription, nicht danach. Alles, was Sprache für einen Menschen leichter verständlich macht, hilft auch dem Modell: <a href="/noise-remover">Hintergrundgeräusche entfernen</a> bei einer verrauschten oder halligen Aufnahme, <a href="/silence-remover">Stille entfernen</a> für die Stellen, an denen niemand spricht, und <a href="/volume-booster">Audio lauter machen</a>, wenn die Aufnahme so leise ist, dass die Sprache fast im Grundrauschen liegt.</p>
<p>Liegt Musik unter der Sprache, klingt es seltsam, zuerst <a href="/vocal-remover">Gesang entfernen</a> zu nutzen, funktioniert aber erstaunlich gut, weil das Werkzeug dafür gebaut ist, eine Stimme von einem Arrangement zu trennen.</p>
<p>Wandle die Datei vorher nicht in eine höhere Bitrate oder Abtastrate um. Das Modell arbeitet mit 16 kHz Mono, und das Audio wird ohnehin darauf heruntergerechnet. Alles darüber ist weg, bevor das Modell es hört. Eine makellose Datei mit 96 kHz und ein ordentliches MP3 ergeben dasselbe Transkript.</p>
<h2>Was du prüfen solltest, bevor du dem Text traust</h2>
<p>Zuerst Eigennamen. Namen von Personen, Orten, Firmen und Produkten sind die Stellen, an denen sich Fehler häufen, denn das Modell wählt die wahrscheinlichste Schreibweise eines Klangs, und ein ungewöhnlicher Name ist per Definition nicht wahrscheinlich.</p>
<p>Dann Zahlen, besonders wenn sie wichtig sind. „Fünfzehn“ und „fünfzig“ klingen ähnlich und sind beide plausibel. Eine Zahl im Transkript solltest du also mit dem Audio abgleichen, wenn etwas davon abhängt.</p>
<p>Und lies jede Passage, die an ihrer Stelle in der Aufnahme auffallend flüssig wirkt. Ein sauberer, gut gebauter Satz an einer Stelle, an der du eine lange Pause in Erinnerung hast, ist das Kennzeichen dafür, dass das Modell eine Lücke gefüllt hat, statt sie zu melden.</p>`,
} satisfies ToolLocale<Ui>;
