import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-joiner.strings';

export default {
  slug: 'audio-zusammenfuegen',
  name: 'Audio zusammenfügen',
  title: 'Audio zusammenfügen: MP3 online kostenlos verbinden',
  description:
    'Audio zusammenfügen im Browser: mehrere MP3-, WAV- oder M4A-Dateien in eine Datei verbinden. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Verbinde mehrere Audiodateien zu einer, in der Reihenfolge, die du festlegst.',
  short: 'Mehrere Audiodateien in beliebiger Reihenfolge zu einer Datei verbinden.',
  keywords: [
    'audio zusammenfügen',
    'mp3 zusammenfügen',
    'mp3 zusammenfügen online kostenlos',
    'lieder zusammenfügen',
    'audio zusammenfuegen',
    'mp3 zusammenfuegen',
    'audio verbinden',
    'mp3 verbinden',
  ],
  steps: [
    'Ziehe die Dateien, die du zusammenfügen willst, auf die Seite. Sie werden auf deinem Gerät dekodiert. Nichts wird verschickt, und es gibt keine Warteschlange. Du kannst später weitere hinzufügen, ohne die geladenen zu verlieren.',
    'Bring sie in die gewünschte Reihenfolge. Ziehe eine Zeile an ihrem Griff oder nutze die Pfeiltasten in jeder Zeile, wenn du nicht ziehen willst. Zeile eins wird zuerst abgespielt.',
    'Stelle eine Pause ein, wenn zwischen den Titeln Stille sein soll. Null verbindet sie ohne jeden Abstand, und genau das willst du bei Teilen einer durchgehenden Aufnahme.',
    'Wähle ein Format und klicke auf „Zusammengefügte Datei herunterladen“. Die Datei wird aus den dekodierten Samples geschrieben, die Teile sitzen also genau dort, wo die Liste es angibt.',
  ],
  faq: [
    {
      q: 'Kann ich die Dateien nach dem Laden neu ordnen?',
      a: 'Ja, dafür ist die Liste da. Ziehe eine Zeile am Griff links oder verschiebe sie mit den Pfeilknöpfen, die auch mit der Tastatur funktionieren. Die Reihenfolge von oben nach unten ist die Reihenfolge in der fertigen Datei, und nichts wird festgelegt, bevor du auf Herunterladen drückst.',
    },
    {
      q: 'Was passiert, wenn meine Dateien unterschiedliche Abtastraten oder Kanalzahlen haben?',
      a: 'Sie werden vor dem Zusammenfügen angeglichen. Alles wird auf die höchste vorhandene Abtastrate und die größte vorhandene Kanalzahl gebracht. Eine Sprachnachricht in Mono mit 44,1 kHz, die an einen Stereo-Titel mit 48 kHz angehängt wird, wird also hochgerechnet und auf beide Kanäle kopiert. Die bessere Datei wird nie an die schlechtere angepasst, und eine Mono-Datei verliert nie unbemerkt einen Kanal.',
    },
    {
      q: 'Warum klickt es dort, wo zwei Titel aufeinandertreffen?',
      a: 'Eine Verbindung ohne Pause ist ein harter Schnitt. Endet eine Datei mitten in einer Schwingung und die nächste beginnt an einer anderen Stelle, springt das Signal innerhalb eines Samples, und du hörst ein Ticken. Sauber exportierte Dateien enden in Stille, dann tritt das nie auf. Wenn deine das nicht tun, füge eine kleine Pause ein, blende die Enden vorher aus oder nutze stattdessen Audio überblenden.',
    },
    {
      q: 'Kann ich weitere Dateien hinzufügen, wenn die ersten schon geladen sind?',
      a: 'Ja. „Dateien hinzufügen“ neben „Leeren“ oben im Arbeitsbereich hängt neue Dateien an die vorhandenen an, statt sie zu ersetzen. Die neuen landen am Ende der Liste, deine Reihenfolge bleibt erhalten. Mit „Leeren“ fängst du neu an.',
    },
    {
      q: 'Wie viele Dateien kann ich zusammenfügen, und wie lang darf das Ergebnis sein?',
      a: 'Das Werkzeug begrenzt die Anzahl nicht. Die echte Grenze ist der Arbeitsspeicher: Dekodiertes Audio braucht etwa 21 MB pro Minute bei 44,1 kHz Stereo, und alle Dateien plus das Ergebnis müssen gleichzeitig im Speicher liegen. Eine Stunde Material insgesamt schafft ein Laptop bequem, ein Smartphone kommt deutlich früher an seine Grenzen.',
    },
    {
      q: 'Werden MP3-Dateien beim Zusammenfügen neu kodiert?',
      a: 'Das geht nicht anders. MP3-Frames aus verschiedenen Encodern mit verschiedenen Einstellungen lassen sich nicht zu einem gültigen Datenstrom aneinanderhängen. Die Dateien werden deshalb zu Rohaudio dekodiert, verbunden und einmal kodiert. Das ist ein einziger Verlustdurchgang, den ab 192 kbps niemand hört. Exportiere als WAV oder FLAC, wenn du weiter bearbeiten willst.',
    },
    {
      q: 'Ist die Pause echte Stille oder eine Blende?',
      a: 'Echte Stille, also digitale Null zwischen den Titeln. Sie macht nichts weicher. Endet ein Titel abrupt, fällt das mit Pause sogar mehr auf, weil nichts davon ablenkt. Blende die Enden vorher aus, wenn genau das dein Problem ist.',
    },
  ],
  ui: {
    suffix: 'zusammengefuegt',
    action: 'Zusammengefügte Datei herunterladen',
    dropTitle: 'Ziehe die Dateien hierher, die du zusammenfügen willst',
    dropHint: 'wähle alle auf einmal, die Reihenfolge kannst du danach ändern',
    order: 'Reihenfolge',
    orderHint: 'Ziehe eine Zeile oder nutze die Pfeile.',
    listLabel: 'Dateien zum Zusammenfügen, in Abspielreihenfolge',
    previewNote:
      'Der Player oben spielt nur die erste Datei als Vorschau. Das zusammengefügte Ergebnis entsteht beim Herunterladen.',
    gap: 'Pause zwischen den Titeln',
    gapNumLabel: 'Pause zwischen den Titeln in Sekunden',
    runSilence: '{n} Dateien plus {silence} Stille',
    runNoGaps: '{n} Dateien, ohne Pausen',
    track: 'Titel {n}',
    trackGeneric: 'Titel',
    oneFile: 'Eine Datei. Füge weitere hinzu, um sie zusammenzufügen.',
    total: '{n} Dateien · {total} insgesamt',
    moveUp: '{name} nach oben verschieben',
    moveDown: '{name} nach unten verschieben',
  },
  prose: `<h2>Was beim Zusammenfügen wirklich passiert</h2>
<p>Dieses Werkzeug hängt Audiodateien hart aneinander: Wo eine endet, beginnt die nächste. Sollen die Titel weich ineinanderlaufen, nimm <a href="/crossfade-joiner">Audio überblenden</a>. Hier passiert nichts Raffiniertes. Die Samples der zweiten Datei werden direkt hinter das letzte Sample der ersten in den Speicher geschrieben, und das Ergebnis wird als eine Datei gespeichert. Es gibt keine Analyse, keinen Abgleich von Tonart oder Tempo, kein Umrechnen der Zeit. Deshalb ist es fertig, kaum dass du den Knopf gedrückt hast, und deshalb ist das Ergebnis genau so gut wie das Material, das du hineingibst.</p>
<p>Schwierig wird es nur, wenn die Dateien unterschiedliche Formate haben. Ein Stereo-Export mit 48 kHz und eine Mono-Sprachnachricht mit 44,1 kHz lassen sich nicht einfach aneinanderlegen: Ihre Samples stehen nicht für gleich lange Zeitabschnitte, und eine hat nur halb so viele Kanäle. Vor dem Verbinden wird deshalb alles auf die höchste Abtastrate und die größte Kanalzahl gebracht. Die Sprachnachricht wird hochgerechnet und auf beide Kanäle kopiert. Der umgekehrte Weg würde deine beste Quelle heimlich an die schlechteste anpassen, und das wäre die falsche Voreinstellung.</p>
<h2>Reihenfolge, Pausen und die Nahtstelle</h2>
<p>Eine Verbindung ohne Pause ist ein harter Schnitt. Endet die erste Datei mitten in der Schwingung bei 40 Prozent Vollaussteuerung und die nächste beginnt bei minus 30 Prozent, muss der Lautsprecher diesen Sprung innerhalb eines Samples machen. Das Ohr hört ein Ticken. Sauber exportierte Dateien enden in Stille, dann passiert das nicht. Dateien, die selbst aus etwas Größerem herausgeschnitten wurden, enden dagegen oft mitten in der Welle.</p>
<p>Die üblichen Pausenlängen lohnen sich zu kennen. Etwa zwei Sekunden zwischen Albumtiteln wirken gewollt. Eine bis zwei Sekunden zwischen Kapiteln eines Hörbuchs oder Podcasts geben dem Hörer Zeit zu merken, dass etwas Neues beginnt. Zwischen zwei Hälften einer durchgehenden Aufnahme klingt jede Pause wie ein Fehler. Verbinde solche Teile mit null Abstand, und wenn es klickt, behebe das Klicken, statt es mit Stille zu überdecken.</p>
<h2>Einmal kodieren, nicht einmal pro Datei</h2>
<p>Jede Quelle wird zuerst zu Rohsamples dekodiert, in dieser Rohform verbunden und am Ende einmal kodiert. Wer fünf MP3-Dateien zusammenfügt, stapelt also nicht fünf MP3-Verluste übereinander. Jede Datei bringt den Verlust mit, den sie schon hatte, das Verbinden fügt keinen hinzu, und der Export fügt genau einen Durchgang hinzu. Ab 192 kbps hört diesen Durchgang fast niemand.</p>
<p>Ist das Zusammenfügen nur ein Schritt von mehreren, etwa weil du das Ergebnis danach <a href="/audio-normalizer">normalisieren</a> oder vorne <a href="/audio-trimmer">schneiden</a> willst, exportiere hier als WAV oder FLAC. Beide sind verlustfrei, die Zwischenschritte kosten also nichts, und du kodierst erst am Ende einmal als MP3. FLAC ist bei identischem Klang etwa halb so groß wie WAV. Das zählt, wenn die fertige Datei eine Stunde lang ist.</p>`,
} satisfies ToolLocale<Ui>;
