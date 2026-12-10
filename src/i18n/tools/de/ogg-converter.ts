import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ogg-converter.strings';

export default {
  slug: 'in-ogg-umwandeln',
  name: 'In OGG umwandeln',
  title: 'In OGG umwandeln: MP3 in OGG Vorbis online kostenlos',
  description:
    'In OGG umwandeln im Browser: MP3, WAV, FLAC oder M4A als OGG Vorbis speichern, etwa für Unity und Godot. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Speichere Audio als OGG Vorbis, das Format, das Game Engines erwarten.',
  short: 'MP3, WAV, FLAC oder M4A als OGG Vorbis speichern, etwa für Unity und Godot.',
  keywords: [
    'in ogg umwandeln',
    'mp3 in ogg umwandeln',
    'wav in ogg umwandeln',
    'mp3 in ogg converter',
    'ogg vorbis',
    'ogg konverter',
    'ogg konvertieren',
  ],
  steps: [
    'Ziehe eine MP3-, WAV-, FLAC-, M4A- oder Opus-Datei auf die Seite. Dekodiert wird im Tab, es wird also nichts hochgeladen.',
    'Wähle eine Ziel-Bitrate in der Export-Leiste. Vorbis ist im mittleren Bereich effizient, 128 bis 192 kbps reichen für die meiste Musik gut aus.',
    'Klicke auf „In OGG umwandeln“. Beim ersten OGG deiner Sitzung wird der Vorbis-Encoder mit rund 31 MB geladen, als eigener Fortschrittsschritt angezeigt.',
    'Zieh die fertige .ogg-Datei direkt in Unity, Godot oder ein Webprojekt. Beide Engines behandeln sie als eigenes komprimiertes Audio-Asset.',
  ],
  faq: [
    {
      q: 'Ist OGG ein Format oder ein Container?',
      a: 'Ogg ist ein Container, Vorbis ist der Codec darin. Die beiden treten so oft zusammen auf, dass „OGG“ im Alltag „Ogg Vorbis“ bedeutet. Eine .ogg-Datei kann aber auch Opus, FLAC, Speex oder Theora-Video enthalten. Dieses Werkzeug schreibt Vorbis, und das erwartet fast jedes Programm, das nach OGG fragt.',
    },
    {
      q: 'Warum gibt es OGG, wenn es MP3 schon gab?',
      a: 'Weil MP3 patentiert war. Im September 1998 kündigten Fraunhofer und Thomson an, Lizenzgebühren für MP3-Encoder und -Decoder durchzusetzen. Damit war das Format für freie Software unbrauchbar und für alle anderen teuer. Xiph.Org baute Vorbis als unbelasteten Ersatz und veröffentlichte Version 1.0 im Juli 2002 unter einer BSD-artigen Lizenz.',
    },
    {
      q: 'Welche Software bevorzugt OGG?',
      a: 'Unity komprimiert importiertes Audio standardmäßig zu Vorbis, und Godot nutzt Ogg Vorbis als normale komprimierte Audio-Ressource. Minecraft liefert seine Sounds als .ogg aus. Wikipedia und Wikimedia Commons verlangen patentfreie Formate, Audio liegt dort also als Ogg oder WebM. Spotify streamte lange Ogg Vorbis, mit etwa 96, 160 und 320 kbps je nach Qualitätseinstellung.',
    },
    {
      q: 'Spielt eine OGG-Datei auf einem iPhone?',
      a: 'Nicht zuverlässig. Apple hat Ogg als letzter großer Anbieter unterstützt, und erst vor relativ kurzer Zeit in Safari. Ältere Geräte lehnen die Datei glatt ab. Schickst du Audio an jemanden mit Apple-Gerät und weißt nicht, welche Version läuft, schick lieber M4A oder MP3.',
    },
    {
      q: 'Ist Vorbis bei gleicher Bitrate besser als MP3?',
      a: 'Ja, unter etwa 160 kbps meist deutlich, und es setzt nie den aggressiven Tiefpassfilter ein, der MP3 bei niedriger Bitrate dumpf klingen lässt. Im mittleren Bereich liegt es etwa gleichauf mit AAC. Opus schlägt beide, deshalb wird Vorbis außerhalb der Game Engines, die darauf setzen, heute nur noch gepflegt.',
    },
    {
      q: 'Warum hat Vorbis normalerweise eine variable Bitrate?',
      a: 'Der Encoder ist um eine Qualitätsskala von -1 bis 10 gebaut statt um eine feste Rate: Er gibt Bits aus, wo die Musik komplex ist, und spart sie, wo sie es nicht ist. Die Bitrate, die du hier wählst, setzt die Qualität, die bei typischem Audio im Schnitt diese Rate ergibt. Dichte Musik kann bei 44,1 oder 48 kHz bis zu 28 % größer werden, Sprache wird meist kleiner. Vorbis kann eine Rate auch strikt halten, das kodierte in unseren Tests aber drei- bis achtmal langsamer, deshalb nutzt diese Seite es nicht. Die angezeigte Größe vor dem Download berücksichtigt den größeren Fall.',
    },
  ],
  ui: {
    suffix: 'ogg',
    action: 'In OGG umwandeln',
    panelHint:
      'Vorbis liegt in der Qualität nah bei AAC. 128 kbps sind die übliche Wahl für Audio in Spielen und im Web.',
    title: 'Vorbis-Ausgabe',
    titleHint: 'Die Bitrate stellst du in der Export-Leiste unten ein.',
    noteTitle: 'Der Vorbis-Encoder lädt einmal',
    noteText:
      'Kein Browser hat einen Vorbis-Encoder eingebaut. Beim ersten OGG deiner Sitzung wird deshalb ein Konverter von etwa 31 MB von dieser Website geladen. Das Audio selbst verlässt den Tab nie, und jedes weitere OGG wird ohne Wartezeit kodiert.',
    enginesNote:
      'Game Engines sind das häufigste Ziel für diese Dateien. Unity und Godot nehmen .ogg direkt an und komprimieren es nicht erneut. Was du hier exportierst, landet also genau so im fertigen Spiel.',
  },
  prose: `<h2>Ein Codec, der frei sein sollte</h2>
<p>Diese Seite speichert Audio als OGG Vorbis. Für andere Zielformate nimm <a href="/audio-converter">Audio konvertieren</a>, für Apple-Geräte eher <a href="/m4a-converter">In M4A umwandeln</a>. Vorbis gibt es wegen einer Lizenzankündigung. Im September 1998 machten Fraunhofer und Thomson klar, dass für MP3-Encoder und -Decoder Gebühren fällig sind. Damit war das wichtigste Audioformat für freie Software außer Reichweite und für alle anderen ein laufender Kostenpunkt. Christopher Montgomery, der schon seit einigen Jahren mit Audiokodierung experimentierte, lenkte seine Arbeit in einen bewusst unbelasteten Codec um und gründete darum herum die spätere Xiph.Org Foundation. Vorbis 1.0 erschien im Juli 2002 mit einer BSD-artigen Lizenz und ohne Patentansprüche.</p>
<p>Ogg ist der getrennte Teil: ein allgemeiner Streaming-Container aus demselben Projekt, so gebaut, dass ein Decoder Frame-Grenzen auch in einem Datenstrom findet, in den er mittendrin eingestiegen ist. Am häufigsten trägt er Vorbis, aber auch Opus, verlustfreies FLAC, Speex und den Videocodec Theora. Eine Datei „ein OGG“ zu nennen, ist also etwas ungenau, so wie ein MP4 „ein Video“ zu nennen.</p>
<h2>Wie Vorbis intern anders arbeitet</h2>
<p>Vorbis teilt jeden Spektrumblock in zwei Teile und kodiert sie getrennt: einen groben „Floor“, der die spektrale Hüllkurve beschreibt, und einen „Residue“ mit der Feinstruktur darüber. Beide werden mit Codebüchern zur Vektorquantisierung kodiert, und ungewöhnlich ist: Diese Codebücher legt der Standard nicht fest. Sie stehen im Header jeder Datei. Dadurch konnten Encoder jahrelang besser werden, ohne einen einzigen vorhandenen Decoder zu brechen, und deshalb spielt eine heute erstellte Vorbis-Datei in einem Decoder von 2003.</p>
<p>Daraus folgt auch, dass Vorbis von Natur aus eine variable Bitrate hat. Sein eigentlicher Regler ist eine Qualitätszahl von -1 bis 10, wobei 3 bei etwa 112 kbps landet, 5 bei etwa 160 und 8 bei etwa 256, je nach Material. Diese Seite fragt nach einer Bitrate, und der Encoder macht daraus die Qualität, die bei typischem Audio im Schnitt diese Rate ergibt. Die Datei folgt also weiter der Musik. In unseren Tests bei 44,1 kHz lag dichte Musik bis zu 28 % über dem Wert, die meiste Sprache darunter. Vorbis hat auch einen Modus, der die Rate auf wenige Prozent genau hält, der kodierte aber drei- bis achtmal langsamer, deshalb bleibt er hier aus. Die Größe, die vor dem Download angezeigt wird, berücksichtigt die Überschreitung.</p>
<h2>Wo OGG hingehört und wo nicht</h2>
<p>Game Engines sind der stärkste Fall. Unitys Standardkompression für importiertes Audio ist Vorbis, Godot behandelt Ogg Vorbis als normale komprimierte Audio-Ressource, und beide dekodieren es günstig genug, um dutzende Sounds gleichzeitig abzuspielen. Offene Plattformen sind der zweite Fall: Wikimedia-Projekte verlangen patentfreie Formate, dort findest du also Ogg, und große Teile des Linux-Desktops setzen voraus, dass es funktioniert.</p>
<p>Außerhalb dieser Welten überleg es dir zweimal. Apple hat sich zwei Jahrzehnte gegen Ogg gewehrt, und ältere iPhones und iPads können die Datei einfach nicht öffnen. Autoradios und Hardware-Player können es fast nie. Smartphones haben keinen Hardware-Decoder für Vorbis, lange Wiedergabe kostet also mehr Akku als bei AAC. Und für neue Projekte, bei denen du beide Enden kontrollierst, ist Opus in fast jeder Hinsicht der bessere Codec. Der echte Vorteil von Vorbis ist heute die riesige Menge Software, die bereits damit rechnet. Für alles, was überall laufen muss, nimm <a href="/mp3-converter">In MP3 umwandeln</a>.</p>`,
} satisfies ToolLocale<Ui>;
