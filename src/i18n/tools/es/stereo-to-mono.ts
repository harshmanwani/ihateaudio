import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-to-mono.strings';

export default {
  slug: 'estereo-a-mono',
  name: 'Convertir estéreo a mono',
  title: 'Convertir estéreo a mono online gratis, y mono a estéreo',
  description:
    'Convierte un audio estéreo a mono, un mono a estéreo o separa los canales izquierdo y derecho en dos archivos. Gratis, sin registro y sin subir nada.',
  tagline: 'Junta los dos canales en uno, duplica un mono o separa izquierda y derecha, en tu navegador.',
  short: 'Pasa un audio de estéreo a mono, de mono a estéreo o separa sus dos canales.',
  keywords: [
    'convertir estéreo a mono',
    'estéreo a mono online',
    'audio estéreo a mono',
    'mono a estéreo',
    'convertir estereo a mono',
    'estereo a mono online',
    'separar canales de audio',
  ],
  steps: [
    'Arrastra el archivo a la página. La herramienta lee cuántos canales tiene de verdad y desactiva las conversiones que no tienen sentido para él.',
    'Elige una dirección: «Estéreo a mono» junta los dos canales en uno, «Mono a estéreo» duplica un canal en una pareja, y «Separar los canales» divide un archivo estéreo en dos archivos de un solo canal.',
    'Escúchalo antes de decidir. Al pasar a mono a veces aparece una cancelación de fase que en estéreo no se oía nada, y el reproductor suena con la versión convertida.',
    'Elige un formato y pulsa Descargar. Al separar los canales obtienes dos archivos, cada uno con su propio botón de descarga debajo.',
  ],
  faq: [
    {
      q: '¿Pasar a mono reduce el archivo a la mitad?',
      a: 'En formatos sin comprimir como WAV, sí, casi exactamente: la mitad de canales, la mitad de muestras. En MP3, AAC y Opus el ahorro es menor, normalmente entre el 30 y el 45 por ciento, porque esos codificadores ya aprovechan lo que se parecen los dos canales. La gran ventaja es la calidad: un archivo mono con un bitrate dado gasta todo ese bitrate en un solo canal.',
    },
    {
      q: '¿Puedo perder algo al pasar a mono?',
      a: 'Sí. El mono es la suma de los canales, así que cualquier sonido que esté en los dos con polaridad opuesta se anula. Los pads de sintetizador abiertos, algunas colas de reverb y todo lo que haya pasado por un ensanchador estéreo pueden bajar de nivel o desaparecer del todo. Escucha la versión mono antes de descargarla. Es la única prueba fiable.',
    },
    {
      q: '¿Para qué querría un audio en mono?',
      a: 'Una sola voz grabada con un micrófono no tiene información estéreo que valga la pena conservar, y la mayoría de las plataformas de pódcast prefieren el mono por eso. También es la opción más segura para todo lo que se vaya a reproducir por un solo altavoz, como los teléfonos, la mayoría de los altavoces Bluetooth o la megafonía, porque esos aparatos ya lo pasan a mono por su cuenta, y si lo haces tú oyes antes el resultado.',
    },
    {
      q: '¿Pasar de mono a estéreo da sonido estéreo de verdad?',
      a: 'No. Escribe el mismo audio en dos canales, así que el archivo es estéreo en su estructura y mono en su contenido. Eso satisface a los programas y aparatos que no aceptan un solo canal, pero el sonido no cambia en nada. Si quieres una imagen estéreo real a partir de una fuente mono, el ensanchador estéreo tampoco ayuda: no hay información lateral que ensanchar.',
    },
    {
      q: '¿Cuándo sirve separar los canales?',
      a: 'Cuando los dos canales nunca fueron una imagen estéreo: una entrevista a dos personas grabada con un micrófono por canal, una grabadora de campo con un micrófono de solapa en la entrada izquierda y un micrófono de cañón en la derecha, o una pista de acompañamiento con una voz guía grabada en un lado. Separar te da cada fuente como un archivo propio para editarla por separado.',
    },
    {
      q: '¿Puede separar la voz de la música?',
      a: 'No. Izquierda y derecha son la única división que contiene un archivo estéreo; dentro no hay un canal de voz. El viejo truco de restar un canal del otro elimina todo lo que está en el centro, lo que suele llevarse el bajo y el bombo junto con la voz y deja un resultado inservible. Para eso hace falta un tipo de herramienta totalmente distinto.',
    },
    {
      q: '¿Qué pasa con un archivo de más de dos canales?',
      a: 'Al pasar a mono se promedian todos los canales. Al separar obtienes los dos primeros, que en el orden estándar de canales son el delantero izquierdo y el delantero derecho. Los archivos envolventes son raros en los formatos que exportan estas herramientas, así que si tienes uno, conviértelo antes a estéreo en un editor completo para controlar mejor la mezcla.',
    },
  ],
  ui: {
    suffix: 'mono',
    suffixStereo: 'estereo',
    suffixLeft: 'izquierdo',
    suffixRight: 'derecho',
    title: 'Canales',
    titleHint: 'La vista previa reproduce la versión convertida.',
    conversion: 'Conversión',
    modeMono: 'Estéreo a mono',
    modeStereo: 'Mono a estéreo',
    modeSplit: 'Separar los canales',
    thisFile: 'Este archivo',
    reading: 'Leyendo la disposición de los canales…',
    plotCorrelation: 'Correlación de fase a lo largo del archivo',
    plotBands: 'Parte de cada banda que se pierde al pasar a mono',
    readoutMono:
      'Este archivo es mono, de un canal. Se puede duplicar en una pareja estéreo, pero eso añade estructura, no información estéreo.',
    readoutStereo:
      'Este archivo es estéreo, de dos canales. Se puede pasar a mono o separar para que izquierda y derecha sean archivos distintos.',
    readoutMany:
      'Este archivo tiene {n} canales. Al pasar a mono se promedian todos; al separar obtienes los dos primeros, que son el delantero izquierdo y el delantero derecho.',
    verdictSame:
      'Los dos canales son prácticamente idénticos, así que pasar a mono no cambia nada audible y reduce el archivo a la mitad.',
    verdictNarrow:
      'Alrededor del {percent}% de este archivo es diferencia entre los canales. Al pasar a mono se pierde la amplitud y poco más.',
    verdictCancel:
      'El {percent}% de este archivo está en la diferencia entre los canales, y la correlación se vuelve negativa en algunos puntos; esos pasajes se anularán en parte en lugar de solo estrecharse. La banda de {band} es la más afectada.',
    verdictWide:
      'El {percent}% de este archivo está en la diferencia entre los canales, sobre todo alrededor de {band}. Esa parte desaparece al pasar a mono. Separar los canales conserva los dos, o quédate con un solo canal en lugar de promediarlos.',
    verdictOtherMode:
      '{verdict} En este modo no se pierde nada; la lectura describe lo que costaría pasar a mono.',
  },
  prose: `<h2>Qué hace de verdad pasar a mono</h2>
<p>Convertir estéreo a mono es una suma. Cada muestra del canal izquierdo se suma a la muestra correspondiente del derecho, y el resultado se divide entre dos para que el nivel general quede donde estaba. Parece inofensivo, y casi siempre lo es, pero la suma tiene un punto débil. Donde los dos canales tienen el mismo sonido con polaridad opuesta, al sumarlos sale silencio.</p>
<p>En la práctica, eso se nota en partes que desaparecen sin avisar. Los pads de sintetizador abiertos, todo lo que haya pasado por un <a href="/stereo-widener">stereo widener</a>, algunas colas de reverb y cualquier efecto que funcione haciendo izquierda y derecha opuestas a propósito dependen de que esa diferencia sobreviva. Si la juntas, la parte se va con ella. La cancelación parcial es más habitual que la total: un solo micrófono grabado en dos canales con un pequeño desfase de tiempo entre ellos se anula en unas frecuencias y se refuerza en otras, y suena hueco y filtrado, no solo más estrecho. Si una versión mono suena pobre, es por eso, y la solución es quedarse con un canal en lugar de promediar los dos, que es lo que te da el modo de separar.</p>
<h2>Cuándo el mono es la respuesta correcta</h2>
<p>Con la voz, casi siempre. Una sola voz grabada con un micrófono no tiene información estéreo que conservar, y guardarla como dos canales idénticos duplica los datos para nada. La mayoría de las plataformas de pódcast prefieren el mono justo por eso, y los codificadores con pérdida premian la elección: con un bitrate fijo, un archivo mono gasta todo el presupuesto en un canal y suena claramente más limpio que la versión estéreo con el mismo ajuste. Si además quieres que pese menos, <a href="/audio-compressor">comprime el audio</a> después.</p>
<p>El mono también es la opción más segura para todo lo que vaya a sonar por un solo altavoz: un teléfono, la mayoría de los altavoces Bluetooth, la megafonía o un video que se reproduce solo en una red social. Esos aparatos lo pasan a mono por su cuenta, sin preguntar. Hacerlo tú antes significa descubrir cualquier cancelación cuando todavía puedes corregirla, y no después de publicar.</p>
<h2>Separar canales no es separar instrumentos</h2>
<p>El modo de separar escribe cada canal como un archivo propio. Es muy útil cuando los dos canales nunca fueron una imagen estéreo: una entrevista a dos personas con un micrófono por canal, una grabadora de campo con un micrófono de solapa en la entrada izquierda y uno de cañón en la derecha, o una pista de acompañamiento con una voz guía grabada en un lado. Cada fuente pasa a ser un archivo que puedes cortar, nivelar y limpiar por separado.</p>
<p>No es separación de instrumentos. Izquierda y derecha son la única división que contiene un archivo estéreo; no hay un canal de batería ni un canal de voz escondido dentro de un archivo de música normal, y ningún filtro puede inventarlo. Para eso existe la herramienta para <a href="/stem-splitter">separar las pistas de una canción</a>. El mismo límite se aplica al revés: duplicar una grabación mono en dos canales idénticos da un archivo estéreo en su estructura y mono en su contenido, que es exactamente lo que piden algunos programas y aparatos, y nada más.</p>`,
} satisfies ToolLocale<Ui>;
