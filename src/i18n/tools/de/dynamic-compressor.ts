import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/dynamic-compressor.strings';

export default {
  slug: 'audio-kompressor',
  name: 'Audio-Kompressor (Dynamik)',
  title: 'Audio-Kompressor online: Stimme gleichmäßig laut machen',
  description:
    'Dynamik-Kompressor im Browser: Threshold, Ratio, Attack und Release einstellen und laute und leise Stellen angleichen. Kostenlos und ohne Hochladen.',
  tagline: 'Gleiche laute und leise Stellen einer Aufnahme an, mit sichtbarer Kennlinie.',
  short: 'Dynamik angleichen mit Threshold, Ratio, Attack, Release und Make-up-Gain.',
  keywords: [
    'audio kompressor',
    'dynamik kompressor',
    'kompressor audio einstellen',
    'stimme gleichmäßig laut machen',
    'audio kompressor online',
    'dynamikkompressor',
    'stimme gleichmaessig laut',
  ],
  steps: [
    'Zieh die Aufnahme auf die Seite. Die Wiedergabe spielt das komprimierte Ergebnis, jede Änderung hörst du also sofort im Vergleich zur Ausgangsdatei.',
    'Fang mit einer Voreinstellung an. Stimme / Podcast passt zu allem Gesprochenen, Sanft ist bei Musik der schonendste Startpunkt.',
    'Verschieb den Threshold, bis die lauten Stellen erfasst und die leisen in Ruhe gelassen werden. Mit der Ratio legst du dann fest, wie fest sie gehalten werden.',
    'Form den Charakter mit Attack und Release: Ein langsamerer Attack erhält den Biss von Konsonanten und Transienten, ein längeres Release verhindert, dass der Pegel zwischen den Wörtern pumpt.',
    'Erhöh das Make-up-Gain, um die ganze Datei wieder auf einen brauchbaren Pegel zu bringen, wähl dann ein Format und lade sie herunter.',
  ],
  faq: [
    {
      q: 'Was stellt der Threshold genau ein?',
      a: 'Den Pegel, ab dem der Kompressor arbeitet. Alles darunter geht völlig unverändert durch, alles darüber wird entsprechend der Ratio abgesenkt. Ein niedrigerer Threshold bedeutet, dass mehr von der Aufnahme bearbeitet wird. Darum klingt leises Material mit sehr niedrigem Threshold plattgedrückt statt kontrolliert.',
    },
    {
      q: 'Welche Ratio soll ich nehmen?',
      a: 'Für Sprache gleichen 3:1 bis 5:1 den Vortrag aus, ohne aufzufallen. Etwa 2:1 ist kaum hörbar und eignet sich als sanfter Kitt für Musik. Über etwa 10:1 arbeitet der Kompressor als Limiter. Dann kommt kaum noch etwas über den Threshold hinaus, was für die Kontrolle von Spitzen richtig ist und für den Klang falsch.',
    },
    {
      q: 'Warum klingt ein schneller Attack dumpf?',
      a: 'Weil die ersten Millisekunden eines Klangs den größten Teil seines Charakters tragen. Greift der Kompressor nach 1 ms zu, entfernt er den Transienten jedes Konsonanten, jedes Trommelschlags und jedes Plektrumanschlags, und das Ergebnis klingt weich und fern. Mit einem Attack von 15 bis 30 ms kommt der Transient durch, und nur der Körper dahinter wird komprimiert. So bleibt der Punch erhalten.',
    },
    {
      q: 'Meine Stimme klingt, als würde sie zwischen den Wörtern atmen. Was ist das?',
      a: 'Das ist Pumpen, und es kommt von einem zu kurzen Release. Der Kompressor erholt sich in jeder Pause vollständig, und das Raumgeräusch unter der Stimme schwillt mit jeder Silbe hörbar an und ab. Stell das Release auf etwa 200 bis 300 ms, dann ist die Bewegung zu langsam, um als Effekt aufzufallen.',
    },
    {
      q: 'Ist das dasselbe wie Normalisieren?',
      a: 'Nein, die beiden lösen gegensätzliche Probleme. Normalisieren wendet eine feste Verstärkung auf die ganze Datei an und lässt die Dynamik genau, wie sie war. Kompression ändert die Verstärkung laufend, je nachdem, was das Signal tut, und verringert so den Abstand zwischen lauten und leisen Stellen. Komprimiere zuerst, wenn du es brauchst, und normalisiere danach.',
    },
    {
      q: 'Was macht das Knee?',
      a: 'Es bestimmt, wie abrupt die Ratio um den Threshold herum einsetzt. Ein hartes Knee von 0 dB heißt: Ein Dezibel unter dem Threshold ist der Kompressor ganz aus, ein Dezibel darüber voll aktiv. Das hört man bei Material, das um diese Linie schwankt. Ein weiches Knee ab 10 dB lässt die Ratio allmählich einsetzen und passt zu Stimmen und akustischen Quellen.',
    },
    {
      q: 'Soll ich vor oder nach dem Entfernen von Stille komprimieren?',
      a: 'Entferne zuerst die Stille. Ein Werkzeug zum Entfernen von Stille arbeitet mit einer Pegelschwelle, und Kompression hebt die leisen Teile an, auch das Raumgeräusch. Dadurch kann das Hintergrundrauschen über diese Schwelle steigen, und die Pausen werden gar nicht mehr erkannt. Erst schneiden, dann komprimieren, zuletzt den Endpegel einstellen.',
    },
  ],
  ui: {
    suffix: 'komprimiert',
    title: 'Kompressor',
    titleHint: 'Die Kennlinie zeigt, was deine Einstellungen tatsächlich mit einem Pegel machen.',
    factMaterial: 'Dein Material',
    factReduction: 'Pegelreduktion',
    factOut: 'Ausgang, nach Make-up',
    factPeak: 'Spitze im Export',
    preset: 'Voreinstellung',
    presetVoice: 'Stimme / Podcast',
    presetMusic: 'Musik',
    presetGentle: 'Sanft',
    presetHeavy: 'Stark',
    presetCustom: 'Eigene',
    threshold: 'Threshold',
    thresholdAria: 'Threshold in Dezibel',
    thresholdHint:
      'Ab hier arbeitet der Kompressor. Was lauter ist, wird abgesenkt, was leiser ist, geht unverändert durch.',
    ratio: 'Ratio',
    ratioAria: 'Kompressionsverhältnis',
    ratioHint:
      'Wie fest der Pegel gehalten wird. Bei 4:1 werden aus vier Dezibel über dem Threshold eines. Ab 10:1 hast du einen Limiter.',
    attack: 'Attack',
    attackAria: 'Attack-Zeit in Millisekunden',
    attackHint:
      'Wie lange er wartet, bevor er zugreift. Schnell nimmt Konsonanten und Trommelschlägen den Biss, 15–30 ms lassen den Punch stehen.',
    release: 'Release',
    releaseAria: 'Release-Zeit in Millisekunden',
    releaseHint:
      'Wie lange er braucht, um wieder loszulassen. Zu kurz, und das Grundrauschen atmet zwischen den Wörtern. Zu lang, und ein lauter Moment drückt alles danach herunter.',
    knee: 'Knee',
    kneeAria: 'Knee-Breite in Dezibel',
    kneeHint:
      'Wie allmählich die Ratio um den Threshold einsetzt. 0 dB schaltet abrupt, ab 10 dB setzt sie weich ein und passt zu Stimmen.',
    makeup: 'Make-up-Gain',
    makeupAria: 'Make-up-Gain in Dezibel',
    makeupHint:
      'Kompression senkt die Spitzen, das hier bringt den Pegel zurück. Etwa zwei Drittel der Pegelreduktion halten die Datei so laut wie vorher, die volle Menge kann eine laute Datei übersteuern.',
    curveThreshold: 'Threshold',
    clipFix: 'Senk das Make-up-Gain um {by} dB, auf {to}.',
    clipOver: 'Der Export erreicht Spitzen von {peak} und übersteuert. {fix}',
    clipNear: 'Der Export erreicht Spitzen von {peak}, nah genug, um nach dem Kodieren zu übersteuern. {fix}',
    noteIdle:
      'Der Threshold liegt über dem Pegel dieser Aufnahme, es wird also nichts komprimiert. Senk ihn, bis der Punkt den Knick überschreitet.',
    noteHeavy:
      'Mehr als 12 dB Reduktion sind ein starker Effekt und keine Korrektur. Rechne damit, dass man ihn arbeiten hört.',
    noteNormal:
      'Der Punkt zeigt, wo diese Aufnahme auf der Kennlinie liegt, und der Abstand zur gestrichelten Linie ist das, was sie verliert.',
  },
  prose: `<h2>Was ein Audio-Kompressor tatsächlich macht</h2>
<p>Hier geht es um Dynamik, nicht um Dateigröße. Wenn du eine Datei kleiner machen willst, damit sie in eine Mail oder einen Chat passt, nimm <a href="/audio-compressor">Audio komprimieren</a>. Dieser Audio-Kompressor ändert stattdessen, wie die Aufnahme klingt: Er gleicht laute und leise Stellen an.</p>
<p>Ein Kompressor ist eine automatische Lautstärkeregelung mit einer Regel. Er beobachtet den Pegel des Signals, und sobald dieser über den <strong>Threshold</strong> steigt, senkt er das Signal ab. Nicht ganz, sondern nur um den Anteil, den die <strong>Ratio</strong> festlegt. Bei 4:1 werden aus vier Dezibel Eingang über dem Threshold eines. Unterhalb des Thresholds passiert gar nichts, leise Passagen gehen also genau so durch, wie sie ankommen.</p>
<p>Die Folge: Der Abstand zwischen den lautesten und leisesten Stellen der Aufnahme schrumpft. Genau darum geht es. Eine Datei, in der jemand nah ans Mikrofon geht und sich dann wieder entfernt, ist nicht unbrauchbar, weil sie zu laut oder zu leise ist, sondern weil sie beides ist, in derselben Datei. Senk die Spitzen ab, heb dann mit dem <strong>Make-up-Gain</strong> alles wieder an, und die leisen Stellen enden lauter als vorher, während die lauten ungefähr dort bleiben, wo sie waren.</p>
<h2>Attack und Release, die zwei, die oft falsch stehen</h2>
<p>Attack ist die Zeit, die der Kompressor wartet, bevor er zugreift, wenn das Signal den Threshold überschreitet. Release ist die Zeit, die er braucht, um danach wieder loszulassen. Beide werden in Millisekunden gemessen, und beide verändern den Charakter einer Aufnahme viel stärker als die Ratio.</p>
<p>Ein sehr schneller Attack von ein bis drei Millisekunden erfasst den Anfangstransienten jedes Konsonanten, jedes Trommelschlags und jedes Plektrumanschlags. In diesem Transienten steckt der größte Teil der gefühlten Klarheit, und deshalb klingt stark komprimiertes Material weich und fern. Mit einem Attack von 15 bis 30 ms entkommt der Transient, und nur der Körper des Klangs dahinter wird komprimiert. So bleibt der Pegel unter Kontrolle und der Punch erhalten.</p>
<p>Vom Release kommen die hörbaren Artefakte. Ist es zu kurz, erholt sich der Kompressor in jeder Pause vollständig, und das Raumgeräusch unter der Stimme schwillt mit jeder Silbe an und ab. Das nennt man meist Pumpen oder Atmen. Ist es zu lang, erholt er sich nie, und ein einziger lauter Moment drückt alles danach sekundenlang herunter. Für Sprache sind 100 bis 250 ms ein verlässlicher Bereich. Bei Musik verhindert ein Release, das ungefähr im Tempo des Stücks liegt, dass der Kompressor gegen den Groove arbeitet.</p>
<h2>Wann du nicht komprimieren solltest</h2>
<p>Ist eine Datei einfach von Anfang bis Ende zu leise, ist Kompression das falsche Werkzeug. Das ist ein Fall für <a href="/volume-booster">Audio lauter machen</a> oder <a href="/audio-normalizer">Audio normalisieren</a>, und das kostet dich keine Dynamik. Ist eine Aufnahme absichtlich dynamisch, etwa ein klassisches Konzert, ein Soundeffekt oder alles, bei dem der Kontrast der Inhalt ist, nimmt Kompression genau das weg, was sie ausmacht. Und wenn du an eine Streaming-Plattform lieferst, normalisiert sie die Lautheit beim Abspielen. Stärker zu komprimieren, um lauter zu sein, macht dich dort nicht lauter, nur flacher, bei derselben Lautstärke wie alle anderen. Wenn du auch Pausen entfernen willst, mach das vorher mit <a href="/silence-remover">Stille entfernen</a>.</p>`,
} satisfies ToolLocale<Ui>;
