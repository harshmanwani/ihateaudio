import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/dynamic-compressor.strings';

export default {
  slug: 'compresor-de-dinamica',
  name: 'Compresor de dinámica',
  title: 'Compresor de dinámica online gratis para voz y música',
  description:
    'Compresor de dinámica online: iguala las partes fuertes y suaves de una voz o una canción con umbral, ratio, ataque y release. Gratis y sin subir nada.',
  tagline: 'Iguala una grabación que pasa de gritos a susurros, con los controles de un compresor de estudio.',
  short: 'Iguala las partes fuertes y suaves de una voz o una canción con un compresor de estudio.',
  keywords: [
    'compresor de dinámica',
    'compresor de audio para voz',
    'compresor de rango dinámico',
    'compresor dinámico de audio',
    'compresor dinamico online',
    'compresor de voz online',
    'comprimir dinamica audio',
  ],
  steps: [
    'Arrastra la grabación a la página. El reproductor suena con el resultado comprimido, así que oyes cada cambio al momento frente al archivo con el que empezaste.',
    'Empieza con un preajuste. «Voz / pódcast» sirve para cualquier cosa hablada; «Suave» es el punto de partida menos destructivo para la música.',
    'Mueve el umbral hasta que los momentos fuertes queden atrapados y los suaves se queden como están, y después ajusta la ratio para decidir con qué firmeza se sujetan.',
    'Da carácter con el ataque y el release: un ataque más lento conserva la pegada de las consonantes y los transitorios, y un release más largo evita que el nivel bombee entre palabras.',
    'Sube la ganancia de compensación para devolver todo el archivo a un nivel útil, elige un formato y pulsa Descargar.',
  ],
  faq: [
    {
      q: '¿Qué fija exactamente el umbral?',
      a: 'El nivel a partir del cual el compresor empieza a trabajar. Todo lo que está por debajo pasa sin tocar; todo lo que está por encima se baja según la ratio. Bajar el umbral significa que se procesa más parte de la grabación, y por eso los umbrales muy bajos sobre material suave suenan aplastados en lugar de controlados.',
    },
    {
      q: '¿Qué ratio uso?',
      a: 'Para la voz, de 3:1 a 5:1 iguala la locución sin llamar la atención. Alrededor de 2:1 casi no se oye y sirve para cohesionar suavemente una mezcla. Por encima de unos 10:1 el compresor funciona como un limitador: nada pasa mucho del umbral, lo que va bien para controlar picos y mal para el tono.',
    },
    {
      q: '¿Por qué un ataque rápido apaga el sonido?',
      a: 'Porque los primeros milisegundos de un sonido llevan casi toda su identidad. Sujetarlo en 1 ms elimina el transitorio de cada consonante, cada golpe de batería y cada ataque de púa, y el resultado suena blando y lejano. Con un ataque de 15 a 30 ms el transitorio pasa y solo se comprime el cuerpo que viene detrás, lo que conserva la pegada.',
    },
    {
      q: 'Mi voz suena como si respirara entre palabras. ¿Qué es eso?',
      a: 'Es el bombeo, y lo causa un release demasiado corto. El compresor se recupera del todo en cada pausa, así que el ruido de la sala bajo la voz sube y baja de forma audible con cada sílaba. Lleva el release hacia 200 o 300 ms y el movimiento se vuelve demasiado lento para oírse como un efecto.',
    },
    {
      q: '¿Es lo mismo que normalizar?',
      a: 'No, y los dos resuelven problemas opuestos. Normalizar aplica una sola ganancia fija a todo el archivo y deja la dinámica exactamente como estaba. La compresión cambia la ganancia de forma continua según lo que hace la señal, y eso es lo que reduce la distancia entre las partes fuertes y las suaves. Comprime primero si lo necesitas y después normaliza.',
    },
    {
      q: '¿Para qué sirve la rodilla?',
      a: 'Controla lo brusco que entra la ratio alrededor del umbral. Una rodilla dura de 0 dB significa que el compresor está totalmente apagado un decibelio por debajo y totalmente activo un decibelio por encima, y eso se oye en el material que se mueve cerca de la línea. Una rodilla suave de 10 dB o más introduce la ratio poco a poco y va bien con la voz y las fuentes acústicas.',
    },
    {
      q: '¿Comprimo antes o después de quitar los silencios?',
      a: 'Quita primero los silencios. Un eliminador de silencios trabaja con un umbral de nivel, y la compresión sube las partes suaves, incluido el ruido de la sala, lo que puede llevar el ruido de fondo por encima de ese umbral e impedir que se detecten las pausas. Primero corta, después comprime y al final fija el nivel.',
    },
  ],
  ui: {
    suffix: 'comprimido',
    title: 'Compresor',
    titleHint: 'La curva muestra lo que tus ajustes hacen realmente a un nivel.',
    factMaterial: 'Tu material',
    factReduction: 'Reducción de ganancia',
    factOut: 'Salida, tras la compensación',
    factPeak: 'Pico al exportar',
    preset: 'Preajuste',
    presetVoice: 'Voz / pódcast',
    presetMusic: 'Música',
    presetGentle: 'Suave',
    presetHeavy: 'Fuerte',
    presetCustom: 'Personalizado',
    threshold: 'Umbral',
    thresholdAria: 'Umbral en decibelios',
    thresholdHint:
      'Donde el compresor empieza a trabajar. Lo que suena más fuerte se baja; lo que suena más suave pasa sin cambios.',
    ratio: 'Ratio',
    ratioAria: 'Ratio de compresión',
    ratioHint:
      'Con qué firmeza se sujeta. A 4:1, cuatro decibelios por encima del umbral salen como uno. Por encima de 10:1 tienes un limitador.',
    attack: 'Ataque',
    attackAria: 'Tiempo de ataque en milisegundos',
    attackHint:
      'Cuánto espera antes de actuar. Un ataque rápido quita la pegada de las consonantes y los golpes de batería; de 15 a 30 ms la conserva.',
    release: 'Release',
    releaseAria: 'Tiempo de release en milisegundos',
    releaseHint:
      'Cuánto tarda en soltar. Si es demasiado corto, el ruido de fondo respira entre palabras; si es demasiado largo, un solo momento fuerte baja todo lo que viene después.',
    knee: 'Rodilla',
    kneeAria: 'Ancho de la rodilla en decibelios',
    kneeHint:
      'Lo gradual que entra la ratio alrededor del umbral. Con 0 dB cambia de golpe; con 10 dB o más entra poco a poco y va bien con las voces.',
    makeup: 'Ganancia de compensación',
    makeupAria: 'Ganancia de compensación en decibelios',
    makeupHint:
      'La compresión baja los picos, y esto devuelve el nivel. Unos dos tercios de la reducción de ganancia dejan el archivo tan fuerte como estaba; la reducción completa puede saturar un archivo fuerte.',
    curveThreshold: 'umbral',
    clipFix: 'Baja la ganancia de compensación {by} dB, hasta {to}.',
    clipOver: 'El archivo exportado llega a {peak} de pico, así que va a saturar. {fix}',
    clipNear: 'El archivo exportado llega a {peak} de pico, lo bastante cerca como para saturar al codificarlo. {fix}',
    noteIdle:
      'El umbral está por encima del nivel de esta grabación, así que no se comprime nada. Bájalo hasta que el punto cruce el codo de la curva.',
    noteHeavy:
      'Más de 12 dB de reducción es un efecto fuerte y no una corrección. Cuenta con oír cómo trabaja.',
    noteNormal:
      'El punto marca dónde está esta grabación en la curva, y la caída respecto a la línea discontinua es lo que pierde.',
  },
  prose: `<h2>Qué hace realmente un compresor</h2>
<p>Un compresor de dinámica no reduce el tamaño del archivo; para eso está la herramienta para <a href="/audio-compressor">comprimir audio</a>. Es un control de volumen automático con una regla. Vigila el nivel de la señal, y cada vez que ese nivel supera el <strong>umbral</strong>, baja la señal. No del todo, solo en la proporción que fija la <strong>ratio</strong>. A 4:1, cuatro decibelios de entrada por encima del umbral salen como uno. Por debajo del umbral no pasa nada, así que los pasajes suaves salen exactamente como entraron.</p>
<p>La consecuencia es que la distancia entre las partes más fuertes y las más suaves de la grabación se reduce. Ese es todo el objetivo. Un archivo en el que alguien se acerca al micrófono y luego se aleja no sirve, no porque sea demasiado fuerte o demasiado suave, sino porque es las dos cosas en el mismo archivo. Baja los picos, usa después la <strong>ganancia de compensación</strong> para subirlo todo, y las partes suaves terminan más fuertes de lo que empezaron mientras las fuertes quedan más o menos donde estaban.</p>
<h2>Ataque y release, los dos ajustes que más se confunden</h2>
<p>El ataque es cuánto espera el compresor antes de actuar cuando la señal cruza el umbral. El release es cuánto tarda en soltar después. Los dos se miden en milisegundos, y los dos cambian el carácter de una grabación mucho más que la ratio.</p>
<p>Un ataque muy rápido, de uno a tres milisegundos, atrapa el transitorio inicial de cada consonante, cada golpe de batería y cada ataque de púa. En ese transitorio está casi toda la claridad que percibimos, y por eso el material muy comprimido suena blando y lejano. Con un ataque de 15 a 30 ms el transitorio se escapa y solo se comprime el cuerpo del sonido que viene detrás, lo que controla el nivel y conserva la pegada.</p>
<p>El release es de donde salen los defectos audibles. Si es demasiado corto, el compresor se recupera del todo en cada pausa y el ruido de la sala bajo la voz sube y baja con cada sílaba: el efecto que se suele llamar bombeo o respiración. Si es demasiado largo, nunca se recupera, y un solo momento fuerte mantiene bajo todo lo que viene después durante segundos. Para la voz, de 100 a 250 ms es un rango fiable. Para la música, un release más o menos al ritmo del tempo evita que el compresor luche contra el groove.</p>
<h2>Cuándo no comprimir</h2>
<p>Si el único problema es que un archivo suena bajo de principio a fin, la compresión no es la herramienta adecuada: eso es trabajo para <a href="/volume-booster">subir el volumen</a> o <a href="/audio-normalizer">normalizar el audio</a>, y no te cuesta nada de dinámica. Si una grabación es dinámica a propósito, como una interpretación clásica, un efecto de sonido o cualquier cosa en la que el contraste es el contenido, comprimirla elimina justo lo que la hacía funcionar. Y si vas a entregar a una plataforma de streaming, recuerda que normalizan la sonoridad al reproducir, así que comprimir más para sonar más fuerte no te hace sonar más fuerte. Te hace sonar más plano, al mismo volumen que todos los demás.</p>`,
} satisfies ToolLocale<Ui>;
