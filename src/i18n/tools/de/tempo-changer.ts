import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/tempo-changer.strings';

export default {
  slug: 'tempo-aendern',
  name: 'Tempo ändern ohne Tonhöhe',
  title: 'Tempo ändern ohne Tonhöhe: MP3 langsamer oder schneller',
  description:
    'Ändere das Tempo eines Lieds in Prozent oder BPM, ohne dass sich die Tonart verschiebt. Ideal zum Üben. Kostenlos, im Browser, ohne Upload.',
  tagline: 'Mach einen Titel langsamer oder schneller. Die Tonart bleibt, wo sie ist.',
  short: 'Tempo in Prozent oder BPM ändern, die Tonhöhe bleibt gleich.',
  keywords: [
    'tempo ändern ohne tonhöhe',
    'mp3 tempo ändern online',
    'musik langsamer abspielen ohne tonhöhe verändern',
    'bpm ändern',
    'tempo aendern',
    'lied langsamer machen zum üben',
    'time stretch online',
  ],
  steps: [
    'Zieh den Titel, an dem du arbeiten willst, auf die Seite. Er wird lokal dekodiert, eine Proberaumaufnahme oder eine unveröffentlichte Mischung verlässt deinen Rechner also nie.',
    'Stell das Tempo als Prozentwert des Originals ein. 100 % ist unverändert, 75 % sind drei Viertel der ursprünglichen Geschwindigkeit, 120 % sind ein Fünftel schneller.',
    'Wenn du das Tempo der Aufnahme kennst, trag es in das BPM-Feld ein. Das Werkzeug zeigt dir dann, mit wie vielen Schlägen pro Minute du tatsächlich spielst.',
    'Klicke auf „Tempo anhören“, um das Ergebnis zu berechnen. Es erscheint in einem eigenen Player unter den Reglern. Die Streckung ist zu aufwendig, um sie bei jeder Bewegung neu zu berechnen, darum läuft sie erst auf Anforderung.',
    'Lade das Ergebnis herunter. Wenn du nur einen schwierigen Takt brauchst, schneide ihn vorher mit „Audio schneiden“ aus.',
  ],
  faq: [
    {
      q: 'Ändert sich die Tonart, wenn ich den Titel langsamer mache?',
      a: 'Nein. Genau dafür nimmst du dieses Werkzeug und keinen einfachen Geschwindigkeitsregler. Das Audio wird aus überlappenden Fenstern neu aufgebaut, die in neuen Abständen platziert werden, und jeder Ton behält die Frequenz, mit der er aufgenommen wurde. Ein Lied in Es bleibt auch bei 70 % in Es. Deshalb taugt es zum Üben.',
    },
    {
      q: 'Mit welchem Prozentwert soll ich üben?',
      a: 'Der übliche Rat: das schnellste Tempo, bei dem du die Stelle sauber spielen kannst. Für die meisten liegt das zwischen 60 % und 75 %. Geh in Schritten von etwa 5 % nach oben, sobald du die Stelle zweimal hintereinander sauber gespielt hast. Wer direkt von 60 % auf volles Tempo springt, macht meist wieder dieselben Fehler, weil das Timing der Muskeln im langsamen Tempo gelernt und nicht daraus weiterentwickelt wurde.',
    },
    {
      q: 'Wie langsam geht es, bevor es seltsam klingt?',
      a: 'Bis etwa 70 % hält das meiste Material gut zusammen. Zwischen 50 % und 70 % hörst du ein leichtes Verschmieren bei Becken und Konsonanten, weil der Algorithmus mehr Fenster wiederholt, als er abspielt. Unter 50 % wird der Effekt bei allem mit scharfen Anschlägen deutlich. Ein Soloinstrument oder ein klarer Gesang hält aber länger durch als eine dichte Mischung.',
    },
    {
      q: 'Bedeutet 200 % doppelt so schnell?',
      a: 'Ja. Der Prozentwert ist ein einfacher Faktor auf die Abspielgeschwindigkeit: 200 % halbiert die Laufzeit, 50 % verdoppelt sie. Ein Lied mit drei Minuten dauert bei 80 % drei Minuten und 45 Sekunden, weil sich die Länge mit eins geteilt durch den Prozentwert ändert und nicht mit dem Prozentwert selbst.',
    },
    {
      q: 'Kann ich damit zwei Titel für einen Mix angleichen?',
      a: 'Ja, und genau hier lohnt sich das BPM-Feld. Ermittle oder recherchiere beide Tempi, teile das Zieltempo durch das Ausgangstempo und trag das Ergebnis als Prozentwert ein: 124 auf 128 ergibt 96,9 %. Die Downbeats musst du danach noch ausrichten, dafür ist „Audio schneiden“ da. Das Tempo hält dann aber über den ganzen Titel, ohne wegzudriften.',
    },
    {
      q: 'Warum klingt das Ergebnis manchmal leicht nach Flanger?',
      a: 'Die Streckung arbeitet mit überlappenden Kopien des Signals. Wenn zwei solche Kopien fast, aber nicht genau in Phase sind, überlagern sie sich so, dass ein Kammfilter durch das Spektrum zu wandern scheint. Die Suche nach der besten Ausrichtung entfernt das meiste davon, weil sie den Versatz sucht, an dem die Wellenformen am besten passen. Bei Material mit vielen gleichzeitigen Tönen gelingt das aber nicht ganz. Kleinere Tempoänderungen lassen weniger Raum für solche Überlagerungen.',
    },
    {
      q: 'Ist das dasselbe wie „Audio-Geschwindigkeit ändern“ mit Tonhöhenkorrektur?',
      a: 'Es ist dieselbe Technik, nur anders bedient. Das Werkzeug für die Geschwindigkeit denkt in Faktoren und bietet einen gekoppelten und einen ungekoppelten Modus. Diese Seite arbeitet zuerst mit Prozent, hält die Tonhöhe immer fest und zeigt zusätzlich die BPM an, die Musiker tatsächlich wissen wollen. Nimm einfach die Zahlen, in denen du gerade denkst.',
    },
  ],
  ui: {
    suffix: 'tempo',
    tempo: 'Tempo',
    tempoHint: 'Die Tonhöhe bleibt die ganze Zeit gleich. Nur das Timing ändert sich.',
    tempoNum: 'Tempo in Prozent des Originals',
    presets: 'Voreinstellungen',
    presetPercent: '{n} Prozent',
    presetOriginal: '100 Prozent, das Original',
    bpmLabel: 'Original-BPM (optional)',
    bpmPlaceholder: 'z. B. 120',
    bpmEmpty: 'Gib das Tempo der Vorlage ein, um zu sehen, in welchem Tempo du spielen wirst.',
    bpmBecomes: 'Aus {from} BPM werden {to} BPM.',
    newLength: 'Neue Länge',
    lengthEmpty: 'Lade eine Datei, um die neue Laufzeit zu sehen.',
    lengthUnchanged: 'Unverändert, {time}.',
    lengthWas: 'Vorher {time}.',
    runLabel: 'Tempo anhören',
    runBusy: 'Wird gestreckt',
    runHint:
      'Die zeitliche Streckung ist rechenintensiv. Sie läuft deshalb erst, wenn du sie anforderst, nicht bei jeder Bewegung. Herunterladen funktioniert in beiden Fällen.',
    runDone: 'Berechnet. Die gestreckte Fassung hat unten einen eigenen Player, das Original bleibt oben.',
    previewLabel: 'Gestreckt',
    bandSpeech: 'Sprache bleibt verständlich',
    bandMusic: 'sicher für dichte Musik',
    mapNow: 'Jetzt',
    mapAfter: 'Danach',
    mapStretch: 'Streckung',
    mapQuality: 'Qualität',
    mapUnchanged: 'unverändert',
    mapFlutter: 'hier auf Flattern achten',
    mapClean: 'saubere Streckung',
  },
  prose: `<h2>Warum du das zum Mitspielen brauchst</h2>
<p>Ein Solo oder eine Begleitung nach Gehör von einer Aufnahme zu lernen, ist eine gute Methode, bis die Stelle schneller ist als deine Hände. Die naheliegende Lösung, die Aufnahme langsamer abzuspielen, hieß früher: das Band langsamer laufen lassen. Dabei sinkt die Tonhöhe mit. Ein Solo, das auf dem Band auf drei Viertel der Geschwindigkeit gebremst wird, landet etwa fünf Halbtöne zu tief. Dein Fingersatz passt dann nicht mehr zu dem, was du hörst, dein Ohr lernt die falschen Intervalle, und auf einem gestimmten Instrument kannst du gar nicht mehr mitspielen.</p>
<p>Wenn du das Tempo änderst und die Tonhöhe erhalten bleibt, ist dieses Problem weg. Die Aufnahme bleibt bei jedem Tempo in ihrer Tonart. Du kannst das Metronom weglegen, bei 65 % mitspielen und das Tempo steigern, sobald die Stelle sitzt. Alles, was du langsam lernst, überträgt sich direkt, weil die Töne nie woanders lagen.</p>
<p>Dieselbe Eigenschaft hilft auch außerhalb des Übungsraums. Eine Musik, die zu einem Videoschnitt passen muss, lässt sich um ein paar Prozent verschieben, ohne dass jemand eine andere Tonart hört. Zwei Takes, die an verschiedenen Tagen in leicht unterschiedlichem Tempo aufgenommen wurden, lassen sich angleichen. Ein Sample passt sich einem Raster an, ohne aus seinem Akkord transponiert zu werden.</p>
<p>Willst du, dass sich Tempo und Tonhöhe gemeinsam ändern, wie bei einer Schallplatte mit falscher Drehzahl, dann nimm <a href="/speed-changer">Audio-Geschwindigkeit ändern</a>. Brauchst du zuerst das Tempo deiner Aufnahme, findest du es mit <a href="/bpm-detector">BPM ermitteln</a>.</p>
<h2>Wie die Streckung funktioniert</h2>
<p>Die Technik heißt Overlap-Add mit Ähnlichkeitssuche, meist WSOLA genannt. Das Audio wird in Fenster von etwa 46 Millisekunden zerlegt, die jeweils mit einer Kosinusform ein- und ausgeblendet werden. Um die Aufnahme langsamer zu machen, werden diese Fenster mit größerem Abstand geschrieben, als sie gelesen wurden. Um sie schneller zu machen, mit kleinerem Abstand. Weil jedes Fenster echte Wellenform mit ihrer echten Frequenz enthält, wird nichts transponiert.</p>
<p>Schwierig sind die Übergänge. Zwei Fenster, die mit beliebiger Phase nebeneinanderliegen, löschen sich teilweise aus oder verstärken sich, und das klingt wie ein vorbeiziehender Kammfilter. Darum prüft der Algorithmus vor jedem Fenster einen kleinen Bereich benachbarter Lesepositionen und wählt die, deren Wellenform das bereits Geschriebene am besten fortsetzt. Diese Suche ist der Grund, warum eine Streckung ein oder zwei Sekunden dauert. Sie ist auch der Unterschied zwischen einem brauchbaren Übungswerkzeug und etwas, das nach einer springenden CD klingt.</p>
<h2>Wo die Grenzen liegen</h2>
<p>Strecken ist Interpolation, und Interpolation erfindet nichts. Bei moderaten Verhältnissen, etwa 75 % bis 130 %, gibt es wenig zu erfinden, und das Ergebnis ist fast unhörbar bearbeitet. Gehst du weiter, muss der Algorithmus einen immer größeren Teil des Materials wiederholen oder weglassen. Bei gehaltenen Klängen ist das harmlos. Bei Transienten nicht: Ein Snare-Schlag, der über zwei Fenster gestreckt wird, kommt zweimal leise an und klingt weicher statt doppelt.</p>
<p>Brauchst du eine sehr große Änderung und ist dir die Tonhöhe egal, nimm das Werkzeug für die Geschwindigkeit. Ein einfaches Neuabtasten ist bei jedem Verhältnis frei von Artefakten. Soll die Tonhöhe sich ändern und das Timing bleiben, nimm <a href="/pitch-shifter">Tonhöhe ändern</a>. Diese Seite ist für den Fall dazwischen: Das Timing muss sich ändern, die Tonart darf es nicht.</p>`,
} satisfies ToolLocale<Ui>;
