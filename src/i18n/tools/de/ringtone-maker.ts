import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ringtone-maker.strings';

export default {
  slug: 'klingelton-erstellen',
  name: 'iPhone-Klingelton erstellen',
  title: 'Klingelton erstellen fürs iPhone: M4R online, kostenlos',
  description:
    'Klingelton erstellen fürs iPhone: Wähle 30 Sekunden aus einem Lied und lade eine M4R-Datei herunter. Kostenlos, ohne GarageBand, nichts wird hochgeladen.',
  tagline: 'Schneide 30 Sekunden aus einem Lied und bekomme eine fertige M4R-Datei.',
  short: 'Aus einem Lied einen iPhone-Klingelton als M4R-Datei machen.',
  keywords: [
    'klingelton erstellen',
    'klingelton erstellen iphone',
    'klingelton erstellen iphone ohne garageband',
    'm4r erstellen',
    'klingelton aus lied erstellen',
    'iphone klingelton machen',
    'm4r konvertieren',
  ],
  steps: [
    'Zieh das Lied auf die Seite. Es wird direkt von deiner Festplatte gelesen, eine unveröffentlichte Mischung ist hier also genauso privat wie in deinem eigenen Musikordner.',
    'Zieh die Griffe über den Teil, den du willst. Die Auswahl ist auf 30 Sekunden begrenzt, weil iOS nichts Längeres installiert. Das Werkzeug kürzt sie für dich, statt dich das erst nach dem Synchronisieren merken zu lassen.',
    'Spiel die Auswahl mit eingeschalteter Schleife ab und hör auf die erste Sekunde. Ein Klingelton wird fast nur nach seinem Anfang beurteilt. Lass ihn also auf einem Schlag beginnen und nicht mitten in einem Wort.',
    'Schalte das Ausblenden ein, wenn der Ausschnitt mitten in einer Phrase endet, und klicke dann auf „Klingelton herunterladen“, um eine M4R-Datei zu bekommen.',
    'Synchronisiere die M4R-Datei mit dem Finder auf macOS oder mit iTunes auf Windows aufs iPhone. Die vollständige Anleitung erscheint unter dem Werkzeug, sobald die Datei gespeichert ist.',
  ],
  faq: [
    {
      q: 'Warum ist bei 30 Sekunden Schluss?',
      a: 'Das legt iOS fest, nicht diese Seite. Ein Ton über 30 Sekunden wird beim Synchronisieren angenommen, taucht aber nie unter Einstellungen → Töne & Haptik auf, und du suchst den Fehler in einer Datei, die nie funktionieren konnte. Das Werkzeug begrenzt die Auswahl deshalb gleich. Darum folgt der Endgriff deinem Mauszeiger nicht mehr, sobald du eine halbe Minute erreichst.',
    },
    {
      q: 'Was ist eine M4R-Datei eigentlich?',
      a: 'Ein AAC-Audiostream in einem MP4-Container, Byte für Byte dasselbe wie eine M4A-Datei. iOS entscheidet allein an der Dateiendung, ob eine Datei ein Lied oder ein Klingelton ist. Darum funktioniert es, eine M4A-Datei in M4R umzubenennen, eine MP3-Datei aber nicht. Der Container muss von Anfang an MP4 sein.',
    },
    {
      q: 'Kann ich den Klingelton direkt auf dem iPhone installieren?',
      a: 'Nein, und das kann auch sonst niemand. Safari auf iOS lädt die .m4r-Datei problemlos in die Dateien-App, aber iOS bietet keinen Weg von dort in die Liste der Klingeltöne. Die einzigen beiden unterstützten Wege sind das Synchronisieren von einem Computer oder der Import in GarageBand auf dem iPhone mit Teilen → Klingelton. Jede Website, die etwas anderes behauptet, beschreibt einen Schritt, den es nicht gibt.',
    },
    {
      q: 'Warum dauert dieses Werkzeug länger als „Audio schneiden“?',
      a: 'Browser haben einen AAC-Decoder, aber keinen AAC-Encoder. Für eine echte M4R-Datei braucht es also einen eigenen Encoder. Der erste Export lädt eine WebAssembly-Version von ffmpeg herunter, etwa 31 MB, und der Browser speichert sie danach im Cache, ein zweiter Klingelton wird also sofort exportiert. Ein iPhone mit einer älteren Version als iOS 16.4 kann diese Version nicht ausführen. Dort nutzt die Seite nur den AAC-Encoder aus ffmpeg, ein Download von etwa 200 KB, der dieselbe M4R-Datei schreibt. Dein Audio verlässt dein Gerät trotzdem nie: Der Code kommt zur Datei, nicht umgekehrt.',
    },
    {
      q: 'Woher kommt der Name in der Liste der Klingeltöne?',
      a: 'Aus dem Dateinamen ohne Endung. Der Download heißt wie deine Quelldatei mit angehängtem „-klingelton“. Benenne die Datei also vor dem Synchronisieren um, wenn du in der Liste etwas Kürzeres sehen willst. Später auf dem iPhone umbenennen geht nicht, ohne neu zu synchronisieren.',
    },
    {
      q: 'Funktioniert eine M4R-Datei auf einem Android-Handy?',
      a: 'Nein. Android erkennt die Endung nicht, und die meisten Auswahlmenüs für Klingeltöne zeigen die Datei gar nicht an. Nimm stattdessen „Android-Klingelton erstellen“. Das Werkzeug erzeugt eine MP3-Datei und hat kein Längenlimit.',
    },
    {
      q: 'Kann ich dieselbe Datei als Nachrichtenton oder Wecker nutzen?',
      a: 'Ja. Töne, die aufs iPhone synchronisiert wurden, erscheinen in jeder Tonliste. Dieselbe M4R-Datei lässt sich also unter Klingelton, Nachrichtenton oder Neue Voicemail auswählen. Für einen Nachrichtenton schneide eher zwei oder drei Sekunden aus. Ein Hinweis von 30 Sekunden, der den ganzen Arbeitstag wiederholt wird, nervt schnell.',
    },
  ],
  ui: {
    suffix: 'klingelton',
    action: 'Klingelton herunterladen',
    title: 'Klingelton',
    selectionHint: 'Zieh die Griffe oder tippe genaue Zeiten ein.',
    start: 'Anfang',
    end: 'Ende',
    length: 'Länge',
    lengthHint: 'Höchstens 30 Sekunden. iOS zeigt längere Töne nicht an.',
    fadeOut: 'Am Ende ausblenden',
    fadeLength: 'Länge des Ausblendens',
    fadeLengthAria: 'Länge des Ausblendens in Sekunden',
    limitTitle: 'Auf 30 Sekunden gekürzt',
    limitBody:
      'iOS installiert nur Klingeltöne mit höchstens 30 Sekunden. Alles Längere wird ohne Fehlermeldung synchronisiert und erscheint dann nie in der Tonliste. Darum wird die Auswahl hier begrenzt. Verschieb den Anfangsgriff, um zu wählen, welche 30 Sekunden du behältst.',
    encoderNote:
      'M4R braucht einen echten AAC-Encoder, und Browser haben keinen. Der erste Export lädt einen herunter (etwa 31 MB, oder 200 KB auf iPhones mit einer älteren Version als iOS 16.4) und speichert ihn im Cache, der nächste Klingelton geht also sofort. Dein Audio wird trotzdem nie hochgeladen.',
    installHeading: 'Den Klingelton auf dem iPhone installieren',
    installWarn:
      'Auf iOS gibt es keinen Weg, einen eigenen Klingelton aus dem Browser zu installieren. Safari kann die .m4r-Datei in der Dateien-App speichern, aber iOS bietet von dort keinen Weg in die Liste der Klingeltöne. Du brauchst entweder einen Computer oder GarageBand. Beide Wege stehen unten.',
    macHeading: 'Mit einem Mac (macOS Catalina 10.15 oder neuer)',
    macSteps: [
      'Kopiere die .m4r-Datei auf den Mac, falls du sie woanders heruntergeladen hast.',
      'Verbinde das iPhone per Kabel und öffne den Finder. Das iPhone erscheint in der Seitenleiste unter „Orte“. Klicke darauf und vertraue dem Computer, wenn du gefragt wirst.',
      'Zieh die .m4r-Datei aus dem Finder direkt auf das iPhone in der Seitenleiste. Sie wird in ein, zwei Sekunden kopiert. Einen eigenen Tab „Töne“ gibt es im Finder nicht.',
      'Öffne auf dem iPhone Einstellungen → Töne & Haptik → Klingelton. Der neue Ton steht ganz oben in der Liste, über den eingebauten Tönen.',
    ],
    windowsHeading: 'Mit Windows oder macOS Mojave und älter',
    windowsSteps: [
      'Installiere iTunes oder unter Windows 11 die App „Apple Geräte“ und öffne sie.',
      'Verbinde das iPhone und klicke in der Symbolleiste auf das Gerätesymbol.',
      'Wähle in der Seitenleiste „Töne“ und zieh die .m4r-Datei in die Liste der Töne.',
      'Klicke auf „Synchronisieren“. Wenn es fertig ist, wähle den Ton auf dem iPhone unter Einstellungen → Töne & Haptik → Klingelton.',
    ],
    phoneHeading: 'Ganz ohne Computer',
    phoneSteps: [
      'Installiere GarageBand aus dem App Store. Die App ist kostenlos, und das ist der einzige von Apple unterstützte Weg ohne Kabel.',
      'GarageBand importiert keine .m4r-Dateien. Wandle deinen Ausschnitt vorher mit „Audio konvertieren“ in M4A oder MP3 um und speichere ihn in der Dateien-App.',
      'Erstelle ein leeres Projekt mit dem Audio-Recorder, öffne den Loop-Browser (das Schleifensymbol), wähle „Dateien“ und hol den Ausschnitt herein.',
      'Geh zurück zu „Meine Songs“, halte das Projekt gedrückt, wähle Teilen → Klingelton, gib einen Namen ein und tippe auf „Exportieren“. GarageBand hat dasselbe Limit von 30 Sekunden und bietet an, für dich zu kürzen.',
    ],
    renameHint:
      'Der Name in der Liste der Klingeltöne ist der Dateiname ohne Endung. Benenne die Datei also vor dem Synchronisieren um, wenn du etwas Kürzeres willst.',
  },
  prose: `<h2>Was eine M4R-Datei wirklich ist</h2>
<p>Eine M4R-Datei ist ein AAC-Audiostream in einem MP4-Container, also dasselbe wie eine M4A-Datei, nur mit drei anderen Buchstaben am Ende. iOS schaut nie in die Datei hinein, um zu entscheiden, was sie ist. Es schaut auf die Endung. Darum funktioniert es, eine M4A-Datei in M4R umzubenennen, eine MP3-Datei aber nicht. Und darum ist das ganze Klingelton-Format weniger ein Format als eine Namenskonvention, die sich gehalten hat. Für ein Android-Handy brauchst du keine M4R-Datei: Dort reicht eine MP3, die du mit <a href="/android-ringtone-maker">Android-Klingelton erstellen</a> bekommst.</p>
<p>Daraus folgt ein Kodierschritt. Jeder Browser kann AAC dekodieren, weil er Videos abspielen muss, aber keiner stellt JavaScript einen AAC-Encoder zur Verfügung. Für eine echte M4R-Datei braucht es also einen eigenen Encoder, und diese Seite lädt beim ersten Export eine WebAssembly-Version von ffmpeg. Das ist ein größerer Download, und er passiert nur einmal. Danach hält der Browser ihn im Cache. Dekodieren, Schneiden und Ausblenden passieren schon vorher sofort, und das Audio verlässt den Tab nie: Der Encoder kommt zu deiner Datei, nicht deine Datei zu einem Server.</p>
<h2>30 Sekunden wählen, die als Klingelton funktionieren</h2>
<p>Ein Klingelton ist kein kurzes Lied. Man hört ihn aus einer Hosentasche, meist quer durch einen Raum, und fast immer kürzer, als er dauert. Die meisten nehmen einen Anruf innerhalb von fünf oder sechs Sekunden an oder schalten ihn stumm. Alles, was zählt, steht am Anfang.</p>
<p>Darum solltest du auf einem betonten Schlag beginnen, mit etwas, das sofort erkennbar ist: eine Gesangszeile, ein Riff, ein Drop. Lange Intros, gehaltene Töne und langsame Steigerungen sind verschwendet, weil der Anruf angenommen wird, bevor sie sich auflösen. Fang nicht auf einem Atemzug oder einer Pause an, das wirkt wie eine Verzögerung im Telefon und nicht wie ein Teil der Musik. Spiel die Auswahl beim Probehören in Schleife ab, dafür ist der Schleifen-Knopf im Player da, und hör gezielt auf die Naht, an der das Ende wieder auf den Anfang trifft.</p>
<p>Das Ausblenden ist weniger wichtig, als du denkst, weil ein Klingelton selten bis zum Ende läuft. Es lohnt sich aber, wenn ein Ausschnitt mitten in einer Phrase endet. Zwei Sekunden reichen, damit ein beliebiger Schnitt gewollt klingt, ohne den Teil zu schlucken, den du ausgewählt hast.</p>
<h2>Warum iOS das schwieriger macht als nötig</h2>
<p>Android behandelt einen Klingelton als ganz normale Audiodatei: Leg eine MP3 irgendwohin, wo das Handy sie sieht, wähle sie aus, fertig. iOS behandelt Töne als synchronisierte Gerätebibliothek. Eine Datei auf dem iPhone ist also erst ein Ton, wenn etwas dem System sagt, dass sie einer ist. Und nichts in iOS tut das. Die Dateien-App kann es nicht, Safari kann es nicht, und keine Webseite kann es, egal was ihre Anleitung behauptet.</p>
<p>Die beiden Wege, die Apple unterstützt, sind das Synchronisieren von einem Computer, das auf Mac und PC gleich funktioniert, sobald du das richtige Fenster gefunden hast, und GarageBand auf dem iPhone, das jedes Projekt als Klingelton exportieren kann. Keiner der beiden ist schwierig. Beide sind unnötige Schritte, die es nur gibt, weil Klingeltöne zu den letzten Ecken von iOS gehören, die nie vom Modell der Synchronisierung mit dem Computer weggekommen sind.</p>`,
} satisfies ToolLocale<Ui>;
