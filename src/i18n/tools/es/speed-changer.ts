import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/speed-changer.strings';

export default {
  slug: 'cambiar-velocidad-audio',
  name: 'Cambiar la velocidad de un audio',
  title: 'Cambiar la velocidad de un audio: acelerar o ralentizar',
  description:
    'Acelera o ralentiza un audio o una canción de 0,25x a 4x, con o sin cambiar el tono, y mira la nueva duración. Gratis, sin registro y sin subir nada.',
  tagline: 'Acelera o ralentiza cualquier audio, con el tono libre como un disco o fijo como el original.',
  short: 'Acelera o ralentiza un audio o una canción, con o sin cambiar el tono.',
  keywords: [
    'cambiar velocidad audio',
    'acelerar audio',
    'ralentizar audio',
    'cambiar velocidad de una canción',
    'cambiar velocidad de una cancion',
    'acelerar audio online',
    'audio mas lento',
    'velocidad de reproduccion audio',
  ],
  steps: [
    'Arrastra un archivo de audio a la página o haz clic para buscarlo. Tu navegador lo decodifica y el archivo nunca sale de tu dispositivo.',
    'Fija la velocidad con el control deslizante o toca un preajuste. La nueva duración se actualiza mientras lo mueves, así que puedes apuntar a una duración concreta.',
    'Decide qué pasa con el tono. Con «Mantener el tono original» desactivado, toda la grabación sube o baja como un disco a la velocidad equivocada; actívalo y el tono se queda donde estaba.',
    'Escucha el resultado debajo de los controles. Los cambios de velocidad remuestreados se oyen al momento; el modo que conserva el tono se calcula al descargar, porque pide mucho más cálculo.',
    'Elige un formato y pulsa Descargar. El nombre del archivo indica la velocidad elegida, así que a 1,5x se guarda como cancion-1-5x.mp3.',
  ],
  faq: [
    {
      q: '¿Qué cambia exactamente «Mantener el tono original»?',
      a: 'Desactivado, la herramienta remuestrea: lee las mismas muestras a otra frecuencia, así que todas las frecuencias del archivo se mueven en la misma proporción. Activado, la herramienta estira el tiempo: corta el audio en ventanas de 46 ms que se solapan y las vuelve a montar con otra separación, así que el número de ciclos por segundo no cambia. La misma velocidad, dos sonidos completamente distintos.',
    },
    {
      q: '¿Por qué una voz suena a ardilla cuando la acelero?',
      a: 'Porque un cambio de velocidad simple multiplica todas las frecuencias por el factor de velocidad. A 1,5x una voz de 200 Hz pasa a 300 Hz, un salto de unos siete semitonos, y los formantes de la voz, las resonancias que hacen que suene como si saliera de una garganta de tamaño humano, suben con ella. Tu oído interpreta ese desajuste como una cabeza más pequeña. Al activar la conservación del tono, los formantes no se mueven.',
    },
    {
      q: '¿Hasta dónde puedo llevar la velocidad antes de que suene mal?',
      a: 'Los cambios remuestreados se mantienen limpios con cualquier proporción; solo suenan más agudos o más graves. El estiramiento que conserva el tono es el delicado. La voz aguanta más o menos entre 0,6x y 1,8x sin problemas. La música densa con transitorios marcados empieza a tener un ligero aleteo por encima de 1,4x o por debajo de 0,75x, porque el solapamiento tiene que reutilizar o descartar más material con esas proporciones.',
    },
    {
      q: '¿Cambiar la velocidad cambia el tamaño del archivo?',
      a: 'Cambia con la nueva duración, no con el número de velocidad. A 2x el archivo dura más o menos la mitad y ocupa más o menos la mitad con el mismo bitrate; a 0,5x se duplica. La estimación de la barra de exportación se basa en la duración original, así que tómala como una cifra aproximada hasta que el archivo esté listo.',
    },
    {
      q: '¿Puedo hacer que un clip dure exactamente un tiempo concreto?',
      a: 'Sí, con una cuenta. Divide la duración actual entre la que quieres y usa el resultado como velocidad. Una grabación de 3:20 que tiene que caber en 3:00 necesita 200 / 180, unos 1,11x. Escríbelo en la casilla numérica en lugar de arrastrar, y comprueba la nueva duración que aparece debajo del control deslizante.',
    },
    {
      q: '¿Por qué el modo que conserva el tono tarda más?',
      a: 'Remuestrear es una sola pasada de interpolación sobre las muestras. Estirar el tiempo hace una búsqueda de similitud para cada ventana de salida y compara miles de desplazamientos posibles para encontrar el que continúa la onda con más suavidad. Eso es lo que evita que el resultado suene metálico, y cuesta quizá un segundo o dos por cada minuto de audio estéreo.',
    },
    {
      q: '¿Puedo usarlo con un archivo de video?',
      a: 'No directamente: esta página solo trabaja con audio. Pasa antes el video por la herramienta para convertir video a audio, cambia aquí la velocidad y vuelve a juntarlo en tu editor. Recuerda que una pista de audio acelerada ya no coincidirá con la imagen salvo que el video se ajuste con el mismo factor.',
    },
  ],
  ui: {
    suffix: 'velocidad',
    speed: 'Velocidad',
    speedHint: '1x es el original. Por debajo de 1 es más lento, por encima de 1 es más rápido.',
    playbackSpeed: 'Velocidad de reproducción',
    playbackSpeedNum: 'Multiplicador de la velocidad de reproducción',
    presets: 'Preajustes',
    presetHalf: 'Mitad de velocidad',
    presetThreeQuarter: 'Tres cuartos de velocidad',
    presetOriginal: 'Velocidad original',
    presetOneQuarter: 'Una vez y cuarto la velocidad',
    presetOneHalf: 'Una vez y media la velocidad',
    presetDouble: 'Doble de velocidad',
    pitch: 'Tono',
    keepPitch: 'Mantener el tono original',
    pitchOff: 'Desactivado: el tono sube y baja con la velocidad, como en un disco.',
    pitchOn: 'Activado: el tono se mantiene. Se calcula al descargar, no en la vista previa.',
    newLength: 'Nueva duración',
    lengthEmpty: 'Carga un archivo para ver la nueva duración.',
    lengthUnchanged: 'Sin cambios, {time}.',
    lengthWas: 'Antes: {time}.',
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
    noChange: 'sin cambio',
    intervalUp: '{interval} hacia arriba',
    intervalDown: '{interval} hacia abajo',
    octavesUp: '{n} octavas hacia arriba',
    octavesDown: '{n} octavas hacia abajo',
    semitones: '{n} semitonos',
    mapNow: 'Ahora',
    mapAfter: 'Después',
    mapSame: 'igual',
    mapOctave: '{n} oct',
    mapHeld: 'fijo',
    mapWouldHaveBeen: 'habría sido {pitch}',
  },
  prose: `<h2>Dos formas distintas de cambiar la velocidad</h2>
<p>Un control de velocidad parece un solo ajuste, pero por debajo hay dos operaciones sin relación entre sí que no suenan nada parecido. Esta herramienta hace las dos, y el interruptor del tono decide cuál usas. Si lo que buscas es cambiar el tempo de una canción sin tocar su tonalidad, también tienes la herramienta para <a href="/tempo-changer">cambiar el tempo sin cambiar el tono</a>.</p>
<p>La primera es el <strong>remuestreo</strong>. Las muestras se leen a una frecuencia distinta de la que se grabaron, exactamente como poner a 45 rpm un disco hecho para 33. Todo el archivo se mueve a la vez: a 2x todas las frecuencias se duplican, lo que es una subida de exactamente una octava. A 1,5x el tono sube unos siete semitonos, una quinta justa. No se inventa ni se descarta nada, así que el resultado es matemáticamente limpio con cualquier proporción. Simplemente suena como otra grabación.</p>
<p>La segunda es el <strong>estiramiento de tiempo</strong>. El audio se corta en ventanas de unos 46 milisegundos que se solapan y se vuelven a colocar con otra separación: más juntas para acelerar, más separadas para ralentizar. Como cada ventana sigue conteniendo la onda original a su frecuencia original, el tono no se mueve. Lo difícil es unir las ventanas: si se juntan con la fase equivocada se oye una aspereza en cada unión. La solución es buscar, alrededor de cada posición, el desplazamiento en el que la onda continúa mejor lo que ya se ha escrito, y por eso este modo necesita cálculo de verdad y no una sola pasada.</p>
<h2>Qué modo te conviene</h2>
<p>Deja la conservación del tono <em>desactivada</em> cuando el cambio de tono es lo que buscas: audios acelerados para memes, versiones ralentizadas, efectos de voz grave o aguda, o diseño de sonido en el que quieres que un golpe suene más bajo. También es la opción honesta para todo lo corto y percusivo, porque no hay defectos de estiramiento de los que preocuparse. Para el efecto lento con reverberación ya montado, prueba <a href="/slowed-reverb">slowed + reverb</a>; para el efecto rápido y agudo, <a href="/nightcore-maker">hacer nightcore</a>.</p>
<p>Actívala para todo lo que vayas a escuchar por la información: clases, pódcast, audiolibros, entrevistas que estás transcribiendo o una pista de acompañamiento para tocar encima. La voz a 1,4x con el tono fijo resulta cómoda para la mayoría de la gente tras un minuto de adaptación. La misma voz a 1,4x remuestreada se entiende, pero cansa, porque tu cerebro corrige a la vez una voz que se ha ido a un registro que no es el suyo.</p>
<h2>Qué número elegir</h2>
<p>Para la voz, 1,25x casi no se nota: la mayoría de los oyentes dejan de percibirlo en una frase. A 1,5x hace falta atención, pero funciona con material conocido. Por encima de 2x la comprensión cae rápido, porque las consonantes se acortan más de lo que el oído necesita para distinguirlas. En la otra dirección, 0,75x es el ajuste habitual para transcribir una grabación poco clara, y 0,5x es más o menos lo más lento que la voz suena natural antes de volverse arrastrada.</p>
<p>Para la música, recuerda que reducir la velocidad a la mitad baja el tono una octava entera y duplicarla lo sube una. Si quieres un cambio menor con el tiempo intacto, la herramienta adecuada es la de <a href="/pitch-shifter">cambiar el tono de un audio</a>; si quieres cambiar el tiempo con la tonalidad intacta, usa la de cambiar el tempo, que es el mismo motor de estiramiento expresado como porcentaje.</p>`,
} satisfies ToolLocale<Ui>;
