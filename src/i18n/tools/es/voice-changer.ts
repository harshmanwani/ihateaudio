import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-changer.strings';

export default {
  slug: 'cambiador-de-voz',
  name: 'Cambiador de voz',
  title: 'Cambiador de voz online gratis para grabaciones',
  description:
    'Cambiador de voz online para grabaciones: más grave, ardilla, robot, teléfono o radio. Gratis, sin registro y sin subir el audio a ningún servidor.',
  tagline: 'Cambia la voz de una grabación con efectos de tono, robot, teléfono o radio.',
  short: 'Cambia la voz de una grabación: más grave, ardilla, gigante, robot, teléfono o radio.',
  keywords: [
    'cambiador de voz',
    'cambiar voz audio',
    'modificador de voz online',
    'modulador de voz online',
    'cambiador de voz online gratis',
    'voz de robot',
    'voz de ardilla',
  ],
  steps: [
    'Suelta una grabación en la página: una nota de voz, una toma grabada con el teléfono o cualquier archivo que tu navegador pueda decodificar. Se queda en tu dispositivo.',
    'Elige un efecto. La línea de debajo explica qué hace con el sonido y si cambia la duración de la grabación.',
    'Añade un cambio de tono manual si el efecto solo no basta. Se aplica después del efecto, así que puedes hacer Teléfono más grave o subir un poco Radio.',
    'Pulsa Escuchar la voz para procesar la cadena. El resultado aparece en su propio reproductor debajo de los controles; cambiar el tono es un cálculo pesado, así que se hace cuando lo pides y no en cada cambio.',
    'Descarga el resultado. El nombre del archivo indica el efecto usado, así que una versión robot se guarda como grabacion-robot.mp3.',
  ],
  faq: [
    {
      q: '¿Esto hace que nadie me reconozca?',
      a: 'No de forma fiable. Un cambio de tono cambia el registro de una voz, pero deja lo que de verdad permite identificarte: el ritmo, el acento, la forma de frasear, la respiración, las palabras que eliges y la sala en la que grabaste. Además, un cambio simple se puede deshacer con el cambio contrario. Usa estos efectos para crear contenido, no para mantenerte en el anonimato cuando importa.',
    },
    {
      q: '¿Por qué Ardilla y Gigante cambian la duración de la grabación?',
      a: 'Porque esos dos cambian la velocidad de reproducción, como lo haría un magnetófono. Ardilla reproduce el archivo a 1,5x, así que termina un tercio antes y todas las frecuencias suben unos siete semitonos. Gigante lo reproduce a 0,7x, así que dura más y baja unos seis. Más grave y Más aguda usan estiramiento de tiempo y dejan la duración exactamente igual.',
    },
    {
      q: 'Entonces, ¿qué diferencia hay entre Más grave y Gigante?',
      a: 'Más grave solo mueve el tono: las palabras salen a la misma velocidad, cuatro semitonos más abajo, así que sigue sonando como alguien que habla normal en un registro más grave. Gigante lo ralentiza todo, así que el habla se arrastra además de bajar. Es la diferencia entre una voz grave y una voz enorme y lenta. Elige Más grave para un resultado natural y Gigante cuando quieras un personaje.',
    },
    {
      q: '¿Cómo consigue el efecto Teléfono ese sonido?',
      a: 'Limita la grabación a una banda de unos 300 Hz a 3,4 kHz, que es el ancho de banda real de una línea telefónica tradicional, y añade un pequeño realce hacia 1,8 kHz, donde está la inteligibilidad del habla. Todo lo que queda por debajo y por encima desaparece. Esa falta de graves es la razón de que una voz por teléfono suene delgada, y de que el efecto se reconozca en una fracción de segundo.',
    },
    {
      q: '¿Por qué el efecto Robot suena metálico y no simplemente con retardo?',
      a: 'Pasa la señal por un retardo de unos dieciocho milisegundos con mucha realimentación. Con esa separación, las repeticiones están demasiado juntas para oírse como ecos; en lugar de eso interfieren con el original y crean un filtro de peine con picos cada cincuenta y pico hercios. Tu oído interpreta ese patrón fijo de resonancias como un resonador mecánico y no como una garganta.',
    },
    {
      q: '¿Puedo usarlo en una llamada en directo o en un juego?',
      a: 'No. Esta página procesa un archivo que ya tienes y te devuelve un archivo nuevo. Cambiar tu voz en tiempo real dentro de una llamada necesita un dispositivo de audio virtual instalado en tu equipo, y una página web no puede ofrecerlo. Graba primero, procesa aquí y después envía el resultado.',
    },
    {
      q: '¿Importa la calidad de la grabación original?',
      a: 'Mucho, sobre todo con Radio. Ese efecto comprime con fuerza, y la compresión sube el material bajo, es decir, el ruido de la sala, el aire acondicionado y el siseo suben con la voz. Graba cerca del micrófono en el sitio más silencioso que tengas. Una grabación limpia aguanta un procesado fuerte; una con ruido empeora en cada paso.',
    },
  ],
  ui: {
    suffix: 'voz',
    dropHint: 'una nota de voz o una grabación del teléfono funciona bien',
    voice: 'Voz',
    voiceHint: 'Primero se aplica el efecto y después el cambio de tono manual.',
    preset: 'Efecto',
    presetDeeper: 'Más grave',
    presetHigher: 'Más aguda',
    presetChipmunk: 'Ardilla',
    presetGiant: 'Gigante',
    presetRobot: 'Robot',
    presetTelephone: 'Teléfono',
    presetRadio: 'Radio',
    presetNone: 'Ninguno, solo tono manual',
    noteDeeper: 'Cuatro semitonos más abajo, misma duración.',
    noteHigher: 'Cuatro semitonos más arriba, misma duración.',
    noteChipmunk: 'Se reproduce a 1,5x: más aguda y un tercio más corta.',
    noteGiant: 'Se reproduce a 0,7x: más grave y bastante más larga.',
    noteRobot: 'Un retardo muy corto realimentado sobre sí mismo, más un filtro de graves. Metálico.',
    noteTelephone: 'Limitada a la banda de 300 Hz a 3,4 kHz, como una línea telefónica antigua.',
    noteRadio: 'Banda estrecha, realce hacia 2 kHz y compresión, como una cadena de emisión de radio.',
    noteNone: 'Sin efecto. Solo se aplica el cambio de tono manual de abajo.',
    manualPitch: 'Tono manual',
    manualPitchNum: 'Cambio de tono manual en semitonos',
    semitonesOne: '{n} semitono',
    semitonesOther: '{n} semitonos',
    runLabel: 'Escuchar la voz',
    runBusy: 'Procesando la cadena',
    runHint:
      'La cadena es pesada de procesar, así que se hace cuando lo pides y no en cada cambio. La descarga funciona en los dos casos.',
    runDone: 'Listo. La voz cambiada tiene su propio reproductor debajo; el original sigue arriba.',
    previewLabel: 'Cambiada',
    bandBuzz: 'el zumbido: aquí está el tono',
    bandWords: 'las resonancias: aquí están las palabras',
    mapStays: 'una voz de {hz} Hz se queda igual',
    mapBecomes: 'una voz de {hz} Hz pasa a {to} Hz',
    captionMovesUp: 'el zumbido sube {n} semitonos',
    captionMovesDown: 'el zumbido baja {n} semitonos',
    captionDiscarded: 'se descarta todo lo que queda fuera de {low} Hz a {high}',
    captionLength: 'y el archivo cambia de duración con él',
    captionNothing: 'Todavía no cambia nada. Elige un efecto o mueve el tono.',
    captionBuzzGone:
      'Esa banda empieza por encima de la fundamental de casi todas las voces adultas, así que el zumbido desaparece; las palabras se siguen entendiendo porque las resonancias que las llevan se conservan.',
  },
  prose: `<h2>Un cambiador de voz para grabaciones, no para llamadas</h2>
<p>Este cambiador de voz trabaja sobre un audio que ya tienes grabado: una nota de voz, una locución o una toma del teléfono. No cambia tu voz en directo en una llamada ni en un juego. Si solo necesitas subir o bajar el tono de una canción sin efectos, usa la herramienta para <a href="/pitch-shifter">cambiar el tono de un audio</a>.</p>
<h2>De qué está hecha una voz</h2>
<p>El habla tiene dos partes independientes, y cada efecto de esta página trabaja sobre una de ellas. La primera es la fuente: las cuerdas vocales se abren y se cierran a cierto ritmo y producen un zumbido. Ese ritmo es el tono, normalmente entre 85 y 180 Hz en hombres adultos y entre 165 y 255 Hz en mujeres adultas. La segunda es el filtro: la garganta, la boca, la lengua y la nariz forman cavidades que resuenan, refuerzan ciertas bandas y atenúan otras. Esas bandas reforzadas son los <strong>formantes</strong>, y son lo que convierte un zumbido en una vocal reconocible.</p>
<p>La posición de los formantes depende sobre todo del tamaño y la forma de las cavidades, no de la nota. Por eso reconoces a la misma persona tanto si habla agudo como grave, y por eso mover solo el tono nunca crea del todo a otra persona: crea a la misma persona transportada. Es un efecto perfectamente válido, pero no es un disfraz.</p>
<h2>Dos familias de efectos</h2>
<p>Más grave, Más aguda, Ardilla y Gigante mueven el tono. Más grave y Más aguda usan estiramiento de tiempo, así que el ritmo del habla no cambia y solo cambia el registro. Ardilla y Gigante cambian la velocidad de reproducción, así que tono y velocidad se mueven juntos y la grabación se acorta o se alarga. Esa unión es lo que hace que Ardilla suene a dibujo animado y no solo aguda: el habla va acelerada además de más alta, igual que en una cinta que gira rápido.</p>
<p>Teléfono, Radio y Robot dejan el tono quieto y cambian el filtro. Teléfono elimina todo lo que queda fuera de unos 300 Hz a 3,4 kHz, el ancho de banda real de una línea telefónica, lo que quita la resonancia de pecho de la voz y deja ese sonido delgado y cercano que todo el mundo reconoce. Radio estrecha la banda de forma menos agresiva, realza la zona de presencia y comprime con fuerza, algo parecido a lo que hace una cadena de emisión para mantener la voz a un nivel constante. Robot añade un retardo muy corto con mucha realimentación, que produce un peine fijo de resonancias que tu oído atribuye a una máquina y no a una boca.</p>
<h2>Cómo combinarlos sin embarrar el sonido</h2>
<p>El tono manual se aplica después del efecto, así que puedes mezclar familias: Teléfono con cuatro semitonos menos da una voz en una mala línea de alguien bastante más grande, y Radio con dos semitonos más adelanta un poco a un narrador. Mantén pequeño el cambio manual si ya usaste un efecto basado en el tono, porque dos pasadas de estiramiento suman sus artefactos.</p>
<p>A partir de unos siete semitonos hacia arriba o hacia abajo, el resultado deja de ser una persona y se convierte en un efecto. A menudo es lo que buscas, pero decídelo a propósito, no por acumular capas. Y haz antes la limpieza básica: <a href="/silence-remover">quita los silencios</a> del principio, ajusta el nivel con la herramienta para <a href="/audio-normalizer">normalizar audio</a> y <a href="/noise-remover">quita el ruido de fondo</a> evidente antes de procesar. Cada efecto de esta página trata el ruido de una grabación con el mismo cuidado que la voz.</p>`,
} satisfies ToolLocale<Ui>;
