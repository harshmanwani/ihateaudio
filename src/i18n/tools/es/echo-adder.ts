import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/echo-adder.strings';

export default {
  slug: 'eco-audio',
  name: 'Añadir eco a un audio',
  title: 'Agregar eco a un audio online gratis: efecto delay',
  description:
    'Agrega eco a un audio en tu navegador: slapback, eco clásico o dub, con tiempo de retardo, realimentación y mezcla. Gratis y sin subir el archivo.',
  tagline: 'Añade repeticiones a cualquier audio, de un slapback corto a un eco dub.',
  short: 'Añade eco a un audio, de un slapback corto a repeticiones dub que no acaban.',
  keywords: [
    'agregar eco a un audio',
    'añadir eco a un audio',
    'anadir eco a un audio',
    'efecto eco audio online',
    'efecto delay',
    'delay online',
    'poner eco a un audio',
  ],
  steps: [
    'Suelta un archivo de audio en la página. Tu navegador lo decodifica en tu equipo, así que nada sale de él y no hay cola de espera.',
    'Empieza por un ajuste rápido. Slapback es una sola repetición corta, Eco clásico es el eco de siempre y Dub sigue repitiendo hasta que las repeticiones se deshacen.',
    'Ajusta el Tiempo de retardo (el hueco entre una repetición y la siguiente) y usa Realimentación para decidir cuántas repeticiones hay. La lectura te dice cuántas se seguirán oyendo.',
    'Equilibra la Mezcla para que las repeticiones queden detrás del original en lugar de competir con él, pulsa reproducir para comprobarlo, elige un formato y descarga.',
  ],
  faq: [
    {
      q: '¿Qué diferencia hay entre eco y reverb?',
      a: 'Un eco es un número contable de repeticiones separadas que puedes oír una a una; la reverb son miles de reflexiones tan densas que se funden en una sola masa. La frontera está en unos 50 milisegundos de separación. Por debajo, tu oído funde las copias con el original; por encima, las percibe como eventos separados. Si quieres espacio y no repeticiones, usa la herramienta para añadir reverb a un audio.',
    },
    {
      q: '¿Cómo calculo el tiempo de retardo adecuado para una canción?',
      a: 'Divide 60 entre el tempo en pulsos por minuto y obtienes la duración de un pulso en segundos: a 120 BPM son 0,5 s, y cada repetición cae en el pulso siguiente. Divide entre dos para corcheas, o multiplica por 0,75 para la corchea con puntillo, que empuja las repeticiones un poco contra el ritmo. El detector de BPM de esta web te da el tempo de partida.',
    },
    {
      q: '¿Qué controla exactamente la realimentación?',
      a: 'Cuánta señal de cada repetición vuelve a la línea de retardo para convertirse en la siguiente. A 0,5 cada repetición tiene la mitad de nivel que la anterior, así que oyes tres o cuatro antes de que desaparezcan. A 0,85 el decaimiento es tan lento que se siguen oyendo unas dieciocho repeticiones, y de ahí sale el sonido dub. La herramienta limita la realimentación a 0,85 porque a 1,0 el bucle nunca decae y el nivel sube hasta distorsionar.',
    },
    {
      q: '¿Por qué el archivo exportado dura más que el original?',
      a: 'Las últimas repeticiones tienen que terminar. La exportación se alarga el tiempo de retardo multiplicado por el número de repeticiones que tardan en bajar de unos −60 dB, así que un retardo de 600 ms con mucha realimentación puede añadir diez segundos o más. Terminar el archivo en la duración original cortaría la última repetición a mitad de nota.',
    },
    {
      q: '¿Puedo hacer que el eco rebote entre izquierda y derecha?',
      a: 'Aquí no. Es una sola línea de retardo en una posición fija aplicada a los dos canales, así que las repeticiones quedan donde está el sonido original. Un delay ping-pong necesita dos líneas de retardo con realimentación cruzada. Si quieres movimiento, pasa después el resultado por el stereo widener o por la herramienta de audio 8D.',
    },
    {
      q: 'Las repeticiones suenan duras y amontonadas. ¿Qué cambio?',
      a: 'Normalmente el tiempo de retardo, no la mezcla. Las repeticiones que caen encima de palabras nuevas compiten por el mismo espacio, así que alarga el retardo hasta que caigan en los huecos, o acórtalo por debajo de 100 ms para que suenen como engrosamiento y no como ecos. Quitar antes algo de agudos con el ecualizador también evita que las repeticiones acumulen sibilancia.',
    },
    {
      q: '¿Un eco slapback es lo mismo que un efecto de doblaje de voz?',
      a: 'Se parece, pero no es igual. El slapback es una sola repetición a unos 60 a 120 milisegundos: lo bastante corta para sonar como parte del original, pero lo bastante larga para oírse como un borde claro. Es el sonido de casi todas las voces del rockabilly de los años cincuenta. Un doblaje de verdad usa una segunda interpretación, o un retardo de menos de 30 ms con una ligera variación de tono, que engrosa más que hace eco.',
    },
  ],
  ui: {
    suffix: 'eco',
    delay: 'Retardo',
    delayHint: 'Cada repetición que va a sonar y el volumen de cada una.',
    audibleRepeats: 'Repeticiones audibles',
    echoLasts: 'El eco dura',
    preset: 'Ajuste rápido',
    presetSlapback: 'Slapback',
    presetClassic: 'Eco clásico',
    presetDub: 'Dub',
    delayTime: 'Tiempo de retardo',
    delayTimeNum: 'Tiempo de retardo en milisegundos',
    feedback: 'Realimentación',
    feedbackNum: 'Porcentaje de realimentación',
    mix: 'Mezcla',
    mixNum: 'Porcentaje de mezcla con efecto',
    repeatsNone: 'Sin repeticiones. La realimentación está apagada, así que tienes el original con una sola copia retrasada.',
    repeatsOne: 'Más o menos {n} repetición audible, que se apaga unos {time} segundos después de cada sonido.',
    repeatsOther: 'Más o menos {n} repeticiones audibles, que se apagan unos {time} segundos después de cada sonido.',
    mapDry: 'seco',
    verdictFeedback:
      'Con tanta realimentación el eco tarda mucho en apagarse, y las repeticiones empiezan a amontonarse antes de que termine la anterior.',
    verdictSlapback: 'Una sola copia retrasada y nada más: un slapback, no un eco.',
    verdictTempo:
      'Con esta separación las repeticiones caen a unas {bpm} por minuto; ajustarlas al tempo de la pista es lo que hace que el eco vaya a tiempo y no la emborrone.',
  },
  prose: `<h2>Una línea de retardo, y lo que le hace la realimentación</h2>
<p>El eco es el efecto más simple del audio: guardas una copia de la señal durante un número fijo de milisegundos y luego la reproduces. Eso es una línea de retardo, y por sí sola te da exactamente una repetición. Todo lo demás depende de lo que hagas con la salida. Esta página sirve para agregar eco a un audio con repeticiones que se oyen una a una; si buscas la sensación de una sala, sin repeticiones separadas, usa la herramienta para <a href="/reverb-adder">añadir reverb a un audio</a>.</p>
<p>Si devuelves parte de la señal retrasada a la entrada, la repetición se retrasa otra vez, y otra. Eso es la <strong>realimentación</strong>, y es el único control que decide cuántas repeticiones oyes. Cada pasada se multiplica por la cantidad de realimentación, así que los niveles forman una serie geométrica: a 0,4 las repeticiones llegan al 40, al 16 y al 6 % del original antes de dejar de oírse. A 0,8 la serie decae tan despacio que se siguen oyendo una docena y media de repeticiones, y por eso los ingenieros de dub tocan este control como si fuera un instrumento. La herramienta se detiene en 0,85 a propósito: si devuelves la señal completa, el bucle nunca pierde energía y el nivel sube en cada pasada hasta que el archivo satura.</p>
<h2>Cómo elegir el tiempo de retardo</h2>
<p>Tres márgenes se comportan de forma muy distinta. Por debajo de unos 40 milisegundos no oyes ninguna repetición: la copia se funde con el original y lo engorda, a veces con el tono hueco de filtro de peine de un flanger. Entre 60 y 150 milisegundos tienes el <strong>slapback</strong>: una reflexión clara que se percibe como energía más que como un evento aparte, el sonido de todas las voces de rockabilly grabadas en Sun Studio. A partir de unos 200 milisegundos las repeticiones se separan del todo y se vuelven rítmicas, y entonces el tiempo de retardo tiene que encajar con la música.</p>
<p>Para eso, parte del tempo. Un pulso dura 60 dividido entre los BPM, en segundos: 500 milisegundos a 120 BPM. Si pones ese retardo, las repeticiones caen en el pulso; con la mitad, caen a contratiempo; con tres cuartos, obtienes el patrón de corchea con puntillo que hace que el delay tire contra el ritmo en lugar de reforzarlo. Si no sabes el tempo, el <a href="/bpm-detector">detector de BPM</a> lo calcula. La voz hablada no tiene tempo, así que elige un retardo lo bastante largo para que la repetición caiga en una pausa natural y no debajo de la palabra siguiente.</p>
<h2>Cómo mantener las repeticiones en su sitio</h2>
<p>El control de mezcla no es realmente un control de volumen, sino de profundidad. Unas repeticiones con mucha mezcla empujan el original hacia atrás, porque tu oído usa la proporción entre sonido directo y retrasado para calcular la distancia. Si el efecto debe ser una textura y no el protagonista, entre un 20 y un 35 % deja las repeticiones claramente detrás de la fuente.</p>
<p>Comprueba una cosa antes de exportar: mucha realimentación con mucha mezcla añade energía real, así que un archivo cuyo pico estaba justo por debajo del máximo puede saturar cuando las repeticiones se acumulan. Si el resultado suena áspero en los pasajes fuertes, baja antes unos decibelios el nivel de la fuente con la herramienta de <a href="/volume-booster">volumen</a>, añade el eco y al final pasa el archivo por la de <a href="/audio-normalizer">normalizar audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
