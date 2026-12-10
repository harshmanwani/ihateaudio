import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/android-ringtone-maker.strings';

export default {
  slug: 'klingelton-erstellen-android',
  name: 'Android-Klingelton erstellen',
  title: 'Klingelton erstellen für Android: MP3 aus Lied, kostenlos',
  description:
    'Klingelton erstellen für Android und Samsung: Schneide einen Teil aus einem Lied und lade ihn als MP3 herunter. Kostenlos, im Browser, ohne Upload.',
  tagline: 'Wähle den besten Teil eines Lieds und setz ihn als Klingelton auf deinem Android-Handy.',
  short: 'Aus einem Lied einen MP3-Klingelton für Android und Samsung machen.',
  keywords: [
    'klingelton erstellen android',
    'klingelton samsung erstellen',
    'klingelton aus lied erstellen android',
    'musik klingelton erstellen android',
    'klingelton erstellen samsung',
    'mp3 als klingelton',
    'android klingelton',
  ],
  steps: [
    'Zieh den Titel auf die Seite. Der Browser selbst dekodiert die Datei, nichts wird hochgeladen, und es gibt keine Warteschlange.',
    'Zieh die Griffe über den Teil, den du willst. Android setzt kein Längenlimit, aber ein Anruf klingelt nur etwa 25 Sekunden, bevor er zur Mailbox geht. Alles danach hört also niemand.',
    'Spiel die Auswahl in Schleife ab und prüfe die erste Sekunde. Dieser Teil muss aus der Hosentasche heraus erkennbar sein.',
    'Füge ein Ausblenden hinzu, wenn der Ausschnitt abrupt endet, und klicke dann auf „Klingelton herunterladen“, um eine MP3 zu speichern.',
    'Kopiere die MP3 aufs Handy und füge sie in den Einstellungen hinzu. Der genaue Menüpfad für Samsung, Pixel und andere Android-Handys erscheint unter dem Werkzeug, sobald die Datei gespeichert ist.',
  ],
  faq: [
    {
      q: 'Gibt es auf Android ein Längenlimit?',
      a: 'Nein. Android setzt auch eine Datei von zehn Minuten problemlos als Klingelton. Die praktische Grenze: Ein unbeantworteter Anruf klingelt etwa 25 bis 30 Sekunden, bevor er zur Mailbox umgeleitet wird. Der Rest wird also nie abgespielt. Alles zwischen 15 und 30 Sekunden ist ein sinnvolles Ziel.',
    },
    {
      q: 'Warum MP3 und nicht M4R?',
      a: 'M4R ist eine Konvention nur für Apple, und die Auswahlmenüs für Klingeltöne auf Android zeigen solche Dateien meist gar nicht an. Android liest für Töne MP3, OGG, M4A, WAV und FLAC, und MP3 funktioniert ohne Diskussion auf jedem Handy der letzten fünfzehn Jahre. Außerdem wird MP3 hier sofort kodiert, ohne einen Konverter herunterzuladen.',
    },
    {
      q: 'Ich habe die Datei aufs Handy kopiert, aber sie ist nicht in der Liste der Klingeltöne.',
      a: 'Dafür gibt es zwei wahrscheinliche Gründe. Entweder hat der Medienscanner sie noch nicht erfasst, ein Neustart erzwingt einen neuen Scan. Oder die Datei liegt in einem Ordner, den die Auswahl nicht durchsucht. Die zuverlässige Lösung: Vergiss die Ordner und nutze den Plus-Knopf oder „Klingelton hinzufügen“ in der Auswahl der Klingeltöne. Er öffnet einen Dateibrowser, in dem du auf die Datei zeigen kannst, wo auch immer sie gelandet ist, meist unter Downloads.',
    },
    {
      q: 'Was ist auf Samsung- und Pixel-Handys anders?',
      a: 'Nur die Bezeichnungen. Auf einem Samsung mit One UI ist der Weg Einstellungen → Töne und Vibration → Klingelton, dann der Plus-Knopf oben rechts. Auf einem Pixel ist es Einstellungen → Ton und Vibration → Klingelton des Telefons, dann der Bereich mit deinen eigenen Tönen und dort der Plus-Knopf. Beide öffnen darunter dieselbe Dateiauswahl des Systems.',
    },
    {
      q: 'Kann ich für einen einzelnen Kontakt einen anderen Klingelton festlegen?',
      a: 'Ja, und das ist das Nützlichste, was du mit einem eigenen Ton machen kannst. Öffne die Kontakte-App, wähle die Person und such im Drei-Punkte-Menü oder unter Bearbeiten den Eintrag für den Klingelton. Töne für einzelne Kontakte haben Vorrang vor dem Standard, und so weißt du, wer anruft, ohne hinzusehen.',
    },
    {
      q: 'Kann ich dieselbe Datei für Benachrichtigungen oder den Wecker nutzen?',
      a: 'Ja. Android markiert eine Datei nicht nach Zweck, eine MP3 kann also Klingelton, Benachrichtigungston und Weckton zugleich sein. Schneide für Benachrichtigungen aber einen viel kürzeren Ausschnitt aus. Zwei bis vier Sekunden passen, alles Längere nervt nach der zehnten Nachricht am Tag.',
    },
    {
      q: 'Kann ich auf einem Dual-SIM-Handy pro SIM einen Ton festlegen?',
      a: 'Bei den meisten Android-Versionen ja. Der Eintrag für den Klingelton in den Einstellungen teilt sich in eine Zeile pro SIM, sobald beide aktiv sind, und jede Zeile bekommt ihre eigene Datei. Die Schritte zum Hinzufügen der Datei sind sonst identisch.',
    },
  ],
  ui: {
    suffix: 'klingelton',
    action: 'Klingelton herunterladen',
    title: 'Klingelton',
    selectionHint: 'Zieh die Griffe oder tippe genaue Zeiten ein.',
    start: 'Anfang',
    end: 'Ende',
    length: 'Länge',
    lengthHint: 'Kein Limit, aber ein Anruf hört nach etwa 25 Sekunden auf zu klingeln.',
    fadeOut: 'Am Ende ausblenden',
    fadeLength: 'Länge des Ausblendens',
    fadeLengthAria: 'Länge des Ausblendens in Sekunden',
    longNote:
      'Diese Auswahl ist länger, als ein Anruf klingelt. Android nimmt sie an, aber den letzten Teil hört man nur, wenn jemand das Handy bis zur Mailbox klingeln lässt.',
    installHeading: 'Die MP3 als Klingelton festlegen',
    installGet:
      'Bring die Datei aufs Handy. Wenn du sie auf dem Handy heruntergeladen hast, liegt sie schon unter Downloads. Vom Computer aus nimm ein USB-Kabel, Google Drive, Nearby Share oder schick sie dir per E-Mail, alles, was eine echte Datei im Speicher hinterlässt und keinen Streaming-Link.',
    installOpen: 'Öffne die Klingelton-Einstellung deines Handys:',
    samsungLabel: 'Samsung (One UI):',
    samsungPath: 'Einstellungen → Töne und Vibration → Klingelton.',
    pixelLabel: 'Pixel (Standard-Android):',
    pixelPath: 'Einstellungen → Ton und Vibration → Klingelton des Telefons, dann der Bereich mit deinen eigenen Tönen.',
    otherLabel: 'Xiaomi, OnePlus, Motorola und andere:',
    otherPath:
      'Einstellungen → Ton (oder Ton und Vibration) → Klingelton. Die Bezeichnungen unterscheiden sich, der Bildschirm nicht.',
    installAdd:
      'Tippe auf den Plus-Knopf, auf Samsung meist oben rechts, auf einem Pixel am Ende der Liste, und wähle die MP3 unter Downloads. Auf diesen Schritt kommt es an: Er kopiert die Datei in die Tonbibliothek des Systems. Darum funktioniert es auch, wenn die Datei in einem Ordner liegt, den die Auswahl sonst nie durchsucht hätte.',
    installSave:
      'Wähle den neuen Ton und bestätige mit Speichern oder der Zurück-Geste. Er steht jetzt dauerhaft in der Liste, neben den eingebauten Tönen.',
    installHint:
      'Nur für einen Kontakt: Kontakte → die Person → Drei-Punkte-Menü oder Bearbeiten, dort der Eintrag für den Klingelton. Für Benachrichtigungen erscheint dieselbe Datei in den Ton-Einstellungen beim Standardton für Benachrichtigungen.',
  },
  prose: `<h2>Android ist egal, wie die Datei heißt</h2>
<p>Ein Klingelton auf Android ist einfach eine Audiodatei. Es gibt keinen besonderen Container, keine reservierte Endung und nichts Vergleichbares zum M4R-Trick, den das iPhone verlangt. Für ein iPhone nimm <a href="/ringtone-maker">iPhone-Klingelton erstellen</a>. Android liest für Töne MP3, OGG, M4A, WAV und FLAC und entscheidet, was eine Datei ist, indem es seinen Decoder fragt, nicht indem es die letzten drei Buchstaben des Namens liest.</p>
<p>Darum exportiert diese Seite einfach MP3 und sonst nichts. MP3 wird im Browser sofort kodiert, ohne dass ein Konverter heruntergeladen werden muss, es läuft auf jeder Android-Version, die noch im Einsatz ist, und ein Ausschnitt von 30 Sekunden mit 192 kbps ist kleiner als ein Megabyte. Ein verlustfreier Ton wäre sinnlos: Kein Handy-Lautsprecher gibt den Unterschied wieder, und die Datei wäre zwanzigmal so groß, für einen Klang, den du quer durch einen Raum hörst.</p>
<h2>Wie lang ein Klingelton wirklich sein sollte</h2>
<p>Es gibt kein technisches Limit, und genau darum machen Leute hier Fehler. Der Mobilfunkanbieter leitet einen unbeantworteten Anruf nach etwa 25 Sekunden zur Mailbox um, und die meisten sind nach fünf Sekunden am Handy. Ein Klingelton von 90 Sekunden ist kein längerer Klingelton. Es ist ein Klingelton von 25 Sekunden mit einer Minute Audio am Ende, die nie jemand gehört hat.</p>
<p>Schneide irgendwo zwischen 15 und 30 Sekunden aus und setz den erkennbaren Teil an den Anfang. Gesangszeilen und Riffs funktionieren, atmosphärische Intros und langsame Steigerungen nicht, weil der Anruf angenommen wird, bevor sie ankommen. Spiel die Auswahl beim Probehören in Schleife ab und hör auf den Übergang. Ein Klingelton wiederholt sich, bis jemand abnimmt, der Übergang vom Ende zurück zum Anfang ist also genauso oft zu hören wie der Ausschnitt selbst. Ein kurzes Ausblenden glättet diese Stelle und lässt einen beliebigen Schnittpunkt gewollt klingen.</p>
<h2>Wo Android Töne ablegt und warum sich das geändert hat</h2>
<p>Ältere Android-Versionen erwarteten Klingeltöne in einem Ordner <code>Ringtones</code> im internen Speicher oder auf einer SD-Karte, und ein Medienscanner erfasste alles, was er dort fand. Viele Anleitungen sagen dir immer noch, diesen Ordner anzulegen. Meist funktioniert das auch, aber es ist nicht mehr der Mechanismus, auf den sich das System verlässt.</p>
<p>Mit Android 10 kam der bereichsbezogene Speicher. Apps durften seitdem nicht mehr das ganze Dateisystem durchsuchen, und die Auswahl von Tönen wanderte in die Dateiauswahl des Systems. Der Plus-Knopf in der Liste der Klingeltöne öffnet diese Auswahl, kopiert deine Datei in die Tonbibliothek des Handys und registriert sie richtig. Das ist ein zusätzlicher Tipp, und er erspart dir jede Frage nach Ordnern, jedes „warum taucht meine Datei nicht auf“ und jedes Warten auf den Medienscanner. Nutze ihn, auch wenn der Ordner-Trick funktioniert hätte.</p>
<p>Eine Folge solltest du kennen: Weil die Datei in die Tonbibliothek kopiert wird, entfernst du den Klingelton nicht, wenn du das Original danach aus Downloads löschst. Deinen Download-Ordner aufzuräumen, ist also sicher.</p>`,
} satisfies ToolLocale<Ui>;
