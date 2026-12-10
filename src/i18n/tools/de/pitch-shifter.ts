import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/pitch-shifter.strings';

export default {
  slug: 'tonhoehe-aendern',
  name: 'Tonhöhe ändern',
  title: 'Tonhöhe ändern online: MP3 um Halbtöne transponieren',
  description:
    'Ändere die Tonhöhe von MP3, WAV oder M4A in Halbtönen und Cent, ohne dass sich die Länge ändert. Kostenlos, im Browser, nichts wird hochgeladen.',
  tagline: 'Verschiebe die Tonhöhe in Halbtönen und Cent. Die Länge bleibt exakt gleich.',
  short: 'Tonhöhe in Halbtönen und Cent verschieben, ohne das Tempo zu ändern.',
  keywords: [
    'tonhöhe ändern',
    'mp3 tonhöhe ändern online',
    'tonart ändern mp3',
    'pitch ändern',
    'tonhoehe aendern',
    'tonhohe andern',
    'lied transponieren',
    'pitch shifter',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite. Sie wird direkt im Tab dekodiert, nichts wird irgendwohin geschickt.',
    'Bewege den Regler für die Halbtöne. Jeder Schritt ist ein Halbton auf der Klaviatur, 12 Schritte sind eine ganze Oktave. Unter dem Regler steht der Name des Intervalls, das du eingestellt hast.',
    'Wenn du zwischen zwei Tönen landen willst, nutze die Feinstimmung in Cent. Hundert Cent sind ein Halbton, und ±10 Cent sind bei einem gehaltenen Ton ungefähr die kleinste Änderung, die die meisten Menschen hören.',
    'Klicke auf „Verschiebung anhören“, um das Ergebnis zu berechnen. Es erscheint in einem eigenen Player unter den Reglern. Eine Tonhöhenänderung ist so rechenintensiv, dass sie nicht bei jeder Bewegung neu berechnet wird.',
    'Wähle ein Format und klicke auf Herunterladen. Die Datei ist genau so lang wie das Original.',
  ],
  faq: [
    {
      q: 'Wird der Titel länger oder kürzer, wenn ich die Tonhöhe ändere?',
      a: 'Nein. Die Länge bleibt unverändert, genau dafür ist dieses Werkzeug da. Intern wird das Audio zuerst um das Verhältnis der Tonhöhe zeitlich gestreckt und danach um dasselbe Verhältnis neu abgetastet. Die beiden Längenänderungen heben sich exakt auf, übrig bleibt nur die verschobene Tonhöhe.',
    },
    {
      q: 'Was ist ein Cent, und wann brauche ich ihn?',
      a: 'Ein Cent ist ein Hundertstel eines Halbtons. Du brauchst Cent, wenn etwas leicht verstimmt ist und nicht in der falschen Tonart steht: eine Gitarre, die ein wenig zu tief aufgenommen wurde, ein altes Band, das etwas zu langsam lief, oder zwei Takes, die nicht zusammenpassen. Die meisten Hörer nehmen einen gehaltenen Ton ab etwa 10 bis 15 Cent als verstimmt wahr.',
    },
    {
      q: 'Wie viele Halbtöne hat eine Oktave?',
      a: 'Zwölf. Eine Oktave höher verdoppelt jede Frequenz, +12 macht also aus 220 Hz genau 440 Hz. Die Skala ist logarithmisch, nicht linear. Deshalb klingen +7 und −7 wie ein gleich großer Sprung, obwohl der eine viel mehr Hertz hinzufügt, als der andere wegnimmt.',
    },
    {
      q: 'Wie weit kann ich verschieben, bevor es bearbeitet klingt?',
      a: 'Etwa vier bis fünf Halbtöne in jede Richtung bleiben bei den meisten Aufnahmen unauffällig. Ab ungefähr sieben hörst du die Streckung: Gehaltene Töne bekommen ein leichtes Wabern, und scharfe Transienten wie Snare-Schläge werden etwas weicher. Eine ganze Oktave taugt als Effekt, aber niemand hält das Ergebnis für die Originalaufnahme.',
    },
    {
      q: 'Kann ich damit die Tonart eines Lieds ändern?',
      a: 'Ja, wenn du das Intervall kennst. Bestimme den Abstand zwischen den beiden Tonarten in Halbtönen und verschiebe um genau diesen Wert. Von C nach D sind es +2, von C nach G +7 oder −5, je nachdem, ob die Stimme nach oben oder unten soll. Von C-Dur nach a-Moll brauchst du gar keine Verschiebung, weil beide dieselben Töne haben.',
    },
    {
      q: 'Warum klingt eine verschobene Stimme schon bei kleinen Werten etwas künstlich?',
      a: 'Weil die Formanten der Stimme mit der Tonhöhe wandern. Formanten sind feste Resonanzen von Kopf und Rachen eines Menschen, und bei einer echten Sängerin bewegen sie sich kaum, wenn sich der Ton ändert. Wenn alles gemeinsam verschoben wird, entsteht dieser leichte Eindruck „nicht ganz ein Mensch“. Darum wirken kleine Verschiebungen natürlich und große nicht.',
    },
    {
      q: 'Soll ich dieses Werkzeug nehmen oder „Audio-Geschwindigkeit ändern“?',
      a: 'Nimm dieses, wenn das Timing exakt bleiben muss: ein Playback transponieren, einen Take stimmen, zwei Aufnahmen angleichen. Nimm das Werkzeug für die Geschwindigkeit mit ausgeschalteter Tonhöhenkorrektur, wenn du den klassischen gekoppelten Effekt willst, bei dem die Aufnahme schneller wird, während sie höher klingt.',
    },
  ],
  ui: {
    suffix: 'tonhoehe',
    pitch: 'Tonhöhe',
    pitchHint: 'Die Laufzeit ändert sich nie, nur die Tonhöhe bewegt sich.',
    semitonesLabel: 'Halbtöne',
    semitonesNum: 'Verschiebung in Halbtönen',
    fineTune: 'Feinstimmung',
    fineTuneNum: 'Feinstimmung in Cent',
    cents: '{n} Cent',
    interval: 'Intervall',
    noChange: 'Keine Änderung',
    intervalHint: 'Zwölf Halbtöne sind eine Oktave. Hundert Cent sind ein Halbton.',
    runLabel: 'Verschiebung anhören',
    runBusy: 'Verschiebung wird berechnet',
    runHint:
      'Eine Tonhöhenänderung ist rechenintensiv. Sie läuft deshalb erst, wenn du sie anforderst, nicht bei jeder Bewegung. Herunterladen funktioniert in beiden Fällen.',
    runDone: 'Berechnet. Die verschobene Fassung hat unten einen eigenen Player, das Original bleibt oben.',
    previewLabel: 'Verschoben',
    mapNow: 'jetzt',
    mapOctaveDown: 'Oktave tiefer',
    mapOctaveUp: 'Oktave höher',
    mapHuman: 'hier klingen Stimmen noch menschlich',
    mapFrequency: 'aus 440 Hz werden {hz} Hz',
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
    oneOctave: 'Eine Oktave',
    intervalUp: '{interval} aufwärts',
    intervalDown: '{interval} abwärts',
    centsSharp: '{n} Cent zu hoch',
    centsFlat: '{n} Cent zu tief',
  },
  prose: `<h2>Warum Tonhöhe und Länge normalerweise zusammenhängen</h2>
<p>Eine digitale Aufnahme ist eine Liste von Zahlen und eine Rate, mit der diese Zahlen gelesen werden. Liest du die Liste schneller, wird alles höher. Liest du sie langsamer, wird alles tiefer. Mehr Kontrolle über die Tonhöhe hatten Tonband und Schallplatte nie, und darum klingt eine beschleunigte Aufnahme immer wie ein kleinerer Mensch in einem kleineren Raum. Das Format selbst schweißt beide Eigenschaften zusammen.</p>
<p>Um sie zu trennen, muss das Signal neu aufgebaut werden. Dieses Werkzeug streckt das Audio zuerst zeitlich. Es zerlegt es in überlappende Fenster von etwa 46 Millisekunden und legt sie mit größerem Abstand wieder ab. Dabei sucht es für jedes Fenster den Versatz, an dem es die bereits geschriebene Wellenform am besten fortsetzt. So entsteht eine längere Datei mit der ursprünglichen Tonhöhe. Danach wird die gestreckte Fassung um dasselbe Verhältnis neu abgetastet. Das zieht die Länge wieder auf den Ausgangswert zurück und nimmt die Tonhöhe mit nach oben. Die Längenänderungen heben sich auf, die Tonhöhenänderung bleibt. Nach unten funktioniert derselbe Trick umgekehrt.</p>
<p>Wenn du dagegen willst, dass Tempo und Tonhöhe gemeinsam steigen oder fallen, ist <a href="/speed-changer">Audio-Geschwindigkeit ändern</a> das richtige Werkzeug. Soll nur das Tempo sich ändern und die Tonart bleiben, nimm <a href="/tempo-changer">Tempo ändern ohne Tonhöhe</a>.</p>
<h2>Die Zahlen verstehen</h2>
<p>Tonhöhe ist logarithmisch, Intervalle sind also Verhältnisse und keine Differenzen. Ein Halbton entspricht dem Verhältnis der zwölften Wurzel aus zwei, also etwa 1,0595. Zwölf davon übereinander ergeben genau 2. Darum verdoppelt +12 jede Frequenz und bringt dich eine Oktave höher. Es bedeutet auch, dass dieselbe Reglerstellung nach demselben musikalischen Abstand klingt, egal ob du an einer Basslinie oder an einem Becken arbeitest.</p>
<p>Cent teilen jeden Halbton in hundert Schritte. Es gibt sie, weil Stimmungsprobleme meist viel kleiner sind als ein Halbton: eine Saite, die sich verstimmt hat, ein Sample, das mit 44.100 Hz aufgenommen und mit 48.000 Hz abgespielt wurde, eine Sängerin, die durchgehend ein wenig unter dem Ton lag. Unter etwa 5 Cent hört fast niemand einen Unterschied. Zwischen 10 und 25 Cent hören die meisten „irgendwie schief“, ohne sagen zu können, in welche Richtung. Ab 50 Cent bist du auf halbem Weg zum nächsten Ton, und das Ohr rundet zu ihm hin.</p>
<h2>Wo die Grenzen liegen</h2>
<p>Zwei Dinge begrenzen, wie weit du verschieben kannst. Das erste sind Artefakte der Streckung: Bei großen Verhältnissen muss der Algorithmus viel Material wiederholen oder verwerfen. Gehaltene Töne bekommen dann ein leichtes Wabern, und Transienten verlieren ihre Schärfe. Das zweite bemerken Leute, ohne zu wissen warum: die Formanten. Eine Stimme hat feste Resonanzen, die von der Größe von Rachen und Mund abhängen. Wenn eine echte Sängerin den Ton wechselt, bleiben diese Resonanzen stehen. Verschiebst du das ganze Spektrum, wandern sie mit, und der Hörer nimmt einen Körper wahr, der mitten im Satz seine Größe ändert.</p>
<p>Halte die Verschiebung klein, wenn das Ergebnis unbearbeitet klingen soll. Geh bewusst weit, wenn du einen Effekt willst, etwa eine Stimme eine Oktave tiefer für eine Figur oder höher für eine Streifenhörnchen-Rolle. Dann darf es auch nach dem Effekt klingen, der es ist.</p>
<h2>Alles bleibt auf deinem Gerät</h2>
<p>Die ganze Berechnung läuft in deinem Browser. Deine Datei wird nicht hochgeladen, es gibt keine Anmeldung und kein Wasserzeichen. Das ist praktisch für unveröffentlichte Mischungen oder Proberaumaufnahmen, die du nicht auf fremden Servern sehen willst.</p>`,
} satisfies ToolLocale<Ui>;
