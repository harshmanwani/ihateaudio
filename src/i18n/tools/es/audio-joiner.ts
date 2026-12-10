import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-joiner.strings';

export default {
  slug: 'unir-audios',
  name: 'Unir audios',
  title: 'Unir audios en uno solo, online y gratis',
  description:
    'Une audios y MP3 en un solo archivo, en el orden que quieras y con pausas opcionales. Gratis, sin registro y sin subir nada: todo pasa en tu navegador.',
  tagline: 'Junta varios audios en un solo archivo, en el orden que elijas.',
  short: 'Junta varios audios o MP3 en un solo archivo, en el orden que quieras.',
  keywords: [
    'unir audios',
    'unir mp3',
    'juntar audios',
    'unir audios en uno solo',
    'unir audios online',
    'unir audios de whatsapp',
    'fusionar audio',
  ],
  steps: [
    'Suelta en la página los archivos que quieres unir. Se decodifican en tu equipo: no se envía nada y no hay cola de espera. Puedes añadir más después sin perder los que ya están cargados.',
    'Ponlos en el orden que quieras. Arrastra una fila por su asa o, si prefieres no arrastrar, usa los botones de subir y bajar de cada fila. La primera fila suena primero.',
    'Fija una pausa si quieres un silencio entre pistas. Con cero se unen sin ningún espacio, que es lo que necesitas para trozos de una misma grabación continua.',
    'Elige un formato de salida y descarga. El archivo unido se escribe a partir de las muestras decodificadas, así que cada parte empieza justo donde indica la lista.',
  ],
  faq: [
    {
      q: '¿Puedo cambiar el orden de los archivos después de cargarlos?',
      a: 'Sí, para eso está la lista. Arrastra una fila por el asa de la izquierda o muévela con los botones de subir y bajar, que también funcionan con el teclado. El orden que ves de arriba abajo es el orden del archivo exportado, y nada queda fijado hasta que pulsas descargar.',
    },
    {
      q: '¿Qué pasa si mis archivos tienen distinta frecuencia de muestreo o distinto número de canales?',
      a: 'Se igualan antes de unirlos. Todo sube a la frecuencia de muestreo más alta y al mayor número de canales que haya, así que una nota de voz mono a 44,1 kHz unida a una pista estéreo a 48 kHz se remuestrea hacia arriba y se copia en los dos canales. El mejor archivo nunca baja de calidad para igualarse al peor, y un archivo mono nunca pierde un canal sin avisar.',
    },
    {
      q: '¿Por qué se oye un clic donde se juntan dos pistas?',
      a: 'Una unión sin pausa es un corte seco. Si un archivo termina a mitad de onda y el siguiente empieza en otro punto, la señal salta en una sola muestra y oyes un chasquido. Los archivos bien exportados terminan en silencio y esto no pasa. Si los tuyos no, añade una pausa corta, pásalos antes por la herramienta de fade in y fade out o usa la herramienta de crossfade.',
    },
    {
      q: '¿Puedo añadir más archivos cuando ya se ha cargado el primer grupo?',
      a: 'Sí. «Añadir archivos», junto a «Borrar» en la parte de arriba, añade a lo que ya hay en lugar de sustituirlo, y los nuevos van al final de la lista. Se mantiene el orden que ya tenías. «Borrar» sigue ahí si prefieres empezar de nuevo.',
    },
    {
      q: '¿Cuántos archivos puedo unir y cuánto puede durar el resultado?',
      a: 'La herramienta no limita el número de archivos. El techo real es la memoria: el audio decodificado ocupa unos 21 MB por minuto en estéreo a 44,1 kHz, y todos los archivos más el resultado tienen que estar en memoria a la vez. Una hora de material en total va bien en un portátil; un teléfono empieza a sufrir bastante antes.',
    },
    {
      q: '¿Unir archivos MP3 los vuelve a codificar?',
      a: 'Sí, no hay otra forma. No se pueden encadenar tramas MP3 de codificadores y ajustes distintos en un flujo válido, así que los archivos se decodifican a audio sin comprimir, se unen y se codifican una sola vez. Es una sola generación de pérdida, y a 192 kbps o más nadie la oye. Exporta en WAV o FLAC si vas a seguir editando.',
    },
    {
      q: '¿La pausa es silencio real o un fundido?',
      a: 'Silencio real, cero digital, insertado entre pistas. No suaviza nada. Si una pista termina de golpe, una pausa hace que el final brusco se note más, porque ya no hay nada que lo tape. Si ese es el problema, aplica antes un fundido de salida a los finales.',
    },
  ],
  ui: {
    suffix: 'unido',
    action: 'Descargar archivo unido',
    dropTitle: 'Suelta los archivos que quieres unir',
    dropHint: 'elígelos todos a la vez, después puedes cambiar el orden',
    order: 'Orden',
    orderHint: 'Arrastra una fila o usa las flechas.',
    listLabel: 'Archivos para unir, en orden de reproducción',
    previewNote: 'El reproductor de arriba solo muestra el primer archivo. El resultado unido se crea cuando descargas.',
    gap: 'Pausa entre pistas',
    gapNumLabel: 'Pausa entre pistas en segundos',
    runSilence: '{n} archivos más {silence} de silencio',
    runNoGaps: '{n} archivos, sin pausas',
    track: 'Pista {n}',
    trackGeneric: 'pista',
    oneFile: 'Un archivo. Añade más para unirlos.',
    total: '{n} archivos · {total} en total',
    moveUp: 'Subir {name}',
    moveDown: 'Bajar {name}',
  },
  prose: `<h2>Qué hace de verdad unir audios</h2>
<p>Cuando unes dos audios aquí, no pasa nada sofisticado. Las muestras del segundo archivo se escriben en memoria justo después de la última muestra del primero, y el resultado se guarda como un solo archivo. No hay análisis, ni intento de igualar tonalidades o tempos, ni cambios de tiempo. Por eso termina en lo que tardas en pulsar el botón, y por eso el resultado es exactamente tan bueno como el material que metes. Si quieres que una canción entre mientras la anterior se desvanece, eso es otro trabajo: usa la herramienta para <a href="/crossfade-joiner">unir canciones con crossfade</a>.</p>
<p>La única complicación son los archivos que no coinciden en formato. Una exportación estéreo a 48 kHz y una nota de voz mono a 44,1 kHz no se pueden poner una detrás de otra sin más, porque sus muestras no representan los mismos trozos de tiempo y una tiene la mitad de canales. Antes de unir, todo sube a la frecuencia de muestreo más alta y al mayor número de canales presentes, así que la nota de voz se remuestrea hacia arriba y se copia en los dos canales. Lo contrario, igualar hacia abajo, empeoraría en silencio tu mejor archivo para adaptarlo al peor, y eso es un mal valor por defecto.</p>
<h2>El orden, las pausas y la unión</h2>
<p>Una unión sin pausa es un corte seco. Si el primer archivo termina a mitad de onda, por ejemplo al 40 por ciento de la escala completa, y el siguiente empieza en menos 30 por ciento, el altavoz tiene que dar ese salto en el espacio de una sola muestra. El oído lo registra como un chasquido. Los archivos bien exportados terminan en silencio y esto no pasa; los que se recortaron de algo más grande, muchas veces sí.</p>
<p>Conviene conocer las pausas habituales, porque cambian cómo se escucha el resultado:</p>
<ul>
<li>Unos dos segundos entre las canciones de un álbum suenan intencionados.</li>
<li>De uno a dos segundos entre capítulos de un audiolibro o un pódcast dan tiempo a notar que algo cambió.</li>
<li>Entre dos mitades de una misma toma continua, cualquier pausa suena a error. Únelas con cero y, si hay un clic, arregla el clic en lugar de taparlo con silencio.</li>
</ul>
<h2>Una sola codificación, no una por archivo</h2>
<p>Cada archivo se decodifica primero a muestras sin comprimir, se une en esa forma y se codifica una sola vez al final. Unir cinco MP3 no acumula cinco generaciones de daño en el resultado. Cada archivo llega con la pérdida que ya tenía, la unión no añade ninguna y la exportación añade exactamente una pasada más. A 192 kbps o más esa pasada es inaudible para casi todo el mundo.</p>
<p>Si unir es solo un paso de varios, por ejemplo porque después quieres <a href="/audio-normalizer">normalizar el audio</a> o <a href="/audio-trimmer">cortar</a> el principio, saca de aquí un WAV o un FLAC. Los dos son sin pérdida, así que los pasos intermedios no cuestan nada, y codificas a MP3 una sola vez al final. El FLAC ocupa más o menos la mitad que el WAV con el mismo audio, algo que importa cuando el archivo unido dura una hora.</p>`,
} satisfies ToolLocale<Ui>;
