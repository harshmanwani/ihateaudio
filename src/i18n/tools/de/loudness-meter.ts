import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/loudness-meter.strings';

export default {
  slug: 'lufs-messen',
  name: 'LUFS messen',
  title: 'LUFS messen: Lautheit und True Peak online prüfen',
  description:
    'LUFS messen nach BS.1770: integrierte Lautheit, Lautheitsbereich und True Peak, verglichen mit Spotify, YouTube und Apple. Kostenlos, ohne Upload.',
  tagline: 'Miss die Lautheit deiner Datei in LUFS und vergleiche sie mit den Zielen der Streamingdienste.',
  short: 'Miss LUFS, Lautheitsbereich und True Peak und vergleiche mit Spotify und YouTube.',
  keywords: [
    'lufs messen',
    'lufs meter online',
    'lautheit messen',
    'lautstärke messen lufs',
    'true peak messen',
    'lufs spotify',
    'lautheit pruefen',
  ],
  steps: [
    'Zieh die Datei auf die Seite. Die Messung startet von selbst, sobald das Audio dekodiert ist, und dauert für einen ganzen Song ein bis zwei Sekunden.',
    'Lies zuerst die integrierte Lautheit ab. Diesen einen LUFS-Wert vergleicht jeder Streamingdienst mit seinem eigenen Ziel, und er entscheidet, ob deine Datei leiser gedreht wird.',
    'Prüf den True Peak. Liegt er über -1 dBTP, kann die Datei beim Kodieren in MP3 oder AAC übersteuern, auch wenn sie in deinem Editor nie übersteuert hat.',
    'Vergleiche die Tabelle mit der Plattform, auf der du veröffentlichst. Bring die Datei dann mit dem Werkzeug zum Normalisieren auf dieses Ziel, ohne dass der Peak die Obergrenze überschreitet.',
  ],
  faq: [
    {
      q: 'Was ist LUFS, und warum nicht einfach dB?',
      a: 'LUFS ist Lautheit, gewichtet nach dem menschlichen Gehör und über das ganze Programm gemittelt. Stille wird dabei nicht mitgezählt, damit Pausen den Wert nicht nach unten ziehen. Ein einfacher dB-Peakwert sagt dir nur, wie hoch der höchste Abtastwert ist, und das hängt kaum damit zusammen, wie laut etwas klingt. Zwei Dateien können denselben Peak von 0 dBFS haben und sich um 12 LUFS unterscheiden.',
    },
    {
      q: 'Warum zeigt meine DAW einen etwas anderen Wert?',
      a: 'Fast immer liegt es am Gating oder an einem anderen Messfenster. Dieses Messgerät setzt ITU-R BS.1770-4 mit beiden Gates um: das absolute Gate bei -70 LUFS und das relative Gate 10 LU unter dem ungegateten Mittelwert. So rechnen auch Spotify, YouTube und die Podcast-Hoster. Ein Messgerät ohne relatives Gate zeigt bei Material mit leisen Passagen weniger an. Abweichungen unter etwa 0,3 LU sind normal und ohne Folgen.',
    },
    {
      q: 'Der True Peak ist höher als der Sample-Peak. Ist das ein Fehler?',
      a: 'Nein, genau dafür gibt es den True Peak. Digitales Audio speichert einzelne Abtastwerte, aber bei der Wiedergabe entsteht daraus eine durchgehende Kurve, und die kann über jeden Abtastwert hinausragen. Dieses Messgerät rechnet mit vierfacher Überabtastung, um den rekonstruierten Peak zu schätzen. Eine Datei mit 0,0 dBFS Sample-Peak und +0,8 dBTP True Peak übersteuert auf mancher Hardware.',
    },
    {
      q: 'Was ist der Lautheitsbereich, und wie groß sollte er sein?',
      a: 'Der Lautheitsbereich in LU ist der Abstand zwischen den leisen und lauten Teilen des Programms, gemessen als 10. bis 95. Perzentil von Blöcken mit drei Sekunden Länge. Einen richtigen Wert gibt es nicht, nur falsche für einen Zweck: Ein moderner Pop-Master liegt bei etwa 3 bis 6 LU, ein Podcast bei 5 bis 8, Orchesteraufnahmen über 15. Ein Podcast mit 18 LU ist im Auto nicht anzuhören.',
    },
    {
      q: 'Ist lauter besser?',
      a: 'Nicht mehr, seit die Normalisierung Standard ist. Masterst du vier Dezibel über dem Ziel, dreht die Plattform die Datei bei der Wiedergabe um vier Dezibel herunter. Du hast dann nur die Dynamik zusammengedrückt, ohne dass es lauter wirkt. Vermeiden solltest du nur, weit unter dem Ziel von YouTube zu landen: YouTube dreht laute Dateien leiser, hebt leise aber nie an.',
    },
    {
      q: 'Misst es die ganze Datei oder nur einen Teil?',
      a: 'Die ganze Datei, das ist mit integrierter Lautheit gemeint. Blöcke unter den Gates fließen nicht in den Mittelwert ein, also verfälschen weder lange Stille am Anfang noch ein Ausblenden am Ende das Ergebnis. Auch der Lautheitsbereich und beide Peakwerte gelten für die ganze Datei.',
    },
    {
      q: 'Meine Datei gilt als still oder zeigt keinen Wert.',
      a: 'Das passiert, wenn jeder Block von 400 ms unter dem absoluten Gate von -70 LUFS liegt. Die Datei ist dann wirklich still oder so leise, dass sie sich nicht von Stille unterscheidet. Sieh dir die Wellenform über der Anzeige an. Ist sie flach, ist die Aufnahme misslungen und nicht die Messung.',
    },
  ],
  ui: {
    suffix: 'gemessen',
    integratedLabel: 'Integrierte Lautheit',
    integratedNote: 'Gegateter Mittelwert über die ganze Datei',
    rangeLabel: 'Lautheitsbereich',
    rangeNote: 'Abstand zwischen leisen und lauten Passagen',
    truePeakLabel: 'True Peak',
    truePeakNote: 'Rekonstruierter Peak, vierfach überabgetastet',
    samplePeakLabel: 'Sample-Peak',
    samplePeakNote: 'Höchster einzelner Abtastwert der Datei',
    ebuName: 'EBU R128 Rundfunk',
    overTime: 'Lautheit über die Zeit',
    momentary: 'Momentan',
    integrated: 'Integriert',
    peakTitle: 'True Peak liegt über -1 dBTP',
    platform: 'Plattform',
    target: 'Ziel',
    difference: 'Differenz',
    whatHappens: 'Was mit deiner Datei passiert',
    waiting: 'Warte auf eine Messung',
    linksBefore:
      'Um die Datei auf eines dieser Ziele zu bringen und den True Peak unter der Obergrenze zu halten, nutze das Werkzeug',
    normalizerLink: 'Audio normalisieren',
    linksMiddle:
      '. Es wendet dieselbe Messung nach BS.1770 umgekehrt an. Die vollständige Übersicht, mit Peak-Obergrenzen und dem, was jeder Dienst mit Dateien macht, die das Ziel verfehlen, gibt es auf der Seite',
    targetsLink: 'Lautheitsziele',
    linksAfter: 'zum Nachlesen.',
    verdictNone: 'In dieser Datei ist nichts messbar.',
    verdictOn: 'Im Ziel. Nichts zu ändern.',
    verdictLoud: '{lu} LU zu laut. Die Normalisierung bei der Wiedergabe dreht die Datei um diesen Wert leiser.',
    verdictQuiet: '{lu} LU leiser als das Ziel. Manche Dienste heben das an, manche nicht.',
    markSpotify: 'Spotify, YouTube',
    markApple: 'Apple, Podcasts',
    markEbu: 'EBU R128',
    measuringLoudness: 'Lautheit wird gemessen',
    peakBody:
      'Die rekonstruierte Wellenform erreicht {peak} dBTP und liegt damit über der Obergrenze von -1 dBTP, die jede Streamingplattform verlangt. Als WAV kann das gut gehen und nach dem Kodieren in MP3 oder AAC trotzdem übersteuern. Normalisieren mit einer Peak-Obergrenze behebt das.',
    captionFlat:
      'Der Pegel bewegt sich kaum ({lu} LU Bereich), also beschreibt der integrierte Wert die ganze Datei. Das ist typisch für einen gemasterten oder stark komprimierten Song.',
    captionWide:
      'Der Pegel schwankt stark ({lu} LU Bereich). Der integrierte Wert ist ein Mittel aus sehr unterschiedlichen Passagen, also liegen laute und leise Teile auch nach dem Normalisieren weit auseinander.',
    captionMid:
      'Ein Bereich von {lu} LU: etwas Bewegung zwischen den Passagen, normal für Musik, die nicht platt gedrückt wurde.',
  },
  prose: `<h2>Was die integrierte Lautheit wirklich misst</h2>
<p>Peakmeter beantworten eine Frage, die niemand stellt. Dass der höchste Abtastwert einer Datei -0,1 dBFS erreicht hat, sagt fast nichts darüber, wie laut sie klingt. Lautheit hängt von der Energie über die Zeit ab und davon, welche Frequenzen diese Energie tragen. Ein basslastiger und ein heller Song können denselben Peak haben und für das Ohr vier Dezibel auseinanderliegen. Wer LUFS messen will, braucht deshalb ein anderes Verfahren.</p>
<p>ITU-R BS.1770 löst das in drei Stufen. Zuerst kommt die K-Gewichtung: ein Kuhschwanzfilter für die Höhen, der die Wirkung eines menschlichen Kopfes im Schallfeld nachbildet, gefolgt von einem Hochpass, der tiefes Rumpeln entfernt, das nichts zur gefühlten Lautheit beiträgt. Dann wird die mittlere Energie in Blöcken von 400 Millisekunden gemessen, die sich zu 75 Prozent überlappen. Zuletzt kommt das Gating: Blöcke unter -70 LUFS fallen als Stille weg, und Blöcke, die mehr als 10 LU unter dem Mittel des Rests liegen, ebenfalls.</p>
<p>Dieses zweite Gate übersehen viele, die ein eigenes Messgerät schreiben. Ohne es wirkt ein Song mit langen, leisen Strophen viel leiser, als er klingt, und wer auf den ungegateten Wert normalisiert, macht die lauten Teile unangenehm laut. Der gegatete Wert ist das, was Spotify, YouTube, Apple und jeder Podcast-Hoster berechnen, und deshalb zeigt ihn diese Seite an.</p>
<h2>Zwei Peaks und die Lücke dazwischen</h2>
<p>Der Sample-Peak ist der größte Betrag, der in der Datei gespeichert ist. Der True Peak ist eine Schätzung des größten Werts, den das Signal erreicht, nachdem ein Wandler die durchgehende Wellenform durch diese Abtastwerte rekonstruiert hat. Diese Kurve kann über jeden Abtastwert hinausschießen. Die vierfache Überabtastung, die hier verwendet wird, erfasst den größten Teil des Unterschieds.</p>
<p>Die Lücke ist wichtig, weil von dort unerklärliche Verzerrung kommt. Ein Master, der im Editor genau 0,0 dBFS zeigt, kann +0,9 dBTP messen, im Wandler eines Handys übersteuern und noch stärker übersteuern, sobald ein MP3- oder AAC-Encoder die Wellenform verändert hat. Verlustbehaftete Kodierung erhält keine Peaks, sie erhält den Klang, und die dekodierte Ausgabe liegt oft ein halbes Dezibel oder mehr über dem Eingang. Jedes Plattformziel nennt deshalb eine Obergrenze unter null, meist -1 dBTP. Diese Grenze ist eine Absicherung und keine Pedanterie.</p>
<h2>So liest du die Vergleichstabelle</h2>
<p>Die Spalte Differenz ist deine gemessene Lautheit minus das Ziel der Plattform. Eine positive Zahl heißt, die Datei ist lauter, als die Plattform will, und die Normalisierung bei der Wiedergabe dreht sie um genau diesen Wert herunter. Dabei geht nichts kaputt. Hast du aber stark komprimiert, um diesen Pegel zu erreichen, hast du Dynamik aufgegeben und nichts dafür bekommen.</p>
<p>Eine negative Zahl heißt, die Datei ist leiser als das Ziel. Was dann passiert, hängt vom Dienst ab. Spotify hebt leise Titel an, aber nur für Hörer mit der Einstellung „Laut“. YouTube hebt nie etwas an, dort kostet dich ein zu leiser Master echte Lautheit gegenüber allem anderen auf der Plattform. Liegst du etwa ein halbes Dezibel um das Ziel herum, gibt es nichts zu korrigieren und keinen hörbaren Unterschied zu gewinnen. Die genauen Werte für jede Plattform stehen auf der Seite <a href="/loudness-targets">Lautheitsziele</a>, und mit <a href="/audio-normalizer">Audio normalisieren</a> bringst du die Datei auf das passende Ziel.</p>`,
} satisfies ToolLocale<Ui>;
