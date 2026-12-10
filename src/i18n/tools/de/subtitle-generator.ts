import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/subtitle-generator.strings';

export default {
  slug: 'untertitel-erstellen',
  name: 'Untertitel erstellen',
  title: 'Untertitel erstellen: SRT und VTT aus Audio oder Video',
  description:
    'Untertitel erstellen mit KI in deinem Browser: SRT- oder VTT-Datei aus Audio oder Video, auch auf Deutsch. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Mach aus Audio oder Video eine Untertiteldatei. Die Spracherkennung läuft auf deinem Gerät.',
  short: 'Erstelle SRT- oder VTT-Untertitel aus Audio oder Video, ohne Upload.',
  keywords: [
    'untertitel erstellen',
    'untertitel generator',
    'srt datei erstellen',
    'ki untertitel generator kostenlos',
    'untertitel erstellen kostenlos',
    'vtt datei erstellen',
    'automatische untertitel',
  ],
  steps: [
    'Zieh die Audio- oder Videodatei auf die Seite. Video funktioniert direkt: Das Audio wird herausgelesen, und das Video selbst wird weder hochgeladen noch verändert.',
    'Prüf die gesprochene Sprache im Auswahlfeld. Deutsch ist voreingestellt, du kannst aber eine andere Sprache wählen oder sie automatisch erkennen lassen.',
    'Klick auf „Untertitel erstellen“. Whisper hört in überlappenden Fenstern zu und merkt sich, wann jede Phrase beginnt und endet. Genau das macht aus einem Transkript Untertitel.',
    'Prüf die Einträge in der Liste. Beim Timing gehen automatische Untertitel am ehesten schief: Achte auf Einträge, die sich überlappen, und auf solche, die zu schnell vorbeihuschen, um sie zu lesen.',
    'Lade SRT für fast alles herunter oder VTT für das Web. Beide enthalten dieselben Einträge, die Formate unterscheiden sich nur in der Zeichensetzung und einer Kopfzeile.',
  ],
  faq: [
    {
      q: 'SRT oder VTT?',
      a: 'SRT, wenn du unsicher bist. Es ist das ältere und am weitesten verbreitete Format, und YouTube, Premiere, Resolve, VLC und jede soziale Plattform nehmen es an. VTT ist das Format, das HTML-Video erwartet. Nimm es, wenn die Untertitel in ein track-Element auf einer Webseite kommen. Die Einträge sind in beiden Fällen gleich: VTT fügt eine Kopfzeile WEBVTT hinzu und trennt die Sekundenbruchteile mit einem Punkt, wo SRT ein Komma setzt.',
    },
    {
      q: 'Welche Sprachen kann es, und wie gut?',
      a: 'Auf dieser Seite läuft das kleinste mehrsprachige Whisper-Modell (tiny). Deutsch ist voreingestellt, im Auswahlfeld „Gesprochene Sprache“ kannst du auch Englisch, Spanisch, Portugiesisch oder Französisch wählen oder die Sprache automatisch erkennen lassen. Das kleine Modell passt mit rund 41 MB in deinen Browser, ist aber schwächer als große Modelle: Bei Akzenten und Dialekten, Hintergrundgeräuschen und Namen macht es mehr Fehler. Lies die Untertitel deshalb vor dem Veröffentlichen gegen.',
    },
    {
      q: 'Wie genau ist das Timing?',
      a: 'Genau genug zum Mitlesen, aber nicht bildgenau. Whisper erzeugt Zeitangaben, indem es beim Schreiben Zeitmarken ausgibt, mit einer Auflösung von etwa zwanzig Millisekunden. Beim Anfang der Sprache ist es sich sicherer als beim Ende. In der Praxis erscheinen Einträge oft etwas zu früh und bleiben etwas zu lang stehen. Das ist die verzeihende Richtung: Ein Untertitel, der einen Moment zu früh kommt, fällt kaum auf, einer, der zu spät kommt, wirkt sofort falsch.',
    },
    {
      q: 'Die Einträge sind zu lang zum Lesen.',
      a: 'Whisper bricht an natürlichen Sprechpausen um und nicht nach einer angenehmen Leselänge. Ein langer Satz ohne Pause wird also zu einem langen Eintrag. Im Fernsehen gelten ungefähr zwei Zeilen mit je vierzig Zeichen, mindestens gut eine Sekunde lang eingeblendet. Untertitelst du etwas ernsthaft, ist das Aufteilen der langen Einträge von Hand der Schritt, der lesbare Untertitel von einem Transkript mit Zeitangaben unterscheidet.',
    },
    {
      q: 'Kann ich das für ein Video nutzen, ohne es neu zu kodieren?',
      a: 'Ja, und genau so solltest du es machen. Eine Untertiteldatei liegt neben dem Video und nicht darin, am Video selbst ändert sich also nichts. Die meisten Player laden eine .srt automatisch, wenn sie denselben Dateinamen hat und im selben Ordner liegt. Untertitel ins Bild einzubrennen ist ein eigener Schritt, der sich nicht rückgängig machen lässt. Sei dir beim Text vorher sicher.',
    },
    {
      q: 'Es hat während einer stillen Passage etwas geschrieben.',
      a: 'Das ist Halluzination, und sie passiert bei Stille. Das Modell wurde mit Sprache trainiert und schreibt manchmal das Wahrscheinlichste hin, was jemand hätte sagen können, wenn es eine Passage ohne Sprache bekommt. In Untertiteln fällt das mehr auf als in einem Transkript, weil der Eintrag über einer stillen Szene erscheint. Vorher Stille entfernen hilft zwar, verschiebt aber alle Zeitangaben. Für Untertitel ist es deshalb meist besser, zuerst zu erstellen und die falschen Einträge danach zu löschen.',
    },
    {
      q: 'Kennzeichnet es, wer spricht?',
      a: 'Nein. Sprecher zu erkennen ist eine eigene Aufgabe, Diarisierung genannt, und braucht ein anderes Modell. Bei einem Interview mit zwei Personen fügst du die Gedankenstriche oder Namen selbst ein. Das geht in jedem Texteditor schnell, weil die Einträge schon an den Pausen getrennt sind, an denen meist der Sprecher wechselt.',
    },
  ],
  ui: {
    suffix: 'untertitel',
    action: 'Untertitel erstellen',
    title: 'Untertitel',
    hint: 'Deutsch und weitere Sprachen. Die Datei verlässt nie den Browser, auch kein Video.',
    runLabel: 'Untertitel erstellen',
    runBusy: 'Zeitangaben werden ermittelt',
    runHint: 'Läuft auf deinem Gerät. Heruntergeladen wird erst, wenn du .srt oder .vtt wählst.',
    runDone: 'Fertig. Die Einträge stehen unten. Prüf das Timing und lade dann .srt oder .vtt herunter.',
    aiWhat:
      'Das ist ein KI-Modell, das Sprache hört und aufschreibt, was es hört, und es läuft auf deinem Gerät statt auf einem Server. Das Werkzeug Audio in Text umwandeln nutzt dasselbe Modell.',
    aiSpeed: 'Die Untertitel sind schnell erstellt: Eine Datei von zehn Minuten dauert ein paar Minuten.',
    downloadSrt: '.srt herunterladen',
    settingUp: 'KI-Audiostudio wird eingerichtet',
    starting: 'Engine wird gestartet',
    listening: 'Hört zu',
    listeningTimings: 'Zeitangaben werden ermittelt',
    noSpeech:
      'Es wurde keine Sprache mit brauchbaren Zeitangaben gefunden. Ist die Datei Musik oder Rauschen statt Sprechen, gibt es hier nichts zu untertiteln.',
    tooQuick: 'Etwa {cps} Zeichen pro Sekunde, zu schnell zum Lesen',
    metaTightOne: '{n} Eintrag, {tight} zu schnell für bequemes Lesen',
    metaTightOther: '{n} Einträge, {tight} zu schnell für bequemes Lesen',
    metaReadableOne: '{n} Eintrag, gut lesbar',
    metaReadableOther: '{n} Einträge, alle gut lesbar',
    language: 'Gesprochene Sprache',
    detectLanguage: 'Automatisch erkennen',
  },
  prose: `<h2>Untertitel erstellen: woher die Zeitangaben kommen</h2>
<p>Dieses Werkzeug schreibt eine Untertiteldatei mit Zeitangaben. Brauchst du nur den Text als Fließtext, etwa für ein Protokoll oder einen Artikel, nimm <a href="/audio-transcriber">Audio in Text umwandeln</a>.</p>
<p>Whisper wurde darauf trainiert, nicht nur Wörter, sondern auch Zeitmarken zu schreiben, als Zeichen im selben Strom. Beim Transkribieren sagt es also regelmäßig neben dem Text voraus: „Die Zeit ist jetzt ungefähr hier.“ Deshalb liefert ein einziges Modell Wörter und Einträge, ohne einen zweiten Durchgang zum Abgleichen.</p>
<p>Diese Bauweise hat eine Folge, die du kennen solltest. Weil die Zeitmarken Vorhersagen und keine Messungen sind, hängen sie davon ab, was das Modell von Sprache erwartet, nicht nur davon, was es gehört hat. Bei ungewöhnlichem Material (sehr schnelles Sprechen, starke Akzente, Stimmen, die sich überlagern) verrutschen die Einträge etwas, genau wie die Wörter. Ist das Transkript genau, stimmen die Zeiten fast immer auch. Gehen die Wörter daneben, gehen die Zeiten mit.</p>
<p>Auf dieser Seite läuft die kleinste mehrsprachige Variante, Whisper tiny. Sie ist schwächer als große Modelle, vor allem bei Dialekt, lauter Umgebung und Namen. Rechne bei solchen Aufnahmen mit Nacharbeit.</p>
<h2>Was Untertitel lesbar macht und nicht nur richtig</h2>
<p>Die Lesegeschwindigkeit ist die Grenze, an die niemand denkt, bis er die eigenen Untertitel auf dem Bildschirm sieht. Ein Eintrag muss lange genug stehen, um ihn mit etwa fünfzehn bis zwanzig Zeichen pro Sekunde zu lesen. Eine Zeile mit vierzig Zeichen braucht also mindestens zwei Sekunden. Automatische Einträge folgen dagegen der Sprache, und ein schnell gesprochener Halbsatz bekommt einen Eintrag, der technisch stimmt und praktisch nicht lesbar ist. Deutsche Sätze sind oft länger als englische, und lange zusammengesetzte Wörter machen das noch deutlicher.</p>
<p>Die Zeilenlänge ist der zweite Punkt. Zwei Zeilen mit je etwa vierzig Zeichen sind die Konvention im Fernsehen, weil das Auge eine kurze Zeile in einer Bewegung erfasst. Eine einzelne lange Zeile zwingt zu einem waagerechten Lesen, das mit dem Bild konkurriert.</p>
<p>Beides kann kein Modell für dich lösen, denn beides ist ein Abwägen gegen die Treue zum Gesagten: Lesbare Untertitel heißt, das Gesagte zu verdichten. Das ist eine redaktionelle Entscheidung, und deshalb ist professionelles Untertiteln ein Handwerk und keine Umwandlung.</p>
<h2>Erst den Text richtig machen</h2>
<p>Sauberes Audio ergibt bessere Untertitel, und die einfachsten Verbesserungen sind dieselben wie bei der Transkription: <a href="/noise-remover">Hintergrundgeräusche entfernen</a>, wenn die Aufnahme rauscht oder hallt, und <a href="/volume-booster">Audio lauter machen</a>, wenn die Sprache nahe am Grundrauschen liegt. Liegt Musik unter dem Dialog, ist <a href="/vocal-remover">Gesang entfernen</a> überraschend wirksam, denn eine Stimme von einem Arrangement zu trennen ist genau seine Aufgabe.</p>
<p>Ist dein Video sehr groß, kannst du vorher mit <a href="/video-to-audio">Audio aus Video extrahieren</a> nur die Tonspur herauslösen. Die Untertitel passen trotzdem zum Video, weil die Zeitachse gleich bleibt.</p>`,
} satisfies ToolLocale<Ui>;
