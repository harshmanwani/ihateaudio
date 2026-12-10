import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bpm-detector.strings';

export default {
  slug: 'bpm-ermitteln',
  name: 'BPM ermitteln',
  title: 'BPM ermitteln: Tempo eines Songs online messen',
  description:
    'BPM ermitteln in deinem Browser: Ziehe einen Song auf die Seite und lies das Tempo mit Halb- und Doppeltempo ab. Kostenlos, nichts wird hochgeladen.',
  tagline: 'Miss das Tempo eines Songs in Schlägen pro Minute, direkt in deinem Browser.',
  short: 'Miss das Tempo eines Songs in BPM, mit Halb- und Doppeltempo zum Vergleich.',
  keywords: [
    'bpm ermitteln',
    'bpm finder online',
    'bpm messen musik',
    'mp3 bpm ermitteln',
    'tempo messen',
    'bpm herausfinden',
    'bpm erkennen',
  ],
  steps: [
    'Zieh den Song auf die Seite. Die Analyse startet von selbst, sobald die Datei dekodiert ist. Es gibt keinen Knopf und danach nichts herunterzuladen.',
    'Lies das Tempo ab. Die Zeile darunter sagt dir in klaren Worten, wie deutlich der Beat war. Das ist wichtiger als die Zahl selbst.',
    'Wirkt der Wert falsch, zieh eine Auswahl über einen Abschnitt mit gleichmäßigem Schlagzeug und schalte „Nur die Auswahl messen“ ein. Intros, Breakdowns und Applaus bringen die Messung durcheinander.',
    'Prüf die Zeilen Halbtempo und Doppeltempo, bevor du dem Ergebnis traust. Die Autokorrelation kann 87 BPM nicht von 174 BPM unterscheiden, also nimm den Wert, der zu deiner Zählweise passt.',
  ],
  faq: [
    {
      q: 'Wie findet das Werkzeug das Tempo?',
      a: 'Es bildet aus Blöcken von 10 Millisekunden eine Energiekurve und behält nur die Anstiege, damit Anschläge zählen und das Ausklingen nicht. Dieses Signal wird dann mit einer zeitlich verschobenen Kopie von sich selbst verglichen. Die Verschiebung, bei der die Anschläge am besten übereinanderliegen, ist der Abstand zwischen zwei Schlägen. 60 geteilt durch diesen Abstand in Sekunden ergibt die BPM.',
    },
    {
      q: 'Warum zeigt es das halbe oder doppelte Tempo an?',
      a: 'Weil beide Antworten mathematisch stimmen. Kommen Schläge alle 0,5 Sekunden, liegen sie auch im Abstand von 1,0 und 0,25 Sekunden übereinander, und die Autokorrelation zeigt bei allen drei eine Spitze. Das Werkzeug legt das Ergebnis in den Bereich von 70 bis 180 BPM, in dem die meiste Musik liegt. Für Pop und House passt das, für Drum and Bass oder eine langsame Ballade nicht. Deshalb stehen Halbtempo und Doppeltempo daneben, und du wählst den Wert, der zu deiner Zählweise passt.',
    },
    {
      q: 'Was bedeutet die Angabe zur Sicherheit?',
      a: 'Bei hoher Sicherheit gab es eine klare, sich wiederholende Spitze. Bei elektronischer Musik, die auf ein festes Raster produziert wurde, stimmt der Wert dann meist genau. Mittlere Sicherheit heißt: in der Regel richtig, mit etwa einem Schlag Abweichung. Unklar heißt: kein Abstand stach hervor. Nimm die Zahl dann nur als Schätzung und miss noch einmal an einem ausgewählten Abschnitt mit deutlichem Schlagzeug.',
    },
    {
      q: 'Funktioniert es bei einem Song mit Tempowechsel?',
      a: 'Nicht als einzelne Zahl. Die Messung geht von einem gleichmäßigen Tempo über den ganzen Ausschnitt aus und gibt eine Zahl zurück. Ein Song, der in der Mitte schneller wird, landet irgendwo zwischen beiden Tempi. Wähle die Abschnitte einzeln aus und miss sie nacheinander.',
    },
    {
      q: 'Erkennt es die Eins oder die Taktart?',
      a: 'Nein. Es misst nur den Abstand zwischen den Schlägen. Es weiß nicht, wo Takt eins beginnt, ob der Song im 4/4- oder 3/4-Takt steht oder wo die erste Bassdrum kommt. Dafür braucht es eine andere Art von Analyse. Für das Beatmatching reicht der Abstand aber aus.',
    },
    {
      q: 'Warum klappt es bei Live- oder Klassikaufnahmen schlecht?',
      a: 'Rubato, Orchesterschwellungen und menschliches Timing verwischen die Spitzen, auf die das Verfahren angewiesen ist. Eine Streichergruppe hat keinen scharfen Anschlag, und ein Schlagzeuger, der mit der Musik atmet, schwankt um einige Prozent. Was auf ein Raster programmiert ist, lässt sich sauber messen. Was nach Gefühl gespielt ist, eher nicht.',
    },
    {
      q: 'Ist es genau genug für ein DJ-Set?',
      a: 'Bei allem, was auf ein Raster produziert wurde, ist der Wert meist exakt oder liegt höchstens eine Zehntel-BPM daneben. Bei live gespieltem Material prüf das Ergebnis mit dem Ohr. Hochgeladen wird in keinem Fall etwas, du kannst also auch einen unveröffentlichten Promo-Track messen.',
    },
  ],
  ui: {
    suffix: 'bpm',
    tempo: 'Tempo',
    bpmUnit: 'Schläge pro Minute',
    measuring: 'Wird gemessen',
    reading: 'Zählweise',
    whenToCount: 'Wann du so zählst',
    halfName: 'Halbtempo',
    halfWhen:
      'Zähl so bei Drum and Bass, Jungle und allem, wo du nur auf jeden zweiten Schlag mitklopfen würdest.',
    mainName: 'Erkannt',
    mainWhen: 'Der Abstand mit der stärksten Übereinstimmung, gefaltet in den Bereich 70 bis 180.',
    doubleName: 'Doppeltempo',
    doubleWhen:
      'Zähl so bei langsamem Hip-Hop und Balladen, wo der gefühlte Puls halb so schnell ist wie das programmierte Raster.',
    whereTitle: 'Wo gemessen wird',
    whereHint: 'Zieh über die Wellenform, um einen Abschnitt auszuwählen.',
    selectionOnly: 'Nur die Auswahl messen',
    selectionOnlyHint:
      'Hilfreich, wenn ein Intro, ein Outro oder ein Breakdown das Ergebnis verfälscht. Schalte es ein und wähle acht Takte mit gleichmäßigem Schlagzeug aus.',
    noneLabel: 'Kein Tempo gefunden',
    noneText:
      'In dieser Aufnahme wiederholt sich nichts regelmäßig genug, um es zu messen. Das ist bei Sprache, Ambient und Gesang ohne Begleitung normal.',
    highLabel: 'Hohe Sicherheit',
    highText:
      'Ein Schlagabstand stach klar vor allen anderen hervor. Bei Musik, die auf ein Raster produziert wurde, stimmt ein so deutlicher Wert meist genau.',
    fairLabel: 'Mittlere Sicherheit',
    fairText:
      'Der Beat ist da, aber nicht ganz gleichmäßig, typisch für eine Liveaufnahme. Rechne damit, dass die Zahl auf etwa einen Schlag genau stimmt.',
    unclearLabel: 'Unklar',
    unclearText:
      'Kein einzelner Abstand stach hervor, nimm das also als Schätzung. Versuch es noch einmal mit einem Abschnitt mit gleichmäßigem, hörbarem Beat und dem Schalter unten.',
  },
  prose: `<h2>Wie ein Computer einen Beat findet</h2>
<p>In einer Audiodatei gibt es keinen Beat als Objekt. Nirgends steht eine Markierung wie „hier kommt die Bassdrum“. Es gibt nur eine lange Liste von Abtastwerten. Wer BPM ermitteln will, muss den Puls daraus ableiten, wie sich die Energie in diesen Werten über die Zeit verändert.</p>
<p>Der erste Schritt ist eine <strong>Onset-Kurve</strong>. Die Datei wird in Blöcke von 10 Millisekunden zerlegt, für jeden Block wird die Energie gemessen, und der Unterschied zum vorigen Block wird nur behalten, wenn er positiv ist. Genau dieses Detail macht das Verfahren brauchbar: Ein Schlag auf die Trommel ist ein plötzlicher Anstieg der Energie, das Ausklingen danach ein Abfall. Wer nur die Anstiege behält, macht aus einer durchgehenden Wellenform fast eine Liste von Anschlägen.</p>
<p>Der zweite Schritt ist die <strong>Autokorrelation</strong>. Das Onset-Signal wird mit einer zeitlich verschobenen Kopie von sich selbst verglichen, einmal für jeden plausiblen Schlagabstand. Passt die Verschiebung zum echten Abstand, landen Spitzen auf Spitzen, und der Wert springt nach oben. Die Verschiebung mit dem besten Wert ist der Schlagabstand, und 60 geteilt durch diesen Abstand ergibt die Schläge pro Minute. Wie weit der beste Wert über dem Durchschnitt aller anderen liegt, zeigt die Zeile zur Sicherheit.</p>
<h2>Oktavfehler: warum 87 und 174 dieselbe Antwort sind</h2>
<p>Die Autokorrelation hat eine eingebaute Schwäche. Wiederholen sich die Anschläge jede halbe Sekunde, dann auch jede Viertelsekunde und jede ganze Sekunde, und auch diese Verschiebungen passen gut. Der Algorithmus hat keine musikalische Meinung dazu, welchen Wert du Tempo nennen würdest: Alle drei beschreiben dasselbe Raster. Das nennt man Oktavfehler, und jeder Tempodetektor hat ihn, auch die in professionellen DAWs.</p>
<p>Die übliche Abhilfe, die auch hier gilt, ist das Falten in den Bereich, in dem die meiste Musik liegt, also etwa 70 bis 180 BPM. Das stimmt weit öfter, als es falsch ist, und die Fehler kommen an vorhersehbaren Stellen: Drum and Bass läuft tatsächlich mit 174 und nicht mit 87, und ein langsamer Hip-Hop-Track mit 140 wird normalerweise mit 70 gezählt. Genau deshalb stehen Halbtempo und Doppeltempo neben der Hauptzahl und sind nicht versteckt. Nimm den Wert, zu dem du mit dem Fuß klopfen würdest.</p>
<h2>Wann die Zahl nichts bedeutet</h2>
<p>Manches Material hat kein messbares Tempo, und ein Detektor, der trotzdem eine sichere Zahl ausgibt, führt dich in die Irre. Solo-Klavier mit Pedal, Orchesterstreicher, Ambient-Flächen, gesprochenes Wort und Gesang ohne Begleitung haben nicht die scharfen Anschläge, die die Kurve braucht. Das gilt auch für Aufnahmen mit viel Applaus oder Publikum, denn die füllen die Kurve mit Anstiegen, die nichts mit dem Beat zu tun haben.</p>
<p>Liveaufnahmen sind eine mildere Form desselben Problems. Ein Schlagzeuger schwankt über einen Song um ein oder zwei Prozent, die Spitze der Korrelation wird breiter, und die Antwort wird zum Durchschnitt statt zu einem festen Wert. Willst du ein Tempo an eine Liveaufnahme anpassen, miss einen kurzen, gleichmäßigen Abschnitt mit dem Auswahlschalter und nimm das Ergebnis als Ausgangspunkt für das Werkzeug zum <a href="/tempo-changer">Tempo ändern</a>, nicht als feste Tatsache.</p>`,
} satisfies ToolLocale<Ui>;
