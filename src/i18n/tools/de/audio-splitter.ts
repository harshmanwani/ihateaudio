import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-splitter.strings';

export default {
  slug: 'audio-splitten',
  name: 'Audio splitten',
  title: 'Audio splitten: MP3 online in mehrere Teile teilen',
  description:
    'Audio splitten im Browser: eine MP3- oder WAV-Datei in gleiche Teile, feste Längen oder an jeder Stille aufteilen. Kostenlos und ohne Upload.',
  tagline: 'Teile eine lange Aufnahme in mehrere Dateien, nach Anzahl, Länge oder Stille.',
  short: 'Eine Audiodatei in gleiche Teile, feste Längen oder an Pausen aufteilen.',
  keywords: [
    'audio splitten',
    'mp3 splitten',
    'mp3 in mehrere tracks teilen',
    'audio datei aufteilen',
    'audiodatei aufteilen',
    'mp3 aufteilen',
    'mp3 splitten online',
  ],
  steps: [
    'Ziehe die Datei, die du aufteilen willst, auf die Seite. Eine Aufnahme von zwei Stunden öffnet sich so schnell wie eine von zwei Minuten, weil sie von deiner Festplatte gelesen und nicht an einen Server geschickt wird.',
    'Lege fest, wo die Schnitte hinkommen: eine feste Anzahl gleicher Teile, eine feste Länge pro Teil oder ein Schnitt an jeder stillen Stelle der Aufnahme.',
    'Lies die Zusammenfassung, bevor du splittest. Sie zeigt, wie viele Teile entstehen und wie lang jedes ungefähr ist, und sie ändert sich, während du die Regler bewegst.',
    'Klicke auf „Datei splitten“. Jeder Teil erscheint in einer Liste mit eigenem Download-Knopf, nummeriert in Abspielreihenfolge.',
  ],
  faq: [
    {
      q: 'Welche der drei Methoden soll ich nehmen?',
      a: 'Gleiche Teile, wenn die Anzahl wichtiger ist als die Grenzen, zum Beispiel eine 60-Minuten-Datei in vier Uploads zu je 15 Minuten. Feste Länge, wenn eine Plattform eine harte Grenze setzt, etwa 10 Minuten. Stille, wenn die Aufnahme eine echte Struktur hat, etwa einzelne Fragen in einem Interview oder Titel, die durch Applaus getrennt sind.',
    },
    {
      q: 'Der Stille-Modus findet keine oder nur eine Pause. Warum?',
      a: 'Der Schwellenwert wird in dBFS gemessen. 0 ist das Lauteste, was eine Datei enthalten kann, alles Reale liegt im negativen Bereich. Der Raumklang einer normalen Innenaufnahme liegt bei etwa -50 dBFS. Ein Schwellenwert von -45 erfasst ihn also, einer von -60 erfasst nichts. Erhöhe den Schwellenwert, bis die Anzahl stimmt, und verkürze die Mindestlänge der Pause, wenn die Pausen in deiner Aufnahme kurz sind.',
    },
    {
      q: 'Kann ich einen durchgehenden DJ-Mix in einzelne Titel splitten?',
      a: 'Nach Länge ja, nach Stille nein. Ein beatgematchter Mix ist gerade so gebaut, dass es keine Lücken gibt, der Detektor findet also nichts. Dasselbe gilt für ein Live-Album mit Applaus zwischen den Songs, denn Applaus ist viel zu laut, um als Stille zu gelten. Such die Übergänge in solchen Fällen nach Gehör und schneide sie mit Audio schneiden.',
    },
    {
      q: 'Wie heißen die einzelnen Teile?',
      a: 'Jeder bekommt den ursprünglichen Dateinamen plus „-teil-1“, „-teil-2“ und so weiter. Ab zehn Teilen werden die Zahlen mit Nullen aufgefüllt („teil-01“ bis „teil-12“), damit Dateimanager und Player sie richtig sortieren und Teil 10 nicht direkt hinter Teil 1 landet.',
    },
    {
      q: 'Geht an den Schnittpunkten etwas verloren?',
      a: 'Nein. Die Schnitte liegen auf exakten Sample-Positionen, und die Teile schließen ohne Überlappung und ohne Lücke aneinander an. Fügst du sie mit Audio zusammenfügen wieder zusammen, entsteht das Original Sample für Sample, sofern du verlustfrei exportierst. Bei MP3 bekommt jeder Teil einen Kodierdurchgang, genau wie bei einem einzelnen MP3-Export.',
    },
    {
      q: 'Kann ich alle Teile auf einmal herunterladen?',
      a: 'Jeder Teil hat seinen eigenen Knopf, also ein Klick pro Datei. Browser machen viele Downloads absichtlich umständlich. Die meisten fragen nach der zweiten oder dritten Datei kurz hintereinander um Erlaubnis. Erlaube es einmal, dann laufen die übrigen durch.',
    },
    {
      q: 'Ich wollte den linken und rechten Kanal trennen, nicht die Zeitachse.',
      a: 'Das ist eine andere Aufgabe, dafür gibt es das Werkzeug Stereo in Mono umwandeln. Dieses hier schneidet entlang der Zeit, das andere entlang der Kanäle: Du bekommst eine Datei mit allem, was links war, und eine mit allem, was rechts war.',
    },
  ],
  ui: {
    suffix: 'teil',
    action: 'Datei splitten',
    howTo: 'So wird geteilt',
    howToHint: 'Jedes Stück wird direkt aus den Original-Samples kopiert, ohne Umrechnung.',
    method: 'Methode',
    equal: 'Gleiche Teile',
    length: 'Feste Länge',
    silence: 'An jeder Stille',
    parts: 'Anzahl der Teile',
    partLength: 'Länge jedes Teils',
    partLengthNum: 'Länge jedes Teils in Sekunden',
    threshold: 'Gilt als Stille unter',
    thresholdNum: 'Schwellenwert für Stille in Dezibel relativ zur Vollaussteuerung',
    gap: 'Pause dauert mindestens',
    gapNum: 'Mindestlänge der Pause in Sekunden',
    planEmpty: 'Mit diesen Einstellungen gibt es nichts zu teilen.',
    sizeEach: 'je {size}',
    sizeRange: 'je {min} bis {max}',
    partsOne: '{n} Teil',
    partsOther: '{n} Teile',
    plan: '{parts}, {sizes}. Ziehe einen Schnittpunkt, um ihn zu verschieben, doppelklicke auf die Wellenform, um einen hinzuzufügen, oder drücke ×, um einen zu entfernen.',
    crowded: 'Das sind viele einzelne Downloads. Dein Browser fragt eventuell zwischendurch um Erlaubnis.',
  },
  prose: `<h2>Drei Wege, eine Datei zu teilen</h2>
<p>Dieses Werkzeug zerlegt eine Aufnahme in mehrere Dateien. Willst du nur einen Ausschnitt behalten oder ein Stück entfernen, nimm <a href="/audio-trimmer">Audio schneiden</a>. Beim Splitten ist die spannende Frage nicht, <em>wie</em> geschnitten wird, sondern <em>wo</em>. Der Schnitt selbst ist trivial: Ein Bereich von Samples wird in eine neue Datei kopiert. Die drei Methoden unterscheiden sich also nur darin, wie die Grenzen gewählt werden, und jede beantwortet eine andere Frage.</p>
<p>Gleiche Teile beantwortet „Ich brauche das in <em>n</em> Stücken“: Du legst die Anzahl fest, die Längen ergeben sich daraus. Feste Länge beantwortet „Kein Teil darf länger als <em>x</em> sein“: Du legst die Dauer fest, die Anzahl ergibt sich, und am Ende bleibt ein kürzerer Rest. Stille beantwortet „Schneide dort, wo die Aufnahme schon Nahtstellen hat“. Nur diese Methode hört auf das Audio statt auf die Uhr.</p>
<h2>Wie die Stille-Erkennung einen Schnitt setzt</h2>
<p>Die Datei wird in Fenstern von 20 Millisekunden gescannt, und der RMS-Pegel jedes Fensters wird mit deinem Schwellenwert verglichen. 20 Millisekunden sind kurz genug, um einen Atemzug zu bemerken, und lang genug, dass einzelne Nulldurchgänge einer normalen Wellenform nicht als Stille gelten. Eine Folge leiser Fenster wird zur möglichen Pause, zählt aber nur, wenn sie mindestens so lang ist wie deine Mindestlänge. So wird eine Pause von zwei Sekunden zwischen zwei Sprechern nicht mit der Zehntelsekunde zwischen zwei Wörtern verwechselt.</p>
<p>Der Schnitt kommt in die Mitte jeder Pause, nicht an ihren Anfang oder ihr Ende. So behalten beide Nachbarteile die Hälfte der Pause: Der Teil davor endet nicht abrupt, und der Teil danach beginnt nicht ohne Anlauf mit der ersten Silbe. Eine Kleinigkeit, aber dadurch klingen die Stücke wie Aufnahmen und nicht wie Fragmente.</p>
<p>Der wichtigste Regler ist der Schwellenwert. Er steht in dBFS, Dezibel relativ zur Vollaussteuerung. 0 ist das Maximum, das eine digitale Datei halten kann, jeder echte Pegel ist negativ. Leiser Raumklang liegt bei etwa -50, eine rauschende Handyaufnahme eher bei -35, eine sauber aufgenommene Studiospur unter -60. Bekommst du keine Schnitte, liegt dein Schwellenwert unter dem Raumklang. Erhöhe ihn, bis die Anzahl plausibel ist.</p>
<h2>Was jeder Teil mitbekommt</h2>
<p>Jedes Stück hat dieselbe Abtastrate, Bittiefe und Kanalzahl wie die Quelle, weil die Samples kopiert und nicht neu berechnet werden. Die Teile lassen sich deshalb exakt wieder zusammensetzen: Gib sie in der richtigen Reihenfolge in <a href="/audio-joiner">Audio zusammenfügen</a>, und du bekommst die Originaldatei zurück, sofern du verlustfrei exportiert hast. Als MP3 bekommt jeder Teil einen Kodierdurchgang, derselbe eine Durchgang wie bei jedem normalen MP3-Export.</p>
<p>Ein praktischer Hinweis: Viele Teile bedeuten viele Downloads, und Browser bremsen das. Ab etwa zwanzig Teilen wird es mühsam. Brauchst du hundert Clips aus einer Datei, ist es angenehmer, in mehreren Durchgängen nach Länge zu splitten. Für lange Pausen in Sprachaufnahmen, die du nicht als Schnittpunkt, sondern gar nicht haben willst, gibt es <a href="/silence-remover">Stille entfernen</a>.</p>`,
} satisfies ToolLocale<Ui>;
