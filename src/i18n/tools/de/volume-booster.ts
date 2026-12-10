import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/volume-booster.strings';

export default {
  slug: 'audio-lauter-machen',
  name: 'Audio lauter machen',
  title: 'Audio lauter machen: MP3 Lautstärke erhöhen, online',
  description:
    'Mach leise Audiodateien lauter, direkt in deinem Browser. Lautstärke in dB erhöhen mit Warnung vor Übersteuerung. Kostenlos und ohne Hochladen.',
  tagline: 'Erhöh die Lautstärke einer leisen Aufnahme und sieh vorher, ob sie übersteuert.',
  short: 'Leise MP3 oder Aufnahme lauter machen, mit Warnung vor Clipping.',
  keywords: [
    'audio lauter machen',
    'mp3 lauter machen',
    'audio lautstärke erhöhen online',
    'mp3 lauter machen ohne qualitätsverlust',
    'lautstärke mp3 erhöhen',
    'audio lauter machen online',
    'volume booster',
  ],
  steps: [
    'Zieh die leise Datei auf die Seite. Bevor du etwas einstellst, misst das Werkzeug das lauteste Sample darin und zeigt dir, wie viel Headroom noch bleibt.',
    'Wähl eine Methode: um einen festen Wert in Dezibel anheben oder auf einen Spitzenpegel normalisieren, sodass die lauteste Stelle genau auf deinem Zielwert landet.',
    'Drück auf Abspielen. Die Wiedergabe spielt die lautere Version und nicht das Original, du hörst also genau das, was du gleich herunterlädst.',
    'Erscheint die Warnung vor Übersteuerung, senk die Anhebung um den genannten Wert oder wechsle zum Normalisieren. Diese Methode misst zuerst und kann nicht übersteuern.',
    'Wähl ein Ausgabeformat und lade die Datei herunter. Die Originaldatei auf deiner Festplatte wird nie verändert.',
  ],
  faq: [
    {
      q: 'Wie viel lauter ist +6 dB?',
      a: 'Genau die doppelte Amplitude der Wellenform, aber für dein Ohr nicht doppelt so laut. Die empfundene Lautstärke verdoppelt sich ungefähr alle 10 dB. +6 dB ist also eine deutliche, klar hörbare Anhebung, aber keine dramatische. Wenn eine Aufnahme kaum zu hören ist, brauchst du meist +15 bis +25 dB.',
    },
    {
      q: 'Warum warnt mich das Werkzeug vor Übersteuerung?',
      a: 'Digitales Audio kann keinen Wert über Vollaussteuerung speichern. Schiebt eine Anhebung Samples über diesen Punkt, werden sie an der Grenze abgeschnitten. Aus runden Wellen werden eckige, und das klingt nach Knistern oder Verzerrung. Die Warnung nennt dir genau die Dezibel, die zu viel sind, damit du um diesen Wert zurückgehen kannst.',
    },
    {
      q: 'Was ist hier der Unterschied zwischen Anheben und Normalisieren?',
      a: 'Anheben multipliziert jedes Sample mit demselben festen Wert, egal, was die Datei enthält. Normalisieren misst zuerst das lauteste einzelne Sample und gibt dann genau so viel Verstärkung, dass es auf deinem Zielwert landet. Es kann also nie übersteuern, aber ein einziger verirrter Schlag kann den Pegel der ganzen Aufnahme begrenzen.',
    },
    {
      q: 'Auch bei maximaler Anhebung ist es zu leise. Was jetzt?',
      a: 'Dann liegen die Spitzen schon nahe an der Grenze, obwohl der Durchschnittspegel niedrig ist, zum Beispiel bei einer Stimme, die erst murmelt und dann lacht. Verstärkung hilft hier nicht, weil kein Headroom mehr übrig ist. Schick die Datei zuerst durch den Audio-Kompressor (Dynamik), um die Spitzen zu senken, und mach sie danach lauter.',
    },
    {
      q: 'Wird das Rauschen im Hintergrund auch lauter?',
      a: 'Ja, um genau denselben Wert. Verstärkung ist eine einzige Multiplikation für alles in der Datei, das Verhältnis zwischen Stimme und Rauschen ändert sich also überhaupt nicht. Wenn das Rauschen nach dem Anheben auffällt, war es schon immer da. Es lag nur unter der Schwelle deiner Aufmerksamkeit.',
    },
    {
      q: 'Kann ich nur einen Abschnitt der Datei lauter machen?',
      a: 'Nicht mit diesem Werkzeug, die Verstärkung gilt für die ganze Datei. Schneide den leisen Abschnitt mit Audio schneiden heraus, mach ihn hier lauter und füg ihn mit Audio zusammenfügen wieder ein. Unter dem Knopf zum Herunterladen erscheinen Links, mit denen du die Datei direkt an das nächste Werkzeug weitergibst.',
    },
    {
      q: 'Auf welchen Spitzenpegel soll ich normalisieren?',
      a: 'Üblich sind etwa −1 dBFS. Ein Dezibel Headroom sorgt dafür, dass die Rekonstruktion der Wellenform beim späteren Kodieren in MP3 oder AAC noch Platz hat. Verlustbehaftete Kodierung kann Spitzen leicht über den Wert im Original schieben.',
    },
  ],
  ui: {
    suffix: 'lauter',
    title: 'Lautstärke',
    titleHint: 'Die Vorschau spielt das angehobene Audio, nicht das Original.',
    method: 'Methode',
    modeBoost: 'Um einen Wert anheben',
    modeNormalize: 'Auf Spitzenpegel normalisieren',
    boost: 'Anhebung',
    boostAria: 'Anhebung in Dezibel',
    boostHint:
      'Negative Werte machen die Datei leiser. +6 dB verdoppelt die Wellenform, +20 dB verzehnfacht sie.',
    targetPeak: 'Ziel-Spitzenpegel',
    targetAria: 'Ziel-Spitzenpegel in dBFS',
    targetHint:
      'Das lauteste Sample der Datei wird genau auf diesen Pegel gesetzt. −1 dBFS lässt dem Encoder etwas Platz.',
    thisFile: 'Diese Datei',
    measuring: 'Spitzenpegel wird gemessen…',
    clipTitle: 'Diese Anhebung übersteuert',
    meterNow: 'Jetzt',
    meterAfter: 'Danach',
    silence: 'Stille',
    readout:
      'Das lauteste Sample liegt bei {level}. Bis zur Übersteuerung bleiben {headroom} dB Headroom.',
    noSignal: 'Diese Datei enthält überhaupt kein Signal, es gibt also nichts anzuheben.',
    clipDetail:
      '{gain} setzt die lauteste Spitze auf {level}, also {over} dB über die Grenze. Alles über 0 dBFS wird abgeschnitten statt gespeichert, an diesen Stellen knistert es. Senk die Anhebung auf {safe} oder weniger, oder wechsle zum Normalisieren.',
  },
  prose: `<h2>Was ein Dezibel wirklich hinzufügt</h2>
<p>Wenn du Audio lauter machen willst, rechnest du in Dezibel, und Dezibel sind ein Verhältnis, keine Menge. 6 dB mehr verdoppeln die Amplitude der Wellenform, 20 dB mehr verzehnfachen sie. Die empfundene Lautstärke bewegt sich viel langsamer. Als grobe Regel braucht es etwa 10 dB, bis die meisten Menschen einen Klang als doppelt so laut beschreiben. +3 dB sind also eine höfliche Korrektur, +10 dB verändern den Charakter wirklich, und wenn du +25 dB brauchst, war die Originalaufnahme fast still. Soll die Datei nicht nur lauter werden, sondern einen festen LUFS-Wert treffen, ist <a href="/audio-normalizer">Audio normalisieren</a> das passende Werkzeug.</p>
<p>Digitale Pegel werden in <strong>dBFS</strong> angegeben, Dezibel relativ zur Vollaussteuerung, und sie sind immer negativ oder null. Null ist keine Lautstärke, sondern die Decke: die größte Zahl, die das Format speichern kann. Eine Datei, deren lautestes Sample bei −18 dBFS liegt, hat 18 dB Headroom. Du kannst 18 dB hinzufügen, bevor etwas die Decke berührt, und jedes weitere Dezibel schneidet die Spitzen der Wellen ab.</p>
<h2>Anheben oder normalisieren</h2>
<p>Einen festen Wert hinzuzufügen geschieht blind. Du sagst dem Werkzeug, jedes Sample mit derselben Zahl zu multiplizieren, und ob das gut ausgeht, hängt ganz davon ab, was die Datei schon enthielt. Das ist die richtige Wahl, wenn du weißt, wie weit du daneben liegst, oder wenn mehrere Dateien genau gleich behandelt werden sollen, damit ihre Pegel im selben Verhältnis zueinander bleiben.</p>
<p>Normalisieren misst zuerst. Das Werkzeug findet das lauteste einzelne Sample, berechnet, wie weit es unter deinem Zielwert liegt, und gibt genau so viel Verstärkung, nicht mehr. Es kann nicht übersteuern, weil die Rechnung von der Spitze ausgeht. Die Schwäche ist das Spiegelbild davon: Ein einzelnes Klicken, ein scharrender Stuhl oder eine zufallende Tür bestimmt den Pegel der ganzen Aufnahme, und alles andere bleibt leiser als nötig. Klingt eine normalisierte Datei immer noch dünn, such diese eine Spitze, schneide sie weg oder senk sie, und normalisiere noch einmal.</p>
<h2>Wann mehr Verstärkung das falsche Werkzeug ist</h2>
<p>Verstärkung unterscheidet nicht. Sie hebt die Stimme und das Brummen der Klimaanlage um denselben Wert an, das Verhältnis zwischen beiden, also das, worauf es dir eigentlich ankommt, bewegt sich überhaupt nicht. Eine Aufnahme, die leise klingt, weil sie vom anderen Ende des Raums gemacht wurde, wird zu einer lauteren Aufnahme eines Raums, nicht zu einer näheren. Gegen Abstand hilft keine Verstärkung. Gegen Hintergrundgeräusche hilft eher <a href="/noise-remover">Hintergrundgeräusche entfernen</a>.</p>
<p>Der andere Fall, den Verstärkung nicht löst, ist eine Datei mit niedrigem Durchschnittspegel, deren Spitzen schon nahe an der Decke liegen: eine Stimme, die zu einem Murmeln absinkt und dann lacht. Da ist kein Headroom mehr übrig. Hier musst du zuerst mit dem <a href="/dynamic-compressor">Audio-Kompressor (Dynamik)</a> die Spitzen senken, erst dann bringt Verstärkung etwas.</p>
<p>Und wenn das Ziel nicht einfach „lauter“ ist, sondern ein Lieferwert für einen Podcast-Host oder eine Streaming-Plattform, dann nimm <a href="/audio-normalizer">Audio normalisieren</a> mit einem LUFS-Ziel. Das misst die Lautheit über das ganze Programm, statt auf ein einzelnes Sample zu schauen. Den aktuellen Wert deiner Datei zeigt dir <a href="/loudness-meter">LUFS messen</a>, und welche Plattform welchen Wert erwartet, steht in der Übersicht der <a href="/loudness-targets">Lautheitsziele</a>.</p>`,
} satisfies ToolLocale<Ui>;
