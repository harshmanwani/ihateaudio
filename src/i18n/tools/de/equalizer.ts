import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/equalizer.strings';

export default {
  slug: 'audio-equalizer',
  name: 'Audio-Equalizer',
  title: 'Audio-Equalizer online: 8-Band-EQ für MP3, kostenlos',
  description:
    'Audio-Equalizer online mit 8 Bändern und Presets für Stimme, Musik und Bass. Kostenlos, ohne Anmeldung, deine Datei wird nicht hochgeladen.',
  tagline: 'Acht Bänder, eine echte Filterkurve. Alles läuft in deinem Browser.',
  short: 'Klang mit einem 8-Band-Equalizer anpassen, mit Presets für Stimme und Musik.',
  keywords: [
    'audio equalizer online',
    'equalizer online',
    'equalizer mp3 online',
    'mp3 equalizer',
    'eq online',
    'equaliser',
    'klang verbessern mp3',
    'höhen und tiefen einstellen',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite. Dein Browser dekodiert sie, ein langes DJ-Set öffnet sich also genauso schnell wie eine Sprachnotiz, und nichts wird hochgeladen.',
    'Wähle ein Preset als Ausgangspunkt oder lass es auf „Linear“ und geh direkt zu den Fadern.',
    'Zieh einen Fader zwischen −12 und +12 dB nach oben oder unten. Die Kurve hinter den Fadern ist der tatsächliche Frequenzgang deiner Einstellungen. Im Feld über jedem Fader kannst du einen genauen Wert eintippen, und ein Doppelklick auf einen Fader setzt ihn auf null.',
    'Hör zu und vergleiche. Die bearbeitete Fassung erscheint in einem eigenen Player unter den Fadern, das unveränderte Original bleibt im Player darüber.',
    'Wähle ein Ausgabeformat und klicke auf Herunterladen.',
  ],
  faq: [
    {
      q: 'Warum verhalten sich das oberste und das unterste Band anders als die anderen?',
      a: 'Die Regler für 60 Hz und 16 kHz sind Kuhschwanzfilter: Sie heben oder senken alles jenseits ihrer Eckfrequenz an, statt an einer Stelle eine Beule zu machen. Die sechs Bänder dazwischen sind Glockenfilter mit einer Breite von etwa einer Drittel-Oktave. Sie wirken auf einen Bereich um ihre Mittenfrequenz und lassen die Nachbarn in Ruhe. Kuhschwänze an den Enden nutzen auch Hardware-Equalizer, weil eine schmale Glocke bei 16 kHz fast nicht hörbar wäre.',
    },
    {
      q: 'Soll ich anheben oder absenken?',
      a: 'Senke ab, wo du kannst. Eine Absenkung kostet keinen Headroom, während jedes Dezibel Anhebung die Datei näher an die Übersteuerung bringt. Außerdem bemerkt das Ohr eine Absenkung weniger deutlich als eine Anhebung. Klingt eine Mischung dumpf, senk zuerst 400 Hz ab, bevor du 12 kHz anhebst. Das Ergebnis klingt meist genauso hell, mit mehr Reserve.',
    },
    {
      q: 'Warum verzerrt die Datei, nachdem ich den Bass angehoben habe?',
      a: 'Digitales Audio hat eine harte Grenze bei 0 dBFS. Ein Titel, der nah an dieser Grenze gemastert ist, hat keinen Platz für weitere 9 dB bei 60 Hz. Die Spitzen werden abgeflacht, und du hörst bei jedem Kick ein Knistern. Senk entweder die anderen Bänder um einen ähnlichen Wert ab, statt eines anzuheben, oder lass den Schalter „Spitzen zurücknehmen“ an. Du kannst das Ergebnis auch danach mit „Audio normalisieren“ wieder unter die Grenze bringen.',
    },
    {
      q: 'Das Anheben von 16 kHz bewirkt bei meiner MP3 nichts. Warum?',
      a: 'Die meisten verlustbehafteten Encoder verwerfen alles über einer Grenzfrequenz, um Bits zu sparen: bei 128 kbps um 16 kHz, bei höheren Raten bei 19 bis 20 kHz. Wenn der Inhalt beim Kodieren weggeworfen wurde, gibt es dort nichts anzuheben, und du gewinnst nur etwas Rauschen. Prüfe die Quelle, oder fang mit einer verlustfreien Datei an, wenn dir die oberste Oktave wichtig ist.',
    },
    {
      q: 'Was macht das Preset „Radio“?',
      a: 'Es ahmt die Bandbegrenzung einer Rundfunkkette nach: ein steiler Verlust ganz unten, eine Anhebung im Bereich von 1 bis 2,4 kHz, wo die Sprachverständlichkeit sitzt, und eine Absenkung über 12 kHz. Das ist ein Stilmittel und keine Korrektur. Für einen echten Telefon- oder Funkgerätklang hat „Stimme verändern“ ein Preset mit engerer Bandbegrenzung.',
    },
    {
      q: 'Kann ein EQ eine verrauschte Aufnahme säubern?',
      a: 'Nur wenn das Geräusch in einem anderen Teil des Spektrums liegt als das, was du behalten willst. Netzbrummen bei 50 oder 60 Hz, Grollen einer Klimaanlage und Verkehrslärm liegen unter der Stimme und lassen sich mit dem untersten Band verringern. Breitbandiges Rauschen überlappt die Stimme vollständig, wer es absenkt, senkt also auch die Aufnahme ab. Ein EQ verschiebt das Verhältnis zwischen Frequenzen, er kann keine zwei Klänge trennen, die sich eine Frequenz teilen.',
    },
    {
      q: 'Ändert ein Equalizer das Timing des Audios?',
      a: 'Ein wenig. Das hier sind minimalphasige Biquad-Filter, dieselbe Art, die in jedem analogen und den meisten digitalen Equalizern steckt, und sie verschieben die Phase um jedes Band, das sie bearbeiten. Bei den sanften Einstellungen hier ist das nicht hörbar. Es fällt erst bei mehreren großen, überlappenden Anhebungen auf. Ein Grund mehr, lieber kleine Schritte auf mehreren Bändern zu machen als einen extremen auf einem.',
    },
  ],
  ui: {
    suffix: 'eq',
    curve: 'Kurve',
    curveHint: 'Presets sind ein Ausgangspunkt. Sobald du ein Band bewegst, wird die Kurve zur eigenen Einstellung.',
    preset: 'Preset',
    presetFlat: 'Linear, keine Änderung',
    presetVoice: 'Stimme / Podcast, Klarheit für Sprache',
    presetMusic: 'Musik, sanfte Badewannenkurve',
    presetBass: 'Bass-Boost, Gewicht unten',
    presetTreble: 'Höhen-Boost, Details und Luft',
    presetPodcast: 'Podcast, ohne Grollen, Mitten nach vorn',
    presetRadio: 'Radio, bandbegrenzter Rundfunkklang',
    presetCustom: 'Eigene Einstellung',
    bandGain: 'Verstärkung bei {band} in Dezibel',
    headroomFlat: 'Linear. Der Export ist bis auf die Formatänderung identisch mit der Quelle.',
    headroomCuts:
      'Nur Absenkungen, es gibt also kein Risiko einer Übersteuerung, und die Datei wird etwas leiser.',
    headroomBoost:
      'Die größte Anhebung ist {gain} bei {band}. Wenn die Quelle schon nah an der Vollaussteuerung lag, lass den Schalter unten an, damit die Anhebung nicht übersteuert.',
    level: 'Pegel',
    fit: 'Spitzen auf −1 dBFS zurücknehmen, wenn eine Anhebung übersteuern würde',
    previewLabel: 'Bearbeitet',
  },
  prose: `<h2>Wofür jedes Band da ist</h2>
<p>Ein Equalizer mit acht Bändern deckt den hörbaren Bereich in Schritten von etwa einer und einer Drittel-Oktave ab. Das ist grob genug, um schnell zu arbeiten, und fein genug, um die meisten Klangprobleme zu beheben. Wer weiß, was wo sitzt, spart sich viel blindes Herumziehen. Wenn du nur mehr Tiefe willst, ist der <a href="/bass-booster">Bass Booster</a> der schnellere Weg.</p>
<p><strong>60 Hz</strong> ist Gewicht: der Körper einer Bassdrum, das Fundament einer Bassgitarre und das Grollen eines Lastwagens vor dem Fenster. Handy-Lautsprecher können diesen Bereich gar nicht wiedergeben, eine Anhebung hier lohnt sich also nur auf Kopfhörern und echten Lautsprechern. <strong>150 Hz</strong> ist Wärme, und hier fügt ein kleiner Raum auch sein Dröhnen hinzu. Eine Absenkung hier ist die häufigste Lösung für eine Aufnahme, die matschig klingt. <strong>400 Hz</strong> ist der Bereich, in dem es nach Karton klingt. Zu viel davon, und eine Stimme klingt, als käme sie aus einem Schrank. <strong>1 kHz</strong> trägt das Näselnde und Tröötende, hier hebt man selten an.</p>
<p><strong>2,4 kHz</strong> ist Präsenz, und hier ist das Ohr empfindlicher als irgendwo sonst. Darum springt eine Stimme mit einer kleinen Anhebung nach vorn, und eine große wird nach einer Minute anstrengend. <strong>6 kHz</strong> hält die Kanten der Konsonanten und die Zischlaute. Der Unterschied zwischen klar und scharf sind hier oft zwei Dezibel. <strong>12 kHz</strong> ist Luft, das Gefühl von offenem Raum um Becken und Atem. <strong>16 kHz</strong> ist Glanz und fehlt in verlustbehafteten Dateien oft ganz, weil Encoder die oberste Oktave zuerst verwerfen.</p>
<h2>Erst absenken, dann anheben</h2>
<p>Für die meisten Probleme gibt es zwei Lösungen, die gleich klingen: anheben, was fehlt, oder absenken, was es verdeckt. Die Absenkung ist fast immer der bessere Schritt. Sie kostet keinen Headroom, nichts wird also Richtung 0 dBFS geschoben. Sie klingt meist weniger bearbeitet, weil das Ohr hinzugefügte Resonanz schneller bemerkt als entfernte. Und sie lässt dir Raum, die ganze Datei danach lauter zu machen, was dieselbe hörbare Änderung ohne jedes Risiko ist.</p>
<p>Arbeite in kleinen Schritten. Drei Dezibel sind auf einem einzelnen Band eine deutlich hörbare Änderung, sechs sind viel, zwölf sind ein Spezialeffekt. Wenn eine Kurve auf mehreren Bändern gleichzeitig mehr als ein paar Dezibel braucht, liegt das Problem meist an der Quelle und nicht am Klang: ein Mikrofon an der falschen Stelle oder ein Raum, der eine akustische Behandlung gebraucht hätte.</p>
<h2>Kuhschwanz, Glocke und warum die Enden anders sind</h2>
<p>Die sechs mittleren Bänder sind Glockenfilter. Jedes macht eine glockenförmige Beule oder Delle um seine Frequenz, die zu den Nachbarn hin ausläuft. Die Bänder überlappen sich also leicht, und über sie lässt sich eine glatte Kurve ziehen. Die Regler für 60 Hz und 16 kHz sind dagegen Kuhschwanzfilter: Sie wirken auf alles unter oder über ihrer Eckfrequenz statt um einen Mittelpunkt.</p>
<p>Das ist eine bewusste Entscheidung und keine Abkürzung. Eine Glocke bei 16 kHz hätte den größten Teil ihrer Energie über der Grenze des menschlichen Gehörs und wäre fast nicht hörbar. Ein Kuhschwanz hebt die ganze oberste Oktave an und macht das, was „mehr Luft“ tatsächlich bedeutet. Unten gilt dieselbe Logik: „Mehr Bass“ bedeutet alles unter der Eckfrequenz und nicht einen einzelnen dröhnenden Ton bei 60 Hz.</p>
<p>Alles läuft in deinem Browser. Deine Datei wird nicht hochgeladen, und du brauchst kein Konto. Wenn ein Titel nach dem Equalizer insgesamt zu leise oder zu laut ist, bring ihn mit <a href="/audio-normalizer">Audio normalisieren</a> auf einen einheitlichen Pegel.</p>`,
} satisfies ToolLocale<Ui>;
