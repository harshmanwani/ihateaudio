import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/key-finder.strings';

export default {
  slug: 'tonart-erkennen',
  name: 'Tonart erkennen',
  title: 'Tonart erkennen: Tonart eines Songs online bestimmen',
  description:
    'Tonart erkennen in deinem Browser: Du bekommst die Tonart, den Camelot-Code für DJs und die Sicherheit. Kostenlos, ohne Anmeldung, nichts wird hochgeladen.',
  tagline: 'Finde die Tonart eines Songs samt Camelot-Code, direkt in deinem Browser.',
  short: 'Bestimme die Tonart eines Songs, mit Camelot-Code und zweitbester Tonart.',
  keywords: [
    'tonart erkennen',
    'tonart bestimmen online',
    'tonart herausfinden',
    'tonart finder',
    'tonart eines songs herausfinden',
    'camelot key finder',
    'tonart erkennen online',
  ],
  steps: [
    'Zieh den Song auf die Seite. Nichts wird hochgeladen und vorher muss nichts heruntergeladen werden: Das hier ist normale Rechnerei, kein KI-Modell, also geht es sofort los.',
    'Lies die Tonart ab. Du bekommst den Namen, den Musiker verwenden, den Camelot-Code für DJ-Software und eine Angabe zur Sicherheit.',
    'Schau dir bei niedriger Sicherheit die zweitbeste Tonart an. Manche Musik liegt wirklich zwischen zwei Tonarten, und das Werkzeug sagt das offen, statt sich für eine zu entscheiden.',
    'Wirkt etwas seltsam, sieh dir das Notendiagramm darunter an. Es zeigt, auf welchen Tönen der Song tatsächlich seine Zeit verbringt, und erklärt die Antwort meist sofort.',
  ],
  faq: [
    {
      q: 'Wie ermittelt das Werkzeug die Tonart?',
      a: 'In zwei Schritten. Zuerst faltet es den ganzen Song auf die zwölf Töne der Tonleiter, egal in welcher Oktave sie lagen. So entsteht ein Profil, wie viel Zeit die Musik auf jedem Ton verbringt. Dann vergleicht es dieses Profil mit den 24 möglichen Tonarten anhand von Referenzprofilen aus einem bekannten Hörexperiment: Personen hörten eine Tonart und bewerteten, wie gut jeder Ton dazu passt. Die Tonart, deren Profil am besten zu deinem Song passt, gewinnt.',
    },
    {
      q: 'Warum zeigt es eine niedrige Sicherheit an?',
      a: 'Weil die beiden besten Kandidaten fast gleich gut abgeschnitten haben. Das ist eine Eigenschaft der Musik, kein Fehler. Der häufigste Fall ist ein Paar aus Dur und paralleler Molltonart, etwa C-Dur und a-Moll, die genau dieselben sieben Töne haben. Im Notenprofil unterscheidet sie nichts. Nur wo die Musik zur Ruhe kommt, trennt die beiden, und das kann ein Notenhistogramm nicht sehen. Schau bei niedriger Sicherheit auf die zweitbeste Tonart und entscheide mit dem Ohr.',
    },
    {
      q: 'Wofür ist der Camelot-Code gut?',
      a: 'Das ist die Schreibweise, mit der DJ-Software harmonisches Mixen schnell macht. Die Tonarten liegen auf einem Rad mit den Zahlen 1 bis 12, A steht für Moll und B für Dur. Was nebeneinander liegt, klingt gut zusammen: dieselbe Zahl mit dem anderen Buchstaben oder einen Schritt weiter auf dem Rad. 8A passt also zu 8B, 7A und 9A. Der Code enthält genau dieselbe Information wie der Name der Tonart, nur in einer Form, mit der du ohne Nachdenken arbeiten kannst.',
    },
    {
      q: 'Die Tonart ist falsch.',
      a: 'Die üblichen Ursachen lohnen sich zu kennen. Ein Song, der mittendrin die Tonart wechselt, bekommt eine Antwort für das Ganze, und die ist eine Mischung aus beiden. Musik mit viel Schlagzeug und wenig Tönen gibt der Analyse kaum etwas in die Hand. Und ein Stück in einem Modus statt in reinem Dur oder Moll (Dorisch, Mixolydisch, viel Folk und Jazz) wird als die Dur- oder Molltonart gemeldet, die dieselben Töne hat, denn nur diese 24 Antworten gibt es.',
    },
    {
      q: 'Spielt das Tempo eine Rolle?',
      a: 'Nein, und das Arrangement auch nicht. Die Analyse schaut nur darauf, welche Tonhöhen vorkommen und wie lange. Eine langsame Ballade und ein schneller Remix desselben Songs ergeben also dieselbe Tonart. Brauchst du auch das Tempo, kannst du mit dem Werkzeug daneben BPM ermitteln.',
    },
    {
      q: 'Kann ich dem Ergebnis für ein DJ-Set trauen?',
      a: 'Bei den meisten elektronischen Tracks und Popsongs ja, und die Angabe zur Sicherheit zeigt dir, wann du nachprüfen solltest. Vorsicht lohnt sich bei Tonartwechseln, modaler Musik und Tracks, die hauptsächlich aus Schlagzeug bestehen. Kurz gegen einen Referenzton hören klärt die Sache, und das Notendiagramm zeigt meist, was die Analyse verwirrt hat.',
    },
  ],
  ui: {
    suffix: 'tonart',
    title: 'Tonart',
    hint: 'Aus den Tönen der Aufnahme berechnet. Kein Upload, kein Modell zum Herunterladen.',
    key: 'Tonart',
    camelot: 'Camelot',
    confidence: 'Sicherheit',
    notesInTrack: 'Töne in diesem Song',
    listening: 'Es wird gehört, auf welchen Tönen der Song seine Zeit verbringt.',
    finding: 'Tonart wird gesucht',
    close:
      'Das ist knapp. {name} lag fast gleichauf. Sind die beiden ein paralleles Paar, haben sie alle Töne gemeinsam, und nur wo die Musik zur Ruhe kommt, unterscheidet sie.',
    next: 'Am nächsten lag {name}.',
    noteTitle: '{note}: {pct} % des lautesten Tons',
    wheelCaption:
      '{code} passt zu {relative}, {down} und {up}. Außen liegt Dur, innen Moll, und das gestrichelte Feld ist der Zweitplatzierte.',
    keyName: '{note}-{mode}',
    major: 'Dur',
    minor: 'Moll',
    notes: ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'Ais', 'H'],
    flats: ['C', 'Des', 'D', 'Es', 'E', 'F', 'Ges', 'G', 'As', 'A', 'B', 'H'],
  },
  prose: `<h2>Was eine Tonart eigentlich ist</h2>
<p>Eine Tonart steckt nicht in einem einzelnen Klang. Sie ist ein Muster von Erwartungen, das sich mit der Zeit aufbaut. Kehrt ein Stück immer wieder zum selben Ton zurück und lösen sich die Akkorde drumherum immer wieder zu diesem Ton auf, hören wir ihn als Zuhause. Alles andere hören wir im Verhältnis dazu: manche Töne als stabil, manche als strebend, manche als klar außerhalb.</p>
<p>Deshalb funktioniert es, eine Tonart zu erkennen, indem man zählt, statt auf etwas Bestimmtes zu horchen. Ein Stück in D-Dur verbringt mehr Zeit auf D, Fis und A als auf anderen Tönen. Nicht weil der Komponist das so beschlossen hat, sondern weil genau das D-Dur ausmacht. Zählt man zusammen, auf welchen Tönen eine Aufnahme verweilt, ergibt sich die Form der Tonart aus der Summe.</p>
<h2>Warum parallele Tonarten wirklich mehrdeutig sind</h2>
<p>C-Dur und a-Moll verwenden genau dieselben sieben Töne. Nicht ähnliche Töne, sondern dieselben. Ein Verfahren, das zählt, wie oft Töne vorkommen, kann die beiden deshalb nicht unterscheiden, denn es gibt nichts zu zählen, das sich unterscheidet.</p>
<p>Was sie trennt, ist der Ruhepunkt der Musik: mit welchem Akkord ein Stück beginnt, mit welchem es endet, welcher sich wie Ankommen anfühlt. Das ist eine Frage von Aufbau und Timing, nicht vom Tonvorrat. Deshalb ist eine niedrige Sicherheit hier ehrlich und keine Ausrede. Die Referenzprofile helfen, weil Hörer den Grundton und die Terz in Dur und Moll unterschiedlich gewichten. Bei Musik, die zwischen beiden schwebt, ist der Abstand aber klein, und das Werkzeug sagt das auch.</p>
<h2>So bekommst du ein verlässliches Ergebnis</h2>
<p>Analysiere einen Abschnitt statt des ganzen Songs, wenn das Stück moduliert. Ein Lied, das in e-Moll beginnt und für den letzten Refrain nach fis-Moll wechselt, hat keine einzelne Tonart. Der Durchschnitt aus beiden ergibt eine Antwort, die zu keinem Teil gehört. Schneide auf einen Abschnitt zu, zum Beispiel mit <a href="/audio-trimmer">Audio schneiden</a>, und starte die Analyse noch einmal.</p>
<p>Besteht der Song vor allem aus Schlagzeug, nimm den Teil mit den meisten Tönen. Trommeln sind breitbandiges Rauschen und landen ungefähr gleich stark in jedem Tonfach. Das macht das Profil flacher und lässt der Korrelation weniger, womit sie arbeiten kann.</p>
<p>Bei einem Song mit starkem Gesang über sparsamer Begleitung kann es helfen, zuerst mit dem Werkzeug <a href="/acapella-extractor">Gesang extrahieren</a> die Stimme abzutrennen und dann die Begleitung zu analysieren. Eine Gesangsstimme gleitet viel stärker zwischen Tonhöhen als ein Instrument, und dieses Verschmieren zeigt sich im Profil als Energie auf Tönen, die niemand gespielt hat.</p>
<p>Brauchst du danach eine andere Tonart, etwa für einen Mix oder zum Mitsingen, hilft dir <a href="/pitch-shifter">Tonhöhe ändern</a>, denn damit kannst du die Tonart in Halbtonschritten verschieben. Und das Tempo findest du mit <a href="/bpm-detector">BPM ermitteln</a>.</p>`,
} satisfies ToolLocale<Ui>;
