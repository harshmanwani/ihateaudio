import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/noise-remover.strings';

export default {
  slug: 'quitar-ruido-de-fondo',
  name: 'Quitar el ruido de fondo de un audio',
  title: 'Quitar ruido de fondo de un audio gratis con IA',
  description:
    'Quita el ruido de fondo de un audio con IA: zumbidos, ventiladores, siseo. Gratis, sin registro y en tu navegador, sin subir la grabación.',
  tagline: 'Limpia el ruido de fondo de una grabación de voz en segundos, en tu dispositivo.',
  short: 'Elimina el ruido constante de una grabación de voz: zumbido, ventilador, siseo.',
  keywords: [
    'quitar ruido de fondo audio',
    'quitar ruido de fondo de un audio gratis',
    'eliminar ruido de audio',
    'reducir ruido audio',
    'reductor de ruido',
    'limpiar audio',
    'quitar ruido de una grabacion',
  ],
  steps: [
    'Suelta la grabación en la página. Aquí no hay modelo que descargar: es tan pequeño que viene con la web, así que empieza a trabajar al momento.',
    'Pulsa «Limpiar la grabación». El archivo entero se procesa unas ochenta veces más rápido que el tiempo real, así que incluso una entrevista larga queda lista en segundos y no en minutos.',
    'Escucha y compara. La versión limpia aparece en su propio reproductor debajo de los controles, y el original sigue en el reproductor de arriba, así que puedes escuchar uno y otro y oír exactamente qué se ha ido. La intensidad máxima no siempre es la mejor: en una grabación en la que la sala forma parte del ambiente, dejar un poco del original suena más natural.',
    'Descarga cuando suene bien. Si después la vas a pasar por un transcriptor, límpiala primero: el reconocimiento de voz acierta bastante más sin el siseo.',
  ],
  faq: [
    {
      q: '¿Qué tipo de ruido quita?',
      a: 'El ruido de fondo constante: aire acondicionado, ventiladores de equipos informáticos, el zumbido del tráfico a través de una ventana, el siseo de una cinta, el rumor general de una sala. Funciona muy bien con todo lo continuo y estable. Funciona mucho peor con los ruidos repentinos (un portazo, una tos, una silla que se arrastra), porque para un modelo entrenado a separar la voz del fondo constante, esos ruidos parecen parte de la voz.',
    },
    {
      q: '¿Por qué aquí no hay nada que descargar si las otras herramientas de IA necesitan 40 o 64 MB?',
      a: 'Porque este modelo es diminuto. RNNoise ocupa unos 150 KB, menos que la mayoría de las fotos, y viene con la web como cualquier otro archivo. Lo consigue siendo muy concreto: hace una sola tarea, con voz, a una sola frecuencia de muestreo, y se diseñó en una época en la que usar un modelo de IA en un teléfono obligaba a hacerlo lo bastante pequeño para que cupiera. Los modelos de separación son grandes porque hacen algo mucho más difícil.',
    },
    {
      q: 'La voz suena fina o como debajo del agua.',
      a: 'Baja la intensidad. El modelo decide, banda a banda y momento a momento, qué parte de lo que oye es voz, y donde duda, atenúa. En una grabación en la que el ruido y la voz se solapan mucho, quita parte de la voz junto con el ruido, y el resultado es ese sonido hueco y procesado. Volver a mezclar un 20 o un 30 % del original suele devolverle el cuerpo a la voz sin traer de vuelta el ruido.',
    },
    {
      q: '¿Puede quitar la música que hay detrás de una voz?',
      a: 'No bien, y es otro problema. Este modelo está entrenado para distinguir la voz del ruido constante, y la música no es ni constante ni ruido. Si hay música debajo de los diálogos, la herramienta para quitar la voz de una canción lo hace mucho mejor, porque separar una voz de un arreglo es justo aquello para lo que se creó.',
    },
    {
      q: '¿Funciona con voz cantada?',
      a: 'Peor que con voz hablada. RNNoise se entrenó con voz hablada, así que ha aprendido cómo es una voz que habla, y a veces trata las notas cantadas largas como ruido tonal y las atenúa. Para música, usa las herramientas de separación.',
    },
    {
      q: '¿Por qué el archivo vuelve con otra calidad?',
      a: 'No debería, pero hay un pequeño viaje de ida y vuelta inevitable: el modelo trabaja a 48 kHz, así que una grabación a 44,1 kHz se remuestrea hacia arriba, se procesa y se remuestrea de vuelta. Las dos conversiones usan el remuestreador del propio navegador con un filtro adecuado, así que la pérdida está muy por debajo de lo audible, pero el resultado no es idéntico bit a bit en los tramos donde no se quitó nada.',
    },
  ],
  ui: {
    suffix: 'limpio',
    action: 'Descargar el audio limpio',
    title: 'Limpieza',
    hint: 'Un reductor de ruido con IA que funciona en tu dispositivo. No hay nada que descargar antes.',
    strength: 'Intensidad',
    strengthAria: 'Intensidad de la limpieza en porcentaje',
    strengthHint:
      'La intensidad máxima quita más ruido. Al bajarla se vuelve a mezclar parte del original, y suena más natural cuando la sala forma parte de la grabación.',
    runLabel: 'Limpiar la grabación',
    runBusy: 'Limpiando',
    runHint:
      'Tarda unos segundos. Escucha antes de descargar y cambia la intensidad si la voz suena fina.',
    runDone:
      'Listo. El resultado tiene su propio reproductor abajo. Compáralo con el original de arriba y después descarga.',
    cleaning: 'Limpiando',
    resultLabel: 'Limpio',
    reportNothing:
      'Casi no se ha quitado nada. Normalmente significa que la grabación ya estaba limpia o que el ruido no es del tipo constante que trata esta herramienta.',
    reportRemoved:
      'El resultado es unos {db} dB más bajo en total: ese es el ruido que se ha quitado. Si la voz suena fina, baja la intensidad y aplícalo de nuevo.',
  },
  prose: `<h2>Cómo quita el ruido de fondo un modelo de 150 KB</h2>
<p>Casi toda la reducción de ruido clásica funciona por resta: mide el ruido durante un tramo en silencio y resta ese perfil de toda la grabación. Funciona, y su fallo es famoso: el artefacto de ruido musical, un brillo de pequeños tonos donde la resta dejó restos desiguales.</p>
<p>RNNoise hace algo distinto. Divide la señal en un par de docenas de bandas de frecuencia y, para cada tramo de 10 milisegundos, le pregunta a un pequeño modelo recurrente qué parte de cada banda es voz. La respuesta es una ganancia por banda, y las ganancias se aplican con suavidad. Como el modelo arrastra un estado de un tramo al siguiente, sabe si está en mitad de una palabra o en un hueco, que es justo la información que no tiene un perfil de ruido fijo.</p>
<p>Es pequeño porque solo tiene que devolver ese par de docenas de ganancias, en lugar de reconstruir una forma de onda, y porque se creó para funcionar en tiempo real en equipos modestos. Esa limitación es la razón de que pueda ir dentro de una página web en lugar de detrás de una descarga.</p>
<h2>Dónde ayuda más</h2>
<p>Las entrevistas y las notas de voz grabadas en salas normales son el mejor caso. También todo lo que vayas a transcribir: el reconocimiento de voz empeora rápido con el ruido de fondo, y limpiar antes mejora la transcripción de forma medible. Cuando la grabación esté limpia, pásala por la herramienta para <a href="/audio-transcriber">transcribir audio a texto</a> o por el <a href="/subtitle-generator">generador de subtítulos</a>.</p>
<p>También combina bien con la herramienta para <a href="/silence-remover">quitar los silencios de un audio</a>. Limpiar primero y quitar los silencios después da mejor resultado que al revés, porque el detector de silencios busca tramos por debajo de un nivel, y es mucho más fácil encontrarlos cuando el ruido de fondo ya ha bajado.</p>
<h2>Cuándo es mejor no usarlo</h2>
<p>Cuando el fondo es parte del contenido. Un ambiente grabado a propósito, una sala en directo cuyo sonido querías, una grabación de campo: esta herramienta eliminaría justo aquello que fuiste a grabar.</p>
<p>Con música, como ya se ha dicho: se entrenó con voz y trata con desconfianza las notas largas. Si hay música debajo de una voz, prueba a <a href="/vocal-remover">quitar la voz de una canción</a> para separarlas. Y con cualquier grabación que pueda servir como prueba, que debe quedarse tal como se capturó y no como suene mejor.</p>`,
} satisfies ToolLocale<Ui>;
