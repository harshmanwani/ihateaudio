import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/acapella-extractor.strings';

export default {
  slug: 'extraer-voz-cancion',
  name: 'Extraer la voz de una canción (acapella)',
  title: 'Extraer la voz de una canción: acapella gratis con IA',
  description:
    'Extrae la voz de una canción con IA y descarga la acapella en WAV o MP3. Gratis, sin registro y en tu navegador: no se sube nada a ningún servidor.',
  tagline: 'Saca la acapella de cualquier canción con un modelo de IA que funciona en tu dispositivo.',
  short: 'Extrae solo la voz de una canción con IA y descarga la acapella.',
  keywords: [
    'extraer voz de una canción',
    'extraer voz de una cancion',
    'sacar acapella de una canción',
    'sacar acapella de una cancion',
    'extraer solo voz de una canción',
    'extraer solo voz de una cancion',
    'acapella de una canción',
    'aislar voz',
  ],
  steps: [
    'Suelta la canción en la página. Si ya usaste en tu dispositivo la herramienta para quitar la voz de una canción, no hay nada que descargar: las dos herramientas comparten un modelo de IA y ya lo tienes.',
    'Pulsa «Extraer la voz». El modelo de IA lee toda la canción por bloques y calcula qué parte de cada instante es voz, y el contador te dice cuánto lleva.',
    'Escúchala antes de descargar. Pon la voz sola: una voz aislada es lo más difícil de conseguir, así que presta atención a los platillos que se cuelan y a las colas de reverberación en lugar de darlo por bueno.',
    'Descárgala en WAV si va a un programa de producción. Es el formato que no añade una segunda capa de artefactos sobre la separación.',
  ],
  faq: [
    {
      q: '¿Queda tan limpia como el instrumental?',
      a: 'Normalmente algo menos, y conviene saber por qué. El modelo predice directamente el instrumental, así que la voz sale como lo que queda al restar el instrumental del original. Eso significa que cada pequeño error en la estimación del instrumental acaba en la voz. En la práctica sirve para una pista de referencia, un remix, una transcripción o una guía para practicar, pero no para masterizar un lanzamiento.',
    },
    {
      q: '¿Por qué aquí no hay que descargar nada y en la herramienta para quitar la voz sí?',
      a: 'Es el mismo modelo de 64 MB, guardado una sola vez. La separación produce las dos mitades en una sola pasada, así que la herramienta que uses primero paga la descarga y la otra ya no la necesita. También significa que el modelo se guarda con un solo nombre, así que al borrar los datos del sitio se borra una vez y no dos.',
    },
    {
      q: 'Hay platillos colados por toda la voz.',
      a: 'Los platillos son el caso difícil clásico. Un golpe de crash es ruido de banda ancha repartido justo por las frecuencias que ocupa una «s» sibilante, y en el espectrograma los dos se parecen de verdad. Los modelos entrenados con música real aprenden a mantener las consonantes inteligibles, y por eso prefieren dejar pasar algo de platillo antes que hacer cecear la voz. Si te molesta más el platillo que la sibilancia, un recorte suave de agudos en torno a 8 kHz sobre el resultado le quita muy poco a la voz.',
    },
    {
      q: '¿Puedo sacar cada coro por separado?',
      a: 'No, y ninguna herramienta puede. El modelo separa voz de no voz; no tiene ninguna idea de qué voz es cuál. Dos cantantes, o una voz principal y su propia armonía doblada, son un solo objeto para el modelo. Lo que sale son todas las voces de la canción mezcladas.',
    },
    {
      q: 'La voz suena fina o acuosa.',
      a: 'Es un artefacto de la separación y tiene una causa concreta. El modelo decide qué parte de cada frecuencia en cada instante pertenece a la voz, y donde duda, reparte. Esas decisiones a medias, repartidas por todo el espectro y cambiando cada pocos milisegundos, son lo que el oído percibe como un sonido acuoso y con fase rara. Las mezclas densas producen más. Partir de un archivo de mejor calidad lo reduce, porque el modelo tiene más detalle con el que trabajar.',
    },
    {
      q: '¿Funciona con voz hablada en lugar de cantada?',
      a: 'Peor de lo que esperarías. El modelo se entrenó con música, así que ha aprendido cómo es una voz cantada sobre instrumentos. Un pódcast con música de fondo sí se separa, pero un reductor de ruido hecho para eso funciona mejor. Prueba la herramienta para quitar el ruido de fondo de un audio, pensada para sacar una voz de una sala ruidosa y no de un arreglo musical.',
    },
  ],
  ui: {
    suffix: 'voz',
    action: 'Descargar la voz',
    title: 'Extracción',
    hint: 'El mismo modelo que la herramienta para quitar la voz, pero conserva la otra mitad. Si ya usaste esa herramienta, no hay nada que descargar.',
    aiWhat:
      'Es un modelo de IA que ha aprendido a distinguir una voz cantada de los instrumentos que la acompañan, y funciona en tu dispositivo, no en un servidor. Es el mismo que usa la herramienta para quitar la voz de una canción.',
    aiSpeed:
      'La extracción tarda más o menos lo mismo que dura la canción: una canción de cuatro minutos tarda unos cuatro minutos.',
    runLabel: 'Extraer la voz',
    runBusy: 'Extrayendo',
    runHint: 'No se descarga nada hasta que hayas escuchado el resultado.',
    runDone: 'Extraída. La voz tiene su propio reproductor abajo. Escúchala y después descarga.',
    settingUp: 'Preparando el estudio de IA',
    starting: 'Iniciando el motor',
    extracting: 'Extrayendo',
    extractingVocal: 'Extrayendo la voz',
    downloadingModel: 'Descargando el modelo de IA (solo una vez)',
    writing: 'Escribiendo el audio',
    longTrack:
      'Este audio dura {duration}, así que la extracción va a tardar y necesita mucha memoria. Suele ser mejor recortar primero la parte que necesitas.',
    stemVocal: 'Voz',
  },
  prose: `<h2>Extraer la voz de una canción: por qué una acapella es más difícil que un instrumental</h2>
<p>Esta herramienta extrae la voz de una canción y te deja la acapella, sin la música. Si lo que buscas es lo contrario, la pista sin voz, usa la herramienta para <a href="/vocal-remover">quitar la voz de una canción</a>. Las dos comparten el mismo modelo de IA, así que la segunda que uses no necesita descarga. Si quieres también la batería o el bajo por separado, ve a <a href="/stem-splitter">separar las pistas de una canción</a>.</p>
<p>Las dos mitades salen de la misma decisión, así que parece que deberían ser igual de buenas. No lo son, y vale la pena entender por qué, porque te dice qué puedes esperar.</p>
<p>Un instrumental es sobre todo un problema de resta. Hay mucha música y poca voz en comparación, así que al quitar la voz queda algo cuyos errores se esconden bajo todo lo que sigue sonando. Un trocito de voz que se ha escapado queda dentro de un arreglo completo donde quizá ni lo notes.</p>
<p>Una voz aislada no tiene dónde esconderse. Cuando el arreglo desaparece, cada error queda al descubierto frente a un casi silencio: un resto de caja que se quedó dentro se oye enseguida, y un momento en el que el modelo quitó demasiado es un hueco audible. La misma separación, juzgada en la mitad más tranquila, suena peor solo porque ya no queda nada que la tape.</p>
<h2>Qué hacer con el resultado</h2>
<p>Para aprender una parte, es casi ideal. Oír exactamente qué hace un cantante con el tiempo y el fraseo, sin nada en medio, vale más que cualquier partitura, y para eso los artefactos no importan en absoluto.</p>
<p>Para un remix, tómalo como un punto de partida que necesitará ayuda. Una voz aislada suele mejorar con un filtro de paso alto en torno a 80 Hz, que quita el barro de graves que dejó la separación, y con una reverberación nueva, porque la sala original queda emborronada y a medias. Añadir un espacio a propósito a una voz bastante seca suena mucho mejor que intentar rescatar una reverberación quitada a medias.</p>
<p>Para transcribir la letra o lo que se dice, pásala después por la herramienta para <a href="/audio-transcriber">transcribir audio a texto</a>. El reconocimiento de voz acierta bastante más con una voz sin la banda, porque el modelo que transcribe ya no compite con instrumentos que ocupan las mismas frecuencias que la voz.</p>
<h2>Cómo sacar una acapella más limpia</h2>
<p>Parte de la mejor copia que tengas. Un MP3 a 320 kbps o un archivo sin pérdida le dan al modelo un detalle que un archivo a 128 kbps ya ha tirado, y ese detalle es justo lo que separa una voz de un platillo. Si solo necesitas un estribillo, recorta primero esa parte: tardará mucho menos y necesitará menos memoria. Y escucha siempre el resultado con la voz sola antes de descargarlo, porque es ahí donde se notan los restos que dentro de la mezcla pasarían desapercibidos.</p>`,
} satisfies ToolLocale<Ui>;
