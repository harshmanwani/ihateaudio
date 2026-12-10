import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/crossfade-joiner.strings';

export default {
  slug: 'audio-ueberblenden',
  name: 'Audio überblenden',
  title: 'Audio überblenden: MP3 mit Übergang zusammenfügen',
  description:
    'Audio überblenden: mehrere Titel mit weichem Crossfade zu einer Datei verbinden, ohne Lautstärkeloch. Kostenlos im Browser, nichts wird hochgeladen.',
  tagline: 'Verbinde Titel so, dass einer in den nächsten übergeht, ohne Lücke und ohne Lautstärkeloch.',
  short: 'Mehrere Titel mit weicher Überblendung zu einer durchgehenden Datei verbinden.',
  keywords: [
    'audio überblenden',
    'mp3 zusammenfügen mit übergang',
    'lieder überblenden',
    'crossfade',
    'audio ueberblenden',
    'mp3 überblenden',
    'audio zusammenfügen mit übergang',
    'crossfade online',
  ],
  steps: [
    'Ziehe die Dateien, die ineinander übergehen sollen, auf die Seite. Sie werden auf deinem Gerät dekodiert, eine Reihe kompletter Titel öffnet sich also so schnell wie eine Reihe kurzer Clips. „Dateien hinzufügen“ holt weitere dazu, ohne deine Reihenfolge zu stören.',
    'Bring sie in Abspielreihenfolge. Ziehe eine Zeile an ihrem Griff oder verschiebe sie mit den Pfeilknöpfen, die auch mit der Tastatur funktionieren.',
    'Stelle die Länge der Überblendung ein. Jede Nahtstelle überlappt um diesen Wert, die fertige Datei ist also kürzer als die Summe der Teile. Die Gesamtlänge zeigt, um wie viel.',
    'Wähle ein Format und klicke auf „Überblendete Datei herunterladen“. Jede Nahtstelle wird mit einer leistungsgleichen Überblendung berechnet, der Pegel bleibt also durch den ganzen Übergang stabil.',
  ],
  faq: [
    {
      q: 'Was heißt „leistungsgleich“, und warum nicht einfach einen Titel leiser und den anderen lauter machen?',
      a: 'Der einfache Weg (amplitudengleich) setzt beide Titel in der Mitte auf 50 Prozent. Bei unabhängigem Material addiert sich aber die Leistung, nicht die Amplitude. 0,5 plus 0,5 ergibt also die halbe Leistung: ein hörbares Loch von 3 dB mitten in jedem Übergang. Eine leistungsgleiche Überblendung nutzt stattdessen Kosinus- und Sinuskurven, und weil cos² plus sin² immer 1 ist, bleibt die Gesamtleistung über den ganzen Übergang konstant. Du hörst, wie eins zum anderen wird, statt eines Lochs dazwischen.',
    },
    {
      q: 'Warum ist die fertige Datei kürzer als die Summe der Teile?',
      a: 'Weil sich die Titel überlappen, statt sich anzustellen. Jede Nahtstelle zieht eine Überblendungslänge von der Gesamtzeit ab. Vier Titel zu je vier Minuten mit acht Sekunden Überblendung ergeben 16 Minuten minus dreimal acht Sekunden, also 15 Minuten und 36 Sekunden. Die Gesamtlänge im Panel rechnet das bereits ein.',
    },
    {
      q: 'Wie lang sollte die Überblendung sein?',
      a: 'Für beatgematchte Tanzmusik vier bis zwölf Sekunden, bei Club-Tempo etwa acht bis sechzehn Takte. Für Atmosphären und Drones drei bis fünf Sekunden, lang genug, dass kein einzelner Moment der Übergang ist. Für Sprache und Podcast-Abschnitte 0,3 bis 1 Sekunde. Länger, und zwei Menschen reden übereinander, was eher nach Fehler als nach Übergang klingt.',
    },
    {
      q: 'Gleicht es Takt oder Tempo für mich an?',
      a: 'Nein. Die Überblendung ist reine Pegelarbeit. Sie analysiert kein Tempo, erkennt keine Taktanfänge und streckt nichts. Haben zwei Titel verschiedene Tempi, hörst du in der Überlappung beide gleichzeitig. Ermittle das Tempo jedes Titels mit BPM ermitteln, gleiche sie mit Tempo ändern ohne Tonhöhe an und komm dann hierher zurück.',
    },
    {
      q: 'Was, wenn die Überblendung länger ist als eine meiner Dateien?',
      a: 'So weit lässt dich der Regler nicht kommen. Sein Maximum ist die halbe Länge deiner kürzesten Datei, sobald alles dekodiert ist. Eine Überlappung, die länger ist als die Datei selbst, ergibt keinen Sinn: Der Titel würde ausblenden, bevor er fertig eingeblendet ist. Brauchst du eine lange Überblendung, ist die kurze Datei das, was du ändern musst.',
    },
    {
      q: 'Wann nehme ich lieber Audio zusammenfügen?',
      a: 'Immer dann, wenn eine Grenze eine Grenze sein soll. Albumtitel, Hörbuchkapitel, einzelne Takes und alles mit Applaus oder Ansagen zwischen den Abschnitten braucht einen harten Übergang, manchmal mit Pause. Eine Überblendung ist für Material, das durchgehend wirken soll: Sets, Mixe, Klangteppiche und Montagen.',
    },
    {
      q: 'Die Überlappung klingt hohl oder phasig statt weich.',
      a: 'Das passiert, wenn beide Dateien dasselbe oder ähnliches Material enthalten, etwa zwei Exporte desselben Mixes oder zwei Takes desselben Instruments. Überlappen sie sich, stören sich die Kopien gegenseitig, manche Frequenzen löschen sich aus, andere verstärken sich. Das ist ein Kammfilter-Effekt und klingt metallisch. Überblendungen funktionieren am besten zwischen wirklich verschiedenem Audio. Stammen beide Seiten aus derselben Quelle, nimm einen harten Schnitt.',
    },
  ],
  ui: {
    suffix: 'ueberblendet',
    action: 'Überblendete Datei herunterladen',
    dropTitle: 'Ziehe die Dateien hierher, die ineinander übergehen sollen',
    dropHint: 'wähle alle auf einmal, die Reihenfolge kannst du danach ändern',
    order: 'Reihenfolge und Überblendung',
    orderHint: 'Ziehe eine Zeile oder nutze die Pfeile.',
    listLabel: 'Dateien zum Überblenden, in Abspielreihenfolge',
    previewNote:
      'Der Player oben spielt nur die erste Datei als Vorschau. Das überblendete Ergebnis entsteht beim Herunterladen.',
    fade: 'Länge der Überblendung',
    fadeNum: 'Länge der Überblendung in Sekunden',
    endToEnd: 'Hintereinander gelegt',
    overlap: '{n} × {fade} s Überlappung, {shorter} kürzer als die Summe',
    dip: '−3 dB Loch, gerade Blende',
    holds: 'Pegel bleibt über die Nahtstelle stabil',
    outgoing: 'ausgehend',
    incoming: 'eingehend',
    track: 'Titel {n}',
    trackGeneric: 'Titel',
    oneFile: 'Eine Datei. Füge weitere hinzu, um sie zu überblenden.',
    totalOne: '{files} Dateien · {length} nach {n} Überblendung',
    totalOther: '{files} Dateien · {length} nach {n} Überblendungen',
    moveUp: '{name} nach oben verschieben',
    moveDown: '{name} nach unten verschieben',
  },
  prose: `<h2>Leistungsgleich, nicht amplitudengleich</h2>
<p>Dieses Werkzeug verbindet Titel so, dass einer in den nächsten übergeht. Sollen sie einfach hart aneinandergehängt werden, mit oder ohne Pause, nimm <a href="/audio-joiner">Audio zusammenfügen</a>. Es gibt zwei Arten, ein Audio in ein anderes überzublenden, und die naheliegende ist falsch. Die amplitudengleiche Überblendung senkt den ausgehenden Titel entlang einer geraden Linie und hebt den eingehenden entlang ihres Spiegelbilds an. In der Mitte liegen beide bei 50 Prozent. Das wirkt ausgewogen, und für die Amplitude ist es das auch. Lautheit folgt aber der Leistung, nicht der Amplitude, und bei zwei unabhängigen Signalen addiert sich die Leistung. Halb plus halb ergibt die halbe Leistung, also ein Loch von 3 dB mitten in jedem Übergang.</p>
<p>Eine leistungsgleiche Überblendung ersetzt die geraden Linien durch eine Viertelperiode Kosinus und eine Viertelperiode Sinus. Der ausgehende Titel wird mit cos(t·π/2) skaliert, der eingehende mit sin(t·π/2), während <em>t</em> von 0 bis 1 läuft. Da cos² plus sin² für jedes t gleich 1 ist, bleibt die summierte Leistung über die ganze Überlappung konstant. Diese Überblendung nutzt jede DAW standardmäßig für unabhängiges Material, und sie wird hier an jeder Nahtstelle angewendet.</p>
<p>Die Ausnahme, die du kennen solltest, ist korreliertes Audio: zwei Kopien derselben Aufnahme oder zwei Takes derselben Stimme. Dort addiert sich die Amplitude statt der Leistung, und die leistungsgleiche Überblendung erzeugt einen <em>Buckel</em> von 3 dB statt eines Lochs, dazu Kammfilter-Effekte durch die fast identischen Signale. Das lässt sich nicht per Einstellung beheben. Es ist ein Zeichen, dass eine Überblendung die falsche Verbindung ist.</p>
<h2>Die Länge ist die einzige kreative Entscheidung</h2>
<p>Alles andere an einer Überblendung ist Rechnung, deshalb steckt das Urteil in der Länge. Die nützliche Frage lautet: Wie lange soll der Hörer unsicher sein, welchen Titel er gerade hört? In einem Tanz-Mix sind acht bis sechzehn Takte Unsicherheit genau der Sinn, diese Mehrdeutigkeit ist das Handwerk. Bei 128 BPM sind sechzehn Takte dreißig Sekunden. Zwischen zwei Klangflächen reichen drei bis fünf Sekunden, damit kein einzelner Moment die Nahtstelle ist.</p>
<p>Sprache ist der Gegenfall. Zwei Stimmen, die sich länger als etwa eine Sekunde überlappen, klingen nicht mehr nach Übergang, sondern nach Schnittfehler. Podcast- und Interview-Übergänge brauchen deshalb 300 Millisekunden bis höchstens eine Sekunde: lang genug gegen das Klicken, kurz genug, dass es niemand bemerkt.</p>
<h2>Was die Überlappung kostet</h2>
<p>Jede Nahtstelle kostet eine Überblendungslänge Laufzeit, weil das Ende eines Titels und der Anfang des nächsten dieselben Sekunden belegen. Bei <em>n</em> Dateien gibt es <em>n</em>−1 Nahtstellen. Das Ergebnis dauert also die Summe der Teile minus die Überblendung mal <em>n</em>−1. Das solltest du prüfen, wenn du eine bestimmte Gesamtlänge brauchst, und deshalb kann eine lange Überblendung über viele kurze Clips überraschend viel Material wegnehmen.</p>
<p>Außerdem ist das Audio in der Überlappung nicht mehr für sich hörbar. Enthalten die letzten acht Sekunden eines Titels etwas, das du klar hören musst, begräbt eine achtsekündige Überblendung es unter dem, was danach kommt. Kürze die Titel vorher mit <a href="/audio-trimmer">Audio schneiden</a>, sodass sich nur Teile überlappen, auf die du verzichten kannst. Intros und Outros sind das meistens, und genau dafür gibt es sie.</p>`,
} satisfies ToolLocale<Ui>;
