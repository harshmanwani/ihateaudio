import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/pitch-shifter.strings';

export default {
  slug: 'cambiar-tono-audio',
  name: 'Cambiar el tono de un audio',
  title: 'Cambiar el tono de un audio online, por semitonos',
  description:
    'Cambia el tono de un audio o de una canción por semitonos y cents sin cambiar su duración. Gratis, sin registro y sin subir el archivo.',
  tagline: 'Sube o baja el tono por semitonos. La duración del audio no cambia.',
  short: 'Sube o baja el tono de una canción por semitonos, sin cambiar su duración.',
  keywords: [
    'cambiar tono audio',
    'cambiar tono de una canción',
    'cambiar tono de una cancion',
    'cambiar tono de audio online gratis',
    'subir o bajar el tono por semitonos',
    'transportar una canción',
    'pitch shifter',
  ],
  steps: [
    'Suelta un archivo de audio en la página. Se decodifica en la pestaña del navegador y no se envía a ningún sitio.',
    'Mueve el control de semitonos. Cada paso es medio tono en un piano, 12 pasos son una octava completa, y el nombre del intervalo debajo del control te dice qué has pedido.',
    'Si necesitas quedarte entre dos notas, ajusta el control de cents. Cien cents forman un semitono, y ±10 cents es más o menos el cambio más pequeño que se oye en una nota sostenida.',
    'Pulsa Escuchar el cambio para procesarlo. El resultado aparece en su propio reproductor debajo de los controles: cambiar el tono es un cálculo pesado, así que no se repite en cada movimiento.',
    'Elige un formato y pulsa Descargar. El archivo dura exactamente lo mismo que el original.',
  ],
  faq: [
    {
      q: '¿La pista se alarga o se acorta al cambiar el tono?',
      a: 'No. La duración no cambia, y para eso sirve esta herramienta. Por dentro, el audio se estira en el tiempo según la proporción del cambio y después se remuestrea con la misma proporción. Los dos cambios de duración se anulan y solo queda el tono desplazado.',
    },
    {
      q: '¿Qué es un cent y cuándo lo necesito?',
      a: 'Un cent es la centésima parte de un semitono. Lo necesitas cuando algo está un poco desafinado y no en otra tonalidad: una guitarra grabada algo baja, una cinta vieja que gira un poco lenta o dos tomas que no encajan. La mayoría de la gente empieza a oír una nota sostenida como desafinada entre 10 y 15 cents.',
    },
    {
      q: '¿Cuántos semitonos tiene una octava?',
      a: 'Doce. Subir una octava duplica cada frecuencia, así que +12 convierte 220 Hz en 440 Hz. La escala es logarítmica, por eso +7 y −7 suenan como un salto del mismo tamaño aunque uno sume muchos más hercios de los que el otro resta.',
    },
    {
      q: '¿Cuánto puedo cambiar el tono antes de que suene procesado?',
      a: 'Unos cuatro o cinco semitonos hacia arriba o hacia abajo no se notan en casi ningún material. A partir de unos siete empiezas a oír el estiramiento: las notas largas tiemblan un poco y los golpes secos, como una caja, se suavizan. Una octava entera sirve como efecto, pero nadie la confundirá con la grabación original.',
    },
    {
      q: '¿Puedo pasar una canción a otra tonalidad?',
      a: 'Sí, si conoces el intervalo. Calcula la distancia en semitonos entre las dos tonalidades y desplaza esa cantidad. De Do a Re son +2, de Do a Sol son +7 o −5 según hacia dónde quieras llevar al cantante, y de Do mayor a La menor no hace falta cambiar nada porque comparten las mismas notas. Si no sabes en qué tonalidad está la canción, usa primero el detector de tonalidad.',
    },
    {
      q: '¿Por qué una voz con otro tono suena algo artificial incluso con cambios pequeños?',
      a: 'Porque el cambio de tono mueve también los formantes de la voz. Los formantes son resonancias fijas del cráneo y la garganta de cada persona, y en un cantante real casi no se mueven cuando cambia de nota. Al desplazarlo todo junto aparece esa sensación de «no es del todo una persona». Por eso los cambios pequeños suenan naturales y los grandes no.',
    },
    {
      q: '¿Uso esta herramienta o la de cambiar la velocidad?',
      a: 'Usa esta cuando el tiempo de la grabación tiene que quedar exactamente igual: transportar una pista de acompañamiento, afinar una toma o igualar dos grabaciones. Usa la herramienta de velocidad, con la conservación del tono desactivada, cuando quieres el efecto clásico en el que la grabación se acelera a la vez que sube.',
    },
  ],
  ui: {
    suffix: 'tono',
    pitch: 'Tono',
    pitchHint: 'La duración nunca cambia, solo se mueve el tono.',
    semitonesLabel: 'Semitonos',
    semitonesNum: 'Cambio en semitonos',
    fineTune: 'Ajuste fino',
    fineTuneNum: 'Ajuste fino en cents',
    cents: '{n} cents',
    interval: 'Intervalo',
    noChange: 'Sin cambios',
    intervalHint: 'Doce semitonos son una octava. Cien cents son un semitono.',
    runLabel: 'Escuchar el cambio',
    runBusy: 'Procesando el cambio',
    runHint:
      'Cambiar el tono es un cálculo pesado, así que se hace cuando lo pides y no en cada movimiento. La descarga funciona en los dos casos.',
    runDone: 'Listo. La versión con el tono cambiado tiene su propio reproductor debajo; el original sigue arriba.',
    previewLabel: 'Con el tono cambiado',
    mapNow: 'ahora',
    mapOctaveDown: 'una octava abajo',
    mapOctaveUp: 'una octava arriba',
    mapHuman: 'aquí las voces aún suenan humanas',
    mapFrequency: '440 Hz pasan a {hz} Hz',
    intervals: [
      'unísono',
      'segunda menor',
      'segunda mayor',
      'tercera menor',
      'tercera mayor',
      'cuarta justa',
      'tritono',
      'quinta justa',
      'sexta menor',
      'sexta mayor',
      'séptima menor',
      'séptima mayor',
      'octava',
    ],
    oneOctave: 'Una octava',
    intervalUp: '{interval} ascendente',
    intervalDown: '{interval} descendente',
    centsSharp: '{n} cents por encima',
    centsFlat: '{n} cents por debajo',
  },
  prose: `<h2>Por qué el tono y la duración suelen ir juntos</h2>
<p>Una grabación digital es una lista de números y una velocidad a la que leerlos. Si lees la lista más rápido, todo sube; si la lees más despacio, todo baja. Ese era el único control de tono que tenían la cinta y el vinilo, y por eso una grabación acelerada siempre suena como una persona más pequeña en una habitación más pequeña. El propio formato une las dos cosas. Esta página cambia el tono de un audio, es decir, la altura de las notas; si buscas saber en qué tonalidad está una canción, usa la herramienta para <a href="/key-finder">saber la tonalidad de una canción</a>, y si quieres transformar una voz grabada, el <a href="/voice-changer">cambiador de voz</a>.</p>
<p>Para separarlas hay que reconstruir la señal. Esta herramienta primero estira el audio en el tiempo: lo corta en ventanas solapadas de unos 46 milisegundos y las vuelve a colocar más separadas, buscando para cada una el desplazamiento en el que mejor continúa la onda que ya se ha escrito. Así obtiene un archivo más largo con el tono original. Después remuestrea esa versión estirada con la misma proporción, lo que devuelve la duración a su valor inicial y sube el tono a la vez. Los cambios de duración se anulan; el cambio de tono no. Si bajas el tono, el mismo proceso funciona al revés.</p>
<p>Si lo que quieres es lo contrario, cambiar el tempo y dejar el tono quieto, usa la herramienta para <a href="/tempo-changer">cambiar el tempo sin cambiar el tono</a>. Si quieres que todo cambie a la vez, como un disco a otra velocidad, usa la de <a href="/speed-changer">cambiar la velocidad de un audio</a>.</p>
<h2>Cómo leer los números</h2>
<p>El tono es logarítmico, así que los intervalos son proporciones y no diferencias. Un semitono es una proporción igual a la raíz duodécima de dos, unos 1,0595. Si apilas doce obtienes exactamente 2, y por eso +12 duplica cada frecuencia y te lleva una octava arriba. También significa que la misma posición del control suena como la misma distancia musical, tanto en una línea de bajo como en un platillo.</p>
<p>Los cents dividen cada semitono en cien partes. Existen porque los problemas de afinación suelen ser mucho más pequeños que medio tono: una cuerda que se ha destemplado, una muestra grabada a 44.100 Hz y reproducida a 48.000, o un cantante que siempre queda un poco por debajo de la nota. Por debajo de unos 5 cents casi nadie oye diferencia. Entre 10 y 25 cents la mayoría oye algo «un poco raro» sin saber decir hacia dónde. Por encima de 50 cents estás a mitad de camino de la nota siguiente y el oído empieza a redondear hacia ella.</p>
<h2>Dónde están los límites</h2>
<p>Dos cosas limitan cuánto puedes mover el tono. La primera son los artefactos del estiramiento: con proporciones grandes, el algoritmo tiene que repetir o descartar mucho material, las notas sostenidas tiemblan un poco y los ataques pierden filo. La segunda, la que la gente nota sin saber por qué, son los <strong>formantes</strong>. Una voz tiene resonancias fijas que dependen del tamaño de la garganta y de la boca, y esas resonancias no se mueven cuando un cantante real cambia de nota. Si desplazas todo el espectro, las resonancias se mueven también, y el oyente percibe un cuerpo que cambia de tamaño a mitad de frase.</p>
<p>Haz cambios pequeños cuando quieras que el resultado pase por natural. Haz cambios grandes a propósito cuando busques un efecto, por ejemplo una voz una octava más grave para un personaje o más aguda para una voz de ardilla, y deja que suene como el efecto que es. Si buscas transformar una voz con varios ajustes a la vez, prueba el <a href="/voice-changer">cambiador de voz</a>.</p>`,
} satisfies ToolLocale<Ui>;
