import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-reverser.strings';

export default {
  slug: 'audio-rueckwaerts',
  name: 'Audio rückwärts abspielen',
  title: 'Audio rückwärts abspielen: MP3 online umkehren',
  description:
    'Audio rückwärts abspielen und speichern: ganze Datei oder nur einen Abschnitt umkehren, verlustfrei. Kostenlos im Browser, nichts wird hochgeladen.',
  tagline: 'Dreh eine Aufnahme um, ganz oder nur einen Teil, ohne jeden Qualitätsverlust.',
  short: 'Eine ganze Audiodatei oder einen Abschnitt davon rückwärts umkehren.',
  keywords: [
    'audio rückwärts abspielen',
    'audio umkehren',
    'audio rückwärts abspielen online',
    'mp3 rückwärts',
    'audio rueckwaerts',
    'lied rückwärts abspielen',
    'reverse audio',
  ],
  steps: [
    'Ziehe die Datei auf die Seite. Sie wird im Tab dekodiert und dort umgekehrt. Nichts wird hochgeladen, und kein Encoder wird heruntergeladen.',
    'Um die ganze Datei umzukehren, lass die Auswahl, wie sie ist: Sie umfasst anfangs die komplette Datei.',
    'Um nur einen Abschnitt umzukehren, ziehe über die Wellenform, um ihn zu markieren. Die Griffe reagieren auch auf die Pfeiltasten, jeweils um eine Zwanzigstelsekunde.',
    'Die umgekehrte Version erscheint als eigener Player unter den Reglern. Spiel sie dort ab, wähle ein Format und klicke auf „Umgekehrtes Audio herunterladen“.',
  ],
  faq: [
    {
      q: 'Geht beim Umkehren Qualität verloren?',
      a: 'Nein. Beim Umkehren werden dieselben Sample-Werte in umgekehrter Reihenfolge geschrieben. Kein Filter, keine neue Abtastung, keine Interpolation. Spitzenpegel, RMS-Pegel und Frequenzinhalt des Ergebnisses sind identisch mit der Quelle. Die einzige Qualitätsfrage ist das Exportformat, und die stellt sich bei jeder Bearbeitung.',
    },
    {
      q: 'Bekomme ich das Original zurück, wenn ich zweimal umkehre?',
      a: 'Exakt, solange du verlustfrei bleibst. Kehre in WAV oder FLAC um, kehre diese Datei noch einmal um, und die Samples stimmen Bit für Bit mit dem Original überein. Gehst du beide Male über MP3, klingt das Ergebnis gleich, hat aber zwei Kodierdurchgänge hinter sich. Die Datei ist dann nicht identisch, obwohl das Umkehren selbst perfekt war.',
    },
    {
      q: 'Warum klingt umgekehrtes Audio so typisch anschwellend und rauschend?',
      a: 'Weil fast jeder echte Klang zeitlich unsymmetrisch ist. Ein Klavierton oder ein Trommelschlag beginnt mit einem scharfen Anschlag und klingt langsam aus. Rückwärts wird daraus ein langsames Anschwellen mit abruptem Ende. Hall verstärkt das noch: Der Nachklang, der einem Klang folgte, kommt jetzt vor ihm, du hörst also den Raum, bevor du hörst, was ihn angeregt hat. Darauf beruhen die bekannten umgekehrten Becken-Riser.',
    },
    {
      q: 'Bringt das Rückwärtsspielen eines Songs eine versteckte Botschaft ans Licht?',
      a: 'Es bringt genau das ans Licht, was auf der Aufnahme ist, nur rückwärts. Hat ein Produzent absichtlich etwas rückwärts aufgenommen, hörst du es klar und eindeutig. Meist passiert aber etwas anderes: Vorwärts gesprochene Sprache ergibt rückwärts Silben, die das Gehirn zu Wörtern zusammensetzt, die es ohnehin erwartet. Derselbe Effekt, durch den man Gesichter in Wolken sieht.',
    },
    {
      q: 'Werden der linke und der rechte Kanal vertauscht?',
      a: 'Nein. Jeder Kanal wird für sich entlang der Zeitachse umgekehrt. Was links gemischt war, bleibt links. Willst du die Kanäle wirklich tauschen, ist das eine andere Aufgabe, und dafür gibt es die Stereo-Werkzeuge.',
    },
    {
      q: 'Kann ich den Ton eines Videos umkehren?',
      a: 'Hol zuerst die Tonspur mit Audio aus Video extrahieren heraus und kehre dann das Audio um, das du dabei bekommst. Dieses Werkzeug erzeugt nur Audiodateien. Es kann den umgekehrten Ton nicht zurück in ein Video schreiben und dreht auch das Bild nicht um.',
    },
  ],
  ui: {
    suffix: 'rueckwaerts',
    action: 'Umgekehrtes Audio herunterladen',
    dropHint: 'das Umkehren geht sofort, sobald die Datei geladen ist',
    range: 'Bereich',
    rangeHint: 'Ziehe über die Wellenform, um nur einen Teil der Datei umzukehren.',
    scopeInitial: 'Die ganze Datei wird umgekehrt.',
    scopeWhole: 'Die ganze Datei wird umgekehrt, {duration}.',
    scopePart: '{start} bis {end} wird umgekehrt. Der Rest läuft vorwärts.',
  },
  prose: `<h2>Was beim Umkehren wirklich passiert</h2>
<p>Eine Audiodatei ist eine Liste von Zahlen: eine pro Kanal, zehntausende pro Sekunde, und jede beschreibt, wo eine Lautsprechermembran in diesem Moment stehen soll. Um Audio rückwärts abzuspielen, wird diese Liste vom Ende zum Anfang gelesen und wieder herausgeschrieben. Das letzte Sample wird zum ersten, sonst ändert sich nichts. Kein Wert wird verändert, gemittelt, gefiltert oder interpoliert. Deshalb ist die Operation exakt verlustfrei und auch bei einer langen Datei fast sofort fertig.</p>
<p>Weil die Sample-Werte unangetastet bleiben, liefert jede Messung, die du an der Datei machen kannst, dasselbe Ergebnis: gleiche Spitze, gleicher RMS-Wert, gleiche Lautheit, gleiches Spektrum. Ein Frequenzanalysator kann die beiden Versionen tatsächlich nicht unterscheiden, denn die Fourier-Transformation eines Signals und seiner Umkehrung haben dieselben Beträge. Alles, was umgekehrtes Audio erkennbar macht, steckt in der Reihenfolge, nicht im Inhalt.</p>
<h2>Warum es so unverwechselbar klingt</h2>
<p>Echte Klänge sind zeitlich schief. Eine angeschlagene Saite, eine gezupfte Gitarre, eine Snare, ein Konsonant: Fast alles beginnt abrupt und klingt langsam aus. Rückwärts kehrt sich die Hüllkurve um, aus dem Nichts steigt der Klang langsam an und bricht dann plötzlich ab. Das Ohr erkennt Instrumente zu einem großen Teil an der Form des Anschlags. Wird diese umgedreht, wirkt selbst ein vertrauter Klang fremd, obwohl Tonhöhe und Klangfarbe vollständig erhalten bleiben.</p>
<p>Hall verstärkt den Effekt enorm. In einer normalen Aufnahme folgt die Antwort des Raums dem Klang, der sie ausgelöst hat. Rückwärts kommt dieser Nachklang zuerst: Du hörst einen anschwellenden Raum und erst danach das, was den Klang erzeugt hat. Diese Reihenfolge kommt in der physischen Welt nie vor. Produzenten nutzen das seit sechzig Jahren gezielt. Ein umgekehrter Beckenschlag ergibt den typischen Riser vor einem Refrain, ein umgekehrter Klavierakkord klingt, als würde etwas ankommen.</p>
<h2>Nur einen Abschnitt umkehren</h2>
<p>Umfasst die Auswahl nur einen Teil der Datei, wird das Audio außerhalb unverändert kopiert und nur der markierte Abschnitt umgedreht. Dadurch entstehen zwei Nahtstellen, und an Nahtstellen entstehen Klicks: An jeder Grenze springt das Signal, das vorher durchgehend war, innerhalb eines Samples von einem Wert auf einen anderen. An jeder Nahtstelle sorgt eine leistungsgleiche Blende von fünf Millisekunden dafür, dass dieser Sprung verschwindet. Sie ist viel zu kurz, um gehört zu werden, und lang genug gegen das Klicken. Das Ergebnis wird dadurch etwa eine Hundertstelsekunde kürzer als die Quelle.</p>
<p>Ein praktischer Hinweis: Ein umgekehrter Abschnitt mitten in vorwärts laufendem Audio wirkt immer wie ein deutlicher Effekt, nicht wie ein Schnitt, den man verstecken kann. Soll er gewollt klingen, setze die Grenzen dorthin, wo sich die Musik ohnehin ändert: an den Anfang eines Takts, auf einen Schlag, in die Lücke zwischen zwei Wörtern. Nicht mitten in einen gehaltenen Ton. Für andere Klangspiele kannst du danach <a href="/speed-changer">die Geschwindigkeit ändern</a> oder <a href="/pitch-shifter">die Tonhöhe ändern</a>.</p>`,
} satisfies ToolLocale<Ui>;
