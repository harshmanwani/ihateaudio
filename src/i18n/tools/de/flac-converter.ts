import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/flac-converter.strings';

export default {
  slug: 'in-flac-umwandeln',
  name: 'In FLAC umwandeln',
  title: 'In FLAC umwandeln: online, kostenlos und verlustfrei',
  description:
    'Wandle WAV und andere Audiodateien in deinem Browser in FLAC um. Verlustfrei, etwa halb so groß wie WAV, kostenlos und ohne Hochladen.',
  tagline: 'Verlustfrei und ungefähr halb so groß wie eine WAV-Datei.',
  short: 'Verlustfreies FLAC, etwa halb so groß wie WAV, direkt im Browser.',
  keywords: [
    'in flac umwandeln',
    'wav in flac umwandeln',
    'mp3 in flac umwandeln',
    'flac konverter',
    'flac konvertieren',
    'wav zu flac',
    'verlustfrei komprimieren',
  ],
  steps: [
    'Zieh eine WAV-, AIFF- oder andere verlustfreie Datei auf die Seite. FLAC lohnt sich nur aus einer verlustfreien Quelle, aus einer MP3 verschwendet es nur Speicherplatz.',
    'Eine Qualitätseinstellung gibt es nicht. Das FLAC wird mit 16 Bit geschrieben, also in CD-Auflösung, und behält jedes Sample einer 16-Bit-Quelle exakt bei. Eine 24-Bit-Quelle wird auf 16 Bit gerundet, und das Panel zeigt das an.',
    'Klick auf Herunterladen. Beim ersten FLAC deiner Sitzung wird der Encoder geladen, etwa 31 MB, mit eigener Fortschrittsanzeige.',
    'Rechne mit ungefähr der halben Größe einer WAV-Datei. Leise oder sparsame Aufnahmen schrumpfen stärker, dichte und laute Master weniger.',
  ],
  faq: [
    {
      q: 'Ist FLAC wirklich verlustfrei oder nur sehr hochwertig?',
      a: 'Wirklich verlustfrei, und das lässt sich beweisen. Beim Dekodieren kommen genau die Samplewerte heraus, die hineingegangen sind. Das Format speichert außerdem eine MD5-Prüfsumme des Originals im Header, damit ein Decoder die Übereinstimmung prüfen kann. Das ist eine mathematische Garantie und kein Höreindruck.',
    },
    {
      q: 'Wie viel kleiner als WAV wird die Datei?',
      a: 'Bei aktuellem Pop, Rock oder elektronischer Musik meist 50 bis 60 Prozent des Originals. Laute, dichte Master komprimieren am schlechtesten, manchmal nur auf 70 Prozent. Solo-Klavier, akustische Aufnahmen, Hörbücher und alles mit echter Stille darin kommen auf 30 bis 40 Prozent. Reines Rauschen lässt sich kaum verkleinern, weil es kein Muster gibt, das man vorhersagen kann.',
    },
    {
      q: 'Ist es sinnvoll, MP3 in FLAC umzuwandeln?',
      a: 'Nein, und das ist der häufigste Fehler mit diesem Format. FLAC bewahrt jedes Artefakt, das der MP3-Encoder erzeugt hat, und liefert dabei eine drei- bis fünfmal größere Datei. Der Klang wird nicht besser. FLAC lohnt sich nur aus einer Quelle, die schon verlustfrei ist.',
    },
    {
      q: 'Warum gibt es keinen Qualitätsregler?',
      a: 'Weil es nichts abzuwägen gibt. FLAC kennt Kompressionsstufen von 0 bis 8, aber sie ändern nur, wie viel Mühe sich der Encoder bei der Vorhersage gibt. Das dekodierte Audio ist auf jeder Stufe identisch. Stufe 8 spart gegenüber Stufe 5 meist weniger als ein Prozent und braucht ein Vielfaches an Zeit. Darum ist Stufe 5 fast überall der Standard.',
    },
    {
      q: 'Spielt mein Handy oder mein Auto FLAC ab?',
      a: 'Android unterstützt FLAC seit Jahren direkt, ebenso Windows, die meisten aktuellen Smart-TVs und Netzwerkplayer. Bei Apple ist es umständlich: iOS spielt FLAC in der Dateien-App oder in Apps von Drittanbietern, die Musik-App erwartet aber ALAC, das eigene verlustfreie Format von Apple. Autoradios sind Glückssache. Im Zweifel behältst du FLAC als Archiv und machst für unterwegs eine MP3 oder M4A.',
    },
    {
      q: 'Wer bietet FLAC überhaupt an?',
      a: 'Bandcamp, Qobuz und die verlustfreie Stufe von Tidal, dazu die meisten Hi-Res-Downloadshops. Die Live-Musik-Sammlung des Internet Archive baut darauf auf, und Kultureinrichtungen nutzen FLAC für Archivmaster, weil die Spezifikation offen und patentfrei ist und inzwischen als IETF-Standard vorliegt.',
    },
    {
      q: 'Behält FLAC Tags und Cover?',
      a: 'Das Format kann es: Es speichert Vorbis-Kommentare und eingebettete Bilder, ein Vorteil gegenüber WAV. Dieses Werkzeug übernimmt sie aber nicht, weil es die Datei zu reinem Audio dekodiert und neu kodiert. Der ursprüngliche Container fällt dabei weg. Trag die Tags danach in deinem Musikplayer oder einem Tag-Editor neu ein.',
    },
  ],
  ui: {
    suffix: 'flac',
    action: 'In FLAC umwandeln',
    panelHint:
      'Wie groß ein FLAC wird, hängt vom Material ab. Leise oder sparsame Aufnahmen komprimieren viel stärker als dichte, nimm die Schätzung also nur als Richtwert.',
    title: 'Verlustfreie Ausgabe',
    titleHint: 'Keine Bitrate zu wählen, nichts wird verworfen.',
    noteTitle: 'Der FLAC-Encoder wird einmal geladen',
    noteText:
      'Kein Browser kann von sich aus FLAC schreiben. Darum lädt die erste Umwandlung deiner Sitzung einen Encoder von etwa 31 MB von dieser Website. Deine Datei bleibt die ganze Zeit im Tab. Spätere Umwandlungen nutzen den Encoder erneut und starten sofort.',
    warnTitle: 'Lohnt sich nur aus einer verlustfreien Quelle',
    warnText:
      'Wenn deine Datei eine MP3, M4A, OGG oder Opus ist, hat das Audio schon einen verlustbehafteten Encoder durchlaufen, und dieser Schaden bleibt. FLAC bewahrt ihn exakt und liefert dir eine viel größere Datei ohne jeden Gewinn. Wandle lieber aus WAV, AIFF oder einem CD-Rip um.',
  },
  prose: `<h2>Wie verlustfreie Kompression überhaupt funktioniert</h2>
<p>Verlustbehaftete Codecs wie MP3 verkleinern Audio, indem sie entscheiden, was du nicht vermissen wirst. FLAC geht anders vor: Es nutzt aus, dass sich Audio von einem Sample zum nächsten sehr gut vorhersagen lässt. Der Encoder nimmt einen Block von Samples und passt einen mathematischen Prädiktor daran an, entweder ein festes Polynom niedriger Ordnung oder einen linearen Prädiktor mit Koeffizienten, die genau für diesen Block berechnet werden. Gespeichert wird dann nur der Unterschied zwischen dem, was der Prädiktor geschätzt hat, und dem, was tatsächlich passiert ist.</p>
<p>Diese Differenzen liegen dicht um null, und genau damit kommt die Rice-Kodierung gut zurecht: Kleine Zahlen bekommen kurze Codes, große bekommen lange. An keiner Stelle wird etwas weggeworfen. Prädiktor und Restwerte zusammen ergeben wieder exakt das Original. Das erklärt auch, warum das Ergebnis je nach Material so stark schwankt. Eine einzelne Cellostimme ist leicht vorherzusagen und schrumpft deutlich. Ein lauter, stark limitierter Master mit vielen Becken ähnelt viel mehr Rauschen, und Rauschen ist per Definition nicht vorhersagbar.</p>
<h2>Woher FLAC kommt und warum es sich durchgesetzt hat</h2>
<p>Josh Coalson begann im Jahr 2000 mit FLAC und veröffentlichte im Juli 2001 die Version 1.0, mit einer Referenzimplementierung unter BSD-Lizenz und einer Spezifikation ohne Patentansprüche. 2003 übernahm Xiph.Org das Projekt, neben Vorbis und später Opus. 2024 wurde das Format schließlich als formale IETF-Spezifikation veröffentlicht, RFC 9639. Für Archive und Institutionen ist das wichtig, denn sie legen ihre Bestände erst dann in einem Format ab, wenn es ein solches Standarddokument gibt.</p>
<p>Es gab konkurrierende verlustfreie Codecs, und manche komprimierten etwas besser. Sie waren aber proprietär, langsam beim Dekodieren oder beides. FLAC dekodiert schnell genug für einfache Hardware, springt dank Seek-Tabelle sauber an jede Stelle und kostet nichts in der Umsetzung. Deshalb steckt es heute in Android, in Netzwerkplayern, in Bandcamp-Downloads und in Archiv-Workflows, die Konkurrenz dagegen kaum noch.</p>
<h2>Wofür FLAC nicht gedacht ist</h2>
<p>FLAC repariert nichts. Es bewahrt nur, was es bekommt. Ein FLAC aus einer MP3 mit 192 kbps ist eine große, getreue Kopie einer MP3 mit 192 kbps. Wenn deine Quelle verlustbehaftet ist, nimm lieber den <a href="/audio-converter">Audio-Konverter</a> und bleib bei einem kompakten Format.</p>
<p>Zum schnellen Teilen eignet es sich auch nicht. Die Hälfte einer WAV-Datei sind immer noch fünf bis sechs Megabyte pro Minute, und das passt schlecht zu Messengern und E-Mail. Dafür ist <a href="/mp3-converter">in MP3 umwandeln</a> die bessere Wahl.</p>
<p>Und FLAC ist nicht das verlustfreie Format, das die Apple-Welt erwartet. Apple Music und die Musik-App auf dem iPhone setzen auf ALAC, das technisch ähnlich und genauso verlustfrei ist, aber eine ganz andere Datei. Wenn deine Bibliothek in Apple-Software lebt, taugt FLAC gut als Archiv auf der Festplatte und schlecht als Datei, die du tatsächlich abspielst. Behalte das FLAC und mach für das Gerät eine verlustbehaftete Kopie.</p>
<h2>Alles bleibt auf deinem Gerät</h2>
<p>Die Umwandlung läuft komplett in deinem Browser. Deine Datei wird nicht hochgeladen. Nur der Encoder selbst, etwa 31 MB, kommt beim ersten Mal von dieser Website. Mehr dazu, welches Format wofür taugt, findest du im <a href="/audio-formats">Überblick über Audioformate</a>.</p>`,
} satisfies ToolLocale<Ui>;
