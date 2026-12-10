import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-reverser.strings';

export default {
  slug: 'invertir-audio',
  name: 'Invertir audio',
  title: 'Invertir audio online: poner un audio al revés',
  description:
    'Invierte un audio entero o solo una parte y escúchalo al revés al instante. Gratis, sin registro y sin pérdida de calidad: el archivo no sale de tu navegador.',
  tagline: 'Pon cualquier audio al revés, entero o solo un fragmento.',
  short: 'Pon un audio al revés, entero o solo una parte, sin perder calidad.',
  keywords: [
    'invertir audio',
    'audio al revés',
    'poner audio al revés',
    'reproducir audio al revés',
    'audio al reves online',
    'invertir mp3',
    'revertir audio',
  ],
  steps: [
    'Suelta el archivo en la página. Se decodifica y se invierte dentro de la pestaña. No se sube nada y no se descarga ningún codificador.',
    'Para invertir el archivo entero, no toques la selección: por defecto cubre todo el archivo.',
    'Para invertir solo una parte, arrastra sobre la forma de onda para seleccionarla. Los tiradores también responden a las flechas del teclado, una vigésima de segundo cada vez.',
    'La versión invertida aparece en su propio reproductor debajo de los controles. Escúchala ahí, elige un formato y descarga.',
  ],
  faq: [
    {
      q: '¿Invertir un audio le quita calidad?',
      a: 'Nada. Invertir escribe los mismos valores de muestra en el orden contrario. No hay filtrado, ni remuestreo, ni interpolación. El pico, el nivel RMS y el contenido de frecuencias del resultado son idénticos a los del original. La única pregunta de calidad es el formato en el que exportas, y eso vale para cualquier edición.',
    },
    {
      q: 'Si lo invierto dos veces, ¿recupero el original?',
      a: 'Exactamente, siempre que te quedes en formatos sin pérdida. Invierte a WAV o FLAC, invierte ese archivo otra vez y las muestras coinciden con el original bit a bit. Si pasas las dos veces por MP3, el audio suena igual pero arrastra dos generaciones de codificación, así que el archivo no será idéntico aunque la inversión en sí haya sido perfecta.',
    },
    {
      q: '¿Por qué el audio al revés tiene ese sonido que crece y se corta de golpe?',
      a: 'Porque casi todos los sonidos reales son asimétricos en el tiempo. Una nota de piano o un golpe de batería empiezan con un ataque seco y se apagan despacio; al revés, eso se convierte en una subida lenta que termina en seco. La reverberación lo acentúa: la cola que seguía al sonido ahora llega antes, así que oyes la sala antes que lo que la hizo sonar. Ese es todo el truco de los platos invertidos que suben antes de un estribillo.',
    },
    {
      q: '¿Invertir una canción revela mensajes ocultos?',
      a: 'Revela exactamente lo que hay en la grabación, reproducido al revés. Si un productor grabó algo al revés a propósito, lo oirás con claridad. Lo que la gente suele encontrar, en cambio, es que el habla normal invertida produce sílabas que el cerebro convierte en las palabras que ya esperaba oír. Es el mismo efecto que hace ver caras en las nubes.',
    },
    {
      q: '¿Se intercambian el canal izquierdo y el derecho?',
      a: 'No. Cada canal se invierte por separado a lo largo del tiempo, así que lo que estaba a la izquierda sigue a la izquierda. Si lo que quieres es intercambiar los canales, eso es otra operación y está en las herramientas de estéreo.',
    },
    {
      q: '¿Puedo invertir el audio de un video?',
      a: 'Extrae primero la pista de sonido con la herramienta para convertir video a audio y después invierte el audio que te da. Esta herramienta solo crea archivos de audio: no puede volver a meter el audio invertido en un video y no invierte la imagen.',
    },
  ],
  ui: {
    suffix: 'invertido',
    action: 'Descargar audio invertido',
    dropHint: 'la inversión es instantánea en cuanto se carga',
    range: 'Rango',
    rangeHint: 'Arrastra sobre la forma de onda para invertir solo una parte del archivo.',
    scopeInitial: 'Se invierte el archivo entero.',
    scopeWhole: 'Se invierte el archivo entero, {duration}.',
    scopePart: 'Se invierte de {start} a {end}. El resto suena hacia delante.',
  },
  prose: `<h2>Qué hace de verdad invertir un audio</h2>
<p>Un archivo de audio es una lista de números: uno por canal, decenas de miles por segundo, y cada uno indica dónde debe estar el cono del altavoz en ese instante. Invertir lee esa lista del final al principio y la vuelve a escribir. La muestra que era la última pasa a ser la primera, y nada más cambia. Ningún valor se altera, se promedia, se filtra ni se interpola. Por eso la operación es exactamente sin pérdida y por eso termina casi al instante incluso con un archivo largo. Ojo: si buscabas «invertir audio izquierda derecha», eso es intercambiar canales, no poner el audio al revés.</p>
<p>Como los valores de las muestras no cambian, cualquier medida que tomes del archivo da lo mismo: el mismo pico, el mismo RMS, la misma sonoridad, el mismo espectro. Un analizador de frecuencias no puede distinguir uno de otro, porque la transformada de Fourier de una señal y la de su inversa tienen la misma magnitud. Toda la información que hace reconocible un audio al revés está en el orden, no en el contenido.</p>
<h2>Por qué suena tan reconocible</h2>
<p>Los sonidos reales están desequilibrados en el tiempo. Una cuerda pulsada, una guitarra, una caja, una consonante: casi todo empieza de golpe y se apaga poco a poco. Al revés, la envolvente se invierte y se convierte en una subida lenta desde la nada que termina en un corte brusco. El oído usa la forma del ataque como una de sus pistas principales para reconocer un instrumento, así que invertirla vuelve extraño incluso un sonido familiar, aunque su tono y su timbre queden intactos.</p>
<p>La reverberación multiplica el efecto. En una grabación normal, la respuesta de la sala va detrás de lo que la provoca. Al revés, esa cola llega primero: oyes crecer el sonido de la sala y solo después la fuente que lo produjo, un orden que no existe en el mundo físico. Los productores lo usan a propósito desde hace sesenta años. Invierte un golpe de plato y tienes la subida clásica que lleva a un estribillo; invierte un acorde de piano y tienes el sonido de algo que llega.</p>
<h2>Invertir solo una parte</h2>
<p>Cuando la selección cubre solo una parte del archivo, el audio de fuera se copia sin cambios y solo se da la vuelta al tramo seleccionado. Eso crea dos uniones, y las uniones son el origen de los clics: en cada borde, una señal que era continua salta de un valor a otro en una sola muestra. Para quitar ese salto, en cada unión se aplica una mezcla de igual potencia de cinco milisegundos. Es demasiado corta para oírse como fundido cruzado y basta para evitar el clic, y deja el resultado una centésima de segundo más corto que el original.</p>
<p>Un consejo práctico: un tramo invertido dentro de un audio normal se oye como un efecto evidente, no como una edición que puedas esconder. Si quieres que suene intencionado, pon los bordes donde la música ya cambia, como el principio de un compás, un golpe o el hueco entre dos palabras, y no en mitad de una nota sostenida. Para preparar el fragmento antes, usa la herramienta para <a href="/audio-trimmer">cortar audio</a>, y si el archivo es un video, saca antes el sonido con la de <a href="/video-to-audio">convertir video a audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
