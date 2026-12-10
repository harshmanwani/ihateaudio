import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-trimmer.strings';

export default {
  slug: 'audio-schneiden',
  name: 'Audio schneiden',
  title: 'Audio schneiden: MP3 online kostenlos kürzen',
  description:
    'Audio schneiden direkt im Browser: MP3, WAV oder M4A auf die Hundertstelsekunde kürzen. Kostenlos, ohne Anmeldung, nichts wird hochgeladen.',
  tagline: 'Schneide jede Audiodatei in deinem Browser. Die Datei verlässt dein Gerät nie.',
  short: 'Einen Ausschnitt behalten oder einen Teil aus beliebigem Audio herausschneiden.',
  keywords: [
    'audio schneiden',
    'mp3 schneiden',
    'audio kürzen',
    'mp3 schneiden online kostenlos',
    'audio kuerzen',
    'mp3 kürzen',
    'audio cutter',
  ],
  steps: [
    'Ziehe deine Audiodatei auf die Seite oder klicke, um sie auszuwählen. Nichts wird hochgeladen: Dein Browser liest die Datei direkt von der Festplatte.',
    'Ziehe die beiden Griffe auf der Wellenform, um den Teil zu markieren, den du willst. Unter der Wellenform kannst du die Zeiten auch genau eintippen.',
    'Drücke auf Abspielen, um nur die Auswahl zu hören, und korrigiere sie, bis sie stimmt. Mit der Wiedergabe in Schleife prüfst du die Ränder.',
    'Wähle „Auswahl behalten“ oder „Auswahl entfernen“, such dir ein Format aus und klicke auf Herunterladen.',
  ],
  faq: [
    {
      q: 'Gibt es ein Limit für die Dateigröße?',
      a: 'Wir setzen kein Limit, denn die Datei wird nirgendwohin geschickt. Die echte Grenze ist der Arbeitsspeicher deines Geräts: etwa 40 Minuten Audio auf einem Smartphone und mehrere Stunden auf einem Computer. Ist eine Datei zu groß, sagt dir das Werkzeug das vorher, statt den Tab abstürzen zu lassen.',
    },
    {
      q: 'Wird ein MP3 durch das Schneiden schlechter?',
      a: 'Ein wenig, wenn du wieder als MP3 exportierst, weil das Audio dekodiert und neu kodiert wird. Ab 192 kbps hört man den Unterschied in der Praxis nicht. Willst du ihn ganz vermeiden, exportiere als WAV oder FLAC. Beide sind ab diesem Punkt verlustfrei.',
    },
    {
      q: 'Kann ich ein Stück aus der Mitte herausschneiden?',
      a: 'Ja. Markiere den Teil, der weg soll, und stelle den Modus auf „Auswahl entfernen“. Alles außerhalb der Auswahl wird wieder zusammengesetzt, mit einer sehr kurzen Blende an der Nahtstelle, damit kein Klicken zu hören ist.',
    },
    {
      q: 'Wie genau kann ich schneiden?',
      a: 'Die Zeitfelder nehmen Hundertstelsekunden an, mit Punkt oder Komma. Die Pfeiltasten verschieben einen Griff um 0,05 Sekunden, mit gedrückter Umschalttaste um eine ganze Sekunde. Das ist viel feiner, als das Ohr an einem Schnittpunkt wahrnimmt.',
    },
    {
      q: 'Warum ist das schneller als andere Audio-Cutter im Netz?',
      a: 'Die meisten laden deine Datei auf einen Server, bearbeiten sie dort und schicken sie zurück. Du wartest also auf zwei Übertragungen und eine Warteschlange. Hier passiert alles in deinem Browser, die einzige Grenze ist dein eigenes Gerät. Bei einem normalen Song dauert der Schnitt deutlich weniger als eine Sekunde.',
    },
    {
      q: 'Welche Formate kann ich öffnen?',
      a: 'Alles, was dein Browser dekodieren kann: MP3, WAV, M4A, AAC, OGG, Opus, FLAC und WebM. Formate, die Browser nicht selbst lesen (WMA, AIFF, AMR), schickst du zuerst durch den Audio-Konverter, der bei Bedarf einen umfassenderen Decoder lädt.',
    },
  ],
  ui: {
    suffix: 'geschnitten',
    selection: 'Auswahl',
    selectionHint: 'Ziehe die Griffe oder tippe die genauen Zeiten ein.',
    start: 'Anfang',
    end: 'Ende',
    modeLabel: 'Was damit passieren soll',
    keep: 'Auswahl behalten',
    cut: 'Auswahl entfernen',
    extras: 'Extras',
    fade: 'Ränder weich ausblenden (20 ms)',
  },
  prose: `<h2>Audio schneiden, ohne es hochzuladen</h2>
<p>Fast jeder kostenlose Audio-Cutter funktioniert gleich: Du gibst deine Datei an einen Server, der schneidet sie, und du lädst das Ergebnis wieder herunter. Das heißt zwei Übertragungen abwarten, einer fremden Firma eine Aufnahme anvertrauen, die vielleicht eine private Sprachnachricht oder unveröffentlichte Musik ist, und meist an eine Größengrenze stoßen, die nur die Bandbreitenkosten des Anbieters schützt. Willst du eine lange Datei nicht kürzen, sondern in mehrere Stücke teilen, nimm <a href="/audio-splitter">Audio splitten</a>.</p>
<p>Nichts davon ist nötig. Browser haben seit über zehn Jahren eine vollständige Audio-Engine eingebaut, dieselbe, die Browserspiele und Videoanrufe antreibt. Dieses Werkzeug dekodiert deine Datei damit, zeichnet die Wellenform aus den echten Samples und schreibt das geschnittene Ergebnis wieder heraus. Die Datei wird von der Festplatte in den Speicher des Tabs gelesen und reist nirgendwohin. Du kannst das selbst prüfen: Öffne den Netzwerk-Tab deines Browsers oder trenne die Internetverbindung. Die Seite arbeitet weiter.</p>
<h2>Wo du schneiden solltest</h2>
<p>Am saubersten klingt ein Schnitt an einem <strong>Nulldurchgang</strong>, also an einer Stelle, an der die Wellenform die Mittellinie kreuzt. Schneidest du mitten in einer Schwingung, springt das Signal abrupt, und das Ohr hört ein Klicken. Hörst du an einem Ende deines Schnitts so ein Klicken, schalte <em>Ränder weich ausblenden</em> ein. 20 Millisekunden sind viel zu kurz, um als Blende aufzufallen, aber lang genug, um das Klicken zu beseitigen.</p>
<p>Bei Sprache lässt du auf beiden Seiten etwas Luft, statt direkt am ersten und letzten Wort zu schneiden. Etwa 100 Millisekunden Raumklang vor dem ersten Wort klingen natürlich. Ein harter Schnitt direkt in einen Konsonanten wirkt abgehackt, auch wenn der Schnitt technisch sauber ist.</p>
<h2>Die Qualität behalten, mit der du angefangen hast</h2>
<p>MP3 ist ein verlustbehaftetes Format. Wer ein MP3 dekodiert und neu kodiert, verliert etwas Qualität, ähnlich wie beim Kopieren einer Kopie. Ein Durchgang mit 192 kbps oder mehr ist für fast alle Menschen unhörbar, und ein einzelner Schnitt ist genau ein Durchgang. Zum Problem wird es erst, wenn dieselbe Datei viele verlustbehaftete Bearbeitungen nacheinander durchläuft.</p>
<p>Wenn du weiter bearbeiten willst, exportiere zwischen den Schritten als WAV oder FLAC. Beide sind verlustfrei. So kannst du schneiden, <a href="/audio-normalizer">normalisieren</a>, <a href="/fade-in-out">ein- und ausblenden</a> und konvertieren, ohne dass sich Verluste aufaddieren, und kodierst erst ganz am Ende einmal als MP3. WAV entsteht hier sofort, FLAC ist bei gleicher Qualität etwa halb so groß. Mehrere geschnittene Stücke fügst du danach mit <a href="/audio-joiner">Audio zusammenfügen</a> wieder zu einer Datei.</p>`,
} satisfies ToolLocale<Ui>;
