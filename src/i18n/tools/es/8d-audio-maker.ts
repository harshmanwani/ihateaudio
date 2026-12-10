import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/8d-audio-maker.strings';

export default {
  slug: 'audio-8d',
  name: 'Convertir canciones a audio 8D',
  title: 'Audio 8D online gratis: convierte canciones a 8D',
  description:
    'Convierte cualquier canción a audio 8D en tu navegador: el sonido gira alrededor de tu cabeza con auriculares. Gratis, sin registro y sin subir nada.',
  tagline: 'Haz que una canción gire alrededor de tu cabeza. Ponte auriculares.',
  short: 'Convierte una canción a audio 8D para que gire alrededor de tu cabeza con auriculares.',
  keywords: [
    'audio 8d',
    'convertir audio 8d',
    'convertir mp3 a 8d',
    'efecto 8d',
    'musica 8d',
    'audio 8d converter',
    'audio binaural',
  ],
  steps: [
    'Ponte auriculares antes de empezar. El efecto se basa en cómo llega el sonido a cada oído por separado, y unos altavoces envían los dos canales a los dos oídos, lo que anula casi todo el efecto.',
    'Suelta una canción en la página. Se decodifica en tu navegador, así que una pista entera se carga sin subirla y sin límite de tamaño.',
    'Ajusta cuánto dura una vuelta completa. Doce segundos es el valor que usan casi todos los videos 8D; más lento parece una deriva y más rápido empieza a marear.',
    'Ajusta la distancia para acercar el sonido a tus oídos o alejarlo, pulsa reproducir para oír la órbita, y después elige un formato y descarga.',
  ],
  faq: [
    {
      q: '¿Por qué casi no funciona con altavoces?',
      a: 'Porque los dos altavoces llegan a los dos oídos. El efecto depende de que cada oído reciba una señal distinta (una retrasada y filtrada respecto a la otra), y con altavoces esa separación se pierde por la mezcla entre canales antes de llegar a ti. En los altavoces de un portátil, separados por unos centímetros, casi no queda nada. Los auriculares mantienen aislados los dos canales, y eso es todo lo que hace falta.',
    },
    {
      q: '¿Existe de verdad el audio 8D?',
      a: 'No. No hay un formato de ocho canales, ni una disposición de ocho altavoces, ni nada que decodificar. El nombre se inventó en YouTube hacia 2018 y se quedó porque suena como una mejora del 3D. La técnica que hay debajo es el paneo binaural, que se usa en el radioteatro y en la investigación de audio desde los años setenta. El archivo que produce esta herramienta es un archivo estéreo normal.',
    },
    {
      q: '¿Qué es la HRTF y por qué parece que la música sale de mi cabeza?',
      a: 'Una función de transferencia relativa a la cabeza (HRTF) describe cómo tu cabeza, tu torso y los pliegues de la oreja cambian un sonido antes de que llegue al tímpano, y esos cambios son distintos para cada dirección. Web Audio incluye un conjunto medido de estos filtros. Un paneo normal de izquierda a derecha solo cambia el nivel, y tu cerebro lo interpreta como «dentro de la cabeza, hacia un lado»; el filtrado que depende de la dirección aporta las señales de retardo, nivel y espectro que tu cerebro usa para situar una fuente fuera del cráneo.',
    },
    {
      q: '¿Por qué la voz suena más delgada o más lejana que en el original?',
      a: 'Por dos razones. Los filtros HRTF no son planos: tallan las muescas que produce de verdad la forma de tu oreja, y eso quita algo de energía. Además, el panoramizador usa un modelo de distancia inversa, así que todo lo que está más allá de la distancia de referencia se atenúa. Si bajas el control de distancia hacia 1, recuperas casi todo el nivel y el cuerpo.',
    },
    {
      q: '¿Puedo pasar a 8D una grabación mono?',
      a: 'Sí. Un archivo mono se copia en dos canales idénticos antes de aplicar el efecto, porque el panoramizador necesita un destino estéreo donde escribir las dos señales distintas de cada oído. El resultado es un archivo estéreo aunque la entrada fuera mono, así que ocupará más o menos el doble.',
    },
    {
      q: '¿En qué se diferencia del stereo widener?',
      a: 'El stereo widener cambia la escala de la diferencia entre los canales izquierdo y derecho que ya existen: estira una imagen que ya está ahí y no mueve nada. Esta herramienta crea una fuente virtual en movimiento y sintetiza los dos canales desde cero con filtros que dependen de la dirección. El widener es sutil y seguro en mono; esto es llamativo y solo funciona con auriculares.',
    },
    {
      q: '¿Exportar a MP3 estropea el efecto?',
      a: 'La codificación joint stereo a bitrates bajos sí puede, porque ahorra espacio tratando los dos canales como una señal central y una lateral y dedicando menos bits a la lateral. Las señales de dirección están en las diferencias entre canales, así que es justo la parte que se descarta. Exporta a 192 kbps o más, o usa WAV o FLAC si vas a volver a editar.',
    },
  ],
  ui: {
    suffix: '8d',
    headphonesTitle: 'Necesitas auriculares',
    headphonesBody:
      'La órbita se crea enviando a cada oído una señal diferente. Los altavoces envían los dos canales a los dos oídos, lo que anula casi todo el efecto: en el altavoz de un teléfono o de un portátil parecerá que el volumen sube y baja, no que la música se mueve a tu alrededor. Sirven cualquier auricular o cascos, con cable o inalámbricos.',
    orbit: 'Órbita',
    orbitHint: 'Doce segundos por vuelta es el sonido que usan casi todos los videos 8D.',
    orbitDistance: 'Distancia de la órbita',
    orbitAway: 'a {n} de distancia',
    turnsAMinute: 'Vueltas por minuto',
    dragHint: 'Arrastra el punto para fijar a qué distancia gira. También funcionan las flechas del teclado.',
    timePerTurn: 'Tiempo por vuelta',
    timePerTurnNum: 'Segundos por vuelta completa',
    distance: 'Distancia',
    distanceNum: 'Radio de la órbita',
    orbitNoteDefault: 'Unas 5 vueltas por minuto, girando más o menos a un brazo de distancia.',
    orbitNote: 'Unas {n} vueltas por minuto, girando {distance}.',
    distanceClose: 'tan cerca que casi roza tus oídos',
    distanceArm: 'más o menos a un brazo de distancia',
    distanceRoom: 'al otro lado de la habitación',
    distanceFar: 'muy lejos, a lo lejos',
    mapFront: 'delante',
    mapBehind: 'detrás',
  },
  prose: `<h2>«Audio 8D» es un nombre, no un formato</h2>
<p>Aquí no hay nada de ocho dimensiones, ni ningún archivo de ocho canales. El término apareció en YouTube hacia 2018 para videos en los que una canción parecía girar alrededor de la cabeza del oyente, y se extendió porque sonaba a un número mayor que 3D. Lo que descargas aquí es un archivo estéreo normal de dos canales. Se reproduce en cualquier sitio, no hay que decodificar nada y no necesitas ningún equipo especial, solo auriculares, por la forma en que se construye el efecto.</p>
<p>La técnica que hay debajo es el <strong>paneo binaural</strong>, y es antigua de verdad. La grabación binaural con una cabeza artificial existe desde los años treinta, y los laboratorios de investigación miden funciones de transferencia relativas a la cabeza desde los setenta. Lo único que ha cambiado hace poco es que un navegador puede hacer el filtrado en tiempo real, y eso lo ha puesto al alcance de cualquiera con un portátil. Si solo quieres un estéreo más ancho sin movimiento, usa el <a href="/stereo-widener">stereo widener</a>.</p>
<h2>Qué hace de verdad el paneo HRTF</h2>
<p>Tu cerebro calcula de dónde viene un sonido con un puñado de señales físicas. Una fuente a tu derecha llega al oído derecho unos cientos de microsegundos antes que al izquierdo: la diferencia de tiempo interaural. También llega más fuerte a ese lado, porque tu cabeza proyecta una sombra acústica que crece con la frecuencia. Y los pliegues de la oreja filtran el sonido de forma distinta según el ángulo por el que llega, lo que crea muescas y picos en el espectro que resuelven la duda entre delante y detrás que dejan abierta las dos primeras señales.</p>
<p>Una función de transferencia relativa a la cabeza es la combinación medida de las tres para una dirección. Web Audio incluye un conjunto de ellas e interpola entre las medidas más cercanas cuando una fuente virtual se mueve, así que esta herramienta puede colocar el audio en un punto de un círculo y mover ese punto alrededor del oyente sin saltos. Ese es todo el efecto: una posición que se mueve en un círculo lento y un par de filtros aplicado en cada posición.</p>
<p>Importa que no es lo mismo que un paneo normal. Girar un control de panorama solo cambia el nivel relativo, y tu cerebro interpreta una diferencia de nivel pura como un sonido situado en una línea entre tus oídos, dentro de tu cabeza. Si devuelves las señales de tiempo y de espectro, la fuente sale del cráneo. Ese salto de «en mi cabeza» a «en la habitación» es lo que la gente nota cuando lo llama 8D.</p>
<h2>Cómo elegir la velocidad, y lo que cuesta</h2>
<p>Por debajo de unos ocho segundos por vuelta, el movimiento empieza a competir con la música por tu atención, y a algunas personas les produce la misma molestia que un horizonte que se mueve. Por encima de dieciséis se convierte en una deriva lenta que dejas de notar. Doce es la convención porque es más o menos el punto en el que el movimiento es evidente pero nunca agobia.</p>
<p>Hay un coste real que debes conocer. Los filtros HRTF no son planos, y el modelo de distancia atenúa todo lo que está más allá del radio de referencia, así que una versión 8D suena más baja y algo más apagada que el original. Es propio del proceso, no un fallo de esta herramienta. Mantén la distancia baja si la pista ya suena delgada y, si vas a publicar el resultado, compruébalo después con el <a href="/loudness-meter">medidor LUFS</a> en lugar de suponer que sigue al mismo nivel que el original.</p>`,
} satisfies ToolLocale<Ui>;
