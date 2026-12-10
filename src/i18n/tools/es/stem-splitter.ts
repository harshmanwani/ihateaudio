import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stem-splitter.strings';

export default {
  slug: 'separar-pistas',
  name: 'Separar las pistas de una canción',
  title: 'Separar las pistas de una canción: voz, batería y bajo',
  description:
    'Separa las pistas de una canción con IA: voz, batería, bajo y el resto. Gratis, sin registro y en tu navegador, sin subir la canción a ningún sitio.',
  tagline: 'Divide una canción en voz, batería, bajo y el resto, con IA en tu dispositivo.',
  short: 'Separa una canción en voz, batería, bajo y el resto, y escucha cada parte sola.',
  keywords: [
    'separar pistas de una canción',
    'separar pistas de una cancion',
    'separar instrumentos de una canción',
    'separar instrumentos de una cancion',
    'separar voz y música',
    'separar voz y musica',
    'separador de pistas online',
    'separador de pistas de audio',
    'stems',
  ],
  steps: [
    'Suelta la canción en la página y marca las pistas que de verdad quieres. Cada una es un modelo de IA distinto de 28 MB y una pasada distinta sobre el audio, así que pedir dos en lugar de cuatro reduce a la mitad la descarga y la espera.',
    'Recorta antes si solo necesitas una parte de la canción. La herramienta trabaja con lo que esté cargado, y separar un estribillo tarda una fracción de lo que tarda una canción entera.',
    'Pulsa «Separar en pistas». Las pistas se generan una detrás de otra y el contador de progreso te dice cuál se está procesando.',
    'Al terminar tienes un mezclador: reprodúcelo todo junto, silencia una parte o escucha una sola. Juzga la separación de oído antes de descargar nada, y después descarga pistas sueltas o una mezcla con el balance que hayas ajustado.',
  ],
  faq: [
    {
      q: '¿Cuánto tarda de verdad?',
      a: 'Más o menos la duración de la canción por cada pista que pidas, con un núcleo del procesador. Cuatro pistas de una canción de cuatro minutos son, por tanto, algo así como un cuarto de hora en un portátil, y menos si tu navegador puede usar varios núcleos. Es el coste real de trabajar en tu dispositivo y no en una tarjeta gráfica alquilada, y por eso las pistas se eligen una a una: casi todo el mundo quiere la batería o el bajo, no las cuatro.',
    },
    {
      q: '¿Por qué las cuatro pistas sumadas no dan el original?',
      a: 'Por dos razones, y la primera es intencionada. Cada modelo lee solo una parte del rango de frecuencias: el del bajo mira por debajo de unos 5,5 kHz, porque ahí es donde está el bajo y la resolución se aprovecha mejor ahí, y el modelo del «resto» se para en torno a 11 kHz. Lo que queda por encima de esos límites no está en ninguna pista. La segunda razón es que los cuatro modelos se entrenaron por separado y nunca tuvieron que ponerse de acuerdo, así que se solapan y discrepan en los bordes. Al sumarlos te acercas al original, pero no llegas exactamente a él.',
    },
    {
      q: '¿Qué pistas merecen la pena y para qué?',
      a: 'La batería y el bajo son las más fiables, porque las dos son muy reconocibles por su ritmo y su espectro y los modelos las encuentran con facilidad. La voz sale bien. El «resto» es la más floja, y no puede ser de otro modo: se define como todo lo que no son las otras tres, es decir, guitarras, teclados, cuerdas, metales y sintetizadores a la vez, identificados por exclusión y no por lo que son. Si lo que quieres es una pista sin el cantante, la herramienta para quitar la voz de una canción lo hace mejor que sumar tres pistas.',
    },
    {
      q: '¿Puedo sacar la guitarra sola?',
      a: 'Con estos modelos, no. La separación en cuatro pistas es un estándar que viene de una prueba de investigación, y el «resto» es el cajón donde cae todo lo demás. Hay modelos que aíslan un instrumento concreto, pero se entrenan uno por instrumento y serían otra descarga cada uno, para un resultado bastante menos fiable que el de estas cuatro.',
    },
    {
      q: 'Se ha quedado sin memoria a mitad.',
      a: 'Cuatro pistas significan guardar cuatro resultados de longitud completa, más el original, más los espectrogramas de trabajo. En una canción larga eso crece rápido, y el modelo del bajo es el que más memoria pide porque su transformada es la más grande. Pide menos pistas cada vez (se guardan por separado, así que puedes hacer la batería ahora y el bajo después sin volver a descargar nada) o recorta antes la canción.',
    },
    {
      q: '¿Son los mismos modelos que usan los artículos de investigación?',
      a: 'Sí. Es el conjunto de cuatro pistas de KUIELab del Music Demixing Challenge, y cada pista usa el tamaño de transformada con el que se entrenó, que es distinto en cada una: 6144 para la voz, 4096 para la batería, 16384 para el bajo y 8192 para el resto. Estos valores se confirmaron aquí midiendo, no suponiendo, porque un tamaño de transformada equivocado no da error: simplemente separa peor sin avisar.',
    },
  ],
  ui: {
    suffix: 'pista',
    title: 'Pistas',
    hint: 'Un modelo de IA y una pasada por pista. Elige solo las que necesites: es la diferencia entre unos minutos y un cuarto de hora.',
    vocals: 'Voz',
    drums: 'Batería',
    bass: 'Bajo',
    other: 'Resto',
    vocalsLower: 'voz',
    drumsLower: 'batería',
    bassLower: 'bajo',
    otherLower: 'resto',
    aiWhat:
      'Cada parte que marques es una descarga distinta de 28 MB, que después se guarda para que solo ocurra una vez. Son modelos de IA que han aprendido cómo suenan por separado una voz, una batería o un bajo, y funcionan en tu dispositivo, no en un servidor.',
    aiSpeed: 'Cuenta con más o menos la duración de la canción por cada parte que elijas.',
    runLabel: 'Separar en pistas',
    runBusy: 'Separando',
    runHint: 'No se descarga nada hasta que hayas escuchado el resultado.',
    runDone: 'Separado. Escucha las partes abajo y después descarga las que quieras.',
    settingUp: 'Preparando el estudio de IA',
    starting: 'Iniciando el motor',
    splitting: 'Separando',
    pickOne: 'Elige al menos una pista.',
    pickOneFirst: 'Elige antes al menos una pista.',
    costPaidOne: '{n} pista: {size} de descarga y después unos {duration} de proceso.',
    costPaidOther: '{n} pistas: {size} de descarga y después unos {duration} de proceso.',
    costFreeOne: '{n} pista: nada que descargar, unos {duration} de proceso.',
    costFreeOther: '{n} pistas: nada que descargar, unos {duration} de proceso.',
    stemProgress: '{stem}, {i} de {n}',
    separatingStem: 'Separando: {label}',
    downloadingStem: 'Descargando el modelo de {stem}',
    loadingStem: 'Cargando el modelo de {stem}',
    writingStem: 'Escribiendo la pista de {stem}',
    failedOneError:
      'No se pudo separar la pista de {stem}. Suele pasar cuando el navegador se queda sin memoria. Prueba con una parte más corta o cierra otras pestañas.',
    failedAllError:
      'No se pudo separar ninguna pista. Suele pasar cuando el navegador se queda sin memoria con una canción larga. Prueba a recortarla primero o pide menos pistas.',
    joiner: ' y ',
    failedOneNote:
      'No se pudo separar la pista de {stems}, así que falta abajo. El resto salió bien. Suele funcionar si pides solo esa pista o usas una parte más corta.',
    failedOtherNote:
      'No se pudieron separar las pistas de {stems}, así que faltan abajo. El resto salió bien. Suele funcionar si pides solo esas pistas o usas una parte más corta.',
  },
  prose: `<h2>Separar las pistas de una canción: qué obtienes y qué no</h2>
<p>Esta herramienta separa una canción en cuatro pistas: voz, batería, bajo y el resto. Es la que necesitas para separar voz y música y, además, cada instrumento base por su lado. Si solo quieres la pista sin voz, la herramienta para <a href="/vocal-remover">quitar la voz de una canción</a> da un resultado mejor; si solo quieres la voz, usa la de <a href="/acapella-extractor">extraer la voz de una canción</a>.</p>
<p>En un estudio, las pistas separadas son lo auténtico: las grabaciones reales, exportadas de la sesión antes de que nadie las mezclara. Son perfectas porque nunca llegaron a combinarse.</p>
<p>Lo que produce esta herramienta es una estimación de esas grabaciones, reconstruida a partir de la mezcla final por modelos de IA que han aprendido cómo suelen verse la batería, el bajo y las voces. Es útil de verdad, pero no es lo mismo. Si vas a hacer un remix oficial, pide las pistas reales. Si quieres aprender una línea de bajo, montar un mashup, tocar encima o entender qué hizo un productor, una estimación es más que suficiente.</p>
<h2>Por qué aquí importan más los límites de frecuencia</h2>
<p>Cada uno de estos modelos lee un número fijo de bandas de frecuencia, y como el tamaño de la transformada cambia de una pista a otra, también cambia el techo. El bajo se analiza con una ventana muy larga, que da una resolución excelente en los graves (justo lo que hace falta para distinguir una nota de bajo de un bombo) a cambio de cubrir solo la cuarta parte inferior del espectro. Nada por encima de unos 5,5 kHz aparece en la pista de bajo, y no pasa nada, porque nada de lo que quieres de un bajo está ahí arriba.</p>
<p>Se nota cuando vuelves a sumar las pistas y faltan los agudos. No es un fallo que haya que esquivar: estos modelos son así. Si necesitas el complemento exacto de una pista, resta esa pista del original tú mismo en lugar de sumar las otras tres.</p>
<h2>Cómo obtener un mejor resultado</h2>
<p>Parte de la mejor fuente que tengas. Un MP3 a 320 kbps o un archivo sin pérdida les dan a los modelos un detalle que un archivo a 128 kbps ya ha perdido, y parte de ese detalle es lo que distingue un charles de una «s» sibilante.</p>
<p>Separa una sección en lugar de la canción entera cuando puedas. No solo es más rápido: el resultado es idéntico, porque los modelos trabajan por bloques cortos y no recuerdan el resto de la canción, así que no pierdes nada por <a href="/audio-trimmer">cortar el audio</a> antes.</p>
<p>Espera que la batería sea lo más convincente que obtengas, y juzga la herramienta por la pista que de verdad necesitas, no por la más floja. Que el «resto» quede regular dice muy poco sobre si la batería está bien.</p>`,
} satisfies ToolLocale<Ui>;
