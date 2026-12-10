import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/video-to-audio.strings';

export default {
  slug: 'audio-aus-video-extrahieren',
  name: 'Audio aus Video extrahieren',
  title: 'Audio aus Video extrahieren: MP4 in MP3, kostenlos',
  description:
    'Extrahiere die Tonspur aus MP4, MOV oder WEBM direkt in deinem Browser. Video in MP3 oder WAV umwandeln, kostenlos und ohne Hochladen.',
  tagline: 'Hol die Tonspur aus einem Video, ohne die Datei hochzuladen.',
  short: 'Tonspur aus MP4, MOV oder WEBM als MP3 oder WAV speichern.',
  keywords: [
    'audio aus video extrahieren',
    'video in mp3 umwandeln',
    'mp4 in mp3 umwandeln',
    'video in audio umwandeln',
    'ton aus video extrahieren',
    'tonspur extrahieren',
    'mov in mp3',
  ],
  steps: [
    'Zieh eine Videodatei auf die Seite. MP4, MOV, M4V und WEBM gehen direkt durch, weil dein Browser die Tonspur darin schon lesen kann.',
    'Die Tonspur wird dekodiert und als Wellenform gezeigt. Das Bild wird komplett ignoriert, nur die Audiospur wird angefasst.',
    'Spiel sie ab und prüf, ob es die richtige Datei und die richtige Spur ist, bevor du Zeit in die Kodierung steckst.',
    'Wähl ein Ausgabeformat und klick auf Herunterladen. MP3 und WAV werden sofort geschrieben, für M4A, OGG und FLAC wird einmal ein Konverter geladen.',
  ],
  faq: [
    {
      q: 'Welche Videos funktionieren ohne zusätzlichen Download?',
      a: 'Alles, was dein Browser schon abspielen kann: MP4, M4V und MOV mit AAC-Ton, also Aufnahmen von iPhone und Android, GoPro- und Drohnenvideos, QuickTime-Bildschirmaufnahmen und fast jede MP4 aus dem Netz. Dazu WEBM mit Vorbis oder Opus, das die meisten Bildschirmrekorder im Browser erzeugen. Bei diesen Dateien wird der Ton sofort extrahiert, ganz ohne Konverter-Download.',
    },
    {
      q: 'Welche Dateien brauchen den Konverter?',
      a: 'MKV, AVI, WMV, FLV und MPEG-Programmstreams, denn kein Browser zerlegt diese Container. Dazu MP4- und MOV-Dateien mit ungewöhnlicher Tonspur: AC-3 oder E-AC-3 aus einem Blu-ray-Rip, DTS oder unkomprimiertes PCM in einem ProRes-Master. Wenn eine Datei nicht lesbar ist, sagt die Seite das, statt stumm zu scheitern, und der Audio-Konverter lädt bei Bedarf einen umfassenderen Decoder.',
    },
    {
      q: 'Wird das Video hochgeladen?',
      a: 'Nein. Die Datei wird von deiner Festplatte in diesen Tab gelesen und der Ton dort dekodiert. Du kannst das prüfen: Öffne die Netzwerkanalyse deines Browsers, während du die Seite nutzt, oder trenn die Internetverbindung ganz. Die Extraktion funktioniert trotzdem. Das ist hier besonders wichtig, weil Videos oft private Aufnahmen sind.',
    },
    {
      q: 'Gibt es eine Längenbegrenzung?',
      a: 'Die Grenze ist der Arbeitsspeicher deines Geräts, denn dekodiertes Audio liegt unkomprimiert im RAM, etwa 0,35 MB pro Sekunde. Ein Desktop-Rechner schafft meist rund eine Stunde, ein iPhone oder iPad steigt bei etwa acht bis neun Minuten aus. Die Seite prüft die Dauer vor dem Dekodieren und sagt dir Bescheid, statt den Tab mittendrin abstürzen zu lassen.',
    },
    {
      q: 'Mein Video ist mehrere Gigabyte groß. Geht das?',
      a: 'Wahrscheinlich nicht. Die ganze Datei muss in den Speicher gelesen werden, bevor die Tonspur gefunden werden kann. Ein sehr großes Video kostet also seine volle Größe an RAM, obwohl das Bild verworfen wird. Dateien über etwa 2 GB werden direkt abgelehnt. Kürze das Video vorher in einem Videoschnittprogramm oder nimm ein Desktop-Werkzeug.',
    },
    {
      q: 'Wird der Ton beim Extrahieren neu kodiert?',
      a: 'Ja. Die Tonspur wird zu rohen Samples dekodiert und dann in das gewählte Format kodiert. Ein Video mit 128 kbps AAC wird als MP3 mit 128 kbps also etwas schlechter. Wähl eine Bitrate, die mindestens so hoch ist wie die der Quelle, oder exportiere als WAV oder FLAC, wenn du das Ergebnis vor dem Komprimieren noch bearbeitest.',
    },
    {
      q: 'Das Werkzeug meldet, dass kein Ton vorhanden ist. Was heißt das?',
      a: 'Der Container wurde gelesen, aber es gibt darin keine Tonspur. Meistens steckt eine stumme Bildschirmaufnahme dahinter, denn viele Aufnahmeprogramme nehmen standardmäßig weder Systemton noch Mikrofon auf. Manche heruntergeladenen Videos kommen auch als reiner Videostream, und der Ton liegt in einer eigenen Datei, die erst zusammengeführt werden muss.',
    },
  ],
  ui: {
    suffix: 'audio',
    action: 'Audio extrahieren',
    dropTitle: 'Videodatei hierher ziehen',
    dropHint: 'nur die Tonspur wird gelesen, das Bild wird ignoriert',
    panelHint:
      'Nur die Tonspur wird gelesen, das Bild wird verworfen. Die Ausgabe ist genau so lang wie das Video.',
    title: 'Extraktion',
    titleHint: 'Das Bild wird ignoriert, nur die Tonspur wird gelesen.',
    noteTitle: 'Die meisten Videos brauchen keinen Konverter-Download',
    noteText:
      'MP4, M4V, MOV und WEBM liest die eigene Medien-Engine des Browsers, darum wird ihre Tonspur sofort extrahiert. MKV, AVI, WMV und FLV liest sie nicht, ebenso wenig MP4-Dateien mit AC-3- oder DTS-Ton. Für diese lädt der Audio-Konverter bei Bedarf einen umfassenderen Decoder.',
    pickNote:
      'Nimm MP3 für etwas, das du einfach anhören willst, oder WAV, wenn das Audio danach in einen Editor geht. Beide werden ohne Download geschrieben.',
  },
  prose: `<h2>Eine Videodatei ist eine Kiste mit zwei Dingen darin</h2>
<p>Wenn du Audio aus einem Video extrahieren willst, hilft ein Blick in die Datei. Die Endung verrät dir den Container, nicht den Ton. Eine .mp4 ist eine Datei im ISO-Base-Media-Format: verschachtelte Boxen mit einer oder mehreren Spuren, jede mit ihrem eigenen Codec komprimiert, dazu eine Tabelle, welcher Abschnitt zu welchem Zeitpunkt gehört. Den Ton herauszuholen heißt, diese Tabelle zu lesen, zur Tonspur zu gehen und alles andere liegen zu lassen. Die Videobilder werden nie dekodiert. Darum dauert es bei einer zwanzigminütigen Aufnahme ein, zwei Sekunden und nicht die Minuten, die eine komplette Umwandlung bräuchte. Hast du kein Video, sondern eine Audiodatei wie WAV oder M4A, nimm <a href="/mp3-converter">In MP3 umwandeln</a>.</p>
<p>Browser haben bereits einen Demultiplexer und eine Reihe von Audio-Decodern an Bord, weil Video im Web beides braucht. Dieses Werkzeug nutzt genau diese Technik: Es findet die AAC-Spur in der MP4, dekodiert sie und bekommt rohe Samples zurück. Es ist kein zusätzlicher Code nötig, und nichts Großes muss heruntergeladen werden. Bei WEBM ist es genauso, dort ist der Ton Vorbis oder Opus. Wenn du also ein Video in MP3 umwandeln willst, passiert das meist sofort.</p>
<h2>Wo der Browser nicht mehr hilft</h2>
<p>Die Unterstützung ist schmaler, als viele denken, und das liegt nicht an exotischen Dateien. Matroska ist das deutlichste Beispiel. WEBM ist eine bewusst eingeschränkte Teilmenge von Matroska, die Browser beherrschen. Eine vollständige .mkv, das Standardformat vieler Desktop-Rekorder und Rips, öffnet aber kein Browser, selbst wenn der Ton darin ganz normales AAC ist. AVI, WMV und FLV sind alte Container, die nie ein Browser unterstützt hat.</p>
<p>Der zweite Fall ist ein unterstützter Container mit einem nicht unterstützten Codec darin. Eine MP4 von einer Blu-ray enthält oft AC-3- oder DTS-Surroundton, für den Browser keine Lizenz haben. Ein ProRes-Master aus einem Schnittprogramm bringt meist unkomprimiertes PCM in einer MOV mit, was manche Browser lesen und andere nicht. In beiden Fällen öffnet sich der Container, aber die Tonspur bleibt unlesbar. Dann hilft der Weg über den <a href="/audio-converter">Audio-Konverter</a>, der bei Bedarf eine vollständige ffmpeg-Version lädt.</p>
<h2>Welches Format am Ende herauskommt</h2>
<p>Egal, was du wählst: Die Tonspur wird neu kodiert, denn ein dekodiertes Signal lässt sich nicht ohne erneute Kompression in einen neuen Container packen. War der Ton im Video schon verlustbehaftet, und bei Handyaufnahmen oder Downloads ist er das sicher, bist du jetzt bei der zweiten Generation. Halte die Bitrate mindestens so hoch wie die der Quelle, damit der zweite Durchgang Spielraum hat. MP3 mit 192 kbps ist eine sichere Untergrenze für ein Video mit 128 oder 160 kbps AAC.</p>
<p>Wenn das Audio danach in einen Editor, in ein Transkriptionswerkzeug oder in einen Podcast geht, exportiere lieber WAV und komprimiere erst ganz am Ende. Und wenn du nur einen Teil brauchst, etwa ein Zitat, ein Musikstück oder ein Geräusch, extrahiere hier alles und schneide es danach mit <a href="/audio-trimmer">Audio schneiden</a> zurecht. Das ist genauer, als die Grenzen anhand der Video-Zeitleiste zu raten.</p>`,
} satisfies ToolLocale<Ui>;
