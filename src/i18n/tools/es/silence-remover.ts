import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/silence-remover.strings';

export default {
  slug: 'quitar-silencios',
  name: 'Quitar los silencios de un audio',
  title: 'Quitar los silencios de un audio, online y gratis',
  description:
    'Quita los silencios y las pausas largas de un audio o pódcast en tu navegador. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Elimina las pausas largas de una grabación y deja intacto todo lo demás.',
  short: 'Elimina las pausas largas de una grabación de voz, sin tocar lo que se dice.',
  keywords: [
    'quitar silencios audio',
    'eliminar silencios audio',
    'eliminar silencios de un audio online gratis',
    'quitar pausas de un audio',
    'quitar silencios de un audio',
    'eliminar silencios',
    'recortar silencios',
  ],
  steps: [
    'Suelta la grabación en la página. Se analiza en tu equipo, así que una entrevista de una hora solo te cuesta el tiempo de decodificarla.',
    'Fija el umbral, el nivel por debajo del cual el audio cuenta como silencio. El resumen de abajo te dice al momento cuántas pausas encuentra con ese ajuste.',
    'Sube la duración mínima de la pausa hasta que la herramienta deje de cortar los pequeños huecos entre palabras, y sube el margen hasta que la voz deje de sonar cortada en las uniones.',
    'Cuando el resumen diga lo que esperas, elige un formato y descarga. El audio que queda no se toca: solo desaparecen las pausas.',
  ],
  faq: [
    {
      q: '¿Qué significa en realidad el número del umbral?',
      a: 'Son dBFS: decibelios relativos a la escala completa, donde 0 es lo más fuerte que puede sonar un archivo digital y todo lo real queda por debajo. Tu grabación tiene un ruido de fondo (el nivel de la sala y del micrófono cuando nadie habla) y el umbral tiene que quedar por encima. Una sala tranquila en interior se queda en torno a -50 dBFS; un teléfono en una cafetería, más cerca de -35.',
    },
    {
      q: 'Me corta el principio de las palabras. ¿Cómo lo evito?',
      a: 'Sube el margen. Consonantes como la t, la k y la p empiezan casi sin energía antes de que llegue el golpe, así que un corte colocado justo cuando el nivel cruza el umbral cae dentro de la palabra. Un margen de 0,08 segundos basta para casi todas las voces; 0,15 es más seguro con personas que hablan rápido y con micrófonos que realzan las eses.',
    },
    {
      q: '¿En qué se diferencia de una puerta de ruido?',
      a: 'Una puerta de ruido baja el nivel en los pasajes tranquilos pero deja el tiempo en su sitio: una pausa de dos segundos sigue durando dos segundos, solo que más silenciosa. Esta herramienta borra la pausa entera, así que el archivo se acorta. Si quieres que los silencios suenen más bajos en lugar de desaparecer, lo que buscas es una puerta de ruido.',
    },
    {
      q: 'No se ha quitado nada, aunque hay pausas evidentes.',
      a: 'Dos ajustes tienen que coincidir para cortar un tramo: debe ser más bajo que el umbral y durar al menos la pausa mínima. Si tus pausas duran un segundo y el mínimo es dos, ninguna cuenta. Si el ruido de tu sala está en -40 y el umbral en -50, tampoco. El resumen te dice cuál de los dos falla, porque informa de lo que encontró antes de aplicar el margen.',
    },
    {
      q: '¿Funciona con música?',
      a: 'Pocas veces, y casi nunca como quieres. La música tiene colas de reverberación, notas graves que se alargan o pads sostenidos que mantienen el nivel por encima de cualquier umbral razonable, así que no detecta nada. Cuando sí actúa (entre movimientos o en una grabación acústica muy escasa), borra sin dudar los silencios que escribió el compositor. Para música, usa la herramienta para cortar audio.',
    },
    {
      q: '¿Quitar silencios cambia el tono o la velocidad de lo que queda?',
      a: 'No. No se estira ni se remuestrea nada. El audio que queda se copia muestra a muestra y los trozos se juntan con un fundido cruzado de cinco milisegundos, lo bastante corto para no oírse y lo bastante largo para que las uniones no hagan clic.',
    },
    {
      q: '¿Puede eliminar el siseo de fondo?',
      a: 'No. El siseo no es silencio, es una señal continua, y esta herramienta solo borra tiempo. Lo que sí hace es quitar los pasajes en los que solo se oye el siseo, y eso hace que una grabación ruidosa parezca más limpia sin tocar el ruido. Para reducir el siseo de verdad necesitas una pasada de reducción de ruido, o un filtro paso alto si el problema es un zumbido grave.',
    },
  ],
  ui: {
    suffix: 'sin-silencios',
    action: 'Descargar audio recortado',
    detection: 'Detección',
    detectionHint: 'Un tramo solo se corta si es lo bastante bajo y lo bastante largo.',
    threshold: 'Cuenta como silencio por debajo de',
    thresholdNum: 'Umbral de silencio en decibelios relativos a la escala completa',
    minGap: 'Duración mínima de la pausa',
    minGapNum: 'Duración mínima de la pausa en segundos',
    pad: 'Margen a cada lado',
    padNum: 'Margen que se conserva a cada lado de una pausa, en segundos',
    thresholdLine: '{threshold} dB: todo lo que quede por debajo de esta línea puede cortarse',
    noneFound:
      'Ningún tramo es a la vez más bajo que {threshold} dB y más largo que {min} s. Sube el umbral hacia -20 dB o acorta la pausa mínima.',
    gapsOne: '{n} pausa',
    gapsOther: '{n} pausas',
    allKept:
      'Pausas encontradas: {gaps}. El margen es tan amplio que las conserva todas. Baja el margen para empezar a quitar tiempo.',
    result:
      'Marcado en la forma de onda, pausas encontradas: {gaps}. Se quitan unos {removed} ({share}% del archivo) y quedan {left} de {total}.',
  },
  prose: `<h2>Qué considera silencio la herramienta</h2>
<p>El silencio de una grabación casi nunca es silencio. Hasta una sala tratada tiene ruido de fondo: el ruido propio del micrófono, la ventilación, el tráfico que atraviesa la pared. El tramo que tú consideras «nada» sigue llevando señal. Por eso el control es un umbral y no un interruptor. El archivo se mide en ventanas de 20 milisegundos, el nivel RMS de cada ventana se compara con tu número y todo lo que queda por debajo es candidato a desaparecer.</p>
<p>Los veinte milisegundos no son casuales. Con ventanas más cortas, el detector saltaría en los instantes en que una onda normal pasa por cero, cosa que ocurre cientos de veces por segundo en cualquier frase. Con ventanas más largas, una respiración real quedaría difuminada y pasaría desapercibida. A 20 ms la medida sigue la envolvente del sonido y no cada ciclo, que es lo que oye cualquier oyente.</p>
<p>La segunda condición, la duración mínima de la pausa, es lo que separa una pausa del ritmo del habla. Una conversación normal tiene decenas de silencios de menos de 200 milisegundos por minuto, entre palabras y dentro de las consonantes oclusivas, y quitarlos hace que una persona suene como si la reprodujeran mal. Con un mínimo de unos 0,4 segundos, la herramienta respeta el ritmo y solo atrapa las pausas que también notaría quien escucha.</p>
<h2>Por qué el margen importa más de lo que parece</h2>
<p>Cuando se quita un tramo, el corte se mete hacia dentro tanto como indica el margen por los dos lados, así que una parte del silencio se queda. No es cortesía: corrige un defecto concreto. Las oclusivas y las fricativas (p, t, k, s) empiezan con una subida de muy poca energía antes del golpe, y un corte puesto justo donde el nivel cruza el umbral se come esa subida. El resultado suena como si la propia grabación interrumpiera a quien habla.</p>
<p>El margen también protege la cadencia natural. Quitar hasta el último milisegundo de aire produce una persona que nunca respira, y eso agota a quien escucha mucho antes de que sepa decir por qué. Dejar entre 80 y 150 milisegundos a cada lado mantiene la sensación de pausa y elimina su duración.</p>
<h2>Cuándo no usarla</h2>
<p>Cuando el silencio es parte del contenido. La música usa los silencios como estructura, y una herramienta que no distingue un silencio escrito de un hueco muerto aplana la obra. Para música, usa la herramienta para <a href="/audio-trimmer">cortar audio</a>. Las grabaciones que sirven como prueba o como acta de una reunión tampoco deberían perder tiempo: la edición no se nota en el resultado, y ese es justamente el problema.</p>
<p>Y si lo que buscas es un archivo más pequeño y no un discurso más ágil, este no es el camino eficiente. Quitar 90 segundos de silencio de un episodio de 40 minutos ahorra cerca de un 3 por ciento del archivo. Bajar la tasa de bits o pasar a un formato más eficiente con la herramienta para <a href="/audio-compressor">comprimir audio</a> ahorra mucho más y no cambia la edición.</p>`,
} satisfies ToolLocale<Ui>;
