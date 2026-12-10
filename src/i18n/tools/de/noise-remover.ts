import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/noise-remover.strings';

export default {
  slug: 'hintergrundgeraeusche-entfernen',
  name: 'Hintergrundgeräusche entfernen',
  title: 'Hintergrundgeräusche entfernen: Audio online entrauschen',
  description:
    'Hintergrundgeräusche entfernen in Sekunden: Rauschen, Brummen und Lüfter aus Sprachaufnahmen filtern, direkt im Browser. Kostenlos und ohne Upload.',
  tagline: 'Entferne gleichmäßiges Rauschen aus Sprachaufnahmen. Die KI läuft auf deinem Gerät.',
  short: 'Entferne Rauschen, Brummen und Raumgeräusche aus Sprachaufnahmen.',
  keywords: [
    'hintergrundgeräusche entfernen',
    'hintergrundgerausche entfernen',
    'rauschen entfernen audio',
    'audio entrauschen',
    'stimme isolieren',
    'rauschen reduzieren',
    'hintergrundgeräusche entfernen kostenlos',
  ],
  steps: [
    'Zieh die Aufnahme auf die Seite. Hier muss kein Modell heruntergeladen werden: Es ist so klein, dass es mit der Website mitkommt, also geht es sofort los.',
    'Klick auf „Aufnahme bereinigen“. Die ganze Datei wird etwa achtzigmal schneller als Echtzeit verarbeitet, auch ein langes Interview ist also in Sekunden fertig.',
    'Hör hin und vergleiche. Die bereinigte Version erscheint als eigener Player unter den Einstellungen, das Original bleibt im Player darüber. So spielst du beide gegeneinander ab und hörst genau, was weg ist. Volle Stärke ist nicht immer am besten: Gehört der Raum zur Stimmung der Aufnahme, klingt etwas Original im Mix natürlicher.',
    'Lade herunter, wenn es gut klingt. Soll die Aufnahme danach transkribiert werden, bereinige sie vorher: Spracherkennung ist deutlich genauer, wenn das Rauschen weg ist.',
  ],
  faq: [
    {
      q: 'Welche Geräusche entfernt das Werkzeug?',
      a: 'Gleichmäßige Hintergrundgeräusche: Klimaanlage, Computerlüfter, Verkehrsbrummen durch ein Fenster, Bandrauschen, das allgemeine Rauschen eines Raums. Bei allem, was durchgehend und gleichbleibend ist, ist es sehr gut. Bei plötzlichen Geräuschen (eine zuschlagende Tür, ein Husten, ein kratzender Stuhl) ist es viel schwächer, denn für ein Modell, das Stimme von gleichmäßigem Hintergrund trennen soll, sehen die wie ein Teil der Sprache aus.',
    },
    {
      q: 'Warum gibt es hier nichts herunterzuladen, wenn die anderen KI-Werkzeuge 40 oder 64 MB brauchen?',
      a: 'Weil dieses Modell winzig ist. RNNoise hat etwa 150 KB, weniger als die meisten Fotos, und kommt wie jede andere Datei mit der Website. Das schafft es, weil es eng gefasst ist: Es macht eine Aufgabe, bei Sprache, mit einer Abtastrate. Es entstand in einer Zeit, in der ein KI-Modell auf einem Handy nur lief, wenn es klein genug war. Die Trennmodelle sind groß, weil sie etwas viel Schwereres tun.',
    },
    {
      q: 'Die Stimme klingt dünn oder wie unter Wasser.',
      a: 'Dreh die Stärke herunter. Das Modell entscheidet Band für Band und Moment für Moment, wie viel des Gehörten Stimme ist, und wo es unsicher ist, senkt es ab. Bei einer Aufnahme, in der sich Rauschen und Stimme stark überlagern, entfernt es mit dem Rauschen auch einen Teil der Stimme, und das Ergebnis klingt hohl und bearbeitet. 20 oder 30 Prozent Original zurückzumischen bringt meist den Körper zurück, ohne dass das Rauschen wiederkommt.',
    },
    {
      q: 'Kann es Musik hinter Sprache entfernen?',
      a: 'Nicht gut, das ist ein anderes Problem. Dieses Modell ist darauf trainiert, Stimme von gleichmäßigem Rauschen zu unterscheiden, und Musik ist weder gleichmäßig noch Rauschen. Liegt Musik unter dem Dialog, macht Gesang entfernen das viel besser, denn genau dafür wurde es gebaut: eine Stimme von einem Arrangement zu trennen.',
    },
    {
      q: 'Funktioniert es bei Gesang?',
      a: 'Schlechter als bei Sprache. RNNoise wurde mit Sprache trainiert und hat gelernt, wie eine sprechende Stimme aussieht. Lang gehaltene gesungene Töne hält es manchmal für tonales Rauschen und senkt sie ab. Für Musik nimm stattdessen die Trennwerkzeuge.',
    },
    {
      q: 'Warum kommt die Datei in anderer Qualität zurück?',
      a: 'Das sollte sie nicht, aber es gibt einen kleinen, unvermeidbaren Umweg: Das Modell läuft mit 48 kHz. Eine Aufnahme mit 44,1 kHz wird also hochgerechnet, verarbeitet und wieder heruntergerechnet. Beide Umrechnungen nutzen den eigenen Resampler des Browsers mit einem ordentlichen Filter, der Verlust liegt also weit unter allem Hörbaren. Bitgenau gleich ist die Datei an den Stellen, an denen nichts entfernt wurde, trotzdem nicht.',
    },
  ],
  ui: {
    suffix: 'bereinigt',
    action: 'Bereinigtes Audio herunterladen',
    title: 'Bereinigung',
    hint: 'Ein KI-Entrauscher, der auf deinem Gerät läuft. Vorher muss nichts heruntergeladen werden.',
    strength: 'Stärke',
    strengthAria: 'Stärke der Bereinigung in Prozent',
    strengthHint:
      'Volle Stärke entfernt das meiste Rauschen. Weniger Stärke mischt das Original wieder dazu, und das klingt natürlicher, wenn der Raum zur Aufnahme gehört.',
    runLabel: 'Aufnahme bereinigen',
    runBusy: 'Wird bereinigt',
    runHint:
      'Dauert nur Sekunden. Hör dir das Ergebnis vor dem Herunterladen an und ändere die Stärke, wenn die Stimme dünn klingt.',
    runDone:
      'Bereinigt. Das Ergebnis hat unten einen eigenen Player. Vergleiche es mit dem Original darüber und lade dann herunter.',
    cleaning: 'Wird bereinigt',
    resultLabel: 'Bereinigt',
    reportNothing:
      'Fast nichts wurde entfernt. Meist war die Aufnahme schon sauber, oder das Geräusch ist nicht die gleichmäßige Art, die dieses Werkzeug bearbeitet.',
    reportRemoved:
      'Das Ergebnis ist insgesamt etwa {db} dB leiser, das ist das entfernte Rauschen. Klingt die Stimme dünn, senke die Stärke und starte noch einmal.',
  },
  prose: `<h2>Hintergrundgeräusche entfernen mit einem Modell von 150 KB</h2>
<p>Dieses Werkzeug filtert gleichmäßiges Rauschen aus Sprachaufnahmen und lässt die Stimme stehen. Willst du dagegen die Singstimme aus einem Song isolieren, ist <a href="/acapella-extractor">Gesang extrahieren</a> das richtige Werkzeug.</p>
<p>Die meiste Rauschunterdrückung arbeitet mit Subtraktion: Man misst das Rauschen in einer stillen Passage und zieht dieses Profil von der ganzen Aufnahme ab. Das funktioniert, und seine Schwäche ist bekannt: das Artefakt namens Musical Noise, ein Flirren aus kleinen Tönen, wo die Subtraktion ungleichmäßige Reste hinterlassen hat.</p>
<p>RNNoise geht anders vor. Es teilt das Signal in gut zwei Dutzend Frequenzbänder und fragt für jeden Block von 10 Millisekunden ein kleines rekurrentes Modell, wie viel von jedem Band Stimme ist. Die Antwort ist eine Verstärkung pro Band, und diese Werte werden weich angewendet. Weil das Modell von einem Block zum nächsten einen Zustand mitnimmt, weiß es, ob es mitten in einem Wort oder in einer Pause ist. Genau diese Information fehlt einem festen Rauschprofil.</p>
<p>Es ist klein, weil es nur diese zwei Dutzend Werte ausgeben muss, statt eine Wellenform neu aufzubauen, und weil es für einfache Hardware in Echtzeit gebaut wurde. Deshalb kann es direkt in einer Webseite mitkommen, statt hinter einem Download zu warten.</p>
<h2>Wo es am meisten hilft</h2>
<p>Interviews und Sprachnachrichten aus ganz normalen Räumen sind der beste Fall. Das gilt auch für alles, was du transkribieren willst: Spracherkennung wird mit Hintergrundgeräuschen schnell schlechter, und vorheriges Bereinigen verbessert das Transkript messbar. Danach geht es direkt weiter mit <a href="/audio-transcriber">Audio in Text umwandeln</a>.</p>
<p>Es passt auch gut zu <a href="/silence-remover">Stille entfernen</a>. Erst bereinigen und dann die Stille entfernen ergibt ein besseres Ergebnis als umgekehrt. Die Stille-Erkennung sucht Passagen unter einer Pegelschwelle, und die findet sie viel leichter, wenn das Grundrauschen schon gesunken ist.</p>
<h2>Wann du es lieber lässt</h2>
<p>Bei allem, wo der Hintergrund der Inhalt ist. Bewusst aufgenommene Atmosphäre, ein Raum, dessen Klang du haben wolltest, eine Feldaufnahme: Das Werkzeug entfernt genau das, wofür du dorthin gegangen bist.</p>
<p>Bei Musik: Es wurde mit Sprache trainiert und behandelt lang gehaltene Töne mit Misstrauen. Und bei allem, was du vielleicht als Beweis brauchst: Eine solche Aufnahme sollte so bleiben, wie sie aufgenommen wurde, und nicht so, wie sie am besten klingt.</p>`,
} satisfies ToolLocale<Ui>;
