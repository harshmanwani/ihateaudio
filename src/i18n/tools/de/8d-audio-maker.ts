import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/8d-audio-maker.strings';

export default {
  slug: '8d-audio',
  name: '8D-Audio erstellen',
  title: '8D-Audio erstellen: Lieder online in 8D umwandeln',
  description:
    '8D-Audio erstellen mit echtem HRTF-Panning: Die Musik kreist um deinen Kopf. Kostenlos im Browser, ohne Upload, ohne Anmeldung. Kopfhörer aufsetzen.',
  tagline: 'Lass die Musik um deinen Kopf kreisen. Am besten mit Kopfhörern.',
  short: 'Ein Lied in 8D umwandeln, sodass es um deinen Kopf kreist.',
  keywords: [
    '8d audio erstellen',
    '8d audio maker online',
    '8d audio converter',
    '8d audio musik',
    '8d musik machen',
    '8d sound',
    'binaural audio',
  ],
  steps: [
    'Setz vor dem Start Kopfhörer auf. Der Effekt beruht darauf, dass der Klang deine beiden Ohren getrennt erreicht. Lautsprecher schicken beide Kanäle an beide Ohren und heben den größten Teil davon auf.',
    'Zieh ein Lied auf die Seite. Es wird in deinem Browser dekodiert, ein ganzer Titel lädt also ohne Upload und ohne Größenlimit.',
    'Stell ein, wie lange eine ganze Umrundung dauert. Zwölf Sekunden ist der Wert, den die meisten 8D-Uploads nutzen. Langsamer fühlt sich nach Treiben an, schneller macht leicht seekrank.',
    'Stell die Entfernung ein, um den Klang näher an deine Ohren oder weiter weg zu bringen. Klicke auf Abspielen, um die Umrundung zu hören, wähle dann ein Format und lade herunter.',
  ],
  faq: [
    {
      q: 'Warum funktioniert es auf Lautsprechern kaum?',
      a: 'Weil beide Lautsprecher beide Ohren erreichen. Der Effekt hängt davon ab, dass jedes Ohr ein anderes Signal bekommt, eines verzögert und gefiltert gegenüber dem anderen. Bei Lautsprechern zerstört das Übersprechen diese Trennung, bevor sie dich erreicht. Bei Laptop-Lautsprechern, die nur Zentimeter auseinanderliegen, bleibt fast nichts übrig. Kopfhörer und Earbuds halten die beiden Kanäle getrennt, und mehr braucht es nicht.',
    },
    {
      q: 'Gibt es 8D-Audio wirklich?',
      a: 'Nein. Es gibt kein Format mit acht Kanälen, keine Anordnung mit acht Lautsprechern und nichts, was dekodiert wird. Der Name entstand um 2018 auf YouTube und blieb hängen, weil er nach einer Steigerung von 3D klingt. Die Technik dahinter ist binaurales Panning, das seit den 1970ern in Hörspielen und in der Audioforschung genutzt wird. Die Datei, die dieses Werkzeug erzeugt, ist eine ganz normale Stereodatei.',
    },
    {
      q: 'Was ist HRTF, und warum klingt die Musik, als hätte sie meinen Kopf verlassen?',
      a: 'Eine kopfbezogene Übertragungsfunktion, kurz HRTF, beschreibt, wie dein Kopf, dein Oberkörper und die Falten deiner Ohrmuschel einen Klang verändern, bevor er das Trommelfell erreicht. Diese Veränderungen sind für jede Richtung anders. Web Audio bringt einen gemessenen Satz solcher Filter mit. Einfaches Links-rechts-Panning ändert nur den Pegel, und dein Gehirn deutet das als „im Kopf, etwas zur Seite“. Die richtungsabhängige Filterung liefert die Hinweise auf Verzögerung, Pegel und Spektrum, mit denen dein Gehirn eine Quelle außerhalb des Kopfes verortet.',
    },
    {
      q: 'Warum klingt der Gesang dünner oder weiter weg als im Original?',
      a: 'Aus zwei Gründen. Die HRTF-Filter sind nicht linear: Sie schneiden die Kerben ins Spektrum, die deine Ohranatomie tatsächlich erzeugt, und das nimmt etwas Energie weg. Und das Panning nutzt ein Modell, bei dem der Pegel mit der Entfernung abnimmt, alles jenseits der Referenzentfernung wird also leiser. Wenn du die Entfernung wieder Richtung 1 ziehst, kommen Pegel und Fülle größtenteils zurück.',
    },
    {
      q: 'Kann ich eine Mono-Aufnahme in 8D umwandeln?',
      a: 'Ja. Eine Mono-Datei wird vor dem Panning auf zwei identische Kanäle kopiert, weil das Panning ein Stereoziel braucht, in das es zwei verschiedene Ohrsignale schreiben kann. Das Ergebnis ist eine Stereodatei, auch wenn die Eingabe mono war. Sie wird also etwa doppelt so groß.',
    },
    {
      q: 'Was ist der Unterschied zu „Stereobreite erhöhen“?',
      a: 'Das andere Werkzeug skaliert den Unterschied zwischen den vorhandenen Kanälen links und rechts. Es streckt ein Stereobild, das schon da ist, und bewegt nichts. Dieses Werkzeug erzeugt eine bewegte virtuelle Quelle und baut beide Kanäle über richtungsabhängige Filter neu auf. Die Stereobreite ist dezent und monokompatibel, 8D ist dramatisch und nur für Kopfhörer.',
    },
    {
      q: 'Schadet ein Export als MP3 dem Effekt?',
      a: 'Joint-Stereo-Kodierung mit niedriger Bitrate kann das, weil sie Platz spart, indem sie die beiden Kanäle als Mitten- und Seitensignal behandelt und weniger Bits für die Seite ausgibt. Die Richtungshinweise stecken in den Unterschieden zwischen den Kanälen, genau dieser Teil wird also weggeworfen. Exportiere mit 192 kbps oder mehr, oder nimm WAV oder FLAC, wenn du weiter bearbeiten willst.',
    },
  ],
  ui: {
    suffix: '8d',
    headphonesTitle: 'Kopfhörer erforderlich',
    headphonesBody:
      'Die Umrundung entsteht, weil jedes Ohr ein anderes Signal bekommt. Lautsprecher schicken beide Kanäle an beide Ohren, und das hebt den größten Teil des Effekts auf. Auf einem Handy- oder Laptop-Lautsprecher klingt es, als ob die Lautstärke schwankt, und nicht, als ob sich die Musik um dich bewegt. Alle Kopfhörer oder Earbuds, mit Kabel oder kabellos, funktionieren.',
    orbit: 'Umrundung',
    orbitHint: 'Zwölf Sekunden pro Runde ist der Klang, den die meisten 8D-Uploads nutzen.',
    orbitDistance: 'Entfernung der Umrundung',
    orbitAway: '{n} entfernt',
    turnsAMinute: 'Runden pro Minute',
    dragHint: 'Zieh den Punkt, um festzulegen, wie weit entfernt er kreist. Die Pfeiltasten funktionieren auch.',
    timePerTurn: 'Zeit pro Runde',
    timePerTurnNum: 'Sekunden pro ganzer Umdrehung',
    distance: 'Entfernung',
    distanceNum: 'Radius der Umrundung',
    orbitNoteDefault: 'Etwa 5 Runden pro Minute, ungefähr eine Armlänge entfernt.',
    orbitNote: 'Etwa {n} Runden pro Minute, {distance}.',
    distanceClose: 'so nah, dass es deine Ohren streift',
    distanceArm: 'ungefähr eine Armlänge entfernt',
    distanceRoom: 'quer durch den Raum',
    distanceFar: 'weit weg in der Ferne',
    mapFront: 'vorn',
    mapBehind: 'hinten',
  },
  prose: `<h2>„8D-Audio“ ist ein Name, kein Format</h2>
<p>Nichts daran ist achtdimensional, und es gibt keine Datei mit acht Kanälen. Der Begriff tauchte um 2018 auf YouTube auf, für Uploads, bei denen ein Lied scheinbar um den Kopf des Hörers kreiste. Er verbreitete sich, weil er nach einer größeren Zahl als 3D klang. Was du hier herunterlädst, ist eine ganz normale Stereodatei mit zwei Kanälen. Sie läuft auf jedem Gerät. Nichts muss dekodiert werden, und du brauchst keine besondere Hardware, nur Kopfhörer, weil der Effekt so aufgebaut ist.</p>
<p>Die Technik darunter heißt binaurales Panning, und sie ist wirklich alt. Binaurale Aufnahmen mit einem Kunstkopf gibt es seit den 1930ern, und Forschungslabore messen kopfbezogene Übertragungsfunktionen seit den 1970ern. Neu ist nur, dass ein Browser die Filterung in Echtzeit berechnen kann. Damit ist sie für jeden mit einem Laptop erreichbar.</p>
<h2>Was HRTF-Panning tatsächlich macht</h2>
<p>Dein Gehirn bestimmt mit einer Handvoll physikalischer Hinweise, woher ein Klang kommt. Eine Quelle rechts von dir erreicht das rechte Ohr einige hundert Mikrosekunden früher als das linke, das ist die interaurale Laufzeitdifferenz. Sie kommt dort auch lauter an, weil dein Kopf einen akustischen Schatten wirft, der mit der Frequenz stärker wird. Und die Falten deiner Ohrmuschel filtern den Klang je nach Einfallswinkel anders. So entstehen Kerben und Spitzen im Spektrum, die klären, ob ein Klang von vorn oder von hinten kommt, was die ersten beiden Hinweise offenlassen.</p>
<p>Eine kopfbezogene Übertragungsfunktion ist die gemessene Kombination aller drei Hinweise für eine Richtung. Web Audio bringt einen Satz davon mit und interpoliert zwischen den nächstgelegenen Messungen, während sich eine virtuelle Quelle bewegt. So kann dieses Werkzeug das Audio an einen Punkt auf einem Kreis setzen und diesen Punkt stufenlos um den Hörer bewegen. Das ist der ganze Effekt: eine Position, die langsam im Kreis läuft, und ein Filterpaar für jede Position.</p>
<p>Wichtig ist, dass das kein normales Panning ist. Ein Panoramaregler ändert nur den relativen Pegel, und dein Gehirn deutet einen reinen Pegelunterschied als Klang auf einer Linie zwischen deinen Ohren, also im Kopf. Kommen die Hinweise aus Laufzeit und Spektrum dazu, verlässt die Quelle den Schädel. Dieser Sprung von „in meinem Kopf“ zu „im Raum“ ist das, worauf Leute reagieren, wenn sie es 8D nennen. Wenn du dagegen nur ein vorhandenes Stereobild etwas breiter machen willst, nimm <a href="/stereo-widener">Stereobreite erhöhen</a>.</p>
<h2>Die Geschwindigkeit wählen, und was sie kostet</h2>
<p>Unter etwa acht Sekunden pro Runde konkurriert die Bewegung mit der Musik um Aufmerksamkeit, und bei manchen Hörern löst sie dasselbe Unbehagen aus wie ein schwankender Horizont. Über sechzehn Sekunden wird sie zu einem langsamen Treiben, das man irgendwann nicht mehr bemerkt. Zwölf ist die Konvention, weil die Bewegung dort deutlich ist, aber nie drängend.</p>
<p>Es gibt einen echten Preis. HRTF-Filter sind nicht linear, und das Entfernungsmodell macht alles jenseits des Referenzradius leiser. Eine 8D-Fassung ist also leiser und etwas dumpfer als das Original. Das liegt am Verfahren selbst und ist kein Fehler dieser Umsetzung. Halte die Entfernung klein, wenn der Titel schon dünn klingt. Und wenn du das Ergebnis veröffentlichen willst, prüfe es danach mit <a href="/loudness-meter">LUFS messen</a>, statt anzunehmen, dass es noch denselben Pegel hat wie die Quelle.</p>`,
} satisfies ToolLocale<Ui>;
