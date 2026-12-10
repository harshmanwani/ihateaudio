import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bpm-detector.strings';

export default {
  slug: 'detector-de-bpm',
  name: 'Detector de BPM',
  title: 'Detector de BPM online gratis: el tempo de una canción',
  description:
    'Detecta los BPM de una canción online y gratis. Mide el tempo en tu navegador, con su nivel de confianza, sin subir el archivo y sin registro.',
  tagline: 'Saca el tempo de cualquier canción en segundos. El archivo no sale de tu dispositivo.',
  short: 'Mide los BPM de una canción y te dice cuánto puedes fiarte de la cifra.',
  keywords: [
    'detector de bpm',
    'detectar bpm de una canción',
    'detectar bpm de una cancion',
    'bpm de una canción online',
    'bpm de una cancion',
    'saber bpm de una canción',
    'saber bpm de una cancion',
    'tempo de una canción',
  ],
  steps: [
    'Suelta la canción en la página. El análisis empieza en cuanto termina de decodificarse: no hay botón que pulsar ni nada que descargar después.',
    'Lee el tempo. La línea de debajo te dice con palabras sencillas lo claro que estaba el pulso, y eso importa más que la propia cifra.',
    'Si el resultado no te cuadra, arrastra una selección sobre una parte con un ritmo de batería estable y activa «Medir solo la selección». Las intros, los puentes y los aplausos confunden la medición.',
    'Mira las filas de medio tiempo y doble tiempo antes de fiarte del número. La autocorrelación no distingue 87 BPM de 174 BPM, así que elige la que coincida con tu forma de contar la canción.',
  ],
  faq: [
    {
      q: '¿Cómo encuentra el tempo?',
      a: 'Calcula la energía del audio en tramos de 10 milisegundos y se queda solo con las subidas, para que cuenten los golpes y no las caídas. Después compara esa señal de ataques con una copia de sí misma desplazada en el tiempo. El desplazamiento que mejor alinea los ataques es el periodo del pulso. Sesenta dividido entre ese periodo, en segundos, da los BPM.',
    },
    {
      q: '¿Por qué me da la mitad o el doble del tempo que esperaba?',
      a: 'Porque las dos respuestas son correctas desde el punto de vista matemático. Si los golpes caen cada 0,5 segundos, también se alinean cada 1,0 y cada 0,25 segundos, y la autocorrelación tiene picos en todos esos puntos. El detector lleva el resultado al rango de 70 a 180 BPM, donde está casi toda la música. Eso acierta con el pop y el house y falla con el drum and bass o una balada lenta. Por eso están las filas de medio tiempo y doble tiempo: para que elijas la que coincide con tu forma de contar.',
    },
    {
      q: '¿Qué es una buena lectura de confianza?',
      a: 'Una confianza alta sale de un pico claro que se repite, y en música electrónica hecha sobre una rejilla suele ser exacta. Una confianza media normalmente acierta con un margen de un BPM más o menos. Un resultado poco claro significa que ninguna separación entre golpes destacó: toma el número como una estimación y repite la medición sobre una parte con percusión evidente.',
    },
    {
      q: '¿Sirve para una canción que cambia de tempo?',
      a: 'No como una única cifra. La medición supone un tempo constante en todo lo que recibe y devuelve un solo número, así que una canción que acelera a mitad acaba en algún punto entre los dos tempos. Selecciona cada parte por separado y mídelas una a una.',
    },
    {
      q: '¿Detecta el primer tiempo del compás o el tipo de compás?',
      a: 'No. Mide la distancia entre golpes y nada más, así que no sabe dónde empieza el compás, si la canción va en 4/4 o en 3/4, ni dónde cae el primer bombo. Eso requiere otro tipo de análisis. Para cuadrar dos canciones en una mezcla, la distancia entre golpes es lo que necesitas.',
    },
    {
      q: '¿Por qué una grabación en directo o de música clásica da un mal resultado?',
      a: 'El rubato, los crescendos de orquesta y el pulso humano emborronan los picos de los que depende el método. Una sección de cuerdas no tiene un ataque marcado que detectar, y un batería que respira con la música produce una distancia entre golpes que varía varios puntos porcentuales. Lo que se programa sobre una rejilla se mide limpio; lo que se toca a sentimiento, no.',
    },
    {
      q: '¿Es lo bastante preciso para mezclar en una sesión de DJ?',
      a: 'Con música producida sobre una rejilla, la lectura suele ser exacta o quedarse a una décima de BPM. Con material tocado en directo, compruébalo de oído antes de fiarte. En ambos casos no se sube nada, así que puedes analizar una promo que todavía no has publicado.',
    },
  ],
  ui: {
    suffix: 'bpm',
    tempo: 'Tempo',
    bpmUnit: 'pulsos por minuto',
    measuring: 'Midiendo',
    reading: 'Lectura',
    whenToCount: 'Cuándo contarlo así',
    halfName: 'Medio tiempo',
    halfWhen:
      'Cuéntalo así para drum and bass, jungle y cualquier tema en el que marcarías el pulso un golpe sí y otro no.',
    mainName: 'Detectado',
    mainWhen: 'La separación entre golpes que mejor se repite, llevada al rango de 70 a 180.',
    doubleName: 'Doble tiempo',
    doubleWhen:
      'Cuéntalo así para hip-hop lento y baladas, donde el pulso que sientes es la mitad de la rejilla programada.',
    whereTitle: 'Dónde medir',
    whereHint: 'Arrastra sobre la forma de onda para elegir una parte.',
    selectionOnly: 'Medir solo la selección',
    selectionOnlyHint:
      'Útil cuando una intro, un final o un puente desvían el resultado. Actívalo y selecciona ocho compases de batería estable.',
    noneLabel: 'No se encontró tempo',
    noneText:
      'Nada en este audio se repite con la regularidad suficiente para medirlo. Es normal en la voz hablada, la música ambiental y las voces sin acompañamiento.',
    highLabel: 'Confianza alta',
    highText:
      'Una separación entre golpes destacó con claridad sobre todas las demás. En música producida sobre una rejilla, una lectura así suele ser exacta.',
    fairLabel: 'Confianza media',
    fairText:
      'El pulso está, pero no es del todo regular, como en una toma en directo. La cifra debería acertar con un margen de un BPM más o menos.',
    unclearLabel: 'Poco claro',
    unclearText:
      'Ninguna separación destacó, así que toma esto como una estimación. Prueba de nuevo con el interruptor de abajo sobre una parte con un pulso estable y audible.',
  },
  prose: `<h2>Cómo encuentra un programa el pulso de una canción</h2>
<p>Un pulso no es algo que esté guardado en un archivo de audio. En los datos no hay ninguna marca que diga «aquí suena el bombo». Solo hay una larga lista de valores de muestra. Para detectar los BPM de una canción hay que deducir el pulso a partir de cómo cambia la energía de esas muestras con el tiempo.</p>
<p>El primer paso es una <strong>envolvente de ataques</strong>. El archivo se corta en tramos de 10 milisegundos, se mide la energía de cada uno y se guarda la diferencia entre tramos seguidos solo cuando es positiva. Ese detalle es lo que hace funcionar el método: un golpe de batería es una subida brusca de energía y la caída posterior es un descenso, así que al quedarse solo con las subidas la forma de onda continua se convierte en algo muy parecido a una lista de golpes.</p>
<p>El segundo paso es la <strong>autocorrelación</strong>. La señal de ataques se compara con una copia de sí misma desplazada hacia delante, una vez por cada separación de pulso posible. Cuando el desplazamiento coincide con el periodo real, los picos caen sobre los picos y la puntuación sube. El desplazamiento con mejor puntuación es el periodo del pulso, y 60 dividido entre él da los pulsos por minuto. La distancia entre esa mejor puntuación y la media de todas las demás es lo que indica la línea de confianza.</p>
<h2>Errores de octava: por qué 87 y 174 son la misma respuesta</h2>
<p>La autocorrelación tiene un punto débil estructural. Si los ataques se repiten cada medio segundo, también se repiten cada cuarto de segundo y cada segundo entero, así que esos desplazamientos también puntúan alto. El algoritmo no tiene opinión musical sobre cuál llamarías tú el tempo: los tres describen la misma rejilla. Esto se llama error de octava, y lo tienen todos los detectores de tempo, también los que vienen dentro de los programas de producción profesionales.</p>
<p>La solución habitual, que es la que se usa aquí, es llevar la respuesta al rango donde está casi toda la música, más o menos de 70 a 180 BPM. Acierta muchas más veces de las que falla, y cuando falla lo hace en sitios previsibles: el drum and bass va de verdad a 174, no a 87, y un tema de hip-hop lento programado a 140 normalmente se cuenta a 70. Por eso las filas de medio tiempo y doble tiempo aparecen junto a la cifra principal en lugar de estar ocultas. Elige la que coincida con cómo marcarías el ritmo con el pie.</p>
<h2>Cuándo el número no significa nada</h2>
<p>Hay material que no tiene un tempo medible, y un detector que devuelve una cifra segura de todos modos te está engañando. El piano solo con pedal, las cuerdas de orquesta, los fondos ambientales, la voz hablada y las voces sin acompañamiento no tienen los ataques marcados de los que depende la envolvente. Tampoco sirve un audio con muchos aplausos o ruido de público, que llena la envolvente de subidas que no tienen nada que ver con el pulso.</p>
<p>Las grabaciones en directo son una versión más suave del mismo problema. Un batería humano se desvía uno o dos puntos porcentuales a lo largo de una canción, así que el pico de correlación se ensancha y la respuesta pasa a ser una media en lugar de un valor exacto. Si necesitas ajustar el tempo de una grabación en directo, mide una parte corta y estable con el interruptor de selección y toma el resultado como punto de partida para <a href="/tempo-changer">cambiar el tempo sin cambiar el tono</a>, no como un dato cerrado.</p>`,
} satisfies ToolLocale<Ui>;
