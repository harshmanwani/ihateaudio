import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/silence-remover.strings';

export default {
  slug: 'stille-entfernen',
  name: 'Stille entfernen',
  title: 'Stille entfernen: Pausen aus Audio online löschen',
  description:
    'Stille entfernen aus Podcasts, Interviews und Sprachaufnahmen: lange Pausen automatisch kürzen. Kostenlos, im Browser, nichts wird hochgeladen.',
  tagline: 'Schneide lange Pausen aus Sprachaufnahmen heraus. Der Rest bleibt unverändert.',
  short: 'Lange Pausen und tote Luft automatisch aus Sprachaufnahmen entfernen.',
  keywords: [
    'stille entfernen',
    'audio stille entfernen',
    'mp3 stille am anfang und ende entfernen',
    'audio pausen entfernen',
    'mp3 stille entfernen',
    'pausen entfernen',
    'stille entfernen podcast',
  ],
  steps: [
    'Ziehe die Aufnahme auf die Seite. Sie wird direkt auf deinem Gerät analysiert, ein einstündiges Interview kostet dich also nur das Dekodieren.',
    'Stelle den Schwellenwert ein, also den Pegel, unter dem Audio als Stille gilt. Die Zusammenfassung darunter zeigt sofort, wie viele Pausen bei dieser Einstellung gefunden werden.',
    'Erhöhe die Mindestlänge, bis das Werkzeug die natürlichen Pausen zwischen Wörtern in Ruhe lässt, und erhöhe den Puffer, bis die Sprache an den Nahtstellen nicht mehr abgehackt klingt.',
    'Wenn die Zusammenfassung stimmt, wähle ein Format und klicke auf „Gekürztes Audio herunterladen“. Das verbleibende Audio bleibt unverändert, nur die Pausen sind weg.',
  ],
  faq: [
    {
      q: 'Was bedeutet die Zahl beim Schwellenwert?',
      a: 'Sie steht in dBFS, Dezibel relativ zur Vollaussteuerung. 0 ist das Lauteste, was eine digitale Datei enthalten kann, alles Reale liegt darunter. Jede Aufnahme hat ein Grundrauschen, also den Pegel von Raum und Mikrofon, wenn niemand spricht. Der Schwellenwert muss darüber liegen. Ein ruhiger Innenraum liegt bei etwa -50 dBFS, ein Smartphone im Café eher bei -35.',
    },
    {
      q: 'Es schneidet den Anfang von Wörtern ab. Was tun?',
      a: 'Erhöhe den Puffer. Konsonanten wie t, k und p beginnen mit fast keiner Energie, bevor der eigentliche Laut kommt. Ein Schnitt genau dort, wo der Pegel den Schwellenwert überschreitet, landet also im Wort. 0,08 Sekunden Puffer reichen für die meisten Stimmen, 0,15 ist sicherer bei schnellen Sprechern und Mikrofonen mit scharfen S-Lauten.',
    },
    {
      q: 'Was ist der Unterschied zu einem Noise Gate?',
      a: 'Ein Gate senkt den Pegel in leisen Passagen, lässt die Zeit aber stehen. Eine Pause von zwei Sekunden bleibt zwei Sekunden lang und wird nur stiller. Dieses Werkzeug löscht die Pause, die Datei wird also kürzer. Willst du die Pausen nur leiser und nicht weg, brauchst du ein Gate und nicht dieses Werkzeug.',
    },
    {
      q: 'Es wurde nichts entfernt, obwohl es deutliche Pausen gibt.',
      a: 'Zwei Einstellungen müssen zusammenpassen, bevor ein Abschnitt entfernt wird: Er muss leiser als der Schwellenwert sein und mindestens so lang wie die Mindestlänge. Sind deine Pausen eine Sekunde lang und die Mindestlänge zwei, passt nichts. Liegt dein Raumklang bei -40 und der Schwellenwert bei -50, passt ebenfalls nichts. Die Zusammenfassung zeigt dir, welche der beiden Bedingungen scheitert, weil sie meldet, was vor dem Puffer gefunden wurde.',
    },
    {
      q: 'Funktioniert das auch mit Musik?',
      a: 'Selten, und meist nicht so, wie du willst. Musik hat einen Hallausklang, einen ausklingenden Bass oder eine gehaltene Fläche, die den Pegel über jedem sinnvollen Schwellenwert hält, also wird nichts erkannt. Wo es doch greift, etwa zwischen Sätzen eines Stücks oder in einer sparsamen Akustikaufnahme, entfernt es ohne Zögern die Pause, die der Komponist geschrieben hat. Für Musik nimm Audio schneiden.',
    },
    {
      q: 'Ändert das Entfernen der Stille Tonhöhe oder Tempo des Rests?',
      a: 'Nein. Nichts wird gestreckt oder neu abgetastet. Das verbleibende Audio wird Sample für Sample kopiert, und die Stücke werden mit einer Blende von fünf Millisekunden aneinandergesetzt. Die ist zu kurz, um sie zu hören, und lang genug, damit die Nahtstellen nicht klicken.',
    },
    {
      q: 'Kann es Hintergrundrauschen entfernen?',
      a: 'Nein. Rauschen ist keine Stille, sondern ein durchgehendes Signal, und dieses Werkzeug löscht nur Zeit. Es entfernt aber die Stellen, an denen du nur das Rauschen hörst, und dadurch wirkt eine verrauschte Aufnahme sauberer, ohne dass das Rauschen selbst angefasst wird. Gegen echtes Rauschen brauchst du eine Rauschunterdrückung oder, bei tiefem Brummen, einen Hochpassfilter.',
    },
  ],
  ui: {
    suffix: 'ohne-stille',
    action: 'Gekürztes Audio herunterladen',
    detection: 'Erkennung',
    detectionHint: 'Ein Abschnitt wird nur entfernt, wenn er leise genug und lang genug ist.',
    threshold: 'Gilt als Stille unter',
    thresholdNum: 'Schwellenwert für Stille in Dezibel relativ zur Vollaussteuerung',
    minGap: 'Mindestlänge der Pause',
    minGapNum: 'Mindestlänge der Pause in Sekunden',
    pad: 'Puffer auf jeder Seite',
    padNum: 'Puffer, der auf jeder Seite einer Pause bleibt, in Sekunden',
    thresholdLine: '{threshold} dB: alles unter dieser Linie kommt infrage',
    noneFound:
      'Kein Abschnitt ist zugleich leiser als {threshold} dB und länger als {min} s. Schiebe den Schwellenwert nach oben Richtung -20 dB oder verkürze die Mindestlänge.',
    gapsOne: '{n} Pause',
    gapsOther: '{n} Pausen',
    allKept:
      '{gaps} gefunden, aber der Puffer ist so breit, dass alle erhalten bleiben. Verringere den Puffer, um Zeit zu entfernen.',
    result:
      'In der Wellenform markiert: {gaps} gefunden. Etwa {removed} fällt weg ({share} % der Datei), übrig bleiben {left} von {total}.',
  },
  prose: `<h2>Was das Werkzeug als Stille ansieht</h2>
<p>Stille in einer Aufnahme ist fast nie wirklich still. Selbst ein gedämmter Raum hat ein Grundrauschen: das Eigenrauschen des Mikrofons, die Lüftung, Verkehr hinter der Wand. Die Stelle, die du als „nichts“ wahrnimmst, enthält also trotzdem ein Signal. Deshalb ist der Regler ein Schwellenwert und kein Schalter. Die Datei wird in Fenstern von 20 Millisekunden gemessen, der RMS-Pegel jedes Fensters wird mit deiner Zahl verglichen, und alles darunter kommt für das Entfernen infrage. Willst du eine Aufnahme an ihren Pausen nicht kürzen, sondern in mehrere Dateien teilen, nimm <a href="/audio-splitter">Audio splitten</a>.</p>
<p>Die 20 Millisekunden sind bewusst gewählt. Kürzere Fenster würden an den Stellen auslösen, an denen eine normale Wellenform durch null geht, und das passiert in gewöhnlicher Sprache hunderte Male pro Sekunde. Längere Fenster würden über einen echten Atemzug hinwegglätten. Mit 20 ms folgt die Messung der Hüllkurve des Klangs und nicht seinen einzelnen Schwingungen, und genau die hört ein Zuhörer.</p>
<p>Die zweite Bedingung, die Mindestlänge, trennt eine Pause vom Sprechrhythmus. Normale Sprache enthält dutzende Lücken unter 200 Millisekunden pro Minute, zwischen Wörtern und innerhalb von Verschlusslauten. Entfernt man die, klingt ein Mensch, als würde er falsch abgespielt. Eine Mindestlänge um 0,4 Sekunden lässt den Sprechrhythmus in Ruhe und erfasst nur Pausen, die auch ein Zuhörer bemerken würde.</p>
<h2>Warum der Puffer wichtiger ist, als er aussieht</h2>
<p>Wird ein Abschnitt entfernt, rückt der Schnitt an beiden Enden um den Puffer nach innen, ein Teil der Stille bleibt also stehen. Das ist keine Höflichkeit, sondern die Lösung für ein bestimmtes Problem. Plosive und Reibelaute (p, t, k, s) beginnen mit einem sehr energiearmen Anlauf vor dem eigentlichen Laut. Ein Schnitt genau dort, wo der Pegel den Schwellenwert kreuzt, schneidet in diesen Anlauf. Es klingt dann, als würde die Aufnahme dem Sprecher ins Wort fallen.</p>
<p>Der Puffer schützt auch den natürlichen Sprechfluss. Wer jede Millisekunde Pause entfernt, bekommt einen Menschen, der nie atmet, und das finden Zuhörer anstrengend, lange bevor sie sagen können, warum. 80 bis 150 Millisekunden auf jeder Seite erhalten den Eindruck einer Pause und entfernen trotzdem ihre Länge.</p>
<h2>Wann du es nicht verwenden solltest</h2>
<p>Immer dann, wenn die Stille der Inhalt ist. Musik nutzt Pausen als Teil der Komposition, und ein Werkzeug, das eine Pause nicht von toter Luft unterscheiden kann, macht ein Stück platt. Aufnahmen, die als Beweis oder als Protokoll einer Sitzung dienen, sollten gar nicht gekürzt werden. Der Eingriff ist im Ergebnis unsichtbar, und genau das ist das Problem.</p>
<p>Und wenn du eigentlich eine kleinere Datei willst, ist das ein umständlicher Weg. 90 Sekunden Stille aus einer 40-minütigen Folge zu entfernen, spart etwa 3 Prozent der Datei. Eine niedrigere Bitrate oder ein effizienteres Format spart viel mehr und ändert nichts am Schnitt. Dafür gibt es <a href="/audio-compressor">Audio komprimieren</a>.</p>`,
} satisfies ToolLocale<Ui>;
