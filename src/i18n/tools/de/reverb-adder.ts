import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/reverb-adder.strings';

export default {
  slug: 'hall-hinzufuegen',
  name: 'Hall hinzufügen',
  title: 'Hall hinzufügen online: Halleffekt für MP3 und WAV',
  description:
    'Füge Audio echten Faltungshall hinzu, vom kleinen Raum bis zur Kathedrale. Mit Nachhall, Mix und Pre-Delay. Kostenlos, ohne Upload, ohne Anmeldung.',
  tagline: 'Setz deine Aufnahme in einen Raum. Alles wird in deinem Browser berechnet.',
  short: 'Hall hinzufügen, vom kleinen Raum bis zur Schlucht, mit Pre-Delay.',
  keywords: [
    'hall hinzufügen',
    'audio hall hinzufügen online',
    'mp3 hall hinzufügen',
    'hall effekt',
    'hall hinzufuegen',
    'reverb online',
    'halleffekt',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite. Dein Browser dekodiert sie, und sie bleibt auf deinem Rechner. Nichts wird irgendwohin geschickt.',
    'Wähle einen Raum. „Kleiner Raum“ und „Studio“ halten die Quelle nah und präsent. „Saal“, „Kathedrale“ und „Schlucht“ schieben sie weiter nach hinten und lassen die Hallfahne länger stehen.',
    'Spiel das Ergebnis unter den Reglern ab, um den Hall über die ganze Datei zu hören. Stell dann Nachhallzeit, Mix und Pre-Delay ein, bis der trockene Klang noch klar durch den Hall dringt.',
    'Wähle ein Format und klicke auf Herunterladen. Die exportierte Datei ist etwas länger als das Original, weil die Hallfahne vollständig geschrieben und nicht abgeschnitten wird.',
  ],
  faq: [
    {
      q: 'Was ändert das Pre-Delay eigentlich?',
      a: 'Es ist die Lücke zwischen dem Direktschall, der dich erreicht, und der ersten Reflexion, die danach kommt. Dein Gehör verschmilzt alles innerhalb der ersten etwa 30 Millisekunden zu einem einzigen Ereignis. Ein Pre-Delay in diesem Bereich lässt ein Wort also zu Ende gehen, bevor der Raum antwortet. Steht es auf null, beginnen die Reflexionen direkt über den Konsonanten, und genau das macht eine Stimme in einem großen Raum zu Brei.',
    },
    {
      q: 'Warum ist die heruntergeladene Datei länger als die, die ich hineingezogen habe?',
      a: 'Weil die Hallfahne Platz braucht. Ein Saal mit 2,5 Sekunden fügt etwa 2,5 Sekunden nach dem letzten Sample des Originals hinzu, „Schlucht“ fügt acht hinzu. Würde die Datei bei der ursprünglichen Länge enden, bräche der Hall abrupt ab, und das klingt viel schlechter als ein paar Sekunden mehr.',
    },
    {
      q: 'Ist das ein echter Faltungshall?',
      a: 'Ja, in dem Sinn, dass dein Audio mit einer Impulsantwort gefaltet wird und die Tiefe nicht mit einem Netz aus Delays vorgetäuscht wird. Die Impulsantwort wird hier erzeugt, als abklingendes Rauschen, das zum Ende hin dunkler wird, und nicht in einem echten Gebäude aufgenommen. Dafür verzichtest du auf den Charakter eines bestimmten berühmten Saals und bekommst eine Nachhallzeit, die du stufenlos von 0,2 bis 8 Sekunden einstellen kannst.',
    },
    {
      q: 'Wie viel Mix ist zu viel?',
      a: 'Für Sprache reichen meist 15 bis 25 Prozent, für ein Soloinstrument kannst du bis 40 gehen. Eine zuverlässige Probe: Hör einmal zu und frag dich, was dir zuerst aufgefallen ist. War es der Hall und nicht die Darbietung, ist der Wert zu hoch. Ein Drittel weniger klingt am nächsten Tag fast immer besser.',
    },
    {
      q: 'Kann ich damit Hall aus einer Raumaufnahme entfernen?',
      a: 'Nein. Dieses Werkzeug fügt nur Hall hinzu. Hall zu entfernen ist ein wirklich schwieriges Umkehrproblem, denn die Reflexionen stecken in denselben Samples wie der Direktschall. Die Werkzeuge, die es versuchen, sind KI-Modelle, die weit mehr Rechenleistung brauchen als ein Browser-Tab. Näher am Mikrofon neu aufzunehmen schlägt jede Bearbeitung.',
    },
    {
      q: 'Meine Quelle ist mono. Ist der Hall trotzdem stereo?',
      a: 'Die Impulsantwort hat zwei dekorrelierte Kanäle, die Hallfahne verteilt sich also auch bei einer Mono-Quelle über das Stereobild. Der Export behält aber die Kanalzahl deiner Eingabe. Aus einer Mono-Datei wird wieder eine Mono-Datei, und diese Breite fällt zusammen. Wandle die Datei vorher in Stereo um, wenn du die Breite willst.',
    },
    {
      q: 'Soll ich Hall vor oder nach der Kompression hinzufügen?',
      a: 'Danach, in fast jedem Fall. Ein Kompressor hinter dem Hall behandelt die Hallfahne wie Signal und pumpt den Raum in den Pausen zwischen den Sätzen hoch. Das ist der typische Klang eines schlecht bearbeiteten Voice-overs. Bring die trockene Aufnahme zuerst auf Pegel und komprimiere sie, dann setz sie in einen Raum.',
    },
  ],
  ui: {
    suffix: 'hall',
    space: 'Raum',
    spaceHint: 'Die Hallfahne ist die Form, die diese drei Regler ergeben.',
    tailReaches: 'Hallfahne reicht bis',
    room: 'Raum',
    roomSmall: 'Kleiner Raum, 0,6 s, nah und trocken',
    roomStudio: 'Studio, 1,2 s, ein wenig Luft',
    roomHall: 'Saal, 2,5 s, Konzertbühne',
    roomCathedral: 'Kathedrale, 5 s, Stein und Weite',
    roomCanyon: 'Schlucht, 8 s, riesig',
    roomCustom: 'Eigene Einstellung',
    decay: 'Nachhallzeit',
    decayNum: 'Nachhallzeit in Sekunden',
    mix: 'Mix',
    mixNum: 'Hallanteil in Prozent',
    preDelay: 'Pre-Delay',
    preDelayNum: 'Pre-Delay in Millisekunden',
    tailNote: 'Der Export läuft etwa {n} Sekunden über das Ende des Originals hinaus, damit die Hallfahne nicht abgeschnitten wird.',
    mapDry: 'trocken',
    verdictWet:
      'Ab etwa 60 % Hallanteil führt der trockene Klang nicht mehr, und das Ergebnis wirkt wie ein Effekt statt wie ein Raum.',
    verdictPreDelay:
      'Ein langes Pre-Delay hält den trockenen Klang frei von der Hallfahne. So bleibt Gesang auch in einem großen Raum verständlich.',
    verdictLong:
      'Ein so langer Nachhall ist Kathedralen-Gebiet. Gut für eine Fläche, schwierig für alles mit Worten.',
    verdictDefault:
      'Die Lücke vor der Hallfahne ist das Pre-Delay. Die schattierte Form ist das, was ein einzelner Schlag hinterlässt.',
  },
  prose: `<h2>Was ein Faltungshall macht</h2>
<p>Ein Raum fügt einem Klang keinen Effekt hinzu. Er fügt Tausende Kopien davon hinzu. Jede Fläche wirft den Klang ein paar Millisekunden später zu dir zurück, diese Reflexionen treffen auf andere Flächen, und nach einem Bruchteil einer Sekunde hörst du einen dichten Teppich aus verzögerten, gefilterten Kopien, die aus allen Richtungen gleichzeitig kommen. Eine Impulsantwort hält all das in einer Datei fest: Ein einzelner kurzer Knall in einen Raum, aufnehmen, was zurückkommt, und das gesamte Verhalten des Raums ist aufgeschrieben.</p>
<p>Die Faltung ist der Vorgang, der dieses Verhalten auf neues Audio anwendet, Sample für Sample. Die Impulsantwort wird hier erzeugt und nicht in einem echten Gebäude aufgenommen: Rauschen auf einer Abklingkurve, das zum Ende hin immer dunkler wird, so wie Luft und weiche Einrichtung in einem echten Raum die hohen Frequenzen der späten Reflexionen schlucken. Du bekommst damit nicht die genaue Signatur eines bestimmten berühmten Saals. Dafür kann es etwas, das ein festes Sample nicht kann: Die Nachhallzeit ist stufenlos einstellbar, du kannst also irgendwo zwischen Treppenhaus und Kathedrale landen.</p>
<p>Wenn du einzelne, zählbare Wiederholungen statt eines Raums willst, nimm den <a href="/echo-adder">Echo-Effekt</a>. Für den typischen langsamen, tiefen Klang aus Kurzvideos gibt es den <a href="/slowed-reverb">Slowed + Reverb Maker</a>.</p>
<h2>Nachhallzeit, Mix und Pre-Delay</h2>
<p><strong>Nachhallzeit</strong> ist die Dauer, bis die Hallfahne verklungen ist, nah an der RT60-Angabe, mit der Akustiker Gebäude beschreiben. Ein bedämpftes Studio liegt deutlich unter einer Sekunde. Ein Konzertsaal bei etwa zwei. Eine Kathedrale aus Stein bei fünf oder mehr, und das ist ein großer Teil des Grundes, warum Chormusik für solche Gebäude so langsam fortschreitet. Alles Schnellere wird zu einem Akkord, der sich nie auflöst.</p>
<p><strong>Mix</strong> ist das Verhältnis zwischen dem unbearbeiteten Signal und dem verhallten. Diesen Regler drehen die meisten zu weit auf. Ab etwa 40 Prozent ist der Direktschall nicht mehr das Lauteste in der Datei, und das Ergebnis klingt nach „im Nebenzimmer aufgenommen“ statt nach „in einem schönen Raum aufgenommen“.</p>
<p><strong>Pre-Delay</strong> entscheidet, ob ein großer Raum beeindruckend oder unverständlich klingt. Es ist die Lücke zwischen dem Direktschall an deinem Ohr und der ersten Reflexion danach. Wegen des Präzedenzeffekts verschmilzt dein Gehör alles innerhalb der ersten etwa 30 Millisekunden zu einem einzigen Ereignis und ortet es dort, woher das früheste Signal kam. Gib dem Hall 20 bis 40 Millisekunden Vorsprung, und ein gesprochenes Wort kann zu Ende gehen, bevor das Gebäude antwortet. Die Hallfahne blüht hinter der Stimme auf statt über ihr, und die Konsonanten bleiben erhalten. Steht das Pre-Delay auf null, beginnen die Reflexionen im selben Moment wie das Wort und verwischen genau die Transienten, die die Bedeutung tragen. Darum bleibt eine Sängerin in einem riesigen Saal gut verständlich: Du hörst zuerst sie und einen Augenblick später den Raum.</p>
<h2>Wann Hall die falsche Lösung ist</h2>
<p>Hall fügt Raum hinzu, er kann keinen abziehen. Klingt eine Aufnahme schon dumpf oder fern, weil sie in einem kahlen Zimmer entstanden ist, macht mehr Hall das Problem nur größer. Das ist eine Aufgabe für den <a href="/equalizer">Audio-Equalizer</a> oder für eine andere Mikrofonposition, und keine Bearbeitung schlägt es, näher an die Quelle zu gehen.</p>
<p>Auch die Reihenfolge zählt. Kompression nach dem Hall behandelt die Hallfahne wie Signal und zieht sie in jeder Pause zwischen den Sätzen hoch. Das ist der typische Klang eines überbearbeiteten Voice-overs. Bring die trockene Datei zuerst auf Pegel und komprimiere sie, setz sie dann in einen Raum und exportiere ein einziges Mal.</p>`,
} satisfies ToolLocale<Ui>;
