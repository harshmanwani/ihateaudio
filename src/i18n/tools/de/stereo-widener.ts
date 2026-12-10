import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-widener.strings';

export default {
  slug: 'stereobreite-erhoehen',
  name: 'Stereobreite erhöhen',
  title: 'Stereobreite erhöhen online: Stereobild verbreitern',
  description:
    'Erhöhe oder verringere die Stereobreite deiner Audiodatei mit Mitte-Seite-Technik und Mono-Kontrolle. Kostenlos, im Browser, ohne Upload.',
  tagline: 'Mach das Stereobild breiter oder schmaler und sieh, was in Mono übrig bleibt.',
  short: 'Das Stereobild verbreitern oder verengen, mit Prüfung der Monokompatibilität.',
  keywords: [
    'stereobreite erhöhen',
    'stereo widener',
    'stereo verbreitern',
    'stereobild erweitern',
    'stereobreite erhoehen',
    'stereo breiter machen',
    'mid side',
  ],
  steps: [
    'Zieh eine Stereodatei auf die Seite. Das Werkzeug braucht zwei Kanäle, die sich voneinander unterscheiden. Eine Mono-Datei hat nichts zum Verbreitern, und das Werkzeug sagt es dir.',
    'Bewege den Regler für die Stereobreite. 1 ist das Original, über 1 rücken die Seiten nach außen, und 0 legt die ganze Mischung in die Mitte.',
    'Achte auf die Zeile unter dem Regler: Sie zeigt, wie viel vom Klang verschwindet, wenn das Ergebnis zu Mono zusammengefasst wird. Genau das passiert auf den meisten Handy- und smarten Lautsprechern.',
    'Spiel das Ergebnis unter den Reglern ab, um die Änderung zu hören. Nimm dann zurück, bis das Bild breit ist, die Mitte sich aber noch stabil anfühlt, und lade herunter.',
  ],
  faq: [
    {
      q: 'Womit wird der Wert für die Breite eigentlich multipliziert?',
      a: 'Mit dem Seitensignal. Das Werkzeug zerlegt die Datei in einen Mittenkanal, also alles, was beide Kanäle gemeinsam haben, und einen Seitenkanal, also das, worin sie sich unterscheiden. Dann multipliziert es die Seite mit der Breite und baut links und rechts neu auf. Bei 1 bleibt die Seite unverändert, und die Datei entspricht dem Original. Bei 0 ist die Seite weg. Bei 3 hat sie den dreifachen Pegel im Verhältnis zur Mitte.',
    },
    {
      q: 'Warum klingt meine Mischung in Mono hohl?',
      a: 'Weil eine Mono-Zusammenfassung die beiden Kanäle addiert, und alles, was im Seitensignal steckt, ist in ihnen gleich groß und entgegengesetzt. Es löscht sich also exakt aus. Das Verbreitern ändert nicht, wie laut die Mono-Fassung ist. Es ändert, wie viel vom gesamten Klang in dem Teil steckt, der verschwinden wird. Diesen Unterschied zwischen Stereo- und Mono-Fassung misst die Anzeige unter dem Regler.',
    },
    {
      q: 'Wo hören Leute das tatsächlich in Mono?',
      a: 'An mehr Orten, als die meisten erwarten. Auf jedem Handy-Lautsprecher, fast jedem tragbaren Bluetooth-Lautsprecher, smarten Lautsprechern mit nur einem Treiber, Laptop-Lautsprechern, die so nah beieinanderliegen, dass sie wie eine Quelle wirken, Deckenlautsprechern in Supermärkten und Cafés und auf dem Subwoofer jeder Club-Anlage. Wenn ein Titel in die Nähe von Social-Media-Videos kommt, geh davon aus, dass ein großer Teil der Hörer die Mono-Fassung hört.',
    },
    {
      q: 'Der Regler bewirkt bei meiner Datei nichts. Was ist los?',
      a: 'Die Datei ist wahrscheinlich Dual-Mono: zwei Kanäle mit identischem Audio. Das ist häufig, wenn eine Mono-Aufnahme als Stereo exportiert wurde. Identische Kanäle bedeuten ein stilles Seitensignal, und Stille mal drei ist immer noch Stille. Das Werkzeug erkennt das und sagt es dir, sobald die Datei geladen ist.',
    },
    {
      q: 'Ist Breite 0 dasselbe wie „Stereo in Mono umwandeln“?',
      a: 'Es klingt gleich, ist aber nicht dieselbe Datei. Bei Breite 0 hast du zwei Kanäle mit identischem Audio, der Export hat also weiter die Größe einer Stereodatei. „Stereo in Mono umwandeln“ erzeugt eine echte Datei mit einem Kanal. Sie ist etwa halb so groß und die richtige Wahl für Sprachaufnahmen und Podcasts.',
    },
    {
      q: 'Warum verzerrt die Datei beim Verbreitern?',
      a: 'Der neu aufgebaute linke Kanal ist die Mitte plus die skalierte Seite. Eine verdreifachte Seite kann eine Spitze also über die Vollaussteuerung schieben, auch wenn keiner der ursprünglichen Kanäle das je getan hat. Samples, die die Grenze überschreiten würden, werden abgeschnitten, und das hörst du als Knistern in den lautesten Passagen. Die Warnung unter dem Regler erscheint, wenn die aktuelle Breite übersteuern würde. Senkst du den Pegel der Quelle vor dem Verbreitern, vermeidest du das.',
    },
    {
      q: 'Wie breit kann ich gehen, bevor es falsch klingt?',
      a: 'Bei Musik ist 1,2 bis 1,5 meist der nützliche Bereich. Darüber fühlt sich die Mitte, wo normalerweise Leadgesang, Kick und Bass sitzen, ausgehöhlt an, und die Mischung bekommt auf Kopfhörern einen phasigen, unscharfen Charakter. Das Erkennungszeichen: Der Titel klingt zehn Sekunden lang beeindruckend und nach einer Minute anstrengend.',
    },
  ],
  ui: {
    suffix: 'breit',
    width: 'Breite',
    widthHint: '1 ist das Original. Unter 1 wird das Bild zur Mitte hin schmaler.',
    correlation: 'Korrelation',
    corrNegative:
      'Unter null sind die Kanäle teilweise gegenphasig. Alles, was das zu Mono zusammenfasst (ein Handy-Lautsprecher, eine Club-Anlage, ein Bluetooth-Lautsprecher), löscht einen Teil der Mischung aus.',
    corrVeryWide:
      'Sehr breit. Es übersteht Mono, aber die Mitte ist dünn, und das Bild ist nah an dem Punkt, an dem es nicht mehr zusammenhält.',
    corrMono:
      'Praktisch mono: Fast alles liegt in der Mitte, es gibt hier also wenig Seitensignal zum Verbreitern.',
    corrHealthy:
      'Ein gesundes Stereobild. Die Mitte bleibt stabil, und eine Mono-Zusammenfassung lässt die Mischung intakt.',
    monoTitle: 'Diese Datei ist mono',
    monoBody:
      'Es gibt kein Seitensignal zum Verbreitern, darum sind die Regler ausgeschaltet. Wandle die Datei zuerst in Stereo um, oder nimm das 8D-Werkzeug, das aus einer Mono-Quelle ein Stereobild aufbaut, statt ein vorhandenes zu strecken.',
    dualMonoTitle: 'Beide Kanäle sind identisch',
    dualMonoBody:
      'Das ist eine Dual-Mono-Datei: zwei Kanäle mit demselben Audio. Das Seitensignal ist still, und Stille zu multiplizieren hat keine Wirkung. Verbreitern kann damit also nichts anfangen.',
    stereoWidth: 'Stereobreite',
    stereoWidthNum: 'Faktor der Stereobreite',
    jumpTo: 'Springen zu',
    presetMono: 'Mono',
    presetOriginal: 'Original',
    presetWide: 'Breit',
    monoLoss: 'Zu Mono zusammengefasst, verliert das {n} dB von dem, was ein Stereo-Hörer hört.',
    clipWarning:
      'Bei dieser Breite erreichen die lautesten Spitzen {level} über der Vollaussteuerung und werden abgeschnitten. Verringere die Breite, oder senk den Pegel vor dem Verbreitern mit dem Lautstärke-Werkzeug.',
  },
  prose: `<h2>Mitte und Seite: die zwei Signale in jeder Stereodatei</h2>
<p>Eine Stereodatei wird als linker und rechter Kanal gespeichert, aber das ist nicht die einzige Art, sie zu beschreiben. Nimm die Summe der beiden und halbiere sie, dann bekommst du die <strong>Mitte</strong>: alles, worin beide Kanäle übereinstimmen. In einer typischen Mischung sind das Leadgesang, Kick, Snare und Bass. Nimm die Differenz und halbiere sie, dann bekommst du die <strong>Seite</strong>: alles, worin sich die beiden Kanäle unterscheiden, also Hall, Raum, breite Synths und Gitarren, die an den Rand gepannt sind. Zusammen enthalten beide genau dieselbe Information wie links und rechts, und jedes Paar lässt sich ohne Verlust aus dem anderen zurückgewinnen.</p>
<p>Das ist hier der ganze Mechanismus. Die Datei wird in Mitte und Seite umgewandelt, die Seite wird mit dem Wert für die Breite multipliziert, und links und rechts werden als Mitte plus Seite und Mitte minus Seite neu aufgebaut. Drehst du den Faktor hoch, werden die Unterschiede zwischen den Kanälen übertrieben, und das Ohr hört ein breiteres Bild. Drehst du ihn auf null, verschwindet die Seite, und in beiden Kanälen bleibt die Mitte: eine zentrierte Datei, die wie Mono klingt. Nichts wird verzögert, nichts in der Phase gedreht, nichts hinzugefügt. Es ändert sich nur das Verhältnis zwischen dem, was die Kanäle teilen, und dem, was sie nicht teilen. Willst du dagegen einen Klang um den Kopf kreisen lassen, nimm <a href="/8d-audio-maker">8D-Audio erstellen</a>.</p>
<h2>Monokompatibilität und warum sie noch zählt</h2>
<p>In der Rechnung steckt ein Haken. Eine Mono-Zusammenfassung ist links plus rechts, und das Seitensignal steckt in beiden mit entgegengesetztem Vorzeichen. Es löscht sich also vollständig aus. Was du in die Seiten geschoben hast, ist in Mono nicht leiser, es ist weg. Verbreitern macht die Mono-Fassung deshalb nie lauter oder größer. Es vergrößert nur den Abstand zwischen dem, was ein Stereo-Hörer hört, und dem, was ein Mono-Hörer hört.</p>
<p>Das wäre eine akademische Frage, wenn Mono-Wiedergabe selten wäre, aber das ist sie nicht. Handy-Lautsprecher, die meisten tragbaren Bluetooth-Lautsprecher und smarte Lautsprecher mit nur einem Treiber sind alle mono. Geschäfte und Fitnessstudios betreiben ihre Deckenlautsprecher in Mono, und Club-Anlagen fassen den Bass zusammen, bevor er die Subwoofer erreicht, weil sich zwei Subwoofer mit unterschiedlichem Bass im Raum gegenseitig bekämpfen.</p>
<p>Die Anzeige unter dem Regler macht das greifbar: Sie vergleicht den Pegel der Mono-Zusammenfassung mit dem Stereo-Ergebnis bei der aktuellen Breite. Unter einem Dezibel ist normal für eine kommerzielle Mischung. Vier oder fünf bedeuten, dass die Hälfte der wahrgenommenen Energie des Titels in Material steckt, das ein Handy-Lautsprecher nie wiedergeben wird.</p>
<h2>Wie weit du gehen kannst und wann die andere Richtung besser ist</h2>
<p>Bei Musik funktionieren kleine Werte. Zwischen 1,1 und 1,4 öffnet sich das Bild, ohne dass die Mitte ihren Halt verliert. Ab 1,5 klingen Gesang und Bass ausgehöhlt, und der ganze Titel bekommt auf Kopfhörern einen phasigen Charakter, der ein paar Sekunden beeindruckt und nach einer Minute anstrengt. Das extreme Ende des Bereichs ist für bewusste Effekte da, nicht fürs Mastering.</p>
<p>Verengen ist die unterschätzte Richtung. Eine Breite von 0,7 oder 0,8 strafft eine Mischung, die mit weit auseinanderstehenden Mikrofonen aufgenommen wurde, und lässt sie auf kleinen Lautsprechern oft besser klingen. Für gesprochenes Wort ist es fast immer der richtige Schritt: Eine Stimme gehört in die Mitte, und jede Breite darauf ist Raumklang, den du lieber nicht hättest. Für Sprache lohnt sich sogar der ganze Weg zu einer echten Mono-Datei mit <a href="/stereo-to-mono">Stereo in Mono umwandeln</a>: gleiches Ergebnis, halbe Größe.</p>`,
} satisfies ToolLocale<Ui>;
