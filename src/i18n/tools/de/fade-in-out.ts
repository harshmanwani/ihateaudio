import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/fade-in-out.strings';

export default {
  slug: 'audio-ein-ausblenden',
  name: 'Audio ein- und ausblenden',
  title: 'Audio ein- und ausblenden: Fade-in und Fade-out online',
  description:
    'Audio ein- und ausblenden im Browser: Fade-in und Fade-out mit Länge und Kurve für MP3, WAV und M4A. Kostenlos, ohne Anmeldung, ohne Upload.',
  tagline: 'Lass einen Titel sanft beginnen und enden, mit der Kurve, die zu ihm passt.',
  short: 'Fade-in am Anfang und Fade-out am Ende, mit wählbarer Länge und Kurve.',
  keywords: [
    'audio ein- und ausblenden',
    'mp3 ausblenden online',
    'fade in fade out mp3',
    'mp3 einblenden ausblenden',
    'audio ausblenden',
    'audio einblenden',
    'fade out online',
    'fade in online',
  ],
  steps: [
    'Ziehe den Titel auf die Seite. Die Wellenform wird aus den echten Samples gezeichnet, du siehst also die Form der Blende, sobald du eine einstellst.',
    'Lege fest, wie lang das Einblenden und das Ausblenden dauern sollen. Die Wellenform wird mit den Rampen neu gezeichnet, und meist siehst du daran schon, ob eine Länge passt.',
    'Wähle eine Kurve. Linear ist die sichere Wahl für sehr kurze Blenden, die S-Kurve ist die richtige für alles, was länger als ein bis zwei Sekunden ist.',
    'Die bearbeitete Version erscheint als eigener Player unter den Reglern, das Original bleibt oben unverändert. Hör sie dir dort an, wähle ein Format und klicke auf Herunterladen.',
  ],
  faq: [
    {
      q: 'Welche Kurve soll ich wählen?',
      a: 'Linear für Blenden unter etwa einer halben Sekunde, wo die Form zu kurz ist, um eine Rolle zu spielen. S-Kurve für lange Blenden, weil sie flach beginnt und flach endet und es daher keinen hörbaren Moment gibt, an dem die Blende einsetzt. Exponentiell für ein musikalisches Ausblenden, das wegsinken und einen Ausklang lassen soll. Logarithmisch für ein Einblenden, das schnell richtig hörbar werden soll, statt sich langsam heranzuschleichen.',
    },
    {
      q: 'Warum passiert bei einem linearen Fade-out erst nichts, und dann ist es plötzlich weg?',
      a: 'Weil das Gehör ungefähr logarithmisch arbeitet und eine lineare Blende nicht. In der Mitte einer linearen Blende hat das Signal die halbe Amplitude, das sind nur 6 dB weniger. Hörbar leiser, aber längst nicht halb so laut, dafür braucht es etwa 10 dB. Das ganze wahrgenommene Verschwinden drängt sich ins letzte Viertel. Wenn ein Fade-out am Ende wie über eine Kante fällt, ist das der Grund, und die S-Kurve oder die exponentielle Form behebt es.',
    },
    {
      q: 'Wie lang sollte eine Blende sein?',
      a: '10 bis 20 Millisekunden sind keine Blende, sondern eine Klick-Entfernung: lang genug, um ein Knacken zu beseitigen, zu kurz, um gehört zu werden. Eine halbe bis eine Sekunde passt für Sprache und Podcast-Abschnitte. 3 bis 8 Sekunden ist der Bereich, in dem fast jedes ausgeblendete Songende liegt. Musik unter einem Video braucht meist ein bis zwei Sekunden, damit die Blende vor dem Schnitt fertig ist.',
    },
    {
      q: 'Kann ich irgendwo in der Mitte des Titels blenden?',
      a: 'Nicht hier. Dieses Werkzeug blendet ab dem allerersten Sample ein und bis zum allerletzten aus. Für eine Blende an einer Stelle mittendrin schneidest du die Datei dort mit Audio schneiden, blendest die beiden Stücke einzeln und setzt sie mit Audio zusammenfügen wieder zusammen. Oder du nutzt das Werkzeug, das zwei Dateien mit weichem Übergang verbindet, das erledigt beides in einem Schritt.',
    },
    {
      q: 'Das Einblenden verschluckt das erste Wort oder den ersten Schlag.',
      a: 'Die Blende ist länger als der Anlauf im Material. Ein Fade-in erreicht den vollen Pegel erst an seinem Ende, alles in diesem Fenster wird also leiser. Eine Blende von einer Sekunde auf einem Titel, in dem der Gesang bei 0,3 Sekunden einsetzt, klingt immer falsch. Verkürze die Blende oder schneide vorher die Stille am Anfang weg, damit die Blende Platz hat.',
    },
    {
      q: 'Kann eine Blende Übersteuerung oder Verzerrung verursachen?',
      a: 'Nein. Eine Blende multipliziert Samples nur mit einer Zahl zwischen 0 und 1. Jedes Sample bleibt also, wo es ist, oder rückt näher an die Stille. Nichts kann über die Spitze hinausgehen, die die Datei schon hatte. Bei einer Lautstärkeanhebung ist es genau umgekehrt, die kann übersteuern und tut es auch.',
    },
    {
      q: 'Wird die Datei durch ein Fade-out kleiner?',
      a: 'In einem verlustbehafteten Format ein wenig. Fast-Stille lässt sich günstig kodieren, ein MP3 mit Ausblendung ist also minimal kleiner als dasselbe ohne. Bei WAV macht es gar keinen Unterschied, weil jedes Sample gleich viele Bytes braucht, ob es laut ist oder null.',
    },
  ],
  ui: {
    suffix: 'ein-ausgeblendet',
    action: 'Bearbeitetes Audio herunterladen',
    fade: 'Blende',
    fadeHint: 'Die bearbeitete Version spielt unter den Reglern, das Original bleibt oben.',
    fadeIn: 'Einblenden',
    fadeInNum: 'Länge des Einblendens in Sekunden',
    fadeOut: 'Ausblenden',
    fadeOutNum: 'Länge des Ausblendens in Sekunden',
    curve: 'Kurve',
    linear: 'Linear, gerade Linie',
    scurve: 'S-Kurve, an beiden Enden flach',
    exponential: 'Exponentiell, mit Ausklang',
    logarithmic: 'Logarithmisch, reagiert früh',
    full: 'voll',
    silent: 'still',
  },
  prose: `<h2>Was eine Blende rechnerisch ist</h2>
<p>Eine Blende multipliziert jedes Sample mit einer Zahl, die über die eingestellte Länge zwischen 0 und 1 ansteigt oder abfällt. Das ist die ganze Operation. Nichts wird gefiltert, kein Hüllkurvenfolger ist beteiligt, und die Samples außerhalb der Blende werden unverändert kopiert. Die einzige interessante Frage ist, welchen Weg der Faktor von 0 nach 1 nimmt, und genau das wählt der Regler für die Kurve. Willst du zwei Dateien mit weichem Übergang verbinden, statt eine einzelne Datei ein- und auszublenden, nimm das Werkzeug für <a href="/crossfade-joiner">Zusammenfügen mit Übergang</a>.</p>
<p>Läuft <em>t</em> über die Blende von 0 bis 1, berechnen die vier Optionen eine Verstärkung von <em>t</em>, <em>t²</em>, <em>√t</em> und <em>3t² − 2t³</em>. Das wirkt akademisch, bis man es in der Mitte der Blende in Dezibel umrechnet, denn dort liegt der Unterschied. Auf halbem Weg ist Linear 6 dB leiser, Exponentiell 12 dB, Logarithmisch nur 3 dB, und die S-Kurve liegt bei 6 dB, kommt aber an beiden Enden ohne Steigung an.</p>
<h2>Warum die Form verändert, was du hörst</h2>
<p>Lautheit wird eher logarithmisch als linear wahrgenommen. Etwa 10 dB Absenkung braucht es, bis etwas halb so laut klingt. Eine lineare Blende verbringt die Hälfte ihrer Zeit zwischen 0 und -6 dB und klingt deshalb in der ersten Hälfte, als passiere kaum etwas, und verschwindet dann eilig. Das ist die häufigste Beschwerde über Blenden, und sie liegt nicht am Werkzeug, sondern am Unterschied zwischen Rechnung und Ohr.</p>
<p>Exponentiell geht den anderen Weg: Der Pegel fällt schnell und läuft dann aus. Ein ausgeblendeter Song macht früh Platz und behält doch einen langen, hörbaren Ausklang. Logarithmisch hält den Pegel oben und fällt erst am Ende ab, das passt für ein Einblenden, das das Material schnell etablieren soll. Die S-Kurve ist am Anfang und am Ende flach. Es gibt also keinen spürbaren Moment, an dem die Blende beginnt oder endet. Sie kommt einer Hand am Schieberegler am nächsten und ist die sicherste Wahl für alles über einer Sekunde.</p>
<h2>Blenden als Reparatur, nicht als Schmuck</h2>
<p>Die meisten Blenden in professioneller Arbeit sind 15 Millisekunden lang, und niemand hört sie je. Es gibt sie, weil Audio, das mitten in einer Schwingung beginnt oder endet, die Lautsprechermembran zwingt, sofort von Stille auf einen anderen Wert zu springen. Dieser Sprung ist breitbandig, du hörst ihn als Klicken oder Plopp. Eine Blende von wenigen Millisekunden beseitigt den Sprung und ist viel zu kurz, um als Blende wahrgenommen zu werden.</p>
<p>Deshalb klickt ein aus einer längeren Aufnahme herausgeschnittener Clip so oft an beiden Enden, eine sauber exportierte Datei dagegen nicht. Bist du wegen eines Klickens hier und nicht wegen einer musikalischen Blende, stelle beide Felder auf 0,02 Sekunden und hör dort auf. Länger geht auch, aber dann hörst du es irgendwann, und eine hörbare Blende auf einem Soundeffekt von zwei Sekunden ist ein anderes Problem als das, das du lösen wolltest. Den Clip selbst kürzt du vorher mit <a href="/audio-trimmer">Audio schneiden</a>.</p>`,
} satisfies ToolLocale<Ui>;
