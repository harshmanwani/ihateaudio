import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/crossfade-joiner.strings';

export default {
  slug: 'crossfade-audio',
  name: 'Unir canciones con crossfade',
  title: 'Crossfade audio: unir canciones con fundido cruzado',
  description:
    'Une canciones con un crossfade de igual potencia, sin bajón de volumen en las transiciones. Gratis, sin registro y sin subir nada: funciona en tu navegador.',
  tagline: 'Une varias pistas para que cada una entre mientras la anterior se desvanece.',
  short: 'Une canciones con transiciones suaves: cada pista entra mientras la otra sale.',
  keywords: [
    'crossfade audio',
    'fundido cruzado',
    'unir canciones con transiciones',
    'crossfade audio online',
    'unir canciones con crossfade',
    'mezclar canciones con transición',
    'crossfade online',
  ],
  steps: [
    'Suelta los archivos que quieres enlazar. Se decodifican en tu equipo, así que un grupo de canciones completas se abre tan rápido como un grupo de clips, y «Añadir archivos» trae más sin alterar el orden que ya fijaste.',
    'Colócalos en orden de reproducción. Arrastra una fila por su asa o muévela con los botones de subir y bajar, que también funcionan con el teclado.',
    'Fija la duración del crossfade. Cada unión se solapa esa cantidad, así que el archivo final dura menos que la suma de las partes. El total en vivo te dice cuánto.',
    'Elige un formato y descarga. Cada unión se crea con una mezcla de igual potencia, así que el nivel se mantiene estable durante toda la transición.',
  ],
  faq: [
    {
      q: '¿Qué significa «igual potencia» y por qué no basta con bajar una pista mientras sube la otra?',
      a: 'Ese método más simple (igual ganancia) deja las dos pistas al 50 por ciento en el punto medio. Con material distinto se suma la potencia, no la amplitud, así que 0,5 más 0,5 da la mitad de la potencia inicial: un bajón audible de 3 dB justo en mitad de cada transición. Un crossfade de igual potencia usa curvas de coseno y seno, y como cos² más sin² siempre vale 1, la potencia total se mantiene constante de principio a fin. Oyes cómo una cosa se convierte en otra, sin un hueco en medio.',
    },
    {
      q: '¿Por qué el archivo final dura menos que la suma de las partes?',
      a: 'Porque las pistas se solapan en lugar de ponerse en fila. Cada unión resta una duración de crossfade al total, así que unir cuatro canciones de cuatro minutos con un crossfade de ocho segundos da 16 minutos menos tres veces ocho segundos: 15 minutos y 36 segundos. El total del panel ya lo tiene en cuenta.',
    },
    {
      q: '¿Cuánto debería durar el crossfade?',
      a: 'Para música de baile mezclada a tempo, de cuatro a doce segundos, que son más o menos de ocho a dieciséis compases a los tempos de club. Para ambientes y drones, de tres a cinco segundos, lo bastante largo para que ningún instante concreto sea la transición. Para voz y fragmentos de pódcast, de 0,3 a 1 segundo. Más que eso y tienes a dos personas hablando a la vez, que suena a error y no a transición.',
    },
    {
      q: '¿Ajusta los tempos o sincroniza los golpes?',
      a: 'No. El crossfade es solo una operación de nivel: no analiza el tempo, no detecta los tiempos fuertes y no estira nada. Si dos pistas van a tempos distintos, oirás los dos tempos a la vez durante el solape. Mide el tempo de cada una con el detector de BPM, iguálalos antes con la herramienta para cambiar el tempo y vuelve aquí.',
    },
    {
      q: '¿Qué pasa si el crossfade es más largo que uno de mis archivos?',
      a: 'El control no te deja llegar ahí. Cuando todo está decodificado, su máximo es la mitad de la duración de tu archivo más corto, porque un solape más largo que el propio archivo no tiene sentido: la pista empezaría a desvanecerse antes de terminar de entrar. Si necesitas un crossfade largo, lo que hay que cambiar es el archivo corto.',
    },
    {
      q: '¿Cuándo uso la herramienta normal para unir audios?',
      a: 'Siempre que el límite deba sonar como un límite. Las canciones de un álbum, los capítulos de un audiolibro, las tomas separadas y todo lo que lleva aplausos o anuncios entre fragmentos piden una unión seca, a veces con una pausa. Un crossfade es para material que debe sentirse continuo: sesiones, mezclas, bases de ambiente y montajes.',
    },
    {
      q: 'El solape suena hueco o metálico en lugar de suave.',
      a: 'Pasa cuando los dos archivos contienen el mismo material grabado o uno muy parecido, como dos exportaciones de una misma mezcla o dos tomas del mismo instrumento. Al solaparlos, las copias interfieren: algunas frecuencias se anulan y otras se refuerzan. Es un filtro de peine y suena metálico. El crossfade funciona mejor entre audios realmente distintos. Si los dos lados vienen de la misma fuente, usa un corte seco.',
    },
  ],
  ui: {
    suffix: 'crossfade',
    action: 'Descargar archivo con crossfade',
    dropTitle: 'Suelta los archivos que quieres enlazar',
    dropHint: 'elígelos todos a la vez, después puedes cambiar el orden',
    order: 'Orden y fundido',
    orderHint: 'Arrastra una fila o usa las flechas.',
    listLabel: 'Archivos para enlazar, en orden de reproducción',
    previewNote: 'El reproductor de arriba solo muestra el primer archivo. El resultado con crossfade se crea cuando descargas.',
    fade: 'Duración del crossfade',
    fadeNum: 'Duración del crossfade en segundos',
    endToEnd: 'Uno detrás de otro',
    overlap: '{n} × {fade} s de solape, {shorter} menos que la suma',
    dip: 'bajón de −3 dB, fundido recto',
    holds: 'el nivel se mantiene en la unión',
    outgoing: 'sale',
    incoming: 'entra',
    track: 'Pista {n}',
    trackGeneric: 'pista',
    oneFile: 'Un archivo. Añade más para enlazarlos.',
    totalOne: '{files} archivos · {length} tras {n} crossfade',
    totalOther: '{files} archivos · {length} tras {n} crossfades',
    moveUp: 'Subir {name}',
    moveDown: 'Bajar {name}',
  },
  prose: `<h2>Igual potencia, no igual ganancia</h2>
<p>Hay dos formas de pasar de un audio a otro con un fundido cruzado, y la obvia es la equivocada. Si solo quieres poner archivos uno detrás de otro, sin solape, usa la herramienta para <a href="/audio-joiner">unir audios</a>; esta es para transiciones. El crossfade de igual ganancia baja la pista que sale en línea recta mientras sube la que entra en la línea simétrica, así que a mitad de camino las dos están al 50 por ciento. Parece equilibrado, y lo es en amplitud. El problema es que el volumen que percibes sigue a la potencia, no a la amplitud, y con dos señales sin relación se suman las potencias. Mitad más mitad da la mitad de la potencia inicial: un hueco de 3 dB en mitad de cada transición.</p>
<p>Un crossfade de igual potencia sustituye las líneas rectas por un cuarto de coseno y un cuarto de seno. La pista que sale se multiplica por cos(t·π/2) y la que entra por sin(t·π/2) mientras <em>t</em> va de 0 a 1. Como cos² más sin² vale 1 para cualquier valor de t, la potencia sumada es constante durante todo el solape. Es el fundido cruzado que cualquier DAW usa por defecto con material distinto, y es el que se aplica en cada unión de esta herramienta.</p>
<p>La excepción que conviene conocer es el audio correlacionado: dos copias de la misma grabación o dos tomas de la misma parte. Ahí se suma la amplitud y no la potencia, así que la igual potencia da una <em>subida</em> de 3 dB en lugar de un bajón, además de un filtro de peine por la interferencia de dos señales casi idénticas. No es un ajuste que se pueda corregir: es la señal de que un crossfade no es la unión adecuada.</p>
<h2>La duración es la única decisión creativa</h2>
<p>Todo lo demás en un crossfade es aritmética, así que el criterio se pone en la duración. Una forma útil de pensarlo: cuánto tiempo quieres que quien escucha dude de qué pista está oyendo. En una sesión de baile, de ocho a dieciséis compases de duda son justamente el oficio, y a 128 BPM dieciséis compases son treinta segundos. Entre dos bases de ambiente, de tres a cinco segundos bastan para que ningún instante sea la costura.</p>
<p>La voz es el caso contrario. Dos voces solapadas durante más de un segundo dejan de sonar como una transición y empiezan a sonar como un error de edición, así que las uniones de pódcast y entrevistas piden entre 300 milisegundos y un segundo como mucho: lo bastante para quitar el clic y lo bastante corto para que nadie lo note.</p>
<h2>Lo que cuesta el solape</h2>
<p>Cada unión consume una duración de crossfade del tiempo total, porque el final de una pista y el principio de la siguiente ocupan los mismos segundos. Con <em>n</em> archivos hay <em>n</em>−1 uniones, así que el resultado dura la suma de las partes menos el crossfade multiplicado por <em>n</em>−1. Conviene revisarlo si buscas una duración concreta, y explica por qué un crossfade largo entre muchos clips cortos puede quitar una cantidad sorprendente de material.</p>
<p>También significa que el audio que queda dentro del solape deja de oírse por separado. Si los últimos ocho segundos de una pista tienen algo que necesitas oír con claridad, un crossfade de ocho segundos lo tapará con lo que venga después. Recorta las pistas con la herramienta para <a href="/audio-trimmer">cortar audio</a> para que las zonas que se solapan sean las que no te importa perder. Las intros y los finales suelen serlo, y para eso existen. Si solo necesitas que un audio entre o salga suavemente, la herramienta de <a href="/fade-in-out">fade in y fade out</a> es más directa.</p>`,
} satisfies ToolLocale<Ui>;
