import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-changer.strings';

export default {
  slug: 'stimme-veraendern',
  name: 'Stimme verändern',
  title: 'Stimme verändern online: Effekte für deine Aufnahme',
  description:
    'Verändere die Stimme in einer Aufnahme: tiefer, höher, Roboter, Telefon oder Radio. Kostenlos im Browser, ohne Anmeldung, deine Datei bleibt bei dir.',
  tagline: 'Gib einer Sprachaufnahme einen neuen Klang. Die Datei verlässt dein Gerät nicht.',
  short: 'Stimme tiefer, höher, als Roboter, Telefon oder Radio klingen lassen.',
  keywords: [
    'stimme verändern',
    'stimme verändern online kostenlos',
    'stimmverzerrer',
    'voice changer online',
    'stimme veraendern',
    'stimme verandern',
    'roboterstimme',
    'stimme tiefer machen',
  ],
  steps: [
    'Zieh eine Aufnahme auf die Seite: eine Sprachnachricht, eine Aufnahme vom Handy oder alles, was dein Browser dekodieren kann. Sie bleibt auf deinem Gerät.',
    'Wähle ein Preset. Die Zeile darunter erklärt, was es mit dem Klang macht und ob sich die Länge der Aufnahme ändert.',
    'Füge eine manuelle Tonhöhenänderung hinzu, wenn das Preset allein nicht reicht. Sie läuft nach dem Preset, du kannst also „Telefon“ tiefer machen oder „Radio“ leicht anheben.',
    'Klicke auf „Stimme anhören“, um die Kette zu berechnen. Das Ergebnis erscheint in einem eigenen Player unter den Reglern. Tonhöhenänderungen sind rechenintensiv, darum läuft die Berechnung erst auf Anforderung.',
    'Lade das Ergebnis herunter. Der Dateiname enthält das Preset: Die Roboter-Fassung von aufnahme.mp3 heißt aufnahme-robot.mp3.',
  ],
  faq: [
    {
      q: 'Macht mich das unkenntlich?',
      a: 'Nicht zuverlässig. Eine Tonhöhenänderung verschiebt die Stimmlage, lässt aber alles stehen, woran Menschen dich tatsächlich erkennen: Rhythmus, Akzent, Satzmelodie, Atmung, Wortwahl und den Raum, in dem du aufgenommen hast. Einfache Verschiebungen lassen sich außerdem durch Zurückverschieben aufheben. Nutze die Presets als Effekte für Inhalte, nicht als Schutz der Anonymität, wenn es darauf ankommt.',
    },
    {
      q: 'Warum ändern „Chipmunk“ und „Riese“ die Länge der Aufnahme?',
      a: 'Weil diese beiden die Abspielgeschwindigkeit ändern, so wie ein Tonbandgerät. „Chipmunk“ spielt die Datei mit 1,5x ab, sie endet also ein Drittel früher, und jede Frequenz steigt um etwa sieben Halbtöne. „Riese“ spielt sie mit 0,7x ab, sie läuft also länger und sinkt um etwa sechs. „Tiefer“ und „Höher“ nutzen dagegen eine zeitliche Streckung und lassen die Länge genau so, wie sie war.',
    },
    {
      q: 'Was ist dann der Unterschied zwischen „Tiefer“ und „Riese“?',
      a: '„Tiefer“ verschiebt nur die Tonhöhe: Die Wörter kommen im selben Tempo, vier Halbtöne tiefer. Es klingt also noch wie jemand, der normal in einer tieferen Lage spricht. „Riese“ verlangsamt alles, die Sprache schleppt sich also und wird zugleich tiefer. Das ist der Unterschied zwischen einer tiefen Stimme und einer sehr großen, langsamen Figur. Nimm „Tiefer“ für ein natürliches Ergebnis und „Riese“, wenn du die Figur willst.',
    },
    {
      q: 'Wie entsteht der Klang des Presets „Telefon“?',
      a: 'Es begrenzt die Aufnahme auf etwa 300 Hz bis 3,4 kHz. Das ist die Bandbreite, die eine klassische Telefonleitung tatsächlich übertragen hat. Dazu kommt eine kleine Anhebung um 1,8 kHz, wo die Sprachverständlichkeit sitzt. Alles darunter und darüber ist einfach weg. Dieser fehlende Tiefenbereich ist der Grund, warum eine Telefonstimme dünn klingt und warum man den Effekt nach einem Sekundenbruchteil erkennt.',
    },
    {
      q: 'Warum klingt das Preset „Roboter“ metallisch und nicht einfach verzögert?',
      a: 'Es schickt das Signal durch ein Delay von etwa achtzehn Millisekunden mit starkem Feedback. Bei diesem Abstand liegen die Wiederholungen viel zu dicht, um als Echos hörbar zu sein. Sie überlagern sich stattdessen mit dem Original und bilden einen Kammfilter mit Spitzen alle gut fünfzig Hertz. Dein Ohr deutet ein festes Muster von Resonanzen als mechanischen Resonanzkörper und nicht als Kehle.',
    },
    {
      q: 'Kann ich das in einem Anruf oder in einem Spiel live nutzen?',
      a: 'Nein. Diese Seite bearbeitet eine Datei, die du schon hast, und gibt dir eine neue Datei zurück. Für eine veränderte Stimme in einem laufenden Anruf brauchst du ein virtuelles Audiogerät, das auf deinem Rechner installiert ist, und das kann eine Webseite nicht bereitstellen. Nimm zuerst auf, bearbeite hier und schick dann das Ergebnis.',
    },
    {
      q: 'Spielt die Qualität der Aufnahme eine Rolle?',
      a: 'Eine große, besonders bei „Radio“. Dieses Preset komprimiert stark, und Kompression hebt leise Anteile an. Raumgeräusche, Klimaanlage und Rauschen kommen also mit der Stimme nach oben. Nimm nah am Mikrofon im ruhigsten Raum auf, den du hast. Eine saubere Aufnahme übersteht starke Bearbeitung, eine verrauschte wird mit jeder Stufe schlechter.',
    },
  ],
  ui: {
    suffix: 'stimme',
    dropHint: 'eine Sprachnachricht oder Handyaufnahme reicht völlig',
    voice: 'Stimme',
    voiceHint: 'Zuerst läuft das Preset, danach die manuelle Tonhöhenänderung.',
    preset: 'Preset',
    presetDeeper: 'Tiefer',
    presetHigher: 'Höher',
    presetChipmunk: 'Chipmunk',
    presetGiant: 'Riese',
    presetRobot: 'Roboter',
    presetTelephone: 'Telefon',
    presetRadio: 'Radio',
    presetNone: 'Keins, nur manuelle Tonhöhe',
    noteDeeper: 'Vier Halbtöne tiefer, Länge unverändert.',
    noteHigher: 'Vier Halbtöne höher, Länge unverändert.',
    noteChipmunk: 'Mit 1,5x abgespielt, also höher und etwa ein Drittel kürzer.',
    noteGiant: 'Mit 0,7x abgespielt, also tiefer und deutlich länger.',
    noteRobot: 'Ein sehr kurzes Delay, das auf sich selbst zurückgeführt wird, plus ein Tiefpass. Metallisch.',
    noteTelephone: 'Auf 300 Hz bis 3,4 kHz begrenzt, wie eine alte Telefonleitung.',
    noteRadio: 'Schmaler, um 2 kHz angehoben und komprimiert wie bei einer Rundfunkkette.',
    noteNone: 'Kein Preset. Nur die manuelle Tonhöhenänderung unten wird angewendet.',
    manualPitch: 'Manuelle Tonhöhe',
    manualPitchNum: 'Manuelle Tonhöhenänderung in Halbtönen',
    semitonesOne: '{n} Halbton',
    semitonesOther: '{n} Halbtöne',
    runLabel: 'Stimme anhören',
    runBusy: 'Kette wird berechnet',
    runHint:
      'Die Kette ist rechenintensiv. Sie läuft deshalb erst, wenn du sie anforderst, nicht bei jeder Änderung. Herunterladen funktioniert in beiden Fällen.',
    runDone: 'Berechnet. Die veränderte Stimme hat unten einen eigenen Player, das Original bleibt oben.',
    previewLabel: 'Verändert',
    bandBuzz: 'das Summen: hier sitzt die Tonhöhe',
    bandWords: 'die Resonanzen: hier sitzen die Wörter',
    mapStays: 'eine Stimme mit {hz} Hz bleibt, wo sie ist',
    mapBecomes: 'aus einer Stimme mit {hz} Hz werden {to} Hz',
    captionMovesUp: 'das Summen steigt um {n} Halbtöne',
    captionMovesDown: 'das Summen sinkt um {n} Halbtöne',
    captionDiscarded: 'alles außerhalb von {low} Hz bis {high} wird verworfen',
    captionLength: 'und die Länge der Datei ändert sich mit',
    captionNothing: 'Noch wird nichts verändert. Wähle ein Preset oder bewege die Tonhöhe.',
    captionBuzzGone:
      'Dieses Band beginnt oberhalb des Grundtons der meisten erwachsenen Stimmen, das Summen selbst ist also weg. Die Wörter kommen trotzdem durch, weil die Resonanzen, die sie tragen, erhalten bleiben.',
  },
  prose: `<h2>Woraus eine Stimme besteht</h2>
<p>Sprache hat zwei voneinander unabhängige Teile, und jeder Effekt auf dieser Seite arbeitet mit dem einen oder dem anderen. Der erste ist die Quelle: Die Stimmlippen öffnen und schließen sich in einem bestimmten Takt und erzeugen ein Summen. Dieser Takt ist die Tonhöhe, bei erwachsenen Männern meist etwa 85 bis 180 Hz, bei erwachsenen Frauen 165 bis 255 Hz. Der zweite ist der Filter: Rachen, Mund, Zunge und Nase bilden Hohlräume, die bestimmte Frequenzbänder betonen und andere dämpfen. Diese betonten Bänder sind die Formanten, und sie machen aus einem Summen einen erkennbaren Vokal.</p>
<p>Wo die Formanten liegen, hängt vor allem von Größe und Form der Hohlräume ab, nicht vom gesungenen Ton. Darum erkennst du denselben Menschen, ob er hoch oder tief spricht. Und darum ergibt eine reine Tonhöhenänderung nie ganz einen anderen Menschen, sondern denselben Menschen, transponiert. Das ist ein guter Effekt, aber etwas anderes als eine Verkleidung.</p>
<h2>Zwei Familien von Effekten</h2>
<p>„Tiefer“, „Höher“, „Chipmunk“ und „Riese“ verschieben alle die Tonhöhe. „Tiefer“ und „Höher“ nutzen eine zeitliche Streckung, das Timing der Sprache bleibt also unberührt, und nur die Stimmlage ändert sich. „Chipmunk“ und „Riese“ ändern stattdessen die Abspielgeschwindigkeit, Tonhöhe und Tempo bewegen sich also gemeinsam, und die Aufnahme wird kürzer oder länger. Diese Kopplung macht „Chipmunk“ comichaft und nicht nur hoch: Die Sprache wird gehetzt und zugleich angehoben, genau wie auf einem zu schnell laufenden Band. Wenn du nur die Tonhöhe einer Musikaufnahme ändern willst, nimm <a href="/pitch-shifter">Tonhöhe ändern</a>.</p>
<p>„Telefon“, „Radio“ und „Roboter“ lassen die Tonhöhe in Ruhe und ändern stattdessen den Filter. „Telefon“ verwirft alles außerhalb von etwa 300 Hz bis 3,4 kHz, also die Bandbreite, die eine Telefonleitung tatsächlich übertragen hat. Das nimmt der Stimme die Brustresonanz und lässt den dünnen, nahen Klang übrig, den jeder kennt. „Radio“ verengt das Band weniger stark, hebt den Präsenzbereich an und komprimiert dann kräftig. Das kommt dem nahe, was eine Rundfunkkette macht, um eine Stimme auf konstantem Pegel zu halten. „Roboter“ fügt ein sehr kurzes Delay mit starkem Feedback hinzu und erzeugt so einen festen Kamm aus Resonanzen, den dein Ohr einer Maschine zuschreibt und nicht einem Mund.</p>
<h2>Kombinieren, ohne Matsch zu erzeugen</h2>
<p>Die manuelle Tonhöhe läuft nach dem Preset, du kannst also Familien kombinieren. „Telefon“ plus vier Halbtöne tiefer ergibt eine Stimme auf einer schlechten Leitung von jemandem, der deutlich größer ist. „Radio“ plus zwei Halbtöne höher rückt einen Erzähler etwas nach vorn. Halte die manuelle Verschiebung klein, wenn du schon ein Preset mit Tonhöhenänderung nutzt, denn zwei Streckungen hintereinander verstärken gegenseitig ihre Artefakte.</p>
<p>Ab etwa sieben Halbtönen in jede Richtung ist das Ergebnis kein Mensch mehr, sondern ein Effekt. Oft ist genau das gewünscht, aber entscheide es bewusst, statt durch Stapeln dort zu landen. Und erledige vorher die normale Aufräumarbeit: Schneide die Stille am Anfang weg, stell den Pegel richtig ein und entferne deutliche Hintergrundgeräusche mit <a href="/noise-remover">Hintergrundgeräusche entfernen</a>, bevor du bearbeitest. Jeder Effekt auf dieser Seite behandelt das Rauschen einer Aufnahme genauso sorgfältig wie die Stimme.</p>`,
} satisfies ToolLocale<Ui>;
