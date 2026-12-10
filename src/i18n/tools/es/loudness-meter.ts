import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/loudness-meter.strings';

export default {
  slug: 'medidor-lufs',
  name: 'Medidor LUFS',
  title: 'Medidor LUFS online gratis: sonoridad y pico real',
  description:
    'Medidor LUFS online gratis: mide la sonoridad integrada, el rango y el pico real de tu audio en el navegador, sin subir el archivo y sin registro.',
  tagline: 'Mide los LUFS y el pico real de tu audio y compáralos con cada plataforma.',
  short: 'Mide los LUFS, el rango de sonoridad y el pico real frente a cada plataforma.',
  keywords: [
    'medidor lufs',
    'medidor lufs online',
    'medir lufs online',
    'medir lufs de una canción',
    'medir lufs de una cancion',
    'sonoridad',
    'true peak',
    'pico real',
    'ebu r128',
  ],
  steps: [
    'Suelta el archivo en la página. La medición empieza sola en cuanto el audio se decodifica y tarda uno o dos segundos con una canción completa.',
    'Lee primero la sonoridad integrada. Esa cifra en LUFS es la que cada plataforma de streaming compara con su objetivo, y decide si van a bajar el volumen de tu archivo.',
    'Comprueba el pico real (true peak). Si pasa de -1 dBTP, el archivo puede saturar al codificarlo a MP3 o AAC, aunque nunca saturara en tu editor.',
    'Compara la tabla con la plataforma donde vas a publicar y usa la herramienta para normalizar audio para llevar el archivo a ese objetivo sin que el pico pase del techo.',
  ],
  faq: [
    {
      q: '¿Qué son los LUFS y por qué no usar dB sin más?',
      a: 'Los LUFS miden la sonoridad ponderada según cómo oye el oído humano, promediada en todo el programa y con los silencios excluidos para que las pausas no bajen la lectura. Una lectura de pico en dB solo te dice la altura de la muestra más alta, y eso se parece poco a lo fuerte que suena algo. Dos archivos pueden tener el mismo pico de 0 dBFS y diferenciarse en 12 LUFS.',
    },
    {
      q: '¿Por qué mi programa de audio da un número algo distinto?',
      a: 'Casi siempre por las puertas de exclusión o por una ventana de medición distinta. Este medidor aplica la norma ITU-R BS.1770-4 con las dos puertas (la absoluta en -70 LUFS y la relativa 10 LU por debajo de la media sin puerta), que es lo que usan Spotify, YouTube y las plataformas de pódcast. Un medidor sin la puerta relativa lee más bajo en material con pasajes tranquilos. Las diferencias de menos de unos 0,3 LU son normales y no tienen importancia.',
    },
    {
      q: 'El pico real es más alto que el pico de muestra. ¿Es un error?',
      a: 'No, y es justo la razón de que exista el pico real. El audio digital guarda muestras sueltas, pero al reproducirlo se reconstruye una curva continua entre ellas, y esa curva puede subir por encima de todas las muestras por las que pasa. Este medidor sobremuestrea cuatro veces para estimar el pico reconstruido. Un archivo con un pico de muestra de 0,0 dBFS y un pico real de +0,8 dBTP va a saturar en algunos equipos.',
    },
    {
      q: '¿Qué es el rango de sonoridad y cuánto debería tener el mío?',
      a: 'El rango de sonoridad, en LU, es la distancia entre las partes tranquilas y las fuertes del programa, medida entre el percentil 10 y el 95 de bloques de tres segundos. No hay un valor correcto, solo valores que no encajan en un contexto: un máster de pop actual está en torno a 3 a 6 LU, un pódcast en torno a 5 a 8 y una grabación de orquesta por encima de 15. Un pódcast con un rango de 18 LU es imposible de escuchar en el coche.',
    },
    {
      q: '¿Más fuerte es mejor?',
      a: 'Ya no, desde que la normalización viene activada por defecto. Si masterizas cuatro decibelios por encima del objetivo, la plataforma baja el archivo cuatro decibelios al reproducirlo, y lo único que has conseguido es aplastar la dinámica sin ganar sonoridad percibida. Lo único que conviene evitar es quedarse muy por debajo del objetivo en YouTube, que baja los archivos fuertes pero nunca sube los flojos.',
    },
    {
      q: '¿Mide todo el archivo o solo una parte?',
      a: 'Todo el archivo, que es lo que significa sonoridad integrada. Los bloques más silenciosos que las puertas quedan fuera de la media, así que un silencio largo al principio o un fundido al final no desvían el resultado. El rango de sonoridad y las dos cifras de pico también se calculan sobre el archivo entero.',
    },
    {
      q: 'Mi archivo aparece como silencio o no muestra ningún número.',
      a: 'Pasa cuando todos los bloques de 400 ms quedan por debajo de la puerta absoluta de -70 LUFS. El archivo está en silencio de verdad o es tan flojo que no se distingue del silencio. Mira la forma de onda encima de la lectura. Si se ve plana, lo que falló fue la grabación, no la medición.',
    },
  ],
  ui: {
    suffix: 'medido',
    integratedLabel: 'Sonoridad integrada',
    integratedNote: 'Media con puertas de todo el archivo',
    rangeLabel: 'Rango de sonoridad',
    rangeNote: 'Distancia entre pasajes tranquilos y fuertes',
    truePeakLabel: 'Pico real',
    truePeakNote: 'Pico reconstruido, sobremuestreo x4',
    samplePeakLabel: 'Pico de muestra',
    samplePeakNote: 'La muestra más alta del archivo',
    ebuName: 'EBU R128, televisión y radio',
    overTime: 'Sonoridad a lo largo del tiempo',
    momentary: 'Momentánea',
    integrated: 'Integrada',
    peakTitle: 'El pico real supera -1 dBTP',
    platform: 'Plataforma',
    target: 'Objetivo',
    difference: 'Diferencia',
    whatHappens: 'Qué le pasa a tu archivo',
    waiting: 'Esperando una medición',
    linksBefore: 'Para llevar el archivo a cualquiera de estos objetivos sin que el pico real pase de su techo, usa la herramienta para',
    normalizerLink: 'normalizar audio',
    linksMiddle:
      '. Aplica la misma medición BS.1770 en sentido inverso. Tienes la referencia completa, con los techos de pico y lo que hace cada servicio con los archivos que no cumplen, en la página de',
    targetsLink: 'objetivos de sonoridad',
    linksAfter: 'de este sitio.',
    verdictNone: 'No hay nada medible en este archivo.',
    verdictOn: 'En el objetivo. No hay nada que cambiar.',
    verdictLoud: '{lu} LU demasiado fuerte. La normalización al reproducir lo bajará esa cantidad.',
    verdictQuiet: '{lu} LU por debajo del objetivo. Algunos servicios lo suben y otros no.',
    markSpotify: 'Spotify, YouTube',
    markApple: 'Apple, pódcast',
    markEbu: 'EBU R128',
    measuringLoudness: 'Midiendo la sonoridad',
    peakBody:
      'La forma de onda reconstruida llega a {peak} dBTP, por encima del techo de -1 dBTP que piden todas las plataformas de streaming. Puede aguantar como WAV y aun así saturar al codificarse a MP3 o AAC. Normalizar con un techo de pico lo arregla.',
    captionFlat:
      'El nivel apenas se mueve (rango de {lu} LU), así que la cifra integrada describe todo el archivo. Es lo típico de una pista masterizada o muy comprimida.',
    captionWide:
      'El nivel varía mucho (rango de {lu} LU). La cifra integrada es la media de pasajes muy distintos, así que al normalizar a un objetivo las partes fuertes y las tranquilas seguirán muy separadas.',
    captionMid:
      'Un rango de {lu} LU: algo de movimiento entre pasajes, lo normal en música que no se ha aplastado del todo.',
  },
  prose: `<h2>Qué mide de verdad la sonoridad integrada</h2>
<p>Los medidores de pico responden a una pregunta que nadie se hace. Saber que la muestra más alta de un archivo llegó a -0,1 dBFS no dice casi nada de lo fuerte que suena, porque la sonoridad depende de la energía a lo largo del tiempo y de qué frecuencias llevan esa energía. Una canción con muchos graves y otra muy brillante pueden tener el mismo pico y sonar con cuatro decibelios de diferencia.</p>
<p>Un medidor LUFS que sigue la norma ITU-R BS.1770 lo resuelve en tres pasos. Primero aplica la ponderación K: un realce de agudos que imita el efecto de una cabeza humana dentro de un campo sonoro, seguido de un filtro de paso alto que elimina los retumbos que no aportan nada a la sonoridad percibida. Después mide la energía cuadrática media en bloques de 400 milisegundos que se solapan un 75 %. Por último aplica las puertas: los bloques por debajo de -70 LUFS se descartan como silencio, y los que quedan más de 10 LU por debajo de la media del resto también se descartan.</p>
<p>Esa segunda puerta es la que se olvida quien programa su propio medidor. Sin ella, una canción con estrofas largas y tranquilas mide mucho menos de lo que suena, y si normalizas según la cifra sin puerta, las partes fuertes quedan demasiado fuertes. El resultado con puertas es lo que calculan Spotify, YouTube, Apple y todas las plataformas de pódcast, y por eso es lo que muestra esta página.</p>
<h2>Dos picos y la distancia entre ellos</h2>
<p>El pico de muestra es el valor absoluto más grande guardado en el archivo. El pico real (true peak) es una estimación del valor más alto que alcanza la señal cuando un convertidor reconstruye la forma de onda continua que pasa por esas muestras, y esa curva puede pasarse de todas ellas. El sobremuestreo por cuatro que se usa aquí capta casi toda la diferencia.</p>
<p>Esa distancia importa porque de ahí sale la distorsión que nadie sabe explicar. Un máster que marca exactamente 0,0 dBFS en un editor puede medir +0,9 dBTP, saturar en el convertidor de un teléfono y saturar todavía más cuando un codificador MP3 o AAC ha movido la forma de onda. La codificación con pérdida no conserva los picos; conserva cómo suenan las cosas, y la salida decodificada suele pasarse medio decibelio o más de la entrada. Por eso todos los objetivos de las plataformas fijan un techo por debajo de cero, normalmente -1 dBTP, y ese techo es un seguro, no una manía. Tienes todos los valores en la página de <a href="/loudness-targets">objetivos de sonoridad</a>.</p>
<h2>Cómo leer la tabla de comparación</h2>
<p>La columna de diferencia es tu sonoridad medida menos el objetivo de la plataforma. Un número positivo significa que el archivo suena más fuerte de lo que quiere la plataforma, y la normalización al reproducir lo bajará esa cantidad. No se estropea nada cuando pasa eso. Pero si comprimiste mucho para llegar a ese nivel, renunciaste a rango dinámico y no recibiste nada a cambio.</p>
<p>Un número negativo significa que el archivo es más flojo que el objetivo. Lo que pasa después depende del servicio. Spotify sube las canciones flojas, pero solo para quien escucha con el ajuste «Alto»; YouTube nunca sube nada, así que quedarse corto ahí te hace perder sonoridad frente a todo lo demás de la plataforma. Con medio decibelio arriba o abajo no hay nada que corregir ni ninguna diferencia audible que ganar. Si tienes que corregir, <a href="/audio-normalizer">normaliza el audio</a> al objetivo que te interese.</p>`,
} satisfies ToolLocale<Ui>;
