import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bass-booster.strings';

export default {
  slug: 'bass-booster',
  name: 'Bass Booster',
  title: 'Bass Booster online: Bass verstärken in MP3 und WAV',
  description:
    'Bass Booster im Browser: Verstärke den Bass deiner MP3 mit einem Low-Shelf-Filter und Schutz vor Übersteuerung. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Mehr Tiefe für deinen Track, ohne dass er übersteuert.',
  short: 'Bass in MP3 oder WAV verstärken, mit einstellbarer Eckfrequenz.',
  keywords: [
    'bass booster',
    'bass booster online',
    'bass boost mp3',
    'bass verstärken mp3',
    'bass verstaerken',
    'bassboost',
    'mehr bass',
  ],
  steps: [
    'Zieh den Track auf die Seite. Die Wellenform zeigt die verstärkte Version, und die Wiedergabe spielt diese Version. Du hörst also das Ergebnis und nicht die Quelle.',
    'Stell die Stärke ein. Etwa 6 dB sind eine deutliche, klar hörbare Anhebung. Ab 10 dB machst du eher einen Effekt als eine Korrektur.',
    'Verschieb die Eckfrequenz, um festzulegen, wie viel vom unteren Mittenbereich mitkommt: tiefer nur für Sub-Gewicht, höher für Körper und Wärme.',
    'Lass den Pegelschalter an, wenn du den Spitzenpegel nicht selbst regeln willst. Wenn du ein Band anhebst, steigt die ganze Datei mit, und das Mehr muss irgendwo hin.',
    'Wähl ein Format und lade die Datei herunter. Die Datei auf deiner Festplatte bleibt unverändert.',
  ],
  faq: [
    {
      q: 'Warum klingt der Bass auf meinem Handy nach dem Boost schlechter?',
      a: 'Weil ein Handylautsprecher physisch nicht genug Luft bewegen kann, um 60 Hz wiederzugeben. Ein verstärkter Bass treibt ihn an seine mechanischen Grenzen, und heraus kommt harmonische Verzerrung, verteilt über die Mitten: ein Scheppern direkt über dem Gesang. Der Bass wird nicht lauter, der Lautsprecher kommt nur an seine Grenzen.',
    },
    {
      q: 'Was ändert die Eckfrequenz genau?',
      a: 'Sie legt fest, wo das Shelf mit dem Anheben beginnt. Alles unterhalb der Eckfrequenz bekommt die volle Anhebung. Der Übergang darüber ist allmählich, ein Shelf bei 100 Hz fügt also bei 150 Hz noch mehrere Dezibel hinzu. Tiefere Eckfrequenzen halten den Boost im Sub-Bereich, höhere holen die unteren Mitten dazu, und das klingt nach Körper und Wärme.',
    },
    {
      q: 'Kann das Werkzeug Bass hinzufügen, der nie aufgenommen wurde?',
      a: 'Nein. Ein Filter kann nur verstärken, was schon im Signal steckt. Wurde eine Aufnahme mit einem Handy gemacht, das einen Hochpassfilter fest eingebaut hat, gibt es unter 100 Hz nichts anzuheben, und ein stärkeres Shelf verstärkt nur Rauschen. Wer ein leeres Band anhebt, bekommt lauteres Nichts.',
    },
    {
      q: 'Wie viel Boost ist zu viel?',
      a: 'Auf vollwertigen Lautsprechern oder Kopfhörern sind 3 bis 6 dB eine musikalische Korrektur und 12 dB ein bewusster Effekt. Auf Laptop- und Handylautsprechern macht alles über etwa 4 dB unterhalb von 100 Hz die Sache eher schlimmer. Eine kleinere Anhebung bei einer höheren Eckfrequenz bringt mehr gefühltes Gewicht.',
    },
    {
      q: 'Meine Datei verzerrt nach dem Boost, sogar auf guten Lautsprechern. Warum?',
      a: 'Mehr Verstärkung in einem Band ist mehr Verstärkung in der Datei. Ein Track, der schon nahe an der Vollaussteuerung liegt, hat keinen Platz für weitere 9 dB, und beim Export werden die Spitzen abgeschnitten. Lass den Pegelschalter an, dann wird die ganze Datei nach dem Shelf wieder abgesenkt. Die Klangänderung bleibt, verworfen wird nur der Pegel, den du ohnehin nicht hättest speichern können.',
    },
    {
      q: 'Warum ein Shelf und kein normales EQ-Band?',
      a: 'Ein Glockenfilter ist ein Hügel um eine Frequenz mit einer Senke auf beiden Seiten. Das ist ein Werkzeug zur Korrektur. „Mehr Bass“ heißt dagegen: Alles unterhalb eines Punkts soll größer werden, und genau das macht ein Low-Shelf: volle Verstärkung unterhalb der Eckfrequenz, flach bis ganz nach unten. Willst du stattdessen jedes Band einzeln steuern, hat der Audio-Equalizer acht davon.',
    },
    {
      q: 'Funktioniert das mit Autoradio oder Subwoofer?',
      a: 'Ja, und genau dort gehören tiefe Anhebungen hin. Anlagen mit echtem Tieftöner können wiedergeben, was du hinzufügst, ein Shelf bei 60 bis 80 Hz tut also, was du erwartest. Denk nur daran, dass die meisten Autoanlagen und Handys schon ihre eigene Bassformung anwenden. Es kann also sein, dass du zwei Anhebungen übereinanderlegst.',
    },
  ],
  ui: {
    suffix: 'bass',
    title: 'Low-Shelf',
    titleHint: 'Die schattierte Fläche zeigt, was angehoben wird und wie stark.',
    amount: 'Stärke',
    amountAria: 'Bass-Anhebung in Dezibel',
    amountHint: '3–6 dB sind eine Korrektur. 12 dB sind ein Effekt.',
    corner: 'Eckfrequenz',
    cornerAria: 'Eckfrequenz in Hertz',
    cornerHint: '60–80 Hz nur für Sub, 100 Hz für allgemeines Gewicht, 150–250 Hz für Körper, und Matsch.',
    level: 'Pegel',
    fit: 'Datei nach dem Boost auf −1 dBFS zurücksetzen',
    loudTitle: 'Das ist sehr viel Shelf',
    loudDetail:
      '{amount} unterhalb von {corner} Hz ist mehr, als ein Handy, ein Laptop oder ein kleiner Bluetooth-Lautsprecher wiedergeben kann. Diese Treiber antworten auf einen Boost, dem sie nicht folgen können, mit Verzerrung in den Mitten, und der Track klingt dann scheppernd statt tiefer. Auf Kopfhörern, im Auto oder mit einem echten Tieftöner ist es kein Problem. Hör es dir auf dem Gerät an, das die Leute wirklich benutzen.',
  },
  prose: `<h2>Ein Shelf, kein Hügel</h2>
<p>Die meisten Regler mit der Aufschrift „Bass Boost“ sind ein Glockenfilter: ein Hügel um eine Frequenz, der zu beiden Seiten abfällt. Diese Form ist nützlich, um eine bestimmte Resonanz zu korrigieren. Aber das meint niemand, der sagt, ein Track brauche mehr Tiefe. Gemeint ist, dass alles da unten größer werden soll, Kick, Bassline, Raum und Sub, und nicht eine Beule bei 80 Hz mit einer Senke daneben. Willst du jedes Frequenzband einzeln regeln, nimm den <a href="/equalizer">Audio-Equalizer</a>.</p>
<p>Ein Low-Shelf tut genau das. Unterhalb seiner Eckfrequenz erreicht die Verstärkung den vollen Wert, den du eingestellt hast, und bleibt bis ganz nach unten flach. Oberhalb geht sie auf null zurück. Die Eckfrequenz ist keine Wand, sondern die Mitte eines allmählichen Übergangs. Ein Shelf bei 100 Hz fügt bei 150 Hz noch mehrere Dezibel hinzu und bei 250 Hz ein wenig. Schiebst du die Eckfrequenz nach oben, kommt mehr vom unteren Mittenbereich mit, und das klingt nach Gewicht und Wärme. Schiebst du sie nach unten, bleibt der Boost bei den ganz tiefen Anteilen. Das klingt nach Sub, ohne die Stimme dicker zu machen.</p>
<h2>Warum kleine Lautsprecher schlechter klingen statt bassiger</h2>
<p>Ein Handylautsprecher, ein Laptop, ein kleiner Bluetooth-Würfel: Keiner davon bewegt genug Luft, um 60 Hz in brauchbarer Lautstärke zu erzeugen. Ein verstärkter Bass macht den Bass dort nicht lauter, weil der Treiber ihn gar nicht wiedergeben kann. Er treibt den Treiber an seine mechanischen Grenzen, und hörbar wird harmonische Verzerrung, verteilt über die Mitten: ein Summen oder Scheppern direkt über dem Gesang. Der Track klingt schlechter und kein bisschen tiefer.</p>
<p>Hör dir den Boost deshalb auf dem Gerät an, auf dem die Leute wirklich zuhören. Sind das Handylautsprecher, bringen +3 dB bei 150 Hz viel mehr gefühltes Gewicht als +12 dB bei 60 Hz. Das höhere Shelf landet in einem Bereich, den der Lautsprecher wiedergeben kann, und das Ohr ergänzt den fehlenden Grundton aus seinen Obertönen. Auf Kopfhörern, im Auto oder mit einem echten Tieftöner tut der tiefe Boost, was du erwartest, und diese Warnung gilt nicht.</p>
<h2>Headroom, und woher die Verzerrung wirklich kommt</h2>
<p>Mehr Verstärkung in einem Band ist mehr Verstärkung in der Datei. Ein Track, der vor einem Shelf mit +9 dB bei −1 dBFS gipfelte, will danach bei etwa +8 dBFS gipfeln, und das kann kein Audioformat speichern. Die Spitzen der Wellen werden beim Export abgeflacht, und das ist eine viel hässlichere Verzerrung als alles, was ein Lautsprecher erzeugt.</p>
<p>Dafür ist der Pegelschalter da. Nachdem das Shelf angewendet ist, wird die ganze Datei so abgesenkt, dass das lauteste Sample bei −1 dBFS landet. Die Klangänderung bleibt erhalten, und verworfen wird nur der Pegel, den du sowieso nie hättest speichern können. Schalte ihn nur aus, wenn du den Pegel danach selbst einstellen willst, etwa mit <a href="/volume-booster">Audio lauter machen</a> oder <a href="/audio-normalizer">Audio normalisieren</a>. Die Bearbeitung läuft komplett in deinem Browser, dein Track wird nicht hochgeladen.</p>`,
} satisfies ToolLocale<Ui>;
