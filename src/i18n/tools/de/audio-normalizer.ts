import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-normalizer.strings';

export default {
  slug: 'audio-normalisieren',
  name: 'Audio normalisieren',
  title: 'Audio normalisieren auf LUFS: Spotify, Podcast, EBU R128',
  description:
    'Normalisiere die Lautheit deiner Audiodatei auf −14 LUFS, −16 LUFS oder einen eigenen Wert, mit True-Peak-Grenze. Im Browser, kostenlos, ohne Upload.',
  tagline: 'Bring deine Datei auf den Lautheitswert, den die Plattform erwartet.',
  short: 'Lautheit auf −14 oder −16 LUFS normalisieren, mit True-Peak-Grenze.',
  keywords: [
    'audio normalisieren',
    'mp3 normalisieren',
    'lautstärke normalisieren',
    'audio normalisieren lufs',
    'lautheit normalisieren',
    'lufs normalisieren',
    'loudness normalization',
  ],
  steps: [
    'Zieh deine Datei auf die Seite. Sie wird sofort mit dem Algorithmus nach ITU-R BS.1770-4 gemessen, und das Panel zeigt integrierte Lautheit, Lautheitsbereich und True Peak.',
    'Wähl die Plattform, für die du lieferst, oder gib selbst einen Zielwert in LUFS ein, wenn du nach einer eigenen Vorgabe arbeitest.',
    'Lass die True-Peak-Grenze auf −1 dBTP, wenn du keinen Grund für etwas anderes hast. Sie schützt vor Spitzen zwischen den Samples, die erst nach dem Kodieren auftauchen.',
    'Lies die Zusammenfassung. Sie nennt die genaue Verstärkung, die gleich angewendet wird, und sagt klar, wenn die Grenze diese Verstärkung vor deinem Ziel stoppt.',
    'Klick auf Normalisiert herunterladen. Normalisieren wendet eine einzige feste Verstärkung auf die ganze Datei an, Balance und Dynamik der Aufnahme bleiben unberührt.',
  ],
  faq: [
    {
      q: 'Was misst LUFS eigentlich?',
      a: 'Die Lautheit, gemittelt über das ganze Programm und gewichtet nach dem menschlichen Gehör statt nach der reinen Spannung. Das Signal läuft durch einen K-Filter, wird in überlappende Blöcke von 400 ms zerlegt, und die leisen Blöcke werden herausgefiltert, damit Pausen und Ausblendungen den Wert nicht nach unten ziehen. Heraus kommt eine einzige Zahl, die beschreibt, wie laut etwas klingt.',
    },
    {
      q: 'Welchen Zielwert soll ich nehmen?',
      a: 'Musik für Spotify, Apple Music, YouTube, Amazon Music oder Tidal will −14 LUFS. Podcasts wollen −16 LUFS. Rundfunk nach EBU R128 will −23 LUFS. Wenn du unsicher bist und die Datei online geht, sind −14 LUFS mit einer Grenze von −1 dBTP die sichere Voreinstellung.',
    },
    {
      q: 'Was passiert, wenn ich lauter liefere als der Zielwert?',
      a: 'Die Plattform dreht es leiser. Jeder große Dienst misst beim Hochladen und wendet beim Abspielen eine feste Verstärkung an. Ein Master mit −8 LUFS spielt also genauso laut wie einer mit −14 LUFS. Der einzige Unterschied: Du hast Dynamik geopfert, um auf −8 zu kommen, und nichts dafür bekommen.',
    },
    {
      q: 'Warum hat das Werkzeug weniger verstärkt, als für das Ziel nötig war?',
      a: 'Weil die True-Peak-Grenze zuerst gegriffen hat. Hebst du eine leise Datei mit starken Spitzen auf −14 LUFS an, können die Spitzen über 0 dBTP gehen. Die Verstärkung wird deshalb auf den Wert begrenzt, der unter der Grenze bleibt, und die Zusammenfassung sagt dir, wo die Datei tatsächlich gelandet ist. Brauchst du den vollen Wert, komprimiere oder limitiere zuerst die Spitzen und normalisiere dann.',
    },
    {
      q: 'Was ist True Peak, und warum liegt er höher als der Spitzenwert in meinem Editor?',
      a: 'Dein Editor zeigt meist den Sample-Peak: den größten gespeicherten Wert. True Peak schätzt die Wellenform zwischen den Samples, die ein Digital-Analog-Wandler rekonstruiert und die höher liegen kann als jedes einzelne Sample. Dieses Werkzeug rechnet mit vierfachem Oversampling. Darum kann eine Datei, die bei −0,2 dBFS sicher aussieht, +0,3 dBTP erreichen.',
    },
    {
      q: 'Verändert Normalisieren die Dynamik meiner Aufnahme?',
      a: 'Nein. Lautheitsnormalisierung ist eine einzige Multiplikation, die auf jedes Sample gleich wirkt. Der Abstand zwischen den lautesten und leisesten Stellen bleibt genau, wie er war. Die Dynamik ändert ein Kompressor, und das ist ein eigenes Werkzeug. Den Lautheitsbereich zeigt das Panel vorher, und danach ist er derselbe.',
    },
    {
      q: 'Ist das dieselbe Messung, die die Plattformen verwenden?',
      a: 'Es ist derselbe Standard: ITU-R BS.1770-4 mit K-Filter, Blöcken von 400 ms mit 75 Prozent Überlappung und sowohl dem absoluten Gate bei −70 LUFS als auch dem relativen Gate bei −10 LU. Die Werte sollten bis auf wenige Zehntel LU mit jedem normgerechten Messgerät übereinstimmen. True Peak wird hier mit vierfachem Oversampling berechnet, manche Messgeräte nutzen achtfaches, dieser Wert kann also um ein oder zwei Zehntel abweichen.',
    },
  ],
  ui: {
    suffix: 'normalisiert',
    action: 'Normalisiert herunterladen',
    title: 'Gemessen',
    titleHint: 'ITU-R BS.1770-4, derselbe Algorithmus, den die Plattformen nutzen.',
    tableCaption: 'Lautheitsmessung der geladenen Datei',
    colMeasurement: 'Messung',
    colValue: 'Wert',
    colMeaning: 'Was er dir sagt',
    integrated: 'Integrierte Lautheit',
    integratedMeaning: 'Wie laut die ganze Datei klingt',
    range: 'Lautheitsbereich',
    rangeMeaning: 'Wie stark sich der Pegel darin bewegt',
    truePeak: 'True Peak',
    truePeakMeaning: 'Der höchste Punkt nach der Rekonstruktion',
    samplePeak: 'Sample-Peak',
    samplePeakMeaning: 'Der größte tatsächlich gespeicherte Wert',
    platform: 'Plattform',
    presetSpotify: 'Spotify, −14 LUFS',
    presetApple: 'Apple Music, −14 LUFS',
    presetYoutube: 'YouTube, −14 LUFS',
    presetAmazon: 'Amazon Music, −14 LUFS',
    presetTidal: 'Tidal, −14 LUFS',
    presetPodcast: 'Podcasts, Apple und Spotify, −16 LUFS',
    presetAes: 'AES-Empfehlung für Streaming, −16 LUFS',
    presetEbu: 'Rundfunk, EBU R128, −23 LUFS',
    presetCustom: 'Eigener Zielwert',
    platformHint: 'Die Wahl einer Plattform setzt Zielwert und Spitzengrenze zugleich.',
    targetLoudness: 'Ziel-Lautheit',
    targetAria: 'Ziel-Lautheit in LUFS',
    ceiling: 'True-Peak-Grenze',
    ceilingAria: 'True-Peak-Grenze in dBTP',
    ceilingHint: 'Die Verstärkung stoppt hier, auch wenn das Ziel nicht erreicht ist.',
    planTitle: 'Was angewendet wird',
    waiting: 'Warte auf eine Datei.',
    limitedTitle: 'Die Spitzengrenze hat die Verstärkung begrenzt',
    markBroadcast: 'Rundfunk',
    markPodcast: 'Podcast',
    markStreaming: 'Streaming',
    axisLoudness: 'Lautheit',
    axisTruePeak: 'True Peak',
    axisCeiling: 'Grenze',
    short: '{n} LU zu wenig',
    measuringLoudness: 'Lautheit wird gemessen',
    measuringPlan: 'Die Datei wird gemessen. Daraus wird die Verstärkung berechnet.',
    silent: 'Diese Datei ist still, es gibt also nichts zu normalisieren.',
    plan:
      '{gain} Verstärkung, die Datei landet bei {level} mit einem True Peak von {peak}. Der Lautheitsbereich von {range} LU bleibt gleich: Das ist eine feste Verstärkung, keine Kompression.',
    limitedDetail:
      'Für {target} wären {wanted} nötig, damit läge der True Peak bei {peak}, über deiner Grenze. Angewendet werden nur {applied}, die Datei endet also {short} LU unter dem Ziel. Für den Rest komprimiere oder limitiere zuerst die Spitzen und normalisiere dann noch einmal.',
  },
  prose: `<h2>Was integrierte Lautheit misst</h2>
<p>LUFS steht für Loudness Units relative to Full Scale. Wenn du Audio normalisieren willst, ist der wichtige Wert die <strong>integrierte</strong> Lautheit: eine einzige Zahl für das ganze Programm, vom ersten bis zum letzten Sample. Sie kommt aus dem Algorithmus nach ITU-R BS.1770-4, der drei Dinge tut, die ein normaler Pegelmesser nicht tut. Er wendet die K-Gewichtung an, ein Filterpaar, das tiefen Bass absenkt und den Präsenzbereich anhebt, denn ein Grollen bei 40 Hz und eine Stimme bei 3 kHz mit gleichem elektrischem Pegel klingen für Menschen längst nicht gleich laut. Er arbeitet in überlappenden Blöcken von 400 Millisekunden statt Moment für Moment. Und er filtert: Blöcke unter −70 LUFS fallen heraus, danach auch alle Blöcke, die mehr als 10 LU unter dem Mittel des Rests liegen. So ziehen Pausen zwischen Sätzen und die Ausblendung am Ende den Wert nicht nach unten.</p>
<p>Dieses Filtern ist der Grund, warum integrierte Lautheit dem entspricht, was Menschen hören, und warum sie die Spitzennormalisierung überall abgelöst hat, wo es darauf ankam. Ein Spitzenmesser beschreibt ein einziges Sample, den lautesten Moment unter vierzig Millionen, und sagt nichts über den Rest. Zwei Tracks können beide bei −0,1 dBFS gipfeln, der eine ein stark limitierter Pop-Master, der andere eine Solo-Klavieraufnahme, und trotzdem 12 LU auseinanderliegen. Seit Dienste Material aus Tausenden Quellen hintereinander abspielen, bringt das Angleichen von Spitzen nichts mehr. Willst du eine Datei nur lauter machen, ohne Zielwert, nimm <a href="/volume-booster">Audio lauter machen</a>. Willst du nur messen, nimm <a href="/loudness-meter">LUFS messen</a>.</p>
<h2>Warum lauter als das Ziel nichts bringt</h2>
<p>Jede große Plattform misst deine Datei beim Hochladen und wendet beim Abspielen eine feste Verstärkung an, damit sie auf dem Zielwert landet. Lieferst du einen Master mit −8 LUFS an einen Dienst mit −14 als Ziel, spielt er nicht 6 dB lauter als alle anderen. Er spielt bei −14, mit 6 dB Absenkung. Alles, was du für die −8 aufgegeben hast, die weglimitierten Transienten, die herauskomprimierte Dynamik, ist weg und hat dir nichts gebracht. Übrig bleibt eine flachere, ermüdendere Version deines Mixes, die genauso laut spielt wie die Version, die du nicht plattgedrückt hast.</p>
<p>Der umgekehrte Fall ist sicherer, als viele denken. Plattformen drehen leises Material auch lauter, nicht nur lautes leiser. Manche lehnen das Anheben allerdings ab, wenn der True Peak dadurch über ihre Grenze ginge. Genau diesen Fall meldet dieses Werkzeug: Wenn die Grenze die Verstärkung vorzeitig stoppt, landet die Datei absichtlich unter dem Ziel, und die Plattform erledigt den Rest beim Abspielen. Welche Plattform welchen Wert erwartet, steht in der Übersicht der <a href="/loudness-targets">Lautheitsziele</a>.</p>
<h2>True Peak und Sample-Peak</h2>
<p>Eine digitale Datei speichert Samples, keine Wellenform. Die Wellenform rekonstruiert ein Wandler zwischen diesen Samples auf dem Weg zum Lautsprecher, und diese Rekonstruktion kann höher steigen als das höchste Sample, aus dem sie entsteht. Eine Datei, deren größter gespeicherter Wert bei −0,2 dBFS liegt, kann beim Abspielen +0,4 dBTP erreichen, und ein verlustbehafteter Encoder schiebt das noch weiter, weil MP3 und AAC nicht exakt zu den Samples zurück dekodieren, die sie bekommen haben. Dieses Werkzeug rechnet mit vierfachem Oversampling, um die Spitze zwischen den Samples zu schätzen. Eine Grenze bei −1 dBTP kostet ein Dezibel, das niemand je hört, und verhindert das Knacken, das sonst erst nach dem Kodieren auftaucht, auf der Anlage von jemand anderem.</p>`,
} satisfies ToolLocale<Ui>;
