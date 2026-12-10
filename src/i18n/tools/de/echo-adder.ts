import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/echo-adder.strings';

export default {
  slug: 'echo-effekt',
  name: 'Echo-Effekt hinzufügen',
  title: 'Echo-Effekt online: Echo und Delay zu Audio hinzufügen',
  description:
    'Füge deiner Audiodatei einen Echo-Effekt hinzu: Slapback, klassisches Echo oder Dub, mit Delay-Zeit und Feedback. Kostenlos, ohne Upload, im Browser.',
  tagline: 'Wiederholungen, die du zählen kannst. Die Datei bleibt auf deinem Gerät.',
  short: 'Echo und Delay hinzufügen, von Slapback bis Dub.',
  keywords: [
    'echo effekt',
    'audio echo hinzufügen',
    'delay effekt',
    'echo effekt online',
    'echo hinzufuegen',
    'echo auf stimme legen',
    'mp3 echo',
  ],
  steps: [
    'Zieh eine Audiodatei auf die Seite. Dein Browser dekodiert sie lokal, nichts verlässt den Rechner, und es gibt keine Warteschlange.',
    'Fang mit einem Preset an. „Slapback“ ist eine einzelne, kurze Wiederholung, „Klassisches Echo“ ist das, was du erwartest, und „Dub“ wiederholt so lange, bis sich die Wiederholungen auflösen.',
    'Stell die Delay-Zeit ein, also den Abstand zwischen zwei Wiederholungen. Bestimme dann mit dem Feedback, wie viele Wiederholungen es gibt. Die Anzeige sagt dir, wie viele noch hörbar sind.',
    'Stell den Mix so ein, dass die Wiederholungen hinter dem Original liegen und nicht mit ihm konkurrieren. Spiel zur Kontrolle ab, wähle dann ein Format und lade herunter.',
  ],
  faq: [
    {
      q: 'Was ist der Unterschied zwischen Echo und Hall?',
      a: 'Ein Echo ist eine zählbare Zahl einzelner Wiederholungen, die du getrennt hörst. Hall besteht aus Tausenden Reflexionen, so dicht, dass sie zu einem einzigen Teppich verschmelzen. Die Grenze liegt bei etwa 50 Millisekunden Abstand. Darunter verschmilzt dein Gehör die Kopien mit dem Original, darüber nimmst du sie als eigene Ereignisse wahr. Wenn du Raum statt Wiederholungen willst, nimm „Hall hinzufügen“.',
    },
    {
      q: 'Wie finde ich die richtige Delay-Zeit für ein Lied?',
      a: 'Teile 60 durch das Tempo in BPM, dann hast du die Länge eines Schlags in Sekunden: Bei 120 BPM sind das 0,5 s, und jede Wiederholung landet auf dem nächsten Schlag. Halbiere den Wert für Achtel, oder nimm ihn mal 0,75 für die punktierte Achtel, die die Wiederholungen leicht gegen den Groove schiebt. „BPM ermitteln“ auf dieser Website liefert dir das Tempo als Ausgangspunkt.',
    },
    {
      q: 'Was steuert das Feedback genau?',
      a: 'Es bestimmt, wie viel von jeder Wiederholung in die Delay-Leitung zurückgeführt wird, um die nächste zu werden. Bei 0,5 hat jede Wiederholung den halben Pegel der vorigen, du bekommst also drei oder vier, bevor sie verschwinden. Bei 0,85 klingt es so langsam ab, dass etwa achtzehn Wiederholungen hörbar bleiben, und daher kommt der Dub-Klang. Das Werkzeug begrenzt das Feedback auf 0,85, denn bei 1,0 klingt die Schleife nie ab, und der Pegel steigt, bis er verzerrt.',
    },
    {
      q: 'Warum ist die exportierte Datei länger als das Original?',
      a: 'Die letzten Wiederholungen müssen ausklingen. Die Berechnung wird um die Delay-Zeit mal die Zahl der Wiederholungen verlängert, die nötig sind, bis der Pegel unter etwa −60 dB fällt. Ein Delay von 600 ms mit hohem Feedback kann also zehn Sekunden oder mehr hinzufügen. Würde die Datei bei der ursprünglichen Länge enden, wäre die letzte Wiederholung mitten im Ton abgeschnitten.',
    },
    {
      q: 'Kann das Echo zwischen links und rechts springen?',
      a: 'Hier nicht. Es ist eine einzelne Delay-Leitung, die auf beide Kanäle wirkt, die Wiederholungen sitzen also dort, wo auch der Originalklang sitzt. Ein Ping-Pong-Delay braucht zwei Delay-Leitungen mit gekreuzten Feedback-Wegen. Wenn du Bewegung willst, schick das Ergebnis danach durch „Stereobreite erhöhen“ oder „8D-Audio erstellen“.',
    },
    {
      q: 'Die Wiederholungen klingen hart und unordentlich. Was soll ich ändern?',
      a: 'Meist die Delay-Zeit, nicht den Mix. Wiederholungen, die auf neuen Wörtern landen, kämpfen um denselben Platz. Verlängere das Delay also, bis sie in die Pausen fallen, oder kürze es unter 100 ms, damit sie als Verdickung wirken statt als Echo. Wenn du vorher mit dem Audio-Equalizer etwas Höhen aus der Quelle nimmst, stapeln sich auch die Zischlaute in den Wiederholungen nicht.',
    },
    {
      q: 'Ist ein Slapback-Echo dasselbe wie ein Doppelungseffekt?',
      a: 'Ähnlich, aber nicht gleich. Slapback ist eine Wiederholung nach etwa 60 bis 120 Millisekunden. Kurz genug, um wie ein Teil des Originals zu klingen, lang genug, um als eigene Kante hörbar zu sein: der Klang der meisten Rockabilly-Stimmen der 1950er. Echte Doppelung nutzt eine zweite Darbietung oder ein Delay unter 30 ms mit leichter Tonhöhenschwankung. Das ist eine Verdickung und kein Echo.',
    },
  ],
  ui: {
    suffix: 'echo',
    delay: 'Delay',
    delayHint: 'Jede Wiederholung, die entsteht, und wie laut sie ist.',
    audibleRepeats: 'Hörbare Wiederholungen',
    echoLasts: 'Echo dauert',
    preset: 'Preset',
    presetSlapback: 'Slapback',
    presetClassic: 'Klassisches Echo',
    presetDub: 'Dub',
    delayTime: 'Delay-Zeit',
    delayTimeNum: 'Delay-Zeit in Millisekunden',
    feedback: 'Feedback',
    feedbackNum: 'Feedback in Prozent',
    mix: 'Mix',
    mixNum: 'Effektanteil in Prozent',
    repeatsNone: 'Keine Wiederholungen. Das Feedback ist aus, du bekommst das Original mit einer einzigen verzögerten Kopie.',
    repeatsOne: 'Etwa {n} hörbare Wiederholung, die nach jedem Klang in rund {time} Sekunden ausklingt.',
    repeatsOther: 'Etwa {n} hörbare Wiederholungen, die nach jedem Klang in rund {time} Sekunden ausklingen.',
    mapDry: 'trocken',
    verdictFeedback:
      'So viel Feedback braucht lange, bis es verklingt, und die Wiederholungen stapeln sich, bevor die vorige zu Ende ist.',
    verdictSlapback: 'Eine verzögerte Kopie und danach nichts: eher ein Slapback als ein Echo.',
    verdictTempo:
      'Bei diesem Abstand kommen die Wiederholungen etwa {bpm}-mal pro Minute. Passt du sie an das Tempo des Titels an, sitzt das Echo im Takt, statt ihn zu verwischen.',
  },
  prose: `<h2>Eine Delay-Leitung und was Feedback mit ihr macht</h2>
<p>Ein Echo ist der einfachste Effekt in der Audiotechnik: Halte eine Kopie des Signals für eine feste Zahl von Millisekunden zurück und spiel sie dann ab. Das ist eine Delay-Leitung, und allein liefert sie genau eine Wiederholung. Alles andere entsteht dadurch, was du mit dem Ausgang machst.</p>
<p>Führst du einen Teil des verzögerten Signals zurück in den Eingang, wird die Wiederholung erneut verzögert, und wieder und wieder. Das ist Feedback, und es ist der einzige Regler, der bestimmt, wie viele Wiederholungen du hörst. Jeder Durchgang wird mit dem Feedback-Wert multipliziert, die Pegel bilden also eine geometrische Reihe: Bei 0,4 kommen die Wiederholungen mit 40, 16 und 6 Prozent des Originals an, bevor sie unhörbar werden. Bei 0,8 klingt die Reihe so langsam ab, dass anderthalb Dutzend Wiederholungen hörbar bleiben. Darum spielen Dub-Produzenten diesen einen Regler wie ein Instrument. Das Werkzeug hört absichtlich bei 0,85 auf: Führst du das volle Signal zurück, verliert die Schleife nie Energie, und der Pegel steigt mit jedem Durchgang, bis die Datei übersteuert.</p>
<p>Willst du statt zählbarer Wiederholungen einen Raum, ist <a href="/reverb-adder">Hall hinzufügen</a> das richtige Werkzeug.</p>
<h2>Die Delay-Zeit wählen</h2>
<p>Drei Bereiche verhalten sich sehr unterschiedlich. Unter etwa 40 Millisekunden hörst du gar keine Wiederholung. Die Kopie verschmilzt mit dem Original und macht es dicker, manchmal mit dem hohlen, kammgefilterten Klang eines Flangers. Zwischen 60 und 150 Millisekunden bekommst du Slapback: eine deutliche Reflexion, die nach Energie klingt und nicht nach einem eigenen Ereignis, der Klang jeder Rockabilly-Stimme, die je in den Sun Studios aufgenommen wurde. Ab etwa 200 Millisekunden werden die Wiederholungen ganz eigenständig und rhythmisch, und jetzt muss die Delay-Zeit zur Musik passen.</p>
<p>Dafür rechnest du vom Tempo aus. Ein Schlag dauert 60 geteilt durch die BPM, in Sekunden, bei 120 BPM also 500 Millisekunden. Stell das Delay darauf, und die Wiederholungen landen auf dem Schlag. Halbiere es, und sie landen auf den Offbeats. Nimm drei Viertel davon, und du bekommst das Muster der punktierten Achtel, bei dem sich ein Delay anfühlt, als ziehe es gegen den Groove, statt ihn zu verstärken. Das Tempo deines Titels findest du mit <a href="/bpm-detector">BPM ermitteln</a>. Sprache hat kein Tempo, wähle dort also ein Delay, das lang genug ist, damit die Wiederholung in eine natürliche Pause fällt und nicht unter das nächste Wort.</p>
<h2>Die Wiederholungen aus dem Weg halten</h2>
<p>Der Mix ist eigentlich kein Lautstärkeregler, sondern ein Tiefenregler. Wiederholungen mit hohem Mix schieben das Original nach hinten, weil dein Gehör das Verhältnis von direktem und verzögertem Klang nutzt, um Entfernung zu schätzen. Soll der Effekt eine Textur sein und kein Hauptdarsteller, setzen 20 bis 35 Prozent die Wiederholungen klar hinter die Quelle.</p>
<p>Prüfe vor dem Export noch eins: Hohes Feedback plus hoher Mix fügt echte Energie hinzu. Eine Datei, die knapp unter Vollaussteuerung lag, kann übersteuern, sobald sich die Wiederholungen stapeln. Klingt das Ergebnis in lauten Passagen kratzig, senk den Pegel der Quelle vorher um ein paar Dezibel, füge dann das Echo hinzu und normalisiere am Ende mit <a href="/audio-normalizer">Audio normalisieren</a>.</p>`,
} satisfies ToolLocale<Ui>;
