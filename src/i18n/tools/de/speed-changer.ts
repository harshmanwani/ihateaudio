import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/speed-changer.strings';

export default {
  slug: 'audio-geschwindigkeit-aendern',
  name: 'Audio-Geschwindigkeit ändern',
  title: 'Audio-Geschwindigkeit ändern: schneller oder langsamer',
  description:
    'Mach Audio schneller oder langsamer, mit oder ohne Änderung der Tonhöhe. MP3, WAV und M4A direkt im Browser, kostenlos und ohne Hochladen.',
  tagline: 'Spiel eine Aufnahme schneller oder langsamer ab, mit oder ohne neue Tonhöhe.',
  short: 'Audio beschleunigen oder verlangsamen, Tonhöhe halten oder mitgehen lassen.',
  keywords: [
    'audio geschwindigkeit ändern',
    'audio schneller machen',
    'audio beschleunigen',
    'mp3 geschwindigkeit ändern',
    'audio langsamer machen',
    'audio geschwindigkeit aendern',
    'audiogeschwindigkeit ändern',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite oder klick, um sie auszuwählen. Dein Browser dekodiert die Datei, und sie verlässt nie dein Gerät.',
    'Stell die Geschwindigkeit mit dem Regler ein oder tipp auf eine Voreinstellung. Die neue Laufzeit ändert sich mit, so kannst du auf eine Ziellänge hinarbeiten.',
    'Entscheide, was mit der Tonhöhe passiert. Lässt du „Originale Tonhöhe behalten“ aus, wandert die ganze Aufnahme nach oben oder unten wie eine Schallplatte mit falscher Drehzahl. Schaltest du es ein, bleibt die Tonhöhe, wo sie ist.',
    'Spiel das Ergebnis unter den Reglern ab. Einfache Geschwindigkeitsänderungen hörst du sofort. Der Modus mit gehaltener Tonhöhe wird erst beim Herunterladen berechnet, weil er viel aufwendiger ist.',
    'Wähl ein Format und klick auf Herunterladen. Der Dateiname enthält die gewählte Geschwindigkeit, aus 1,5x wird also song-1-5x.mp3.',
  ],
  faq: [
    {
      q: 'Was ändert „Originale Tonhöhe behalten“ eigentlich?',
      a: 'Ist es aus, rechnet das Werkzeug die Abtastrate um: Es liest dieselben Samples mit einer anderen Rate, und jede Frequenz in der Datei verschiebt sich um denselben Faktor. Ist es an, wird stattdessen gestreckt. Das Audio wird in überlappende Fenster von 46 ms zerlegt und mit neuem Abstand wieder zusammengesetzt, die Zahl der Schwingungen pro Sekunde bleibt also gleich. Gleiche Geschwindigkeit, zwei völlig verschiedene Klänge.',
    },
    {
      q: 'Warum klingt eine Stimme beschleunigt wie ein Streifenhörnchen?',
      a: 'Weil eine einfache Geschwindigkeitsänderung jede Frequenz mit dem Faktor multipliziert. Bei 1,5x wird eine Stimme mit 200 Hz zu 300 Hz, ein Sprung von etwa sieben Halbtönen, und die Formanten, also die Resonanzen, die eine Stimme nach einem menschengroßen Hals klingen lassen, wandern mit. Dein Ohr deutet das als kleineren Kopf. Mit gehaltener Tonhöhe bleiben die Formanten, wo sie sind.',
    },
    {
      q: 'Wie weit kann ich gehen, bevor es schlecht klingt?',
      a: 'Einfache Geschwindigkeitsänderungen bleiben bei jedem Faktor sauber, sie klingen nur höher oder tiefer. Das Strecken mit gehaltener Tonhöhe ist empfindlicher. Sprache verträgt etwa 0,6x bis 1,8x ohne Probleme. Dichte Musik mit starken Transienten beginnt ab etwa 1,4x oder unter etwa 0,75x leicht zu flattern, weil das Verfahren bei diesen Faktoren mehr Material wiederverwenden oder verwerfen muss.',
    },
    {
      q: 'Ändert sich die Dateigröße mit der Geschwindigkeit?',
      a: 'Sie ändert sich mit der neuen Länge, nicht mit der Geschwindigkeitszahl. Bei 2x ist die Datei bei gleicher Bitrate etwa halb so lang und halb so groß, bei 0,5x doppelt so groß. Die Schätzung in der Exportleiste geht von der Originallänge aus, nimm sie also nur als groben Wert, bis die Datei fertig ist.',
    },
    {
      q: 'Kann ich einen Clip auf eine genaue Dauer bringen?',
      a: 'Ja, rechnerisch. Teile die aktuelle Länge durch die gewünschte Länge und nimm das Ergebnis als Geschwindigkeit. Eine Aufnahme von 3:20, die in 3:00 passen muss, braucht 200 / 180, also etwa 1,11x. Tipp den Wert ins Zahlenfeld, statt den Regler zu ziehen, und prüf die neue Länge unter dem Regler.',
    },
    {
      q: 'Warum dauert der Modus mit gehaltener Tonhöhe länger?',
      a: 'Das Umrechnen der Abtastrate ist ein einziger Durchgang Interpolation über die Samples. Beim Strecken läuft für jedes Ausgabefenster eine Ähnlichkeitssuche, die Tausende möglicher Versätze vergleicht, um den zu finden, der die Wellenform am glattesten fortsetzt. Das verhindert einen metallischen Klang und kostet etwa ein bis zwei Sekunden pro Minute Stereo-Audio.',
    },
    {
      q: 'Kann ich das mit einer Videodatei machen?',
      a: 'Nicht direkt, diese Seite verarbeitet nur Audio. Hol den Ton zuerst mit Audio aus Video extrahieren heraus, ändere hier die Geschwindigkeit und füg ihn in deinem Schnittprogramm wieder zusammen. Denk daran, dass eine beschleunigte Tonspur nicht mehr zum Bild passt, wenn das Video nicht um denselben Faktor angepasst wird.',
    },
  ],
  ui: {
    suffix: 'geschwindigkeit',
    speed: 'Geschwindigkeit',
    speedHint: '1x ist das Original. Unter 1 ist langsamer, über 1 ist schneller.',
    playbackSpeed: 'Wiedergabegeschwindigkeit',
    playbackSpeedNum: 'Faktor der Wiedergabegeschwindigkeit',
    presets: 'Voreinstellungen',
    presetHalf: 'Halbe Geschwindigkeit',
    presetThreeQuarter: 'Dreiviertel Geschwindigkeit',
    presetOriginal: 'Originale Geschwindigkeit',
    presetOneQuarter: 'Eineinviertelfache Geschwindigkeit',
    presetOneHalf: 'Eineinhalbfache Geschwindigkeit',
    presetDouble: 'Doppelte Geschwindigkeit',
    pitch: 'Tonhöhe',
    keepPitch: 'Originale Tonhöhe behalten',
    pitchOff: 'Aus: Die Tonhöhe steigt und fällt mit der Geschwindigkeit, wie bei einer Schallplatte.',
    pitchOn: 'An: Die Tonhöhe bleibt gleich. Wird beim Herunterladen berechnet, ohne Vorschau.',
    newLength: 'Neue Länge',
    lengthEmpty: 'Lade eine Datei, um die neue Laufzeit zu sehen.',
    lengthUnchanged: 'Unverändert, {time}.',
    lengthWas: 'Vorher {time}.',
    intervals: [
      'Prime',
      'kleine Sekunde',
      'große Sekunde',
      'kleine Terz',
      'große Terz',
      'reine Quarte',
      'Tritonus',
      'reine Quinte',
      'kleine Sexte',
      'große Sexte',
      'kleine Septime',
      'große Septime',
      'Oktave',
    ],
    noChange: 'keine Änderung',
    intervalUp: '{interval} höher',
    intervalDown: '{interval} tiefer',
    octavesUp: '{n} Oktaven höher',
    octavesDown: '{n} Oktaven tiefer',
    semitones: '{n} Halbtöne',
    mapNow: 'Jetzt',
    mapAfter: 'Danach',
    mapSame: 'gleich',
    mapOctave: '{n} Okt.',
    mapHeld: 'gehalten',
    mapWouldHaveBeen: 'wäre {pitch} gewesen',
  },
  prose: `<h2>Zwei verschiedene Arten, die Geschwindigkeit zu ändern</h2>
<p>Ein Regler für die Geschwindigkeit sieht aus wie eine einzige Einstellung. Darunter stecken aber zwei Verfahren, die nichts miteinander zu tun haben und völlig verschieden klingen. Wenn du nur das Tempo eines Songs ändern willst und die Tonart gleich bleiben soll, ist <a href="/tempo-changer">Tempo ändern ohne Tonhöhe</a> das passende Werkzeug. Diese Seite hier deckt beide Wege ab.</p>
<p>Der erste Weg ist das <strong>Umrechnen der Abtastrate</strong>. Die Samples werden mit einer anderen Rate ausgelesen, als sie aufgenommen wurden, genau wie eine Schallplatte, die für 33 Umdrehungen geschnitten wurde und mit 45 läuft. Alles in der Datei verschiebt sich gemeinsam: Bei 2x verdoppelt sich jede Frequenz, das ist genau eine Oktave höher. Bei 1,5x steigt die Tonhöhe um etwa sieben Halbtöne, eine reine Quinte. Nichts wird erfunden oder weggeworfen, das Ergebnis ist bei jedem Faktor mathematisch sauber. Es klingt nur wie eine andere Aufnahme.</p>
<p>Der zweite Weg ist das <strong>Strecken</strong> (Time-Stretching). Das Audio wird in überlappende Fenster von etwa 46 Millisekunden zerlegt und mit neuem Abstand wieder ausgelegt: enger zum Beschleunigen, weiter zum Verlangsamen. Weil jedes Fenster die ursprüngliche Wellenform mit ihrer ursprünglichen Frequenz enthält, bewegt sich die Tonhöhe nie. Schwierig ist das Zusammenfügen der Fenster. Setzt du sie mit falscher Phase aneinander, kratzt es an jeder Naht. Die Lösung ist, um jede Zielposition herum die Stelle zu suchen, an der die Wellenform das bereits Geschriebene am besten fortsetzt. Deshalb braucht dieser Modus echte Rechenarbeit und nicht nur einen Durchgang.</p>
<h2>Welchen Modus du brauchst</h2>
<p>Lass die gehaltene Tonhöhe <em>aus</em>, wenn die Tonhöhenänderung gewollt ist: beschleunigte Meme-Clips, verlangsamte Edits, tiefe oder piepsige Stimmeffekte, Sounddesign, bei dem ein Schlag tiefer sitzen soll. Auch bei allem Kurzen und Perkussiven ist es die ehrliche Wahl, denn es gibt keinerlei Streck-Artefakte.</p>
<p>Schalte sie <em>ein</em> für alles, was du wegen des Inhalts anhörst: Vorlesungen, Podcasts, Hörbücher, Interviews, die du transkribierst, oder ein Playback, zu dem du spielst. Sprache mit 1,4x und gehaltener Tonhöhe ist für die meisten nach einer Minute Gewöhnung angenehm. Dieselben 1,4x ohne gehaltene Tonhöhe sind verständlich, aber anstrengend, weil dein Gehirn ständig eine Stimme korrigiert, die in die falsche Lage gerutscht ist.</p>
<h2>Den richtigen Wert wählen</h2>
<p>Bei Sprache sind 1,25x fast kostenlos, die meisten merken es nach einem Satz nicht mehr. 1,5x verlangt Aufmerksamkeit, funktioniert aber bei vertrautem Material. Über 2x sinkt die Verständlichkeit schnell, weil Konsonanten kürzer werden, als das Ohr braucht, um sie zu unterscheiden. In die andere Richtung sind 0,75x der übliche Wert, um eine undeutliche Aufnahme abzutippen, und 0,5x sind ungefähr das Langsamste, bei dem Sprache noch natürlich klingt.</p>
<p>Bei Musik gilt: Die halbe Geschwindigkeit senkt die Tonhöhe um eine ganze Oktave, die doppelte hebt sie um eine. Willst du eine kleinere Verschiebung, ohne das Timing anzufassen, ist <a href="/pitch-shifter">Tonhöhe ändern</a> das richtige Werkzeug. Soll sich das Timing ändern und die Tonart bleiben, nimm <a href="/tempo-changer">Tempo ändern ohne Tonhöhe</a>. Dort arbeitet dasselbe Streckverfahren, nur in Prozent ausgedrückt.</p>`,
} satisfies ToolLocale<Ui>;
