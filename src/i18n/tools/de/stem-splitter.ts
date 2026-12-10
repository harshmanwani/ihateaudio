import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stem-splitter.strings';

export default {
  slug: 'instrumente-trennen',
  name: 'Song in Spuren zerlegen',
  title: 'Instrumente trennen: Song in Spuren zerlegen mit KI',
  description:
    'Instrumente trennen mit KI: Zerlege einen Song in Stimme, Schlagzeug, Bass und Rest, direkt in deinem Browser. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Zerlege einen Song in vier Spuren: Stimme, Schlagzeug, Bass und alles andere.',
  short: 'Trenne Stimme, Schlagzeug, Bass und Rest eines Songs in eigene Spuren.',
  keywords: [
    'instrumente trennen',
    'song in spuren zerlegen',
    'stems trennen online',
    'gesang und instrumente trennen',
    'stem splitter',
    'schlagzeug aus song entfernen',
    'bass isolieren',
  ],
  steps: [
    'Zieh den Song auf die Seite und hak die Spuren an, die du wirklich brauchst. Jede ist ein eigenes KI-Modell mit 28 MB und ein eigener Durchgang durch das Audio. Zwei statt vier halbieren also Download und Wartezeit.',
    'Schneide vorher zu, wenn du nur einen Teil des Songs brauchst. Das Werkzeug arbeitet mit dem, was geladen ist, und ein einzelner Refrain ist in einem Bruchteil der Zeit getrennt.',
    'Klick auf „In Spuren zerlegen“. Die Spuren entstehen nacheinander, und der Zähler zeigt dir, welche gerade läuft.',
    'Danach bekommst du einen Mixer: Spiel alles zusammen ab, schalte eine Spur stumm oder hör eine solo. Beurteile die Trennung mit dem Ohr, bevor du etwas herunterlädst. Dann nimm einzelne Spuren oder einen Mix in der Balance, die du eingestellt hast.',
  ],
  faq: [
    {
      q: 'Wie lange dauert das wirklich?',
      a: 'Ungefähr die Länge des Songs für jede Spur, die du wählst, auf einem Prozessorkern. Vier Spuren aus einem Song von vier Minuten sind auf einem Laptop also etwa eine Viertelstunde, weniger, wenn dein Browser mehrere Kerne nutzen kann. Das ist der ehrliche Preis dafür, dass es auf deinem Gerät läuft und nicht auf einer gemieteten GPU. Deshalb lassen sich die Spuren einzeln wählen: Die meisten wollen Schlagzeug oder Bass, nicht alle vier.',
    },
    {
      q: 'Warum ergeben die vier Spuren zusammen nicht genau das Original?',
      a: 'Aus zwei Gründen, und der erste ist Absicht. Jedes Modell liest nur einen Teil des Frequenzbereichs: Das Bassmodell schaut unter etwa 5,5 kHz, weil dort der Bass liegt und die Auflösung dort besser eingesetzt ist, und das Modell für den Rest hört bei etwa 11 kHz auf. Was darüber liegt, steckt in keiner Spur. Der zweite Grund: Die vier Modelle wurden getrennt trainiert und mussten sich nie einigen, also überlappen sie sich und widersprechen sich an den Rändern. Die Summe kommt dem Original nahe, aber nicht genau.',
    },
    {
      q: 'Welche Spuren lohnen sich wofür?',
      a: 'Schlagzeug und Bass sind am verlässlichsten, weil beide rhythmisch und klanglich so eigen sind, dass die Modelle sie leicht finden. Die Stimme ist gut. „Rest“ ist die schwächste Spur, und das lässt sich nicht vermeiden: Sie ist als alles definiert, was nicht zu den ersten drei gehört, also Gitarren, Tasten, Streicher, Bläser und Synths auf einmal, erkannt durch Ausschluss statt durch das, was sie sind. Willst du eine Begleitung ohne Sänger, macht Gesang entfernen das besser, als drei Spuren zu trennen und wieder zu addieren.',
    },
    {
      q: 'Kann ich die Gitarre allein bekommen?',
      a: 'Nicht mit diesen Modellen. Die Trennung in vier Spuren ist ein Standard aus einem Forschungs-Benchmark, und „Rest“ ist der Topf für alles andere. Es gibt Modelle, die ein bestimmtes Instrument isolieren, aber sie werden pro Instrument trainiert, wären je ein weiterer Download und liefern ein deutlich weniger verlässliches Ergebnis als die vier hier.',
    },
    {
      q: 'Mittendrin war der Speicher voll.',
      a: 'Vier Spuren heißt: vier Ergebnisse in voller Länge, dazu das Original und die Spektrogramme, alles gleichzeitig. Bei einem langen Song summiert sich das schnell, und das Bassmodell braucht am meisten, weil seine Transformation die größte ist. Wähle weniger Spuren auf einmal (sie werden einzeln gespeichert, du kannst also jetzt Schlagzeug und später Bass trennen, ohne etwas neu herunterzuladen) oder schneide den Song vorher zu.',
    },
    {
      q: 'Sind das dieselben Modelle wie in der Forschung?',
      a: 'Ja. Das ist das Vier-Spuren-Set von KUIELab aus der Music Demixing Challenge. Jede Spur nutzt die Transformationsgröße, mit der sie trainiert wurde, und die ist pro Spur verschieden: 6144 für Gesang, 4096 für Schlagzeug, 16384 für Bass und 8192 für den Rest. Diese Werte wurden hier gemessen und nicht angenommen, denn eine falsche Transformationsgröße führt nicht zu einem Fehler: Die Trennung wird nur still und leise schlechter.',
    },
  ],
  ui: {
    suffix: 'spur',
    title: 'Spuren',
    hint: 'Ein KI-Modell und ein Durchgang pro Spur. Wähle nur, was du brauchst: Das ist der Unterschied zwischen ein paar Minuten und einer Viertelstunde.',
    vocals: 'Gesang',
    drums: 'Schlagzeug',
    bass: 'Bass',
    other: 'Rest',
    vocalsLower: 'Gesang',
    drumsLower: 'Schlagzeug',
    bassLower: 'Bass',
    otherLower: 'Rest',
    aiWhat:
      'Jede Spur, die du anhakst, ist ein eigener Download von 28 MB, der danach gespeichert wird und nur einmal nötig ist. Es sind KI-Modelle, die gelernt haben, wie eine Stimme, ein Schlagzeug oder ein Bass für sich klingt, und sie laufen auf deinem Gerät statt auf einem Server.',
    aiSpeed: 'Rechne für jede gewählte Spur mit ungefähr der Länge des Songs.',
    runLabel: 'In Spuren zerlegen',
    runBusy: 'Wird zerlegt',
    runHint: 'Heruntergeladen wird erst, wenn du das Ergebnis gehört hast.',
    runDone: 'Zerlegt. Hör dir unten die Spuren an und lade dann die herunter, die du willst.',
    settingUp: 'KI-Audiostudio wird eingerichtet',
    starting: 'Engine wird gestartet',
    splitting: 'Wird zerlegt',
    pickOne: 'Wähle mindestens eine Spur.',
    pickOneFirst: 'Wähle zuerst mindestens eine Spur.',
    costPaidOne: '{n} Spur: {size} Download, dann etwa {duration} Verarbeitung.',
    costPaidOther: '{n} Spuren: {size} Download, dann etwa {duration} Verarbeitung.',
    costFreeOne: '{n} Spur: kein Download, etwa {duration} Verarbeitung.',
    costFreeOther: '{n} Spuren: kein Download, etwa {duration} Verarbeitung.',
    stemProgress: '{stem}, {i} von {n}',
    separatingStem: '{label} wird getrennt',
    downloadingStem: 'Modell für {stem} wird heruntergeladen',
    loadingStem: 'Modell für {stem} wird geladen',
    writingStem: '{stem} wird geschrieben',
    failedOneError:
      'Die Spur {stem} ließ sich nicht trennen. Meist ist dem Browser der Speicher ausgegangen. Versuch einen kürzeren Abschnitt oder schließ andere Tabs.',
    failedAllError:
      'Keine der Spuren ließ sich trennen. Meist ist dem Browser bei einem langen Song der Speicher ausgegangen. Schneide ihn vorher zu oder wähle weniger Spuren.',
    joiner: ' und ',
    failedOneNote:
      '{stems} ließ sich nicht trennen und fehlt deshalb unten. Der Rest ist durchgekommen. Diese Spur allein oder an einem kürzeren Abschnitt zu trennen, klappt meist.',
    failedOtherNote:
      '{stems} ließen sich nicht trennen und fehlen deshalb unten. Der Rest ist durchgekommen. Diese Spuren allein oder an einem kürzeren Abschnitt zu trennen, klappt meist.',
  },
  prose: `<h2>Instrumente trennen: was eine Spur ist und was diese hier nicht sind</h2>
<p>Dieses Werkzeug zerlegt einen Song in vier Spuren. Brauchst du nur ein Instrumental ohne Stimme, ist <a href="/vocal-remover">Gesang entfernen</a> die bessere Wahl. Willst du nur die Stimme, nimm <a href="/acapella-extractor">Gesang extrahieren</a>. Und willst du eine Datei zeitlich in mehrere Teile schneiden, hilft <a href="/audio-splitter">Audio splitten</a>.</p>
<p>Im Studio sind Spuren, englisch Stems, das Original: die echten, getrennten Aufnahmen, aus der Session exportiert, bevor jemand sie zusammengemischt hat. Sie sind perfekt, weil sie nie vermischt waren.</p>
<p>Was dieses Werkzeug liefert, ist eine Schätzung dieser Aufnahmen, rekonstruiert aus dem fertigen Mix von einem KI-Modell, das gelernt hat, wie Schlagzeug, Bass und Stimmen meist aussehen. Das ist wirklich nützlich, aber nicht dasselbe. Remixt du etwas offiziell, frag nach den echten Spuren. Willst du eine Basslinie lernen, ein Mashup bauen, mitspielen oder verstehen, was ein Produzent gemacht hat, reicht eine Schätzung völlig aus.</p>
<h2>Warum die Frequenzgrenzen hier wichtiger sind als anderswo</h2>
<p>Jedes dieser Modelle liest eine feste Zahl von Frequenzbändern, und weil die Transformationsgröße pro Spur verschieden ist, ist es auch die Obergrenze. Der Bass wird mit einem sehr langen Fenster analysiert. Das bringt eine sehr gute Frequenzauflösung in der Tiefe, genau das, was du brauchst, um einen Basston von einer Bassdrum zu unterscheiden. Der Preis: Es deckt nur das untere Viertel des Spektrums ab. Über etwa 5,5 kHz taucht nichts in der Bassspur auf. Das ist in Ordnung, denn dort oben liegt nichts, was du vom Bass willst.</p>
<p>Sichtbar wird das, wenn du die Spuren wieder addierst und die Höhen fehlen. Das ist kein Fehler, den man umgehen muss, so sind diese Modelle gebaut. Brauchst du das vollständige Gegenstück zu einer Spur, zieh diese Spur selbst vom Original ab, statt die anderen drei zu addieren.</p>
<h2>So bekommst du ein besseres Ergebnis</h2>
<p>Nimm die beste Quelle, die du hast. Ein MP3 mit 320 kbps oder eine verlustfreie Datei gibt den Modellen Details, die eine Datei mit 128 kbps schon weggeworfen hat, und ein Teil davon ist genau das, was eine Hi-Hat von einem Zischlaut unterscheidet.</p>
<p>Trenne wenn möglich einen Abschnitt statt des ganzen Songs, zum Beispiel nach dem Zuschneiden mit <a href="/audio-trimmer">Audio schneiden</a>. Das geht nicht nur schneller, das Ergebnis ist auch identisch: Die Modelle arbeiten in kurzen Stücken und erinnern sich nicht an den Rest des Songs. Du verlierst also nichts, wenn du vorher schneidest.</p>
<p>Rechne damit, dass das Schlagzeug am überzeugendsten klingt, und beurteile das Werkzeug an der Spur, die du wirklich brauchst, nicht an der schwächsten. Dass „Rest“ nur mittelmäßig ist, sagt wenig darüber, ob das Schlagzeug gut ist.</p>`,
} satisfies ToolLocale<Ui>;
