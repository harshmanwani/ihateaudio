import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-looper.strings';

export default {
  slug: 'audio-verlaengern',
  name: 'Audio verlängern',
  title: 'Audio verlängern: Lied online in Schleife wiederholen',
  description:
    'Audio verlängern durch Wiederholen: einen Clip oder ein Lied so oft hintereinander setzen, bis die Länge passt. Kostenlos, ohne Upload, ohne Anmeldung.',
  tagline: 'Wiederhole einen Clip so oft, bis die Datei so lang ist, wie du sie brauchst.',
  short: 'Einen Clip mehrfach hintereinander setzen, bis die gewünschte Länge erreicht ist.',
  keywords: [
    'audio verlängern',
    'lied verlängern online',
    'audio loop erstellen online',
    'musik endlosschleife',
    'audio verlaengern',
    'musik verlängern',
    'audio wiederholen',
    'audio looper',
  ],
  steps: [
    'Ziehe den Clip, der wiederholt werden soll, auf die Seite. Schneide ihn vorher zu, wenn Anfang oder Ende unsauber sind. Eine Schleife zeigt jeden Fehler an ihren Rändern, immer wieder.',
    'Stelle ein, wie oft er wiederholt werden soll. Die Gesamtlänge neben der Überschrift ändert sich beim Ziehen, du kannst also auf eine Länge zielen, statt die Anzahl zu raten.',
    'Füge eine Pause hinzu, wenn die Wiederholungen nicht direkt ineinanderlaufen sollen. Pausen kommen zwischen die Wiederholungen, die Datei endet also mit Audio und nicht mit Stille.',
    'Wähle ein Format und klicke auf „Verlängertes Audio herunterladen“. Die Wiederholungen sind Kopien derselben Samples, die Datei wird also länger, ohne schlechter zu werden.',
  ],
  faq: [
    {
      q: 'Wird die Schleife nahtlos?',
      a: 'Nur wenn dein Clip es schon ist. Dieses Werkzeug hängt das Ende einer Wiederholung direkt an den Anfang der nächsten, ohne etwas dazwischen. Die Nahtstelle ist also so sauber wie der Clip. Endet er mitten in einem Ton oder hat vorne ein paar Millisekunden Stille, hörst du das bei jeder Wiederholung. Schneide ihn zuerst genau auf den Schleifenpunkt zu und komm dann zurück.',
    },
    {
      q: 'Wie viele Wiederholungen gehen, bevor es scheitert?',
      a: 'Die Grenze ist der Arbeitsspeicher, und die lässt sich leicht ausrechnen. Dekodiertes Audio braucht etwa 21 MB pro Minute bei 44,1 kHz Stereo, und das ganze Ergebnis muss gleichzeitig im Tab liegen. Dreißig Wiederholungen eines vierminütigen Titels sind zwei Stunden, also etwa 2,5 GB. Mehr, als die meisten Browser-Tabs bekommen. Dreißig Wiederholungen einer zehnsekündigen Schleife sind fünf Minuten und etwa 105 MB, das ist nichts. Kurze Clips sind das, wofür dieses Werkzeug gemacht ist.',
    },
    {
      q: 'Gibt es nach der letzten Wiederholung eine Pause?',
      a: 'Nein. Die Pause ist als Abstand zwischen Wiederholungen definiert. Eine Datei mit fünf Wiederholungen und zwei Sekunden Pause enthält also vier Pausen, nicht fünf. Das Audio endet im selben Moment wie die letzte Wiederholung. Willst du wirklich Stille am Ende, etwa für Warteschleifenmusik, die vor dem Neustart kurz pausieren soll, füge sie mit Audio schneiden hinzu, oder stelle eine Pause ein und nimm in Kauf, dass der Schleifenpunkt jetzt in der Datei liegt.',
    },
    {
      q: 'Warum eine lange Datei bauen, statt im Player auf Wiederholen zu drücken?',
      a: 'Weil es an vielen Stellen keinen Wiederholen-Knopf gibt. Videoschnittprogramme, Präsentationssoftware, Info-Bildschirme, Telefonanlagen, Ausstellungsinstallationen und die meisten eingebetteten Player spielen eine Datei einfach einmal ab. Eine zwanzigminütige Datei aus einem dreißigsekündigen Hintergrund löst das, ohne dass eines dieser Systeme mitspielen muss.',
    },
    {
      q: 'Verliert jede Wiederholung etwas Qualität?',
      a: 'Nein. Jede Wiederholung ist eine Kopie derselben dekodierten Samples, Wiederholung vierzig ist also identisch mit Wiederholung eins. Kodiert wird einmal am Ende, für das ganze Ergebnis, genau wie bei jedem anderen Export. Mit der Anzahl wächst hier nur die Dateigröße, nicht der Verlust.',
    },
    {
      q: 'Kann ich eine Datei machen, die endlos läuft?',
      a: 'Eine Datei hat eine Länge, also nein. Du kannst aber eine Datei machen, die sich nahtlos wiederholen lässt, und den Player die Wiederholung übernehmen lassen: Auf einer Webseite ist das das loop-Attribut eines audio-Elements, in einer Game Engine ein Schalter am Sound-Asset. Eine lange Datei zu bauen ist die Lösung für die Fälle, in denen es so einen Schalter nicht gibt.',
    },
    {
      q: 'Wie groß wird die exportierte Datei?',
      a: 'Fast proportional zur Anzahl der Wiederholungen. Zehn Wiederholungen eines MP3 von 1 MB landen bei etwa 10 MB, plus oder minus das, was der Encoder durch die Wiederholung spart. Pausen kosten in einem verlustbehafteten Format fast nichts und in WAV den vollen Preis, denn dort braucht jede Sekunde Stille genauso viele Bytes wie eine Sekunde Musik.',
    },
  ],
  ui: {
    suffix: 'verlaengert',
    action: 'Verlängertes Audio herunterladen',
    repeats: 'Wiederholungen',
    repeatsHint: 'Gib eine Anzahl ein, um die Gesamtlänge zu sehen.',
    seamReading: 'Schleifenpunkt wird gelesen…',
    times: 'Anzahl der Wiederholungen',
    gap: 'Pause zwischen Wiederholungen',
    gapNum: 'Pause zwischen Wiederholungen in Sekunden',
    copiesGap: '{n} Kopien mit {gap} s dazwischen',
    copiesBackToBack: '{n} Kopien direkt hintereinander',
    clipEnd: 'Ende des Clips',
    nextStart: 'Anfang der nächsten Kopie',
    seamGapTick:
      'Der Clip spielt beim Stoppen noch mit {level} % der Vollaussteuerung, ein harter Übergang in {gap} s Stille wird also ticken. Eine kurze Ausblendung am Ende behebt das.',
    seamGapClean:
      'Zwischen den Wiederholungen liegt Stille, die Nahtstelle kann also nicht klicken. Der Clip endet bereits leise, und genau deshalb funktioniert das.',
    seamStep:
      'Die beiden Ränder liegen {step} % der Vollaussteuerung auseinander. Jede Wiederholung beginnt also mit einer Stufe in der Wellenform, und eine Stufe ist ein Klick. Schneide den Clip so zu, dass beide Enden auf einem Nulldurchgang liegen, oder lass eine Pause.',
    seamQuieter:
      'Der Clip endet etwa {db} dB leiser, als er beginnt, jede Wiederholung startet also mit einem hörbaren Sprung. Die Nahtstelle selbst ist sauber, nur die Pegel passen nicht zusammen.',
    seamLouder:
      'Der Clip endet etwa {db} dB lauter, als er beginnt, jede Wiederholung startet also mit einem hörbaren Sprung. Die Nahtstelle selbst ist sauber, nur die Pegel passen nicht zusammen.',
    seamClean:
      'Die Ränder liegen innerhalb von {db} dB beieinander, und an der Nahtstelle gibt es keine Stufe. Die Schleife läuft also ohne Klick.',
    total: '{n} Wiederholungen · {total} insgesamt',
    heavy:
      '{length} Audio braucht beim Erstellen etwa {memory} Arbeitsspeicher. Das reicht, um auf einem Smartphone zu scheitern und auf einem Laptop langsam zu sein. Versuch es mit weniger Wiederholungen.',
  },
  prose: `<h2>Was eine Schleife nahtlos macht</h2>
<p>Dieses Werkzeug verlängert Audio, indem es einen Clip mehrfach hintereinandersetzt. Eine Schleife ist nahtlos, wenn Ende und Anfang des Clips austauschbar sind: gleicher Pegel, gleiche Phase, gleiche Stelle im Takt. Die Wiederholung erzeugt diese Eigenschaft nicht, sie zeigt nur, ob du sie schon hattest. Das Werkzeug fügt die Kopien perfekt aneinander. Jede Unebenheit, die du am Schleifenpunkt hörst, war also schon im Clip, bevor er hier ankam. Sollen verschiedene Dateien aneinander, nimm <a href="/audio-joiner">Audio zusammenfügen</a> oder, mit weichem Übergang, <a href="/crossfade-joiner">Audio überblenden</a>.</p>
<p>Bei Musik ist die richtige Grenze fast immer ein Taktstrich, und Taktlängen sind Rechnung, keine Gefühlssache. Ein 4/4-Takt dauert 60 ÷ BPM × 4 Sekunden: genau 2 Sekunden bei 120 BPM, 1,875 bei 128, etwa 1,379 bei 174. Schneide den Clip auf eine ganze Zahl von Takten dieser Länge, und die Schleife sitzt. Kennst du das Tempo nicht, hilft <a href="/bpm-detector">BPM ermitteln</a>, und die Zeitfelder von <a href="/audio-trimmer">Audio schneiden</a> nehmen Hundertstelsekunden an. Das ist feiner als jeder Fehler, den du hören würdest.</p>
<p>Für alles andere, also Raumklang, Regen, Maschinen oder eine Synthesizer-Fläche, gilt: Schneide dort, wo die Wellenform durch null geht und der Inhalt unauffällig ist. Ein Schleifenpunkt mitten in einem Vogelruf verrät sich bei jedem Durchlauf. Derselbe Punkt zwei Sekunden später, in gleichmäßigem Hintergrund, fällt nicht auf.</p>
<h2>Wo die Pausen hinkommen</h2>
<p>Die Pause wird zwischen Wiederholungen gemessen, und nach der letzten gibt es absichtlich keine. Fünf Wiederholungen mit zwei Sekunden Pause ergeben also vier Pausen, und die Datei endet in dem Moment, in dem die fünfte Wiederholung endet. Das willst du fast immer: Eine Datei, die mit Stille endet, wirkt in jedem Schnittprogramm länger, als sie ist, und die Pause am Ende wird zu einem unschönen Loch, sobald die Datei auf einer Zeitleiste liegt.</p>
<p>Pausen sind digitale Stille und keine Blende. Sie helfen also nur, wenn der Clip schon sauber endet. Der klassische Fall ist eine Übungsschleife mit zwei Sekunden zwischen den Durchgängen: lang genug, um die Hände neu anzusetzen, kurz genug, um das Tempo im Kopf zu behalten. Für einen durchgehenden Hintergrund lässt du die Pause auf null.</p>
<h2>Wissen, wann Schluss ist</h2>
<p>Das ganze Ergebnis wird im Speicher zusammengesetzt, bevor etwas kodiert wird. Die Länge hat deshalb eine feste Obergrenze, die von deinem Gerät abhängt und nicht vom Werkzeug. Bei etwa 21 MB pro Minute bei 44,1 kHz Stereo braucht eine halbe Stunde Ergebnis rund 630 MB Arbeitsspeicher, und Browser verweigern ab etwa dieser Größe auf den meisten Rechnern weiteren Speicher, auf Smartphones viel früher.</p>
<p>Zwei Dinge verschaffen dir Luft. Eine Mono-Quelle halbiert den Bedarf sofort, und das kostet nichts, wenn der Clip eine Stimme oder ein Mono-Soundeffekt ist. Und eine kurze Schleife, die oft wiederholt wird, kostet genauso viel wie eine lange, die seltener wiederholt wird. Es zählt die Gesamtlänge, nicht die Anzahl. Brauchst du stundenlange Atmosphäre, erstelle hier zwanzig Minuten und lass das Abspielgerät diese wiederholen.</p>`,
} satisfies ToolLocale<Ui>;
