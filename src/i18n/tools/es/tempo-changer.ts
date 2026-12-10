import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/tempo-changer.strings';

export default {
  slug: 'cambiar-tempo',
  name: 'Cambiar el tempo sin cambiar el tono',
  title: 'Cambiar el tempo de una canción sin cambiar el tono',
  description:
    'Cambia el tempo de una canción sin cambiar el tono: ralentiza o acelera por porcentaje y ve los BPM nuevos. Gratis y sin subir el archivo.',
  tagline: 'Ralentiza o acelera una canción por porcentaje. El tono se queda donde está.',
  short: 'Ralentiza o acelera una canción para practicar, sin que cambie el tono.',
  keywords: [
    'cambiar tempo de una canción',
    'cambiar tempo de una cancion',
    'cambiar velocidad sin cambiar tono',
    'acelerar audio sin cambiar tono',
    'ralentizar canción sin cambiar tono',
    'cambiar bpm de una canción',
    'cambiar bpm de una cancion',
  ],
  steps: [
    'Suelta en la página la pista con la que quieres trabajar. Se decodifica en tu dispositivo, así que un ensayo o una mezcla sin publicar nunca sale de tu equipo.',
    'Ajusta el tempo como porcentaje del original. 100 % es sin cambios, 75 % son tres cuartos de la velocidad original y 120 % es una quinta parte más rápido.',
    'Si conoces el tempo de la grabación, escríbelo en la casilla de BPM. La herramienta te dice entonces a cuántos pulsos por minuto vas a tocar.',
    'Pulsa Escuchar el tempo para procesarlo. El resultado aparece en su propio reproductor debajo de los controles; estirar el audio es demasiado costoso para repetirlo en cada movimiento, así que se hace cuando lo pides.',
    'Descarga el resultado. Si solo necesitas un compás difícil, recórtalo antes con la herramienta para cortar audio.',
  ],
  faq: [
    {
      q: '¿Cambia la tonalidad si ralentizo la canción?',
      a: 'No. Ese es el motivo para usar esta herramienta en lugar de un control de velocidad. El audio se reconstruye a partir de ventanas solapadas colocadas a otros intervalos, así que cada nota conserva la frecuencia con la que se grabó. Una canción en Mi bemol sigue en Mi bemol al 70 %, y eso es lo que la hace útil para practicar.',
    },
    {
      q: '¿A qué porcentaje debo practicar?',
      a: 'El consejo habitual es el tempo más rápido al que puedes tocar el pasaje limpio, que para la mayoría empieza entre el 60 % y el 75 %. Sube en pasos de un 5 % cuando te salga limpio dos veces seguidas. Saltar del 60 % a la velocidad real suele traer de vuelta los mismos errores, porque el tiempo de los dedos se aprendió al tempo lento y no se adaptó desde él.',
    },
    {
      q: '¿Cuánto puedo ralentizar antes de que suene raro?',
      a: 'Hasta un 70 % casi cualquier material se mantiene bien. Entre el 50 % y el 70 % empiezas a oír un ligero emborronamiento en los platillos y las consonantes, porque el algoritmo repite más ventanas de las que reproduce. Por debajo del 50 % el efecto es evidente en todo lo que tenga ataques secos, aunque un instrumento solo o una voz limpia aguantan más que una mezcla densa.',
    },
    {
      q: '¿200 % significa el doble de rápido?',
      a: 'Sí. El porcentaje multiplica directamente la velocidad de reproducción: 200 % reduce la duración a la mitad y 50 % la duplica. Una canción de tres minutos al 80 % dura tres minutos y cuarenta y cinco segundos, porque la duración se divide por el porcentaje en lugar de multiplicarse por él.',
    },
    {
      q: '¿Puedo usarlo para igualar dos pistas en una mezcla?',
      a: 'Sí, y para eso sirve la casilla de BPM. Detecta o busca los dos tempos, divide el tempo de destino entre el de origen y escribe el resultado como porcentaje: pasar de 128 a 124 es un 96,9 %. Después aún tienes que alinear los primeros tiempos con la herramienta para cortar audio, pero el tempo se mantiene igual en toda la pista sin desviarse.',
    },
    {
      q: '¿Por qué a veces el resultado suena un poco metálico, como un flanger?',
      a: 'El estiramiento funciona solapando copias de la señal. Cuando dos copias solapadas están casi en fase, pero no del todo, interfieren de una forma que barre el espectro. La búsqueda de alineación quita casi todo ese efecto buscando el desplazamiento en el que las ondas coinciden mejor, pero no puede quitarlo entero en material con muchas notas a la vez. Cuanto menor es el cambio de tempo, menos interferencia queda.',
    },
    {
      q: '¿Es lo mismo que cambiar la velocidad con la conservación del tono activada?',
      a: 'Es el mismo motor, presentado de otra manera. La herramienta de velocidad trabaja con multiplicadores y ofrece los dos modos, con el tono unido a la velocidad o separado. Esta página trabaja con porcentajes, siempre conserva el tono y añade la lectura de BPM que piden los músicos. Usa la que encaje con tu forma de pensar el problema.',
    },
  ],
  ui: {
    suffix: 'tempo',
    tempo: 'Tempo',
    tempoHint: 'El tono se mantiene todo el rato. Solo cambia el tiempo.',
    tempoNum: 'Tempo como porcentaje del original',
    presets: 'Ajustes rápidos',
    presetPercent: '{n} por ciento',
    presetOriginal: '100 por ciento, el original',
    bpmLabel: 'BPM originales (opcional)',
    bpmPlaceholder: 'p. ej. 120',
    bpmEmpty: 'Escribe el tempo original para ver a qué tempo vas a tocar.',
    bpmBecomes: '{from} BPM pasan a {to} BPM.',
    newLength: 'Duración nueva',
    lengthEmpty: 'Carga un archivo para ver la duración nueva.',
    lengthUnchanged: 'Sin cambios, {time}.',
    lengthWas: 'Antes: {time}.',
    runLabel: 'Escuchar el tempo',
    runBusy: 'Estirando',
    runHint:
      'Estirar el audio es un cálculo pesado, así que se hace cuando lo pides y no en cada movimiento. La descarga funciona en los dos casos.',
    runDone: 'Listo. La versión estirada tiene su propio reproductor debajo; el original sigue arriba.',
    previewLabel: 'Estirado',
    bandSpeech: 'la voz hablada aguanta',
    bandMusic: 'seguro para música densa',
    mapNow: 'Ahora',
    mapAfter: 'Después',
    mapStretch: 'Estiramiento',
    mapQuality: 'calidad',
    mapUnchanged: 'sin cambios',
    mapFlutter: 'aquí puede oírse un temblor',
    mapClean: 'estiramiento limpio',
  },
  prose: `<h2>Por qué lo necesitas para practicar con una grabación</h2>
<p>Sacar una parte de oído a partir de un disco es una buena forma de aprender, hasta que el pasaje va más rápido que tus manos. La solución obvia es ralentizar la grabación, y antes eso significaba ralentizar la cinta, que baja también el tono. Un solo de guitarra reproducido en cinta a tres cuartos de velocidad suena unos cinco semitonos más grave. Tu digitación ya no coincide con lo que oyes, tu oído se entrena con intervalos equivocados y no puedes tocar encima con un instrumento afinado. Esta página cambia el tempo de una canción y deja el tono quieto; si quieres acelerar o ralentizar un audio con el tono unido a la velocidad, usa la herramienta para <a href="/speed-changer">cambiar la velocidad de un audio</a>.</p>
<p>El estiramiento que conserva el tono elimina ese problema. La grabación se queda en su tonalidad original a cualquier tempo, así que puedes guardar el metrónomo, tocar encima al 65 % y subir a medida que el pasaje se asienta. Todo lo que aprendes al tempo lento te sirve tal cual, porque las notas nunca cambiaron de sitio.</p>
<p>La misma propiedad sirve fuera de la sala de ensayo. Una música que tiene que encajar en un montaje de video puede ajustarse unos pocos puntos sin que nadie note un cambio de tonalidad. Dos tomas grabadas en días distintos a tempos un poco diferentes pueden igualarse. Una muestra puede encajar en una rejilla sin salirse del acorde al que pertenece. Si quieres saber el tempo de partida, el <a href="/bpm-detector">detector de BPM</a> te lo da en unos segundos.</p>
<h2>Cómo se hace el estiramiento</h2>
<p>La técnica es un solapamiento y suma con búsqueda de similitud, conocida como <strong>WSOLA</strong>. El audio se corta en ventanas de unos 46 milisegundos, cada una con un fundido de entrada y de salida en forma de coseno elevado. Para ralentizar la grabación, esas ventanas se escriben en la salida más separadas de lo que se leyeron; para acelerarla, más juntas. Como cada ventana sigue conteniendo la onda real a su frecuencia real, nada se transporta.</p>
<p>Lo difícil son las uniones. Dos ventanas colocadas una junto a otra con una fase cualquiera se anulan o se refuerzan de una forma que suena como un filtro de peine que pasa de largo. Por eso, antes de escribir cada ventana, el algoritmo mira un pequeño margen de posiciones de lectura cercanas y elige la que mejor continúa la onda ya escrita. Esa búsqueda es la razón de que el estiramiento tarde uno o dos segundos en lugar de ser instantáneo, y es la diferencia entre una herramienta útil para practicar y algo que suena como un CD rayado.</p>
<h2>Dónde están los límites</h2>
<p>Estirar es interpolar, y la interpolación no inventa nada. Con cambios moderados, más o menos del 75 % al 130 %, hay muy poco que inventar y el resultado es casi transparente. Si vas más lejos, el algoritmo tiene que repetir o descartar una parte cada vez mayor del material. En sonidos sostenidos no pasa nada. En los ataques sí: un golpe de caja estirado entre dos ventanas llega dos veces, muy débil, y se percibe como un golpe más blando, no como un golpe doble.</p>
<p>Si necesitas un cambio muy grande y el tono no importa, usa la herramienta para <a href="/speed-changer">cambiar la velocidad de un audio</a>: un remuestreo simple no deja artefactos a ninguna proporción. Si necesitas mover el tono y mantener el tiempo, esa es la herramienta para <a href="/pitch-shifter">cambiar el tono de un audio</a>. Esta página es para el caso intermedio, cuando lo que tiene que cambiar es el tiempo y la tonalidad no se puede mover. Para practicar solo un fragmento, recórtalo antes con la herramienta para <a href="/audio-trimmer">cortar audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
