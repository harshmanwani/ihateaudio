import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/mp3-converter.strings';

export default {
  slug: 'in-mp3-umwandeln',
  name: 'In MP3 umwandeln',
  title: 'In MP3 umwandeln: WAV, M4A, OGG zu MP3 kostenlos',
  description:
    'In MP3 umwandeln im Browser: WAV, M4A, OGG oder FLAC mit der passenden Bitrate in MP3 konvertieren. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Mach aus jeder Audiodatei ein MP3, das überall abspielbar ist.',
  short: 'WAV, M4A, OGG oder FLAC in MP3 umwandeln, mit Tabelle zur Wahl der Bitrate.',
  keywords: [
    'in mp3 umwandeln',
    'wav in mp3 umwandeln',
    'm4a in mp3 umwandeln',
    'mp3 konverter online',
    'ogg in mp3 umwandeln',
    'flac in mp3 umwandeln',
    'mp3 konvertieren',
  ],
  steps: [
    'Ziehe eine WAV-, M4A-, OGG-, FLAC-, Opus- oder WebM-Datei auf die Seite. Sie wird im Tab dekodiert und nirgendwohin hochgeladen.',
    'Lies die Bitrate-Tabelle unten und entscheide, wie viel Qualität du gegen Dateigröße tauschen willst.',
    'Stelle die Bitrate im Feld Qualität in der Export-Leiste ein. Die geschätzte MP3-Größe ändert sich sofort mit.',
    'Klicke auf „In MP3 umwandeln“. Der LAME-Encoder läuft in deinem Browser und schreibt das MP3 direkt in deinen Download-Ordner.',
  ],
  faq: [
    {
      q: 'Welche Bitrate soll ich wählen?',
      a: '192 kbps für Musik ist die Antwort, mit der fast nie jemand Ärger bekommt. Der Unterschied zu 320 ist auf normalen Geräten nicht hörbar, und die Datei ist über 40 Prozent kleiner. Für reine Sprache reichen 96 kbps, 64 kbps sind brauchbar. Nimm 320 nur zum Archivieren, wenn die zusätzlichen Megabytes keine Rolle spielen.',
    },
    {
      q: 'Warum klingt mein MP3 etwas schlechter als die Ausgangsdatei?',
      a: 'Weil MP3 absichtlich verlustbehaftet ist. Der Encoder erstellt ein psychoakustisches Modell deines Audios, ermittelt, welche Anteile von lauteren Klängen in der Nähe verdeckt werden, und speichert sie nicht. Genau dafür ist das Format da, und deshalb ist ein MP3 etwa ein Zehntel so groß wie das WAV, aus dem es stammt.',
    },
    {
      q: 'Kann ich ein MP3 mit höherer Bitrate neu als MP3 speichern, um es zu verbessern?',
      a: 'Nein. Von 128 kbps auf 320 kbps entsteht eine zweieinhalbmal größere Datei, die minimal schlechter klingt, weil der zweite Kodierdurchgang eigene Verluste zu den ersten hinzufügt. Der einzige Grund, ein MP3 mit höherer Bitrate neu zu kodieren, ist ein Programm, das nichts unter einer bestimmten Bitrate annimmt.',
    },
    {
      q: 'Ändert sich die Abtastrate?',
      a: 'Nur wenn es sein muss. MP3 erlaubt 8, 11,025, 12, 16, 22,05, 24, 32, 44,1 und 48 kHz. Eine Quelle mit 44,1 kHz bleibt bei 44,1 kHz. Eine Quelle mit 96 kHz wird automatisch auf 48 kHz heruntergerechnet, weil das Format 96 kHz nicht tragen kann. Brauchst du eine hohe Abtastrate, exportiere als WAV oder FLAC.',
    },
    {
      q: 'Ist MP3 noch patentgeschützt?',
      a: 'Nein. Die letzten relevanten Patente sind 2017 ausgelaufen, und Fraunhofer hat sein Lizenzprogramm im April desselben Jahres offiziell beendet. MP3 darf jetzt frei kodiert, dekodiert und verbreitet werden. Das ist ein großer Teil der Erklärung, warum es überall ist, obwohl neuere Formate technisch besser sind.',
    },
    {
      q: 'Warum haben MP3s manchmal eine Lücke am Anfang eines Titels?',
      a: 'Der Encoder fügt am Anfang und Ende des Datenstroms Füllsamples ein, weil er in festen Frames von 1152 Samples arbeitet. LAME schreibt die genaue Länge dieser Füllung in einen Info-Tag, damit ein guter Player sie überspringen kann, aber viele Player ignorieren ihn. Ist lückenlose Wiedergabe wichtig, etwa bei einem Live-Album oder einem DJ-Mix, ist M4A oder FLAC zuverlässiger.',
    },
  ],
  ui: {
    suffix: 'mp3',
    action: 'In MP3 umwandeln',
    panelHint:
      'Ist deine Quelle schon ein MP3, hält dieselbe Bitrate die Größe ähnlich, ohne einen zweiten Qualitätsverlust obendrauf.',
    title: 'Die Bitrate wählen',
    titleHint: 'Größen gelten pro Minute Stereo-Audio.',
    colBitrate: 'Bitrate',
    colPerMinute: 'Pro Minute',
    colUse: 'Wofür sie taugt',
    bitrateUses: [
      'Nur Sprache. Musik klingt hohl und verwaschen.',
      'Sprachmemos, Vorlesungen, Hörbücher.',
      'Der alte Standard beim CD-Rippen. Bei Becken hörbar.',
      'Angenehm für Musik nebenbei.',
      'Die vernünftige Wahl für Musik. Kaum etwas auszusetzen.',
      'Bei fast allem Material praktisch transparent.',
      'Das Maximum von MP3. Wenn Speicherplatz keine Rolle spielt.',
    ],
    cbrNote:
      'MP3 hat hier eine konstante Bitrate. Die Größe hängt also nur von Bitrate und Dauer ab. Ein leiser Akustiktitel und ein dichter Mix mit 192 kbps werden gleich groß.',
  },
  prose: `<h2>Warum MP3 nicht verschwindet</h2>
<p>Diese Seite wandelt Audiodateien in MP3 um. Für andere Zielformate nimm <a href="/audio-converter">Audio konvertieren</a>, und um den Ton aus einem MP4-Video zu holen, <a href="/video-to-audio">Audio aus Video extrahieren</a>. MPEG-1 Audio Layer III wurde 1993 standardisiert, nach Vorarbeiten am Fraunhofer IIS und an der Universität Erlangen in den späten 1980er-Jahren. Technisch ist es seitdem mehrfach überholt worden: AAC erledigt dieselbe Aufgabe mit etwa zwei Dritteln der Bits, Opus ist unter 96 kbps noch besser, und beide gehen mit Transienten und hohen Frequenzen eleganter um. An der Stellung von MP3 hat das nichts geändert, denn Kompatibilität wächst mit der Zeit. Ein Format, das seit einem Vierteljahrhundert von jedem Player, Smartphone, Autoradio, DJ-Controller, smarten Lautsprecher und jeder Set-Top-Box unterstützt wird, kannst du jedem schicken, ohne zu fragen, welches Gerät er hat.</p>
<p>Die Patente, die MP3-Encoder früher zu einem lizenzpflichtigen Produkt machten, liefen 2017 aus. Damit fiel das letzte praktische Argument für Software-Entwickler gegen MP3 weg, und deshalb gibt es überhaupt einen MP3-Encoder, der klein genug ist, um in einer Webseite zu laden.</p>
<h2>Was der Encoder wegwirft</h2>
<p>MP3-Kompression beruht auf der Verdeckung im Gehör. Liegen zwei Klänge frequenzmäßig nah beieinander und ist einer deutlich lauter, wird der leisere unhörbar. Dein Ohr registriert ihn tatsächlich nicht. Der Encoder teilt das Signal in Blöcke von 576 Samples, wandelt jeden in eine Frequenzdarstellung um, schätzt, wie viel Rauschen jedes Band verstecken kann, und verteilt die Bits entsprechend. Anteile, die du ohnehin nicht gehört hättest, werden grob oder gar nicht gespeichert.</p>
<p>Das Modell versagt an zwei bekannten Stellen. Scharfe Transienten wie Kastagnetten, ein Rimshot oder eine gezupfte Cembalosaite können Rauschen zeitlich rückwärts über ihren Block verschmieren. Dieses Artefakt heißt Vorecho und ist als leises Rauschen kurz vor dem Schlag hörbar. Und bei niedrigen Bitraten setzt der Encoder oft einen Tiefpassfilter ein und verwirft alles über etwa 16 kHz. Deshalb klingt eine Datei mit 128 kbps bei Becken und Zischlauten etwas dumpfer als das Original.</p>
<h2>Wann MP3 die falsche Wahl ist</h2>
<p>Lass MP3 weg, wenn du mehr als zwei Kanäle, eine Abtastrate über 48 kHz oder zuverlässig lückenlose Wiedergabe über ein ganzes Album brauchst. Lass es weg bei gesprochenem Wort, das so klein wie möglich sein soll: Dort schlägt Opus mit 32 kbps ein MP3 mit 96 kbps deutlich. Lass es weg, wenn die Datei in ein Unity- oder Godot-Projekt soll, wo OGG Vorbis das erwartete Format ist und MP3 umständlich zu dekodieren ist. Dafür gibt es <a href="/ogg-converter">In OGG umwandeln</a>.</p>
<p>Lass es vor allem als Zwischenschritt weg. Willst du danach noch schneiden, normalisieren oder Effekte hinzufügen, halte die Arbeitskopie verlustfrei, zum Beispiel mit <a href="/wav-converter">In WAV umwandeln</a>, und kodiere erst ganz am Ende einmal als MP3. Jeder verlustbehaftete Durchgang addiert sich, und spätestens beim dritten oder vierten ist es nicht mehr subtil.</p>`,
} satisfies ToolLocale<Ui>;
