import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/slowed-reverb.strings';

export default {
  slug: 'slowed-reverb',
  name: 'Slowed + Reverb Maker',
  title: 'Slowed Reverb Maker online: kostenlos, ohne Anmeldung',
  description:
    'Mach aus jedem Lied eine Slowed-Reverb-Version: langsamer, tiefer, mit Hall. Kostenlos im Browser, ohne Anmeldung, ohne Upload und ohne Wasserzeichen.',
  tagline: 'Ein Regler für Verlangsamung und Hall. Dein Lied bleibt auf deinem Gerät.',
  short: 'Lieder langsamer und tiefer machen und mit Hall versehen.',
  keywords: [
    'slowed reverb',
    'slowed and reverb maker',
    'slowed reverb generator online',
    'slowed reverb converter',
    'slowed reverb machen',
    'slowed reverb erstellen',
    'slowed and reverb',
  ],
  steps: [
    'Zieh das Lied auf die Seite. Es wird direkt von deinem Gerät gelesen. Nichts wird hochgeladen, es gibt also keine Warteschlange und kein Wasserzeichen.',
    'Wähle eine Voreinstellung oder bewege den Regler „Intensität“. Ein Regler steuert Verlangsamung und Hall gemeinsam, denn so verhalten sich die beiden Einstellungen in diesem Stil tatsächlich.',
    'Klicke auf „Vorschau“, um das Ergebnis zu berechnen, und spiel es im Player unter den Reglern ab. Hör dir einen Refrain an und nicht das Intro, denn dort fällt zu viel Hall zuerst auf.',
    'Öffne „Erweiterte Einstellungen“, wenn du beides trennen willst: die Geschwindigkeit allein, die Hallmenge allein und wie lange die Hallfahne nachklingt.',
    'Lade das Ergebnis als MP3 herunter. Aus song.mp3 wird song-slowed-reverb.mp3, bereit für dein Videoschnittprogramm.',
  ],
  faq: [
    {
      q: 'Was genau macht ein Lied zu „Slowed + Reverb“?',
      a: 'Zwei Dinge und sonst nichts. Der Titel läuft mit etwa 80 bis 90 % seiner ursprünglichen Geschwindigkeit, wodurch die Tonhöhe nebenbei um zwei bis drei Halbtöne sinkt. Dazu kommt Hall, der die Kanten verwischt und klingen lässt, als liefe das Lied in einem großen leeren Raum. Alles andere, was Leute ergänzen, also Bass-Boost, Vinyl-Knistern oder Dumpfheit, ist Dekoration über diesen beiden Schritten.',
    },
    {
      q: 'Soll die Tonhöhe sinken, oder soll ich sie halten?',
      a: 'Sie soll sinken. Die tiefere Stimme ist der Klang selbst und kein Nebeneffekt, den man korrigieren müsste. Dieses Werkzeug verlangsamt das Audio auf die alte Art, genau wie eine Schallplatte mit falscher Drehzahl, die Tonhöhe fällt also mit dem Tempo. Wenn du die Tonhöhe hältst und nur das Timing streckst, klingt das sorgfältig bearbeitet statt nostalgisch, also genau das Gegenteil des Effekts.',
    },
    {
      q: 'Welche Geschwindigkeit nutzen die meisten Edits?',
      a: 'Etwa 0,85x ist der Schwerpunkt. Langsam genug, dass man es in den ersten zwei Sekunden merkt, aber nicht so langsam, dass der Gesang schleppt. 0,9x wirkt dezent und passt gut unter Videos, in denen jemand spricht. Unter 0,8x verschmiert der Gesang, und der Titel fühlt sich nach einem anderen Genre an. Dort leben die tiefen „super slowed“-Edits.',
    },
    {
      q: 'Wie viel Hall ist zu viel?',
      a: 'Achte auf die Konsonanten. Wenn du die Wortenden nicht mehr klar hörst, ist der Hallanteil für dieses Lied zu hoch. Spärliche Titel mit viel Luft vertragen 45 % und eine lange Hallfahne. Eine dichte Mischung mit vielen Schichten zerfällt meist schon über etwa 30 %, weil der Hall keinen Platz findet und nur den Grundpegel anhebt.',
    },
    {
      q: 'Warum ist die exportierte Datei länger als das Original?',
      a: 'Beide Effekte verlängern. Bei 0,85x wird das Lied allein dadurch etwa 18 % länger, und die Hallfahne muss nach dem letzten Ton weiterklingen, sonst würde sie mitten im Ausklingen abgeschnitten. Ein Lied mit drei Minuten wird bei 0,85x und drei Sekunden Hallfahne etwa dreieinhalb Minuten lang.',
    },
    {
      q: 'Kann ich nur eins von beidem machen?',
      a: 'Ja. Öffne die erweiterten Einstellungen. Setz den Hallanteil auf 0, und du hast eine reine Verlangsamung. Setz die Geschwindigkeit auf 1,00, und du hast nur Hall. Wenn du nur Hall willst, gibt dir „Hall hinzufügen“ mehr Kontrolle über den Raum als diese Seite.',
    },
    {
      q: 'Schützt eine verlangsamte Version vor Urheberrechtsansprüchen auf TikTok oder YouTube?',
      a: 'Verlass dich nicht darauf. Automatische Erkennungssysteme kommen seit Jahren mit Änderungen von Tonhöhe und Tempo zurecht, und Slowed-Edits werden routinemäßig erkannt. Ob daraus eine Stummschaltung, ein Anspruch oder gar nichts wird, entscheidet der Rechteinhaber für diese Aufnahme, nicht die Stärke der Verlangsamung.',
    },
  ],
  ui: {
    suffix: 'slowed-reverb',
    intensity: 'Intensität',
    intensityHint: 'Ein Regler für Verlangsamung und Hall zugleich.',
    howSlowed: 'Wie langsam',
    intensityNum: 'Intensität von 0 bis 100',
    presets: 'Voreinstellungen',
    presetSubtle: 'Dezent, 0,92x mit leichtem Hall',
    presetClassic: 'Klassisch, 0,85x mit mittlerem Hall',
    presetDeep: 'Tief, 0,80x mit starkem Hall',
    levelBarely: 'Kaum hörbar',
    levelSubtle: 'Dezent',
    levelClassic: 'Klassisch',
    levelDeep: 'Tief',
    levelVeryDeep: 'Sehr tief',
    newLength: 'Neue Länge',
    dropHint: 'Die Tonhöhe sinkt mit der Geschwindigkeit.',
    dropNone: 'Keine Verlangsamung. Die Tonhöhe bleibt, wo sie ist.',
    dropAmount: 'Die Tonhöhe sinkt um etwa {n} Halbtöne. Vorher {time}.',
    runLabel: 'Vorschau',
    runBusy: 'Wird berechnet',
    runHint:
      'Einen ganzen Titel zu verlangsamen und mit Hall zu versehen, ist rechenintensiv. Es läuft deshalb erst, wenn du es anforderst. Herunterladen funktioniert in beiden Fällen.',
    runDone: 'Berechnet. Die verlangsamte Fassung hat unten einen eigenen Player, das Original bleibt oben.',
    previewLabel: 'Slowed + Reverb',
    advancedShow: 'Erweiterte Einstellungen',
    advancedHide: 'Erweiterte Einstellungen ausblenden',
    advanced: 'Erweitert',
    advancedHint: 'Der Regler „Intensität“ überschreibt diese drei Werte. Änderst du hier einen, gilt dein Wert.',
    speed: 'Geschwindigkeit',
    speedNum: 'Faktor der Abspielgeschwindigkeit',
    reverbMix: 'Hallanteil',
    reverbMixNum: 'Hallanteil in Prozent',
    tailLength: 'Länge der Hallfahne',
    tailLengthNum: 'Länge der Hallfahne in Sekunden',
  },
  prose: `<h2>Woher dieser Klang kommt</h2>
<p>Platten langsamer abzuspielen, hat nicht TikTok erfunden. DJ Screw hat das Anfang der Neunziger in Houston gemacht. Er hat Kassetten bis zum Schleichen gebremst und damit den Stil „Chopped and Screwed“ geschaffen, der eine ganze Generation des Südstaaten-Rap geprägt hat. Vaporwave hat die Idee in den 2010ern aufgegriffen und auf alten Pop und Lounge-Musik angewendet. Die heutige Form von „Slowed + Reverb“, also ein normales Lied, um vielleicht fünfzehn Prozent verlangsamt, in Raumhall getaucht und als ganzer Titel veröffentlicht, verbreitete sich ab etwa 2016 über SoundCloud und YouTube. Danach wurde sie zu einer der Standardmethoden, mit denen Kurzvideos eine Stimmung setzen.</p>
<p>Gemeinsam ist all diesen Formen, dass die Tonhöhe sinkt. Genau darum geht es. Eine Stimme, die ein paar Halbtöne tiefer liegt, klingt schwerer, müder, weiter weg. Der Hall erledigt den Rest: Er schiebt die Aufnahme aus deinen Kopfhörern in einen Raum, an dessen hinterem Ende du stehst. Zusammen machen beide aus einem bekannten Lied etwas, das nach Erinnerung klingt statt nach Wiedergabe.</p>
<h2>Was die Regler mit dem Audio machen</h2>
<p>Die Geschwindigkeit ist hier eine echte Änderung der Abspielrate, derselbe Vorgang wie bei einem Plattenspieler, der zu langsam läuft. Bei 0,85x fällt jede Frequenz der Aufnahme auf 85 % ihres Werts, das sind etwa 2,8 Halbtöne, etwas weniger als eine kleine Terz. Bei 0,8x sind es ungefähr 3,9 Halbtöne, fast eine große Terz. Nichts wird gestreckt oder rekonstruiert, es gibt also keinerlei Bearbeitungsartefakte. Es ist einfach eine tiefere, längere Fassung derselben Datei.</p>
<p>Der Hall ist eine Faltung. Ein kurzer Stoß aus abklingendem, langsam dunkler werdendem Rauschen steht für die Impulsantwort eines Raums, und jedes Sample deines Lieds wird durch ihn verschmiert. Der <em>Hallanteil</em> legt fest, wie viel dieses Hallsignals zur trockenen Spur gemischt wird. 20 % deuten einen Raum an, 45 % klingen nach einer Höhle. Die <em>Länge der Hallfahne</em> bestimmt, wie lange der Raum nachklingt, wenn ein Klang endet. Lange Hallfahnen passen zu langsamen, spärlichen Liedern. Alles Dichte braucht eine kurze, sonst ist der Hall eines Takts noch über dem nächsten zu hören.</p>
<h2>Damit es gut klingt und nicht nur langsam</h2>
<p>Der häufigste Fehler: beide Regler nach dem Motto „mehr ist besser“ zu behandeln. Hall über etwa 45 % klingt nicht mehr nach Atmosphäre, sondern nach einer schlechten Raumaufnahme, weil die Konsonanten, die die Wörter tragen, unter der Hallfahne verschwinden. Wenn der Gesang unverständlich wird, nimm zuerst den Hallanteil zurück, bevor du die Geschwindigkeit erhöhst. Die Verlangsamung trägt den Effekt, der Hall unterstützt sie nur.</p>
<p>Verlangsamtes Audio wird außerdem leiser, auch weil der Hall die Energie über die Zeit verteilt. Wenn das Ergebnis neben dem Original schwach wirkt, schick es danach durch <a href="/audio-normalizer">Audio normalisieren</a>, statt mehr Effekt zu geben. Und hör dir die Vorschau an, bevor du dich festlegst: Eine Einstellung, die im Intro perfekt klingt, ist oft zu viel, sobald das ganze Arrangement einsetzt.</p>
<p>Wenn du nur Raumklang ohne Verlangsamung willst, nimm <a href="/reverb-adder">Hall hinzufügen</a>. Für das Gegenteil, schneller und höher, gibt es den <a href="/nightcore-maker">Nightcore Maker</a>.</p>`,
} satisfies ToolLocale<Ui>;
