import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/wav-converter.strings';

export default {
  slug: 'in-wav-umwandeln',
  name: 'In WAV umwandeln',
  title: 'In WAV umwandeln: MP3 in WAV online kostenlos',
  description:
    'In WAV umwandeln im Browser: MP3, M4A, OGG oder FLAC als WAV mit 16, 24 oder 32 Bit speichern. Sofort fertig, kostenlos, nichts wird hochgeladen.',
  tagline: 'Speichere jede Audiodatei als unkomprimiertes WAV, ohne Encoder und ohne Wartezeit.',
  short: 'MP3, M4A, OGG oder FLAC als WAV mit 16, 24 oder 32 Bit speichern.',
  keywords: [
    'in wav umwandeln',
    'mp3 in wav umwandeln',
    'm4a in wav umwandeln',
    'wav konverter',
    'ogg in wav umwandeln',
    'flac in wav umwandeln',
    'wav konvertieren',
  ],
  steps: [
    'Ziehe eine MP3-, M4A-, OGG-, FLAC- oder Opus-Datei auf die Seite. Sie wird im Tab dekodiert, nichts wird hochgeladen.',
    'Wähle eine Bittiefe. 16 Bit entspricht der CD und ist das, was die meiste Software erwartet. 24 Bit entspricht der Studiopraxis. 32 Bit schreibt IEEE-Gleitkommazahlen.',
    'Behalte die erwartete Größe im Blick. WAV ist unkomprimiert und wächst deshalb schnell, und die Zahl darunter zeigt dir genau, wie schnell.',
    'Klicke auf „In WAV umwandeln“. WAV braucht keinen Encoder, die Datei wird also im Moment des Klicks geschrieben, und es gibt nichts abzuwarten.',
  ],
  faq: [
    {
      q: 'Klingt ein MP3 besser, wenn ich es in WAV umwandle?',
      a: 'Nein, und das kann es auch nicht. WAV speichert genau die Samples, die es bekommt, und die Samples aus einem MP3-Decoder enthalten noch jedes Artefakt, das der MP3-Encoder erzeugt hat. Du bekommst eine etwa zehnmal größere Datei, die genau gleich klingt. Wandle in WAV um, weil ein Programm es verlangt, nicht um etwas zu reparieren.',
    },
    {
      q: 'Soll ich 16, 24 oder 32 Bit wählen?',
      a: 'Wähle 16 Bit, wenn nichts Bestimmtes etwas anderes verlangt: Das wird überall unterstützt und entspricht CD-Audio. Wähle 24 Bit, wenn du Dateien an ein Studio oder einen Mastering-Techniker gibst, das ist der professionelle Standard. Wähle 32 Bit Float, wenn die Datei direkt zurück in eine DAW geht und du die internen Werte der Engine exakt erhalten willst, auch alles, was über die Vollaussteuerung hinausgeht.',
    },
    {
      q: 'Wird eine 16-Bit-Quelle besser, wenn ich sie mit 24 Bit exportiere?',
      a: 'Nein. Die zusätzlichen Bits sind Füllung. Die Bittiefe bestimmt, wie fein Amplituden beschrieben werden können, und die feinen Details, die eine 24-Bit-Datei halten könnte, gingen schon verloren, als die Quelle entstand. Eine höhere Bittiefe hilft nur bei Audio, das noch bearbeitet wird. Dort verhindert der zusätzliche Spielraum, dass sich Rundungsfehler aufaddieren.',
    },
    {
      q: 'Wie groß wird die Datei?',
      a: 'Unkomprimiertes Stereo mit 44,1 kHz braucht etwa 10,1 MB pro Minute bei 16 Bit, 15,1 MB bei 24 Bit und 20,2 MB bei 32 Bit Float. Ein einstündiges Interview in CD-Qualität hat also rund 600 MB. Brauchst du es nur verlustfrei und nicht unkomprimiert, hält FLAC dasselbe Audio auf etwa der Hälfte des Platzes.',
    },
    {
      q: 'Warum scheitert mein WAV ab etwa 4 GB?',
      a: 'WAV hat seine Chunk-Größen vom RIFF-Container geerbt, und diese Größen sind vorzeichenlose 32-Bit-Ganzzahlen. Das Format endet deshalb knapp unter 4 GB, das sind etwa sechs dreiviertel Stunden Stereo mit 16 Bit und 44,1 kHz. Erweiterungen wie RF64 und Wave64 heben die Grenze an, werden aber kaum unterstützt. Für so lange Aufnahmen teilst du die Datei oder nimmst FLAC.',
    },
    {
      q: 'Bleiben Tags und Cover erhalten?',
      a: 'Nein. WAV hat kein Tag-Schema, auf das man sich verlassen kann. Ein paar Programme schreiben ID3- oder LIST-Chunks, die meisten ignorieren sie. Die Ausgabe hier ist Audio plus ein Header von 44 Bytes, sonst nichts. Sind dir Metadaten wichtig, sind FLAC oder M4A die viel besseren Container.',
    },
    {
      q: 'Bleibt die Abtastrate erhalten?',
      a: 'Ja. WAV kann jede Abtastrate tragen. Was die Quelle angibt, gibt auch die Ausgabe an: 44,1 kHz bleiben 44,1 kHz, 96 kHz bleiben 96 kHz. Das ist ein Grund, warum WAV ein sicheres Zwischenformat ist, und MP3 mit seiner Grenze bei 48 kHz nicht.',
    },
  ],
  ui: {
    suffix: 'wav',
    action: 'In WAV umwandeln',
    title: 'WAV-Einstellungen',
    titleHint: 'Unkomprimiertes PCM. Kein Encoder, keine Wartezeit.',
    bitDepth: 'Bittiefe',
    depth16: '16 Bit',
    depth24: '24 Bit',
    depth32: '32 Bit Float',
    dynamicRange: 'Dynamikumfang',
    note16:
      '16-Bit-Ganzzahl. Etwa 96 dB Umfang, so wie bei CD-Audio. Die sichere Wahl für alles, was du an andere Software weitergibst.',
    note24:
      '24-Bit-Ganzzahl. Etwa 144 dB Umfang. Der Standard für die Übergabe an Studios, und sinnvoll, wenn die Datei noch bearbeitet wird.',
    note32:
      '32-Bit-IEEE-Gleitkomma. Speichert genau, was die Audio-Engine des Browsers hält, auch Werte über der Vollaussteuerung. Manche Hardware und ältere Software öffnen das aber nicht.',
  },
  prose: `<h2>WAV ist eine Verpackung, kein Codec</h2>
<p>Diese Seite speichert jede Audiodatei als WAV. Für andere Formate nimm <a href="/audio-converter">Audio konvertieren</a>. Eine WAV-Datei ist ein Header von 44 Bytes, gefolgt von den rohen Samples, der Reihe nach und unverändert. Microsoft und IBM haben das Format 1991 als Teil der Multimedia-PC-Spezifikation festgelegt, auf Basis von RIFF, Microsofts Little-Endian-Variante des Interchange File Format von Electronic Arts. Der Header gibt an, wie viele Kanäle es gibt, wie viele Samples pro Sekunde und wie viele Bits jedes Sample nutzt. Danach kommen nur noch Zahlen.</p>
<p>Deshalb öffnet sich WAV überall, und deshalb kostet das Schreiben keine Zeit: Es gibt keine Kompression zum Rückgängigmachen und keinen Codec auszuhandeln. Deshalb ist das Format aber auch in jeder anderen Hinsicht schwach. Es gibt keinen vereinbarten Platz für Titel oder Interpret, kein Cover, keine Hinweise für lückenlose Wiedergabe und eine feste Grenze bei etwa 4 GB, weil RIFF-Chunk-Längen vorzeichenlose 32-Bit-Ganzzahlen sind.</p>
<h2>Was die Bittiefe wirklich steuert</h2>
<p>Die Bittiefe ist die Auflösung jeder Amplitudenmessung, und sie entspricht fast genau dem Dynamikumfang: etwa 6,02 dB pro Bit. 16 Bit ergeben rund 96 dB zwischen dem lautesten darstellbaren Signal und dem Grundrauschen. Das übertrifft deutlich, was eine Hörumgebung außerhalb eines schalltoten Raums auflösen kann. 24 Bit ergeben etwa 144 dB, die auch kein Mikrofon und kein Wandler liefert. Ihr Wert ist Spielraum bei der Produktion, nicht Klangtreue bei der Wiedergabe.</p>
<p>32 Bit Float ist etwas anderes. Statt Ganzzahlen speichert es IEEE-Gleitkommawerte. Ein Sample kann also über die nominelle Vollaussteuerung hinausgehen und wieder zurückkommen, ohne abgeschnitten zu werden. Genau so arbeiten digitale Audio-Engines intern, auch die in deinem Browser. Ein WAV mit 32 Bit Float ist also eine bitgenaue Momentaufnahme dessen, was die Engine gerade hielt. Für die Übergabe an eine DAW ist das richtig, für einen Hardware-Sampler falsch, denn die Hälfte davon lehnt die Datei einfach ab.</p>
<h2>Wann WAV seine Größe wert ist und wann nicht</h2>
<p>Nimm WAV, wenn Software oder Hardware unkomprimiertes PCM verlangt: die meisten Hardware-Sampler und Drumcomputer, ältere Telefon- und Sprachsysteme, das Brennen von CDs, Game Engines, die kurze Soundeffekte ohne Dekodieraufwand laden sollen, und Rundfunk-Abläufe mit BWF, also WAV mit einem zusätzlichen Chunk für Timecode und Herkunftsdaten. Nimm es auch als Arbeitsformat zwischen Bearbeitungsschritten. Dort ist die fehlende Kompression ein Vorteil, denn nichts verschlechtert sich, egal wie oft du speicherst.</p>
<p>Nimm es nicht zum Verteilen. Zehn Megabyte pro Minute sind zu viel für alles, was über ein Netzwerk reisen muss. <a href="/flac-converter">FLAC</a> liefert dieselben Samples, nachweisbar bitgleich, in etwa der halben Größe und mit echten Metadaten. Das einzige Argument für WAV statt FLAC ist heute die Kompatibilität mit alten oder eigensinnigen Geräten, und dieses Argument trifft oft genug zu, dass das Format überall zu finden ist. Für den Versand als kleine Datei wandelst du am Ende mit <a href="/mp3-converter">In MP3 umwandeln</a> um.</p>`,
} satisfies ToolLocale<Ui>;
