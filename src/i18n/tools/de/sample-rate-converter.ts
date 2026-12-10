import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/sample-rate-converter.strings';

export default {
  slug: 'abtastrate-aendern',
  name: 'Abtastrate ändern',
  title: 'Abtastrate ändern: WAV und MP3 auf 44,1 oder 48 kHz',
  description:
    'Ändere die Abtastrate einer Audiodatei in deinem Browser: 16, 44,1 oder 48 kHz mit sauberem Filter. Kostenlos, ohne Anmeldung und ohne Hochladen.',
  tagline: 'Bring eine Audiodatei auf die Samplerate, die das Zielsystem verlangt.',
  short: 'Samplerate ändern, etwa auf 16 kHz für Sprachmodelle oder 48 kHz für Video.',
  keywords: [
    'abtastrate ändern',
    'samplerate ändern',
    'wav abtastrate ändern',
    'mp3 abtastrate ändern',
    'abtastrate aendern',
    'sample rate ändern',
    'resampling online',
  ],
  steps: [
    'Zieh deine Audiodatei auf die Seite. Die aktuelle Abtastrate wird aus dem Dateiheader gelesen und unten angezeigt.',
    'Wähl die Rate, die das Zielsystem braucht: 16 kHz für Sprachmodelle, 44,1 kHz für CD und Musik, 48 kHz für alles, was ins Video geht.',
    'Lies die Hinweise. Eine höhere Rate als das Original kann keine Details hinzufügen, und die Seite sagt dir das, statt dich etwas anderes glauben zu lassen.',
    'Klick auf „Umwandeln und herunterladen“ und exportiere als WAV oder FLAC, damit die Rate genau so bleibt. MP3 kennt nur eine feste Liste von Raten und springt auf die nächstliegende.',
  ],
  faq: [
    {
      q: 'Wird die Qualität besser, wenn ich die Abtastrate erhöhe?',
      a: 'Nein. Beim Hochrechnen wird zwischen vorhandenen Samples interpoliert. Es entstehen plausible Werte, aber nichts wird zurückgeholt. Eine Aufnahme mit 22 kHz enthält auch nach der Umwandlung auf 96 kHz nichts oberhalb von 11 kHz, weil darüber nie etwas aufgenommen wurde. Hochrechnen lohnt sich nur, wenn eine Software oder ein Gerät die niedrigere Rate nicht annimmt.',
    },
    {
      q: 'Welche Rate wollen Spracherkennungsmodelle?',
      a: 'Fast immer 16 kHz in Mono. Whisper und die meisten anderen Sprachmodelle rechnen im ersten Schritt intern alles auf 16 kHz um. Gibst du ihnen eine Stereodatei mit 48 kHz, machen sie diese Arbeit nur selbst. Wandelst du vorher um, wird die Datei drei- bis sechsmal kleiner, und die Transkription ändert sich nicht.',
    },
    {
      q: 'Warum ist 44,1 kHz so eine krumme Zahl?',
      a: 'Sie stammt vom Videoband. Bevor es eigene digitale Audiorekorder gab, speicherten Toningenieure digitales Audio mit einem PCM-Adapter als scheinbares Videobild auf U-matic-Band. Drei Samples pro nutzbarer Zeile ergaben bei NTSC 245 Zeilen mal 60 Halbbilder pro Sekunde und bei PAL 294 Zeilen mal 50 Halbbilder. Beides ergibt genau 44.100. Der CD-Standard übernahm die Zahl 1980, und sie blieb.',
    },
    {
      q: 'Was ist Aliasing, und vermeidet dieses Werkzeug es?',
      a: 'Wenn du die Abtastrate senkst, haben Frequenzen oberhalb der neuen Grenze keinen Platz mehr und klappen als unharmonisches Pfeifen und Kratzen in den hörbaren Bereich zurück. Gute Konverter filtern sie vorher mit einem steilen Tiefpass heraus, und dieses Werkzeug tut das auch: mit einem gefensterten Sinc-Filter, der bei CD-Raten bis 18 kHz auf 0,05 dB genau flach ist. Was über der neuen Grenze liegt, wird entfernt. Ein heller Mix verliert bei 22,05 kHz seine oberste Oktave, aber daraus wird kein Rauschen.',
    },
    {
      q: 'Ändert sich dabei die Tonhöhe oder die Länge?',
      a: 'Hier nicht. Beim Resampling werden die Samplewerte neu berechnet, sodass das Audio bei der neuen Rate genauso lange dauert. Meist denken Leute an etwas anderes: eine Datei mit einer anderen Rate abzuspielen, ohne sie neu zu berechnen. Das verschiebt Tonhöhe und Länge zugleich. Dafür gibt es ein eigenes Werkzeug, Audio-Geschwindigkeit ändern.',
    },
    {
      q: 'Ich habe 96 kHz gewählt, aber die MP3 hat 48 kHz. Warum?',
      a: 'MP3 erlaubt nur neun Abtastraten: 8, 11,025, 12, 16, 22,05, 24, 32, 44,1 und 48 kHz. Alles andere wird beim Kodieren auf die nächste erlaubte Rate umgerechnet, und aus 96 kHz werden 48 kHz. Exportiere als WAV oder FLAC, wenn die Rate genau erhalten bleiben soll. Beide nehmen jede Rate an.',
    },
    {
      q: 'Was erwarten Game-Engines und Telefonanlagen?',
      a: 'Unity und Godot kommen mit 44,1 oder 48 kHz gut klar und rechnen kurze Effekte oft selbst herunter, um Speicher zu sparen. Asterisk und die meisten VoIP-Systeme wollen 8 kHz für Schmalband-Codecs oder 16 kHz für Breitband. Eingebettete Geräte und Audio-Bibliotheken für Mikrocontroller bestehen oft auf 22,05 kHz oder 16 kHz in Mono und lehnen alles andere einfach ab.',
    },
  ],
  ui: {
    suffix: 'neu-abgetastet',
    action: 'Umwandeln und herunterladen',
    title: 'Abtastrate',
    titleHint: 'Wird beim Laden aus der Datei gelesen.',
    readingSpectrum: 'Spektrum wird gelesen…',
    convertTo: 'Umwandeln in',
    rate8000: '8 kHz, Telefon, Schmalband-VoIP',
    rate16000: '16 kHz, Sprachmodelle, Breitband-Sprache',
    rate22050: '22,05 kHz, halbe CD-Rate, eingebettetes Audio',
    rate32000: '32 kHz, Rundfunk und DAT-Longplay',
    rate44100: '44,1 kHz, Standard für CD und Musik',
    rate48000: '48 kHz, Video, Film und Profi-Audio',
    rate96000: '96 kHz, hochauflösende Produktion',
    highestFrequency: 'Höchste darstellbare Frequenz',
    nyquist: 'Die Hälfte der Abtastrate, bei {rate} also {half}.',
    upsampleTitle: 'Das ist Hochrechnen',
    mp3Title: 'MP3 kann diese Rate nicht speichern',
    ceilingLabel: 'Grenze bei {value} kHz',
    thisFileIs: 'Diese Datei hat {rate}.',
    emptyRoom:
      'Diese Datei enthält nichts oberhalb von {half}. Der zusätzliche Raum, den {ceiling} bietet, bleibt also leer. Es geht nichts verloren, und es kommt nichts dazu.',
    notMoving: 'Die Grenze verschiebt sich nicht, das Spektrum bleibt also vollständig erhalten.',
    sharedAbove:
      '{percent} % dieser Datei liegen oberhalb von {ceiling}. Der Konverter filtert diesen Anteil vor dem Resampling heraus, er wird also entfernt und nicht in den hörbaren Bereich zurückgeklappt. {verdict}',
    inaudibleLoss: 'Bei diesem Anteil geht nichts Hörbares verloren. Deshalb lässt sich Sprache sauber umwandeln.',
    audibleLoss: 'Das reicht, um die Höhen hörbar dumpfer zu machen.',
    upsampleText:
      'Die Datei wurde mit {source} aufgenommen und enthält deshalb nichts oberhalb von {half}. Beim Umwandeln auf {rate} werden neue Samples zwischen die vorhandenen gerechnet. Die Datei wird größer, aber Details, die nie aufgenommen wurden, kommen nicht dazu. Mach das nur, wenn ein späterer Schritt die höhere Rate verlangt.',
    mp3Text:
      'MP3 erlaubt nur eine feste Reihe von Abtastraten, und {rate} gehört nicht dazu. Der Encoder rechnet deine Datei noch einmal um, auf {nearest}. Wähl in der Exportleiste WAV oder FLAC, um die gewählte Rate zu behalten.',
  },
  prose: `<h2>Was die Zahl eigentlich bedeutet</h2>
<p>Eine digitale Aufnahme ist eine Liste von Amplitudenwerten, die in festen Abständen gemessen wurden. Die Abtastrate, oft auch Samplerate genannt, sagt, wie viele dieser Messungen pro Sekunde stattfinden. Das Nyquist-Shannon-Theorem legt die Folge fest: Die höchste Frequenz, die eine Aufnahme darstellen kann, ist genau die Hälfte ihrer Abtastrate. Bei 44,1 kHz liegt die Grenze bei 22,05 kHz, deutlich über den etwa 20 kHz, die junge, gesunde Ohren hören. Bei 8 kHz liegt sie bei 4 kHz. Darum klingen „S“ und „F“ am Telefon fast gleich: Die Energie, die diese Konsonanten unterscheidet, liegt oberhalb von 4 kHz und ist einfach nicht da.</p>
<p>Alles andere folgt daraus. Eine doppelte Rate macht das Audio nicht doppelt so gut. Sie schiebt eine Grenze, die schon über deinem Gehör lag, noch weiter nach oben und verdoppelt dabei Speicher und Rechenaufwand. Wirklich nützlich sind höhere Raten in der Produktion: Effekte, die neue Obertöne erzeugen, also Verzerrung, Sättigung oder harte Kompression, haben dann Platz dafür, bevor diese zurückklappen.</p>
<h2>Warum die Standardraten diese Zahlen haben</h2>
<p>44,1 kHz ist ein Überbleibsel der Videotechnik aus den 1970er-Jahren. Digitale Audiorekorder gab es nicht, also schrieben Toningenieure digitales Audio mit einem PCM-Adapter auf U-matic-Videoband, als wäre es ein Bild. Drei Samples pro nutzbarer Zeile ergaben sowohl mit NTSC- als auch mit PAL-Timing 44.100 Samples pro Sekunde. Als 1980 der Standard für die Compact Disc entstand, übernahm er die Rate, mit der die vorhandenen Master schon aufgenommen waren.</p>
<p>48 kHz kommt aus Video und Film. Die Rate passt sauber zu den Bildraten und lässt etwas mehr Platz für Anti-Aliasing-Filter, und sie ist bis heute der Standard in jedem Videoschnittprogramm. 32 kHz diente dem Rundfunk und dem Longplay-Modus von DAT. 22,05 kHz, genau die Hälfte von 44,1, war das Arbeitspferd der Multimedia-Ära der 1990er und taucht in eingebetteten Systemen immer noch auf. 16 kHz ist die Rate für Breitband-Sprache, eingeführt mit AMR-WB und heute von praktisch jedem Spracherkennungsmodell genutzt. Und 8 kHz ist das Telefonnetz, unverändert seit der Digitalisierung in den 1960er-Jahren.</p>
<h2>Was das Heruntersetzen kostet</h2>
<p>Eine niedrigere Rate gibt es nicht umsonst. Alles oberhalb der neuen Grenze muss vorher entfernt werden. Passiert das nicht, verschwindet es nicht, sondern klappt als unharmonische Töne in den hörbaren Bereich zurück. Aus einem schimmernden Becken wird ein metallisches Wabern, aus Zischlauten wird Kratzen. Gute Konverter setzen deshalb vor dem Verwerfen von Samples einen steilen Tiefpassfilter ein.</p>
<p>Dieses Werkzeug tut das. Es rechnet mit einem gefensterten Sinc-Filter um, der bei CD-Raten bis 18 kHz auf 0,05 dB genau flach ist und alles entfernt, was die neue Rate nicht halten kann. Dieses Band behalten kann es nicht: Helle Musik verliert bei 22,05 kHz oder darunter alles oberhalb von etwa 10 kHz. Bei Sprache, Sprachnachrichten und allem, was an ein Transkriptionsmodell geht, gibt es dort oben nichts zu verlieren.</p>
<p>Wenn du nicht die Rate, sondern das Tempo ändern willst, nimm <a href="/speed-changer">Audio-Geschwindigkeit ändern</a>. Und wenn du eine Sprachaufnahme für ein Modell vorbereitest, mach sie gleich mit <a href="/stereo-to-mono">Stereo in Mono umwandeln</a> einkanalig.</p>`,
} satisfies ToolLocale<Ui>;
