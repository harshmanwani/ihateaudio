import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/m4a-converter.strings';

export default {
  slug: 'in-m4a-umwandeln',
  name: 'In M4A umwandeln',
  title: 'In M4A umwandeln: MP3 in M4A (AAC) online kostenlos',
  description:
    'In M4A umwandeln im Browser: MP3, WAV, FLAC oder OGG als AAC in M4A speichern. Kostenlos, ohne Anmeldung, dein Audio verlässt nie den Tab.',
  tagline: 'Speichere Audio als AAC in M4A, kleiner als MP3 bei gleichem Klang.',
  short: 'MP3, WAV, FLAC oder OGG als AAC in M4A speichern, für Apple-Geräte und mehr.',
  keywords: [
    'in m4a umwandeln',
    'mp3 in m4a umwandeln',
    'wav in m4a umwandeln',
    'mp3 in m4a umwandeln mac',
    'm4a konverter',
    'aac umwandeln',
    'flac in m4a umwandeln',
  ],
  steps: [
    'Ziehe eine MP3-, WAV-, FLAC-, OGG- oder Opus-Datei auf die Seite. Sie wird in deinem Browser dekodiert und nirgendwohin geschickt.',
    'Wähle eine Bitrate in der Export-Leiste. AAC mit 128 kbps entspricht etwa einem MP3 mit 192 kbps, du kannst also meist eine Stufe unter dem bleiben, was du für MP3 nehmen würdest.',
    'Klicke auf „In M4A umwandeln“. Beim ersten M4A deiner Sitzung wird der AAC-Encoder mit etwa 31 MB heruntergeladen, und die Seite zeigt das als eigenen Fortschrittsschritt.',
    'Ist der Encoder geladen, bleibt er im Speicher. Jeder weitere M4A-Export startet sofort.',
  ],
  faq: [
    {
      q: 'Was ist der Unterschied zwischen M4A, MP4, M4B und M4R?',
      a: 'Vom Aufbau her keiner. Es ist derselbe MPEG-4-Container mit verschiedenen Endungen, die anzeigen, was drin ist. M4A heißt nur Audio. MP4 heißt meist, dass auch Video drin ist. M4B ist ein Hörbuch, das Player mit Lesezeichen behandeln. M4R ist ein Klingelton, und nur das akzeptiert iOS für diesen Zweck. M4P ist ein mit FairPlay verschlüsselter Kauf und lässt sich mit nichts umwandeln.',
    },
    {
      q: 'Ist AAC wirklich besser als MP3, oder ist das Marketing?',
      a: 'Es ist messbar besser, und die Gründe liegen im Aufbau. AAC nutzt eine einzige saubere MDCT-Filterbank, wo MP3 eine hybride Konstruktion hat, die Energie zwischen Bändern verliert. AAC hat zeitliche Rauschformung gegen Vorecho bei scharfen Transienten und muss nicht mit einem Standard von 1991 kompatibel bleiben. In Hörtests hält AAC mit 128 kbps mit MP3 bei 160 bis 192 kbps mit.',
    },
    {
      q: 'Spielt ein M4A auf Android und Windows?',
      a: 'Ja. AAC-Dekodierung ist in jeder Android- und Windows-Version eingebaut, die noch jemand nutzt, dazu in jedem aktuellen Browser, jeder Spielkonsole und jeder Streaming-Box. Die Kompatibilitätslücke der 2000er-Jahre ist geschlossen. Ausnahmen sind billige MP3-Player und Autoradios von vor etwa 2010.',
    },
    {
      q: 'Soll ich meine MP3-Sammlung in M4A umwandeln, um Platz zu sparen?',
      a: 'Nein. AAC komprimiert eine Originalaufnahme effizienter als MP3, aber deine MP3s sind keine Originale mehr. Neu kodieren fügt einen zweiten Verlust zum ersten hinzu, und das Ergebnis klingt bei jeder Bitrate schlechter als das MP3. Wandle aus verlustfreien Quellen in M4A um oder gar nicht.',
    },
    {
      q: 'Kann M4A lückenlos abspielen?',
      a: 'Ja, und besser als MP3. Der MPEG-4-Container enthält Edit-Listen, und iTunes schreibt die genaue Verzögerung des Encoders hinein. Ein korrekter Player weiß also genau, welche Samples Füllung sind, und überspringt sie. Live-Alben und durchgehende DJ-Mixe überstehen den Übergang zwischen Titeln ohne das kleine Klicken, das MP3 oft erzeugt.',
    },
    {
      q: 'Welche Bitrate entspricht Apple Music?',
      a: 'Apple Music streamt AAC mit 256 kbps, und der iTunes Store verkauft seit der DRM-freien Umstellung auf „iTunes Plus“ 2007 AAC mit 256 kbps. Mit 256 liegst du also bei dem, was Apple für den eigenen Katalog als gut genug ansieht. 192 ist für fast alle nah genug dran, und 128 reicht für Musik nebenbei über Smartphone-Lautsprecher oder Ohrhörer.',
    },
    {
      q: 'Warum dauert die erste Umwandlung so lange?',
      a: 'Kein Browser stellt Webseiten einen AAC-Encoder zur Verfügung, nur einen Decoder. Zum Kodieren braucht es deshalb eine WebAssembly-Version von ffmpeg mit etwa 31 MB, die von dieser Website kommt und nicht von einem Drittanbieter. Sie wird einmal pro Sitzung geladen, danach ist jedes M4A schnell. MP3 und WAV kommen ganz ohne diesen Download aus.',
    },
  ],
  ui: {
    suffix: 'm4a',
    action: 'In M4A umwandeln',
    panelHint:
      'AAC hält bei gleicher Bitrate besser durch als MP3. 128 kbps entsprechen hier etwa 160 bis 192 kbps MP3.',
    title: 'AAC-Ausgabe',
    titleHint: 'Stelle die Bitrate in der Export-Leiste unten ein.',
    noteTitle: 'Ein Download, dann geht es schnell',
    noteText:
      'Browser können AAC dekodieren, aber keiner kann es kodieren. Beim ersten M4A wird deshalb ein Konverter von etwa 31 MB von dieser Website geladen. Dein Audio verlässt den Tab trotzdem nie. Danach bleibt der Konverter im Speicher, und weitere Exporte starten sofort.',
    ruleOfThumb:
      'Als Faustregel klingt AAC eine Stufe unter deiner üblichen MP3-Bitrate etwa gleich: 128 kbps hier entsprechen einem MP3 mit 192 kbps, und 256 kbps sind das, was Apple Music streamt.',
  },
  prose: `<h2>AAC sollte MP3 ablösen, und technisch hat es das geschafft</h2>
<p>Diese Seite speichert Audio als AAC in einer M4A-Datei. Soll es lieber ein MP3 sein, nimm <a href="/mp3-converter">In MP3 umwandeln</a>, für andere Formate <a href="/audio-converter">Audio konvertieren</a>. Advanced Audio Coding wurde 1997 als MPEG-2 Teil 7 standardisiert und zwei Jahre später in MPEG-4 Teil 3 erweitert, von einer Gruppe, zu der Fraunhofer IIS, Dolby, Sony, AT&amp;T und Nokia gehörten, teils dieselben Leute, die MP3 gebaut hatten. Der Auftrag war ein moderner wahrnehmungsbasierter Codec ohne jede Pflicht zur Abwärtskompatibilität, und diese Freiheit merkt man.</p>
<p>MP3 hat eine Polyphasen-Filterbank mit 32 Bändern von früheren MPEG-Layern geerbt und eine MDCT daraufgesetzt. Diese hybride Konstruktion verliert Energie zwischen benachbarten Bändern und verschwendet Bits, um sich selbst zu korrigieren. AAC nutzt eine einzige saubere MDCT mit Fenstern von 1024 Samples, die auf 128 Samples umschalten, sobald das Signal perkussiv wird. Dazu kommt zeitliche Rauschformung, die das Quantisierungsrauschen in den lauten Teil eines Transienten schiebt, statt es als Vorecho rückwärts zu verschmieren. AAC unterstützt Abtastraten von 8 kHz bis 96 kHz und bis zu 48 Kanäle, MP3 endet in der Praxis bei 48 kHz und zwei Kanälen. Im Ergebnis braucht AAC etwa zwei Drittel der Bitrate von MP3 für dieselbe wahrgenommene Qualität.</p>
<h2>M4A ist eine Dateiendung, kein Format</h2>
<p>Die Datei, die dieses Werkzeug schreibt, ist ein Container nach MPEG-4 Teil 14, dem ISO-Basisformat für Mediendateien, das direkt von Apples QuickTime-Struktur (.mov) abstammt. Alles darin ist in verschachtelten Boxen organisiert: Eine hält die Audio-Samples, andere die Spurbeschreibung, die Zeittabelle, die Edit-Liste und die Metadaten.</p>
<p>Apple führte die Endung .m4a 2003 mit iTunes 4 ein, nur damit Menschen und Software ein MP4 ohne Video von einem mit Video unterscheiden können, und die Konvention blieb. Derselbe Container mit .m4b sagt einem Player, dass es ein Hörbuch ist und er sich die Position merken soll. Mit .m4r sagt er iOS, dass es ein Klingelton ist, mit .m4p ist es ein mit FairPlay verschlüsselter Kauf. Benennt man eine Datei um, machen Player abgesehen von DRM meist mit. Genau so funktionieren Werkzeuge, mit denen du einen <a href="/ringtone-maker">iPhone-Klingelton erstellen</a> kannst.</p>
<h2>Wann du etwas anderes wählen solltest</h2>
<p>Nimm MP3, wenn die Datei in ein Autoradio oder einen Player von vor etwa 2010 geht, oder wenn du einfach nicht darüber nachdenken willst, ob das Gerät des Empfängers mitspielt. Nimm OGG Vorbis, wenn das Audio ein Asset in einem Unity- oder Godot-Projekt ist, dort ist es das erwartete Format. Nimm Opus, wenn es um Sprache geht und die Datei so klein wie möglich sein soll, unter 96 kbps schlägt es AAC deutlich. Nimm FLAC oder ALAC zum Archivieren, denn AAC verwirft Information dauerhaft, egal wie hoch du die Bitrate setzt.</p>
<p>Und wandle keine vorhandene verlustbehaftete Sammlung in M4A um, in der Hoffnung, Platz zu sparen. Der Effizienzvorteil gilt beim Kodieren einer Originalaufnahme. Auf ein MP3 angewendet, komprimiert er die Artefakte mit der Musik zusammen, und du stehst schlechter da als vorher.</p>`,
} satisfies ToolLocale<Ui>;
