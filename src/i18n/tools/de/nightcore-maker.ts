import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/nightcore-maker.strings';

export default {
  slug: 'nightcore-maker',
  name: 'Nightcore Maker',
  title: 'Nightcore Maker online: Nightcore-Songs kostenlos machen',
  description:
    'Der Nightcore Maker macht jedes Lied schneller und höher, mit Vorschau in Echtzeit. Kostenlos, ohne Anmeldung, ohne Wasserzeichen, nichts wird hochgeladen.',
  tagline: 'Schneller und höher in einem Schritt. Was du hörst, wird heruntergeladen.',
  short: 'Lieder schneller und höher machen, im klassischen Nightcore-Stil.',
  keywords: [
    'nightcore maker',
    'online nightcore maker',
    'nightcore maker mp3',
    'nightcore erstellen',
    'nightcore machen',
    'sped up song machen',
    'lied schneller machen',
  ],
  steps: [
    'Zieh das Lied auf die Seite. Es wird im Tab dekodiert, es gibt also keinen Upload, keine Warteschlange und kein Wasserzeichen.',
    'Lass die Rate für den klassischen Klang bei 1,25x oder wähle „Dezent“ oder „Hyper“. Die Anzeige zeigt dir, wie weit sich die Tonhöhe verschiebt und wie lang der Titel wird.',
    'Spiel das Ergebnis unter den Reglern ab. Die Vorschau ist bereits das echte Ergebnis: Audio zu beschleunigen ist so einfach, dass es laufend berechnet wird. Was du hörst, wird auch heruntergeladen.',
    'Stell nach, bis der Gesang sitzt, wie du willst. Um 1,2x wirkt er energisch, bei 1,4x klingt er nach einer anderen Person.',
    'Lade das Ergebnis als MP3 herunter und zieh es direkt in dein Videoschnittprogramm.',
  ],
  faq: [
    {
      q: 'Ist Nightcore einfach ein schneller abgespieltes Lied?',
      a: 'Im Kern ja. Aber schneller im Sinne eines Bands oder einer Platte, die zu schnell läuft, sodass die Tonhöhe mit dem Tempo steigt. Diese Kopplung erzeugt die helle, schwerelose Stimme, auf der der Stil aufbaut. Ein höheres Tempo mit gleicher Tonhöhe ergibt nur eine gehetzte Version des Originals, kein Nightcore.',
    },
    {
      q: 'Welche Rate gilt als richtiges Nightcore?',
      a: 'Die meisten klassischen Uploads liegen zwischen 1,2x und 1,3x, und genau dort startet dieses Werkzeug. Unter etwa 1,15x klingt es eher nach einem Abspielfehler als nach einem bewussten Stil. Über 1,4x wird der Gesang dünn und der Bass verschwindet. Manche wollen das, die meisten nicht.',
    },
    {
      q: 'Warum singt die Person höher, obwohl ich nur die Geschwindigkeit geändert habe?',
      a: 'Weil Tonhöhe nichts anderes ist als die Zahl der Wiederholungen der Wellenform pro Sekunde. Liest du dieselben Samples 25 % schneller aus, endet jeder Zyklus 25 % früher, und jede Frequenz der Aufnahme steigt um genau dieses Verhältnis. Eine Rate von 1,25x ergibt etwa 3,9 Halbtöne, fast eine große Terz, für alle Stimmen gleichzeitig.',
    },
    {
      q: 'Was ist der Unterschied zu den „Sped up“-Versionen auf Streamingdiensten?',
      a: 'Technisch meist wenig. Die meisten offiziellen Sped-up-Edits nutzen dieselbe gekoppelte Änderung von Tempo und Tonhöhe, nur sanfter, oft 1,1x bis 1,2x, und werden danach gemischt und gemastert. Nightcore ist die ältere, extremere Fassung derselben Idee und bringt die optischen Gewohnheiten seiner Szene mit: Anime-Bilder, ein Standbild, der ganze Titel statt eines Ausschnitts von fünfzehn Sekunden.',
    },
    {
      q: 'Welche Lieder eignen sich am besten?',
      a: 'Alles, was schon auf einem gleichmäßigen Four-on-the-Floor-Puls aufbaut: Eurodance, Trance, Happy Hardcore, der meiste Pop der letzten zwanzig Jahre. Der Stil ist aus dieser Musik entstanden, und solche Arrangements überstehen das Beschleunigen. Langsame Balladen und alles mit einem echten Schlagzeuger zerfallen eher, weil der Groove von einem Menschen in einem bestimmten Tempo gespielt wurde und sich nicht skalieren lässt.',
    },
    {
      q: 'Verliert ein beschleunigter Titel an Qualität?',
      a: 'Die Geschwindigkeitsänderung selbst entfernt nichts. Es ist ein reines Neuabtasten, kein Detail geht verloren. Der einzige Verlust ist der übliche beim Dekodieren einer MP3 und dem Kodieren einer neuen, und der ist bei einem Durchgang mit 192 kbps oder mehr nicht hörbar. Exportiere als WAV, wenn du danach weiter bearbeiten willst.',
    },
    {
      q: 'Wie mache ich die umgekehrte Version?',
      a: 'Ein Lied zu verlangsamen und tiefer zu machen, ist der Stil „Slowed + Reverb“, der hier eine eigene Seite hat. Manche nennen die reine verlangsamte Version Daycore. Es ist derselbe Vorgang mit einer Rate unter 1, und der Slowed + Reverb Maker fügt den Raumklang hinzu, der meist dazugehört.',
    },
  ],
  ui: {
    suffix: 'nightcore',
    title: 'Nightcore-Rate',
    titleHint: 'Geschwindigkeit und Tonhöhe bewegen sich zusammen, das ist der Effekt.',
    rate: 'Rate',
    rateNum: 'Faktor der Nightcore-Rate',
    presets: 'Voreinstellungen',
    presetSubtle: 'Dezent',
    presetClassic: 'Klassisch',
    presetHyper: 'Hyper',
    pitchRise: 'Anstieg der Tonhöhe',
    semitonesUp: '+{n} Halbtöne',
    pitchHint: 'Zwölf Halbtöne wären eine ganze Oktave.',
    newLength: 'Neue Länge',
    lengthEmpty: 'Lade einen Titel, um die neue Laufzeit zu sehen.',
    lengthWas: 'Vorher {time}.',
  },
  prose: `<h2>Woher Nightcore kommt</h2>
<p>Der Name gehört einem norwegischen Duo. 2002 gründeten zwei Schüler, Thomas S. Nilsen und Steffen Ojala Søderholm, ein Projekt namens Nightcore und veröffentlichten eine Reihe von Eurodance-Titeln, die sie beschleunigt und höher gestimmt hatten. Es war ebenso Schulprojekt wie Veröffentlichung. Die Dateien machten die Runde, die Idee überlebte das Projekt, und Ende der 2000er meinte „Nightcore“ nicht mehr dieses Duo, sondern die Bearbeitung selbst: ein Lied nehmen, etwa ein Viertel schneller abspielen, die Stimmen steigen lassen und das Ganze über einem Standbild hochladen.</p>
<p>Lange Zeit gehörte das zu den zuverlässig beliebtesten Dingen, die man auf YouTube posten konnte. Die Gewohnheiten verfestigten sich, Anime-Bilder, ein Standbild, der ganze Titel statt eines Ausschnitts, und der Klang verbreitete sich weit über den Eurodance hinaus, mit dem er begann. Die aktuelle Welle offizieller „Sped up“-Versionen auf Streamingdiensten ist derselbe Vorgang, nur sanfter eingestellt und mit einem Mastering-Ingenieur.</p>
<h2>Warum Beschleunigen die Tonhöhe hebt</h2>
<p>Eine Aufnahme ist eine Liste von Samplewerten und eine Rate, mit der sie gelesen werden. Liest du die Liste schneller, endet jeder Zyklus der Wellenform früher, und jede Frequenz in der Datei steigt um genau dasselbe Verhältnis. Das ist kein Nebeneffekt, den man korrigieren müsste. Eine Platte mit falscher Drehzahl hat immer genau das gemacht, und es ist der ganze Klang von Nightcore.</p>
<p>Die Menge lässt sich leicht berechnen. Tonhöhe ist logarithmisch, der Anstieg in Halbtönen ist also zwölfmal der Logarithmus zur Basis zwei der Rate. Bei 1,15x sind das etwa 2,4 Halbtöne. Bei 1,25x sind es 3,9, knapp unter einer großen Terz. Bei 1,4x sind es 5,8, fast eine reine Quarte. Die doppelte Geschwindigkeit wäre eine ganze Oktave. Deshalb klingt alles über etwa 1,5x nicht mehr wie eine schnellere Version des Lieds, sondern wie eine ganz andere Aufnahme.</p>
<p>Außerdem bewegen sich die Formanten mit, also die festen Resonanzen von Rachen und Mund, an denen dein Ohr erkennt, wie groß ein Mensch ist. In einer echten Stimme bleiben sie stehen, wenn sich der Ton ändert. Hier steigen sie mit allem anderen, und dein Ohr hört eine kleinere, jüngere Person. Dieser Eindruck macht einen großen Teil der Wirkung des Stils aus, und genau ihn würde eine Streckung mit erhaltener Tonhöhe entfernen.</p>
<h2>Die richtige Rate wählen</h2>
<p>Fang mit 1,25x an. Das ist die Mitte der Tradition und funktioniert bei fast allem ohne weiteres Nachdenken. Geh in Richtung 1,15x, wenn der Gesang schon hoch ist oder das Lied sehr dicht, denn beides lässt den Effekt stärker wirken, als die Zahl vermuten lässt. Geh in Richtung 1,4x bei einem Titel, der von Anfang an langsam war, oder wenn das Ergebnis eindeutig bearbeitet klingen soll.</p>
<p>Bei hohen Raten passieren zwei Dinge. Der Bass wird dünn, weil Kick und tiefe Synths in einen Bereich rutschen, in dem sie weniger Gewicht haben. Und die Percussion klingt spröde, weil die Becken in den obersten Teil des Spektrums wandern. Wenn ein Titel bei 1,4x dünn klingt, geh zurück auf 1,3x und gib mit dem <a href="/bass-booster">Bass Booster</a> etwas Tiefe dazu, statt hier dagegen anzukämpfen. Brauchst du eine Rate außerhalb des Bereichs dieser Seite, deckt <a href="/speed-changer">Audio-Geschwindigkeit ändern</a> 0,25x bis 4x mit derselben Kopplung ab. Für die langsame, tiefe Richtung gibt es den <a href="/slowed-reverb">Slowed + Reverb Maker</a>.</p>`,
} satisfies ToolLocale<Ui>;
