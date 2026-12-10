import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-discord.strings';

export default {
  slug: 'discord-datei-zu-gross',
  name: 'Audio auf Discord senden',
  title: 'Discord Datei zu groß? Audio unter 10 MB bringen',
  description:
    'Datei zu groß für Discord? Bring dein Audio unter 10 MB oder dein Nitro-Limit, direkt im Browser. Kostenlos, ohne Anmeldung und ohne Hochladen.',
  tagline: 'Bring einen Track unter das Upload-Limit von Discord, ohne den Mix zu ruinieren.',
  short: 'Audio unter das Discord-Limit bringen, für Free, Nitro oder Server-Boost.',
  keywords: [
    'discord datei zu groß',
    'datei zu groß für discord',
    'discord upload limit',
    'discord 10 mb umgehen',
    'discord datei zu gross',
    'audio auf discord senden',
    'discord audio verkleinern',
  ],
  steps: [
    'Stell zuerst dein tatsächliches Limit ein. Das ist die einzige Einstellung, die diese Seite nicht selbst ermitteln kann, weil sie von deiner Nitro-Stufe und vom Server abhängt, in dem du postest.',
    'Zieh den Track auf die Seite. Länge und echte Größe erscheinen sofort, gemessen an dem Limit, das du gewählt hast.',
    'Wirf einen Blick auf die Zeile zu Sprache oder Musik. Ein produzierter Track und eine Sprachaufnahme bekommen sehr unterschiedliche Mindestbitraten, und eine falsche Einschätzung korrigierst du mit einem Tippen.',
    'Wähl einen Weg und tipp bei Bedarf auf Erst anhören, um fünfzehn Sekunden mit genau diesen Einstellungen zu prüfen, bevor du dich festlegst.',
    'Lade das Ergebnis herunter und zieh es in den Kanal. Alles, was Discord abspielen kann, erscheint mit eingebettetem Player statt als bloßer Anhang.',
  ],
  faq: [
    {
      q: 'Wie hoch ist das Upload-Limit von Discord gerade?',
      a: 'Zehn Megabyte mit einem kostenlosen Konto. Jahrelang waren es 8 MB, kurz 25 MB, und im September 2024 wurde es auf 10 MB festgelegt. Darum sind so viele Ratschläge dazu veraltet. Nitro Basic hebt das Limit auf 50 MB, das volle Nitro auf 500 MB. Es ist die engste Grenze aller großen Plattformen, und deshalb passt schon ein fünfminütiger Track mit normaler Bitrate nicht.',
    },
    {
      q: 'Warum scheint das Limit in verschiedenen Servern unterschiedlich zu sein?',
      a: 'Weil zwei getrennte Dinge es anheben, und sie funktionieren nicht gleich. Nitro gehört zu dir und gilt in jedem Server. Server-Boosts gehören zum Server und gelten für alle, die dort posten, ob sie zahlen oder nicht. Stufe 2 hebt einen Server auf 50 MB, Stufe 3 auf 100 MB. Dieselbe Datei kann also in einem Kanal problemlos hochgehen und im nächsten abgelehnt werden. Entscheidend ist der höhere der beiden Werte dort, wo du postest.',
    },
    {
      q: 'Warum nicht einfach einen Filehoster nutzen und einen Link posten?',
      a: 'Für eine große Projektdatei ist das wirklich die bessere Lösung. Für Audio meist nicht, denn auf einen Link muss jemand erst klicken wollen. Eine hochgeladene Datei bekommt dagegen einen eingebetteten Player, den man direkt im Gespräch startet. In einem Kanal, in dem du einen Zwischenstand teilst und auf Reaktionen hoffst, ist genau das der Punkt. Ein Link lohnt sich, wenn die Datei wirklich groß ist und die Alternative die Qualität zerstören würde.',
    },
    {
      q: 'Welches Format soll ich für Feedback zu einem Mix hochladen?',
      a: 'Das, was mit der höchsten Bitrate unter das Limit passt, und bei Musik heißt das meist Opus. Mit 96 bis 128 kbps hält es gut genug, dass Mix-Entscheidungen noch hörbar sind, während MP3 bei gleicher Größe in den Höhen deutlich dumpfer klingt. Vermeide eine Datei, die so stark gepresst ist, dass die Leute über Kompressionsartefakte reden statt über deinen Mix. Genau das will diese Seite verhindern.',
    },
    {
      q: 'Kodiert Discord meinen Upload neu?',
      a: 'Nein. Anders als bei Bildern und Videos wird ein Audio-Anhang genau mit den Bytes gespeichert und ausgeliefert, die du hochgeladen hast, und der eingebettete Player streamt diese Datei. Was du hier erstellst, hören alle im Kanal, ohne zweiten Qualitätsverlust.',
    },
    {
      q: 'Die Option mit Teilen gibt mir vier Dateien. Ist das wirklich besser?',
      a: 'Manchmal, und die Seite zeigt beide Wege, damit du selbst urteilen kannst. Vier Dateien mit einer Bitrate, die richtig klingt, sind besser für etwas, das man sich in Ruhe anhört: ein Set, einen Podcast, einen langen Take. Eine einzige stark gepresste Datei ist besser, wenn es nur um eine schnelle Referenz geht, die hörbar sein muss. Die Liste ist nach der geringsten Zahl an Dateien sortiert, aber eine grobe Einzeldatei wird immer mit angeboten, denn „gut genug für jetzt“ ist ein legitimer Wunsch.',
    },
  ],
  ui: {
    suffix: 'senden',
    action: 'Passend machen',
    dropTitle: 'Datei hierher ziehen, die Discord abgelehnt hat',
    dropHint: 'jede Größe, sie wird auf deinem Gerät gelesen und nicht hochgeladen',
  },
  prose: `<h2>Die engste Grenze aller Plattformen und die verwirrendste</h2>
<p>Wenn Discord meldet, dass deine Datei zu groß ist, liegt das an einem Limit, das in zweierlei Hinsicht ungewöhnlich ist. Es ist wirklich klein: Zehn Megabyte mit einem kostenlosen Konto sind weniger als ein Drittel dessen, was Gmail erlaubt, und deutlich unter den sechzehn von WhatsApp. Und es ist das einzige, das sich je nach Ort ändert. Dieselbe Datei vom selben Konto kann in einem Server hochgehen und im nächsten scheitern.</p>
<p>Das liegt daran, dass zwei unabhängige Dinge die Grenze anheben. Nitro gehört zum Konto: Basic hebt dich auf 50 MB, das volle Nitro auf 500 MB, überall. Server-Boosts gehören zum Server: Ab Boost-Stufe 2 liegt das Limit für alle, die dort posten, bei 50 MB, ab Stufe 3 bei 100 MB, auch für Leute, die Discord nie etwas bezahlt haben. Dein tatsächliches Limit ist der höhere der beiden Werte. Darum stellst du die Auswahl oben auf der Seite zuerst ein. Alles darunter ist Rechnen mit dieser Zahl.</p>
<p>Die Geschichte erklärt die Verwirrung. Das kostenlose Limit lag jahrelang bei 8 MB, dann kurz bei 25 MB, und im September 2024 wurde es auf 10 MB gesenkt. Die meisten Ratgeber im Netz stammen aus einer der früheren Phasen. Es ist also normal, eine selbstbewusste Anleitung zu finden, deren Zahl seit Jahren nicht mehr stimmt.</p>
<h2>Was zehn Megabyte hergeben</h2>
<p>Bei 128 kbps, die die meisten für normal halten, sind 10 MB etwa zehn Minuten Audio. Ein einzelner Track passt meist. Ein DJ-Set, eine Podcastfolge, ein Probenmitschnitt oder ein langer Take passt nicht, und daran ändert keine Einstellung etwas. Die Größe einer verlustbehafteten Datei ist Bitrate mal Dauer, sonst nichts.</p>
<p>Was sich ändert, ist die Qualität, die jedes dieser Bits bringt. Hier ist die Wahl des Codecs keine Spitzfindigkeit: Opus mit 96 kbps klingt näher am Original als MP3 mit 160 kbps, und bei Sprache ist der Abstand noch größer. Auf einer so engen Plattform entscheidet der bessere Codec oft, ob du eine saubere Datei bekommst oder drei mittelmäßige. Der Preis: Für Opus muss einmal ein Konverter geladen werden. Darum enthält jede Liste hier auch einen Weg mit MP3, der sofort funktioniert.</p>
<p>Bei Musik gibt es eine Untergrenze, die du respektieren solltest. Unter etwa 96 kbps sind Kompressionsartefakte nicht mehr subtil, sondern das, worüber die Leute reden. Wenn du einen Mix für Feedback postest, ist Feedback zu deinem Encoder schlimmer als nutzlos. Wenn die Rechnung ergibt, dass eine einzelne Datei unter dieser Grenze landen würde, empfiehlt diese Seite stattdessen das Aufteilen. Mehrere Dateien, die nach deiner Arbeit klingen, sind besser als eine, die es nicht tut.</p>
<h2>Kürzer ist oft die bessere Lösung</h2>
<p>Bevor du teilst, lohnt sich ein Blick auf die Länge. Mit <a href="/audio-trimmer">Audio schneiden</a> postest du nur den Abschnitt, um den es geht, etwa den Drop oder die Bridge. Für allgemeine Verkleinerung ohne festes Ziel gibt es <a href="/audio-compressor">Audio komprimieren</a>. Deine Datei verlässt dabei nie deinen Browser.</p>`,
} satisfies ToolLocale<Ui>;
