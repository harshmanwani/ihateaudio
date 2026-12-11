import type { HomeCopy } from './en';

export default {
  title: 'ihateaudio: Kostenlose Audio-Tools für deinen Browser',
  description: '49 kostenlose Audio-Tools direkt im Browser: schneiden, konvertieren, zusammenfügen, lauter machen. Nichts wird hochgeladen, keine Anmeldung.',
  crosspromo: 'Du willst Videos bearbeiten? Probier {site}',
  h1: 'Audio bearbeiten nervt. Wir machen es erträglicher.',
  lede: '{n} Werkzeuge, die direkt hier in deinem Browser laufen. Datei hineinziehen, bearbeitet zurückbekommen. Kein Hochladen, keine Anmeldung, alles kostenlos.',
  claude: 'Du nutzt Claude? Füge diese Werkzeuge als Konnektor hinzu',
  searchPlaceholder: '{n} Werkzeuge durchsuchen …',
  searchLabel: 'Werkzeuge durchsuchen',
  filterLabel: 'Werkzeuge nach Kategorie filtern',
  all: 'Alle',
  searchEmpty: 'Nichts gefunden. Versuch es mit „schneiden“, „mp4 in mp3“, „lauter“ oder „Klingelton“.',
  toolCount: '{n} Werkzeuge',
  itemListName: 'Kostenlose Audio-Werkzeuge für den Browser',
  trust: {
    heading: 'Dein Audio verlässt nie dein Gerät.',
    lede: 'Jedes Werkzeug hier arbeitet in deinem Browser, auf deinem eigenen Gerät. Das musst du uns nicht einfach glauben. Du kannst es in etwa dreißig Sekunden prüfen, und wir hätten gern, dass du es tust.',
    steps: [
      {
        title: 'Datei hineinziehen',
        body: 'Sie wird direkt von deinem Gerät gelesen. Nichts wird übertragen, keine Warteschlange, keine Größengrenze. Eine Aufnahme von zwei Stunden öffnet sich so schnell, wie dein Gerät sie lesen kann.',
      },
      {
        title: 'Bearbeiten',
        body: 'Dein Browser hat seit Jahren eine richtige Audio-Engine eingebaut, dieselbe, die Browserspiele und Videoanrufe antreibt. Wir haben ihr nur ein paar ordentliche Bedienelemente gegeben. Dein Gerät macht die Arbeit, also wartet nichts auf einen Server irgendwo.',
      },
      {
        title: 'Mitnehmen und fertig',
        body: 'Die fertige Datei schreibt dieselbe Seite, und sie landet in deinen Downloads. Schließ den Tab, und von deinem Audio bleibt hier nichts zurück. Mehr passiert mit deiner Datei nicht.',
      },
    ],
    facts: [
      {
        title: 'Kein Upload, nachprüfbar',
        body: 'Beobachte beim Arbeiten den Netzwerk-Tab. Keine einzige Anfrage schickt deine Datei irgendwohin.',
      },
      {
        title: 'Läuft auch im Flugzeug-WLAN',
        body: 'Werkzeug laden, offline gehen, weiterarbeiten. Keine Upload-Seite der Welt schafft das.',
      },
      {
        title: 'Keine Anmeldung',
        body: 'Hier gibt es überhaupt keine Konten. Also gibt es auch kein Passwort, kein Profil und keine Mailingliste, die irgendwo landen könnten, wo sie nicht hingehören.',
      },
    ],
    cared: {
      title: 'Mit Sorgfalt gebaut',
      body: 'Wir haben unvernünftig viele Stunden in Dinge wie eine genaue Wellenform gesteckt, damit du nie darüber nachdenken musst.',
      about: 'Was dahintersteckt',
      and: 'und',
      privacy: 'was wir mit deinen Daten machen',
    },
  },
  faqHeading: 'Häufige Fragen',
  faq: [
    {
      q: 'Ist das wirklich kostenlos, oder gibt es einen Haken?',
      a: 'Wirklich kostenlos. Keine Testphase, die abläuft, keine „Pro“-Version, hinter der die guten Funktionen stecken, kein Wasserzeichen in deiner Datei, kein Tageslimit, kein Konto. Niemand fragt dich nach einer E-Mail-Adresse. Es gibt schlicht nichts, auf das du upgraden müsstest.',
    },
    {
      q: 'Wird meine Datei irgendwo hochgeladen?',
      a: 'Nein. Dein Browser liest die Datei direkt von deinem Gerät und erledigt dort die ganze Arbeit. Du musst uns das auch nicht glauben: Öffne beim Bearbeiten den Netzwerk-Tab, oder schalte nach dem Laden der Seite den Flugmodus ein. Alles funktioniert weiter, weil am anderen Ende nie etwas war.',
    },
    {
      q: 'Wie groß darf meine Datei sein?',
      a: 'Wir setzen keine Grenze, weil es keinen Upload gibt, den man begrenzen müsste. Die echte Grenze ist dein Gerät: ungefähr 40 Minuten Audio auf einmal am Handy, ein paar Stunden am Laptop. Ist deine Datei zu groß, sagt dir das Werkzeug das gleich am Anfang, statt mittendrin abzustürzen.',
    },
    {
      q: 'Welche Formate funktionieren?',
      a: 'MP3, WAV, M4A, AAC, OGG, Opus, FLAC und WebM öffnen sich sofort. WMA, AIFF und andere Exoten gehen über den Konverter, der beim ersten Mal einen umfangreicheren Decoder lädt. Videodateien funktionieren auch, wenn du nur den Ton daraus brauchst.',
    },
    {
      q: 'Kann ich das am Handy nutzen?',
      a: 'Ja, und es ist dafür gebaut. Jedes Bedienelement ist groß genug für den Daumen, die Wellenform reagiert richtig auf Touch-Gesten, und die Klingelton-Werkzeuge gehen davon aus, dass du am Handy bist, auf das der Klingelton soll. Du kannst die Seite auch auf deinem Startbildschirm installieren.',
    },
    {
      q: 'Funktioniert es offline?',
      a: 'Ja, sobald du eine Seite geladen hast. Im Flugzeug oder im Hotel-WLAN, das kaum funktioniert, läuft alles weiter. Die einzige Ausnahme ist der Formatkonverter: Er braucht einmalig einen Download, wenn du zum ersten Mal ein ungewöhnliches Format willst.',
    },
    {
      q: 'Warum sollte ich das mit dem Nicht-Hochladen glauben?',
      a: 'Weil du es in etwa dreißig Sekunden selbst prüfen kannst und uns nichts glauben musst. Öffne die Entwicklertools deines Browsers, beobachte das Netzwerk und bearbeite eine Datei. Nichts geht raus. Dann trenn das WLAN und bearbeite weiter. Keine Seite, die dein Audio hochlädt, kann das.',
    },
  ],
} satisfies HomeCopy;
