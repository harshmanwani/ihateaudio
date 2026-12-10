import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/reverb-adder.strings';

export default {
  slug: 'reverb-audio',
  name: 'Añadir reverb a un audio',
  title: 'Añadir reverb a audio online gratis',
  description:
    'Añade reverb a un audio en tu navegador: de una sala pequeña a un cañón, con decaimiento, mezcla y predelay. Gratis y sin subir el archivo.',
  tagline: 'Coloca cualquier audio en una sala, de un estudio a una catedral.',
  short: 'Añade reverb a cualquier audio, de una sala pequeña a una catedral o un cañón.',
  keywords: [
    'añadir reverb a audio',
    'anadir reverb a audio',
    'agregar reverb a un audio',
    'reverb online',
    'añadir reverb a audio online',
    'efecto reverb audio',
    'reverberación online',
  ],
  steps: [
    'Suelta un archivo de audio en la página. Tu navegador lo decodifica y se queda en tu equipo: no se envía nada a ningún sitio.',
    'Elige un espacio. Sala pequeña y Estudio mantienen el sonido cercano y presente; Sala de conciertos, Catedral y Cañón lo alejan y alargan la cola.',
    'Reproduce el resultado debajo de los controles para oír la reverb en todo el archivo, y ajusta Decaimiento, Mezcla y Predelay hasta que el sonido original siga destacando sobre la reverb.',
    'Elige un formato y pulsa Descargar. El archivo exportado dura un poco más que el original, porque la cola se escribe entera en lugar de cortarse.',
  ],
  faq: [
    {
      q: '¿Qué cambia exactamente el predelay?',
      a: 'Es el hueco entre el momento en que te llega el sonido directo y el momento en que llega la primera reflexión detrás de él. Tu oído funde en un solo evento todo lo que llega en los primeros 30 milisegundos más o menos, así que un predelay en ese margen deja que una palabra termine antes de que la sala responda. Si lo pones a cero, las reflexiones empiezan encima de las consonantes, y eso es lo que convierte una voz en una papilla en un espacio grande.',
    },
    {
      q: '¿Por qué el archivo descargado dura más que el que solté?',
      a: 'Porque la cola tiene que ir en algún sitio. Una sala de conciertos de 2,5 segundos añade unos 2,5 segundos después de la última muestra del original, y Cañón añade ocho. Cortar el archivo en la duración original terminaría la reverb de golpe, y eso suena mucho peor que unos segundos más de silencio.',
    },
    {
      q: '¿Es una reverb de convolución de verdad?',
      a: 'Sí, en el sentido de que hace la convolución de tu audio con una respuesta al impulso en lugar de simular profundidad con una red de retardos. La respuesta al impulso se genera aquí (ruido que decae y se oscurece hacia la cola) y no se graba en un edificio real. A cambio del carácter de una sala famosa concreta, ganas un control de decaimiento que puedes mover sin saltos de 0,2 a 8 segundos.',
    },
    {
      q: '¿Cuánta mezcla es demasiada?',
      a: 'Para la voz hablada, entre un 15 y un 25 % suele bastar; para un instrumento solo puedes llegar a un 40 %. Una comprobación fiable es escuchar una vez y preguntarte qué notaste primero. Si notaste la reverb antes que la interpretación, está demasiado alta. Bajarla un tercio casi siempre suena mejor al día siguiente.',
    },
    {
      q: '¿Puedo usarlo para quitar la reverb de una grabación hecha en una sala?',
      a: 'No. Esta herramienta solo añade reverb. Quitarla es un problema inverso muy difícil (las reflexiones están mezcladas en las mismas muestras que el sonido directo), y las herramientas que lo intentan son modelos de aprendizaje automático que necesitan mucho más cálculo que una pestaña del navegador. Volver a grabar más cerca del micrófono es mejor que cualquier procesado.',
    },
    {
      q: 'Mi archivo es mono. ¿La reverb será estéreo?',
      a: 'La respuesta al impulso tiene dos canales descorrelacionados, así que la cola se reparte por el campo estéreo incluso desde una fuente mono. Pero la exportación conserva el número de canales de tu archivo: si entra mono, sale mono, y esa amplitud se pierde. Convierte el archivo a estéreo primero si quieres esa anchura.',
    },
    {
      q: '¿Añado la reverb antes o después de la compresión?',
      a: 'Después, casi siempre. Un compresor colocado después de la reverb trata la cola como señal y sube la sala en los huecos entre frases, que es el sonido típico de una locución mal procesada. Nivela y comprime primero la grabación sin efecto, y después colócala en un espacio.',
    },
  ],
  ui: {
    suffix: 'reverb',
    space: 'Espacio',
    spaceHint: 'La cola es la forma que dibujan estos tres controles.',
    tailReaches: 'La cola llega a',
    room: 'Sala',
    roomSmall: 'Sala pequeña, 0,6 s, cercana y seca',
    roomStudio: 'Estudio, 1,2 s, un poco de aire',
    roomHall: 'Sala de conciertos, 2,5 s, escenario',
    roomCathedral: 'Catedral, 5 s, piedra y espacio',
    roomCanyon: 'Cañón, 8 s, enorme',
    roomCustom: 'Personalizada',
    decay: 'Decaimiento',
    decayNum: 'Decaimiento en segundos',
    mix: 'Mezcla',
    mixNum: 'Porcentaje de mezcla con efecto',
    preDelay: 'Predelay',
    preDelayNum: 'Predelay en milisegundos',
    tailNote: 'La exportación durará unos {n} segundos más que el original para no cortar la cola.',
    mapDry: 'seco',
    verdictWet:
      'Por encima de un 60 % de mezcla, el sonido original deja de mandar y el resultado suena a efecto más que a espacio.',
    verdictPreDelay:
      'Un predelay largo separa el sonido original de la cola, y así una voz se sigue entendiendo en un espacio grande.',
    verdictLong:
      'Un decaimiento tan largo es terreno de catedral. Sirve para un pad, pero cuesta mucho con cualquier cosa que tenga palabras.',
    verdictDefault:
      'El hueco antes de la cola es el predelay; la forma sombreada es lo que deja un solo golpe.',
  },
  prose: `<h2>Qué hace una reverb de convolución</h2>
<p>Una sala no añade un efecto a un sonido: añade miles de copias de él. Cada superficie te devuelve el sonido unos milisegundos más tarde, esas reflexiones chocan con otras superficies y, en una fracción de segundo, oyes una masa densa de copias retrasadas y filtradas que llegan desde todas las direcciones a la vez. Una <strong>respuesta al impulso</strong> recoge todo eso en un archivo: lanzas un único golpe corto en un espacio, grabas lo que vuelve y tienes el comportamiento completo de la sala por escrito.</p>
<p>Esta página sirve para añadir reverb a un audio, o agregar reverb como se dice en buena parte de Latinoamérica, con control total de la sala. Si buscas la versión lenta y grave de una canción con mucha reverb, usa la herramienta de <a href="/slowed-reverb">slowed + reverb</a>, que mueve las dos cosas con un solo control.</p>
<p>La convolución es la operación que aplica ese comportamiento a un audio nuevo, muestra a muestra. Aquí la respuesta al impulso se genera en lugar de grabarse en un edificio real: ruido sobre una curva de decaimiento que se oscurece poco a poco hacia la cola, para que las reflexiones tardías pierdan los agudos como lo hacen en un espacio real, donde el aire y los tejidos absorben las frecuencias altas. No te dará la firma exacta de una sala famosa concreta, pero hace algo que una muestra fija no puede: el decaimiento es un control continuo, así que puedes quedarte entre una escalera y una catedral.</p>
<h2>Decaimiento, mezcla y predelay</h2>
<p><strong>Decaimiento</strong> es el tiempo que tarda la cola en apagarse, muy cerca del valor RT60 que dan los acústicos para un edificio. Un estudio tratado queda muy por debajo de un segundo. Una sala de conciertos ronda los dos. Una catedral de piedra llega a cinco o más, y por eso la música coral escrita para esos edificios avanza tan despacio: cualquier cosa más rápida se convierte en un acorde que nunca se resuelve.</p>
<p><strong>Mezcla</strong> es el equilibrio entre la señal sin tocar y la señal con reverb. Es el control que casi todo el mundo sube de más. Por encima de un 40 % el sonido directo deja de ser lo más fuerte del archivo, y el resultado suena a «grabado en la habitación de al lado» en vez de «grabado en una sala bonita».</p>
<p><strong>Predelay</strong> es el control que decide si un espacio grande suena impresionante o incomprensible. Es el hueco entre la llegada del sonido directo a tus oídos y la primera reflexión que lo sigue. Por el efecto de precedencia, tu oído une todo lo que llega en los primeros 30 milisegundos más o menos en un solo evento, y lo sitúa en el lugar del que llegó primero. Si das a la reverb entre 20 y 40 milisegundos de ventaja, una palabra hablada termina antes de que el edificio responda. La cola se abre detrás de la voz y no encima, y las consonantes se conservan. Con el predelay a cero, las reflexiones empiezan en el mismo instante que la palabra y emborronan justo los ataques que llevan el significado. Por eso un cantante en una sala enorme se puede entender perfectamente: oyes primero al cantante y a la sala un instante después.</p>
<h2>Cuándo la reverb no es la solución</h2>
<p>La reverb añade espacio; no puede quitarlo. Si una grabación ya suena encajonada o lejana porque se hizo en una habitación vacía, añadir más solo empeora el problema. Eso se arregla con el <a href="/equalizer">ecualizador</a> o colocando mejor el micrófono, y ningún procesado supera acercarse a la fuente.</p>
<p>El orden también importa. Una compresión después de la reverb trata la cola como señal y la sube en cada hueco entre frases, el sonido típico de una locución procesada de más. Nivela y comprime primero el archivo sin efecto con el <a href="/dynamic-compressor">compresor de dinámica</a>, después colócalo en un espacio y exporta una sola vez. Si lo que buscas son repeticiones claras y separadas en lugar de una sala, la herramienta para <a href="/echo-adder">añadir eco a un audio</a> es la adecuada.</p>`,
} satisfies ToolLocale<Ui>;
