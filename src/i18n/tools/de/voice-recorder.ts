import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-recorder.strings';

export default {
  slug: 'sprachaufnahme-online',
  name: 'Sprachaufnahme online',
  title: 'Sprachaufnahme online: Stimme im Browser aufnehmen',
  description:
    'Sprachaufnahme online direkt im Browser: Nimm deine Stimme auf und lade sie als MP3, WAV oder Original herunter. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Nimm mit deinem Mikrofon auf. Die Aufnahme bleibt in diesem Tab.',
  short: 'Mit dem Mikrofon aufnehmen und als MP3, WAV oder Original speichern.',
  keywords: [
    'sprachaufnahme online',
    'audio aufnehmen online',
    'diktiergerät online',
    'stimme aufnehmen online',
    'sprachaufnahme online kostenlos',
    'diktiergeraet online',
    'online voice recorder',
    'mikrofon aufnehmen',
  ],
  steps: [
    'Klicke auf „Aufnahme starten“. Der Browser fragt erst in diesem Moment nach der Erlaubnis für das Mikrofon. Die Seite greift beim Laden nicht auf dein Mikrofon zu, es hört also nichts mit, bis du es entscheidest.',
    'Achte beim Sprechen auf die Pegelanzeige. Bei deinen lautesten Sätzen sollte sie etwa zwei Drittel erreichen. Bewegt sie sich gar nicht, ist der falsche Eingang ausgewählt. Steht sie ganz rechts am Anschlag, übersteuert die Aufnahme.',
    'Pausiere und setze fort, so oft du willst. Der Timer zählt nur die aufgenommene Zeit, eine Pause erscheint in der fertigen Datei also nicht.',
    'Klicke auf „Stopp“. Die Aufnahme wird als Wellenform angezeigt, die du abspielen, durchsuchen und prüfen kannst, bevor du dich festlegst.',
    'Lade sie als Original-WebM, als MP3 oder als WAV herunter. Oder gib sie direkt an „Audio schneiden“ oder „Stille entfernen“ weiter, ohne vorher etwas zu speichern.',
  ],
  faq: [
    {
      q: 'Wo wird die Aufnahme gespeichert?',
      a: 'In diesem Tab, im Arbeitsspeicher, und sonst nirgends. Es gibt keinen Upload, kein Konto und keine Kopie auf einem Server. Das bedeutet aber auch: Wenn du den Tab schließt oder neu lädst, ist die Aufnahme endgültig weg. Lade sie herunter, bevor du die Seite verlässt.',
    },
    {
      q: 'Warum fragt der Browser jedes Mal nach der Erlaubnis?',
      a: 'Das liegt am Browser, nicht an der Seite. Chrome und Edge merken sich eine Erlaubnis pro Website über HTTPS. Firefox fragt in jeder Sitzung, außer du setzt das Häkchen bei „Diese Entscheidung merken“. Safari fragt standardmäßig pro Sitzung, das lässt sich unter „Einstellungen für diese Website“ ändern. Egal wie, die Erlaubnis wird erst angefragt, wenn du auf den Aufnahmeknopf klickst.',
    },
    {
      q: 'Warum ist die Aufnahme eine WebM-Datei?',
      a: 'WebM mit Opus erzeugen Chrome, Edge und Firefox von sich aus über die Aufnahme-Schnittstelle. Das Format ist effizient, klingt bei Sprach-Bitraten sehr gut und braucht keine neue Kodierung. Safari erzeugt stattdessen MP4 mit AAC. Die Optionen MP3 und WAV dekodieren dieses Original und kodieren es neu, darum dauern sie einen Moment länger.',
    },
    {
      q: 'Es heißt, das Mikrofon wird von einer anderen Anwendung verwendet.',
      a: 'Manche Apps übernehmen die alleinige Kontrolle über das Eingabegerät. Zoom, Teams, Discord, OBS und die meisten Audio-Workstations tun das. Beende die andere Anwendung ganz, statt nur das Meeting zu verlassen, und versuch es dann noch einmal. Prüfe unter Windows außerdem in den Datenschutz-Einstellungen für das Mikrofon, dass keine App im Hintergrund das Gerät belegt.',
    },
    {
      q: 'Kann ich Systemaudio oder die andere Seite eines Anrufs aufnehmen?',
      a: 'Nein. Die Mikrofon-Schnittstelle gibt einer Seite nur den Mikrofoneingang, sonst nichts, und das ist Absicht. Eine Webseite, die unbemerkt deine Lautsprecher mitschneiden könnte, wäre ein ernstes Sicherheitsproblem. Um etwas aufzunehmen, das auf deinem Computer läuft, brauchst du ein Loopback-Gerät wie BlackHole auf macOS oder VB-Cable auf Windows, das du als Eingang auswählst.',
    },
    {
      q: 'Gibt es ein Längenlimit?',
      a: 'Nicht für die Aufnahme selbst. Sie wird laufend in komprimierte Stücke geschrieben und kostet nur ein paar Megabyte pro Stunde. Das Limit liegt bei der Wiedergabe: Um die Wellenform zu zeichnen und MP3 oder WAV anzubieten, muss die Datei in den Speicher dekodiert werden. Ab etwa vierzig Minuten auf einem Handy oder ein paar Stunden auf einem Computer klappt das nicht mehr. Dann wird dir die Originaldatei trotzdem unversehrt zum Download angeboten.',
    },
    {
      q: 'Warum klingt meine Stimme bearbeitet oder seltsam leise?',
      a: 'Browser wenden auf einen normalen Mikrofonstream Echounterdrückung, Rauschunterdrückung und automatische Pegelregelung an. Vor allem die Pegelregelung zieht deine Lautstärke hoch und runter. Bei einem Anruf hilft das, bei einer Aufnahme hört man es. Wenn du in gleichbleibendem Abstand von etwa 15 bis 20 Zentimetern sprichst, hat sie weniger zu tun.',
    },
  ],
  ui: {
    suffix: 'aufnahme',
    stateIdle: 'Noch nichts aufgenommen',
    stateWaiting: 'Warte auf die Erlaubnis für das Mikrofon',
    stateRecording: 'Aufnahme läuft',
    statePaused: 'Pausiert',
    statePreparing: 'Aufnahme wird vorbereitet',
    stateDone: 'Aufgenommen. Klicke erneut auf Aufnahme, um sie zu ersetzen.',
    startRecording: 'Aufnahme starten',
    pause: 'Pause',
    resume: 'Fortsetzen',
    stop: 'Stopp',
    discardAria: 'Diese Aufnahme verwerfen und neu beginnen',
    discard: 'Verwerfen',
    decodeTitle: 'Zu lang zum Abspielen',
    decodeBody:
      'Die Aufnahme selbst ist in Ordnung und kann so heruntergeladen werden, wie sie aufgenommen wurde. Sie ist nur zu groß, um auf diesem Gerät in den Speicher dekodiert zu werden, und das brauchen Wiedergabe, MP3 und WAV. Lade das Original herunter und teile es mit „Audio splitten“, wenn du es bearbeiten willst.',
    waveformAria: 'Wellenform der Aufnahme',
    play: 'Abspielen',
    jumpToStart: 'Zum Anfang springen',
    format: 'Format',
    formatOriginal: 'Original (ohne neue Kodierung)',
    quality: 'Qualität',
    download: 'Herunterladen',
    chainLabel: 'Aufgenommen. Noch aufräumen?',
    mono: 'Mono',
    stereo: 'Stereo',
    sizeAbout: 'etwa {size}',
    blockedTitle: 'Der Zugriff auf das Mikrofon wurde blockiert.',
    blockedBody:
      'Der Browser hat die Anfrage abgelehnt, entweder weil die Erlaubnis verweigert wurde oder weil sie hier schon einmal verweigert und gespeichert wurde. Klicke auf das Schloss- oder Kamerasymbol in der Adressleiste, stell das Mikrofon auf Zulassen und lade die Seite neu. Prüfe auf macOS außerdem Systemeinstellungen → Datenschutz & Sicherheit → Mikrofon und ob dein Browser dort aufgeführt ist.',
    notFoundTitle: 'Es wurde kein Mikrofon gefunden.',
    notFoundBody:
      'Der Browser konnte überhaupt kein Audio-Eingabegerät erkennen. Schließ ein Headset oder ein externes Mikrofon an, oder prüfe in den Toneinstellungen deines Betriebssystems, ob ein Eingang vorhanden ist. Versuch es dann noch einmal.',
    inUseTitle: 'Das Mikrofon wird von einer anderen Anwendung verwendet.',
    inUseBody:
      'Etwas anderes hat die alleinige Kontrolle über das Gerät übernommen, meist ein Videoanruf, ein Aufnahmeprogramm oder Audiosoftware. Beende diese Anwendung ganz, statt nur den Anruf zu verlassen, und versuch es noch einmal.',
    failedTitle: 'Die Aufnahme konnte nicht starten.',
    failedBody:
      'Der Browser hat das Mikrofon ohne Begründung verweigert. Ein Neuladen der Seite behebt die meisten vorübergehenden Ursachen. Wenn es bleibt, versuch einen anderen Browser.',
    insecureTitle: 'Diese Seite braucht eine sichere Verbindung.',
    insecureBody:
      'Browser geben das Mikrofon nur für Seiten frei, die über HTTPS geladen werden, oder während der Entwicklung für localhost. Öffne die https://-Version dieser Adresse und versuch es noch einmal.',
    unsupportedTitle: 'Dieser Browser kann kein Audio aufnehmen.',
    unsupportedBody:
      'Er bietet die Schnittstellen für Mikrofonaufnahmen nicht an, die diese Seite braucht. Aktuelle Versionen von Chrome, Edge, Firefox und Safari bieten sie alle. Ein Update oder ein anderer Browser behebt das.',
    recorderBody:
      'Der Browser hat das Mikrofon freigegeben, aber keinen Recorder dafür geöffnet. Lade die Seite neu und versuch es noch einmal.',
    emptyTitle: 'Es wurde nichts aufgenommen.',
    emptyBody:
      'Das Mikrofon wurde geöffnet, hat aber kein Audio geliefert. Prüfe, ob in den Toneinstellungen deines Systems der richtige Eingang ausgewählt ist und ob er nicht am Gerät stummgeschaltet ist.',
    encodeTitle: 'Die Aufnahme konnte nicht kodiert werden.',
    encodeBody:
      'Das Original herunterzuladen, funktioniert immer, weil dafür keine Umwandlung nötig ist.',
  },
  prose: `<h2>Was der Browser tatsächlich macht</h2>
<p>Wenn du auf Aufnahme klickst, bittet die Seite den Browser um einen Mikrofonstream. Der Browser entscheidet, ob er ihn freigibt, nicht diese Seite. Darum zeichnet der Browser selbst die Abfrage nach der Erlaubnis, darum kann eine Seite sie nicht unterdrücken, und darum leuchtet die Aufnahmeanzeige im Tab, solange der Stream offen ist. Diese Seite schließt den Stream in dem Moment, in dem du auf Stopp klickst, die Anzeige erlischt also sofort.</p>
<p>Der Stream versorgt zwei Dinge gleichzeitig. Ein Zweig geht zum Recorder, der laufend komprimierte Stücke kodiert, statt rohes Audio zu speichern. Eine Stunde Sprache kostet so ein paar Megabyte statt mehrerer hundert. Der andere Zweig geht zu einem Analyseknoten, der die rohe Wellenform sechzigmal pro Sekunde liest, nur um die Pegelanzeige zu bewegen. Er ist nie mit deinen Lautsprechern verbunden, und das verhindert, dass die Aufnahme sich selbst rückkoppelt.</p>
<p>Der Zugriff auf das Mikrofon setzt außerdem eine sichere Verbindung voraus. Über einfaches HTTP bietet der Browser die Abfrage gar nicht erst an, weil eine unverschlüsselte Seite unterwegs von jedem zwischen dir und dem Server verändert worden sein könnte. HTTPS oder localhost, sonst gibt es kein Mikrofon.</p>
<h2>Einen Pegel bekommen, der sich lohnt</h2>
<p>Beim Aufnahmepegel machen die meisten Leute Fehler, und es ist fast immer derselbe: zu leise aufgenommen und danach lauter gemacht. Wer eine leise Aufnahme verstärkt, verstärkt mit der Stimme auch den Raum, den Lüfter und das Rauschen des Vorverstärkers, und nichts davon lässt sich später wieder trennen.</p>
<p>Ziel ist, dass die Anzeige bei deinen lautesten Sätzen etwa zwei Drittel erreicht und sich bei leisen sichtbar bewegt. Sitz etwa 15 bis 20 Zentimeter vom Mikrofon entfernt: nah genug, um den Raum zu übertönen, weit genug, dass Plosivlaute wie P und B nicht wummern. Auch hilft es, am Mikrofon vorbei zu sprechen statt direkt hinein.</p>
<p>Ein normaler Mikrofonstream im Browser kommt mit Echounterdrückung, Rauschunterdrückung und automatischer Pegelregelung, bevor das Audio überhaupt die Seite erreicht. Die Pegelregelung bemerkst du am ehesten: Sie hebt leise Passagen an und zieht laute herunter. In einem Videoanruf schmeichelt das, in einer Aufnahme kann es unnatürlich atmen. Gleichbleibender Abstand und eine gleichbleibende Stimme geben ihr weniger zu korrigieren.</p>
<h2>Was du danach mit der Datei machst</h2>
<p>Behalte das Original, wenn du die Aufnahme nur archivieren oder verschicken willst. Es sind die tatsächlich aufgenommenen Daten ohne neue Kodierung, und WebM mit Opus klingt bei Sprach-Bitraten deutlich besser als MP3. Wähle MP3, wenn die Software der Empfänger alt oder unbekannt ist, denn dieses Format öffnet wirklich alles. Wähle WAV, wenn die Aufnahme in ein Schnittprogramm geht, weil dann jede weitere Bearbeitung von verlustfreiem Audio ausgeht.</p>
<p>Die meisten Sprachaufnahmen werden mit zwei schnellen Durchgängen besser, bevor sie irgendwohin gehen: die tote Luft an beiden Enden abschneiden, wo du noch zur Maus gegriffen hast, mit <a href="/silence-remover">Stille entfernen</a>, und das Ergebnis mit <a href="/audio-normalizer">Audio normalisieren</a> auf eine gleichmäßige Lautstärke bringen. Beides ist unter der Aufnahme nur einen Klick entfernt, und die Aufnahme wird direkt übergeben, ohne dass du sie speichern und neu öffnen musst. Brauchst du den gesprochenen Text, mach aus der Aufnahme mit <a href="/audio-transcriber">Audio in Text umwandeln</a> ein Transkript.</p>`,
} satisfies ToolLocale<Ui>;
