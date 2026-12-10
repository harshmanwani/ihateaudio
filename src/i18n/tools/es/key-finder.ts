import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/key-finder.strings';

export default {
  slug: 'tonalidad-de-una-cancion',
  name: 'Saber la tonalidad de una canción',
  title: 'Tonalidad de una canción: detector online gratis',
  description:
    'Saca la tonalidad de una canción online y gratis, con su código Camelot y su nivel de confianza. Todo pasa en tu navegador: no se sube nada.',
  tagline: 'Descubre en qué tonalidad está una canción, con el código Camelot para mezclar.',
  short: 'Detecta la tonalidad de una canción y te da su código Camelot para mezclar.',
  keywords: [
    'tonalidad de una canción',
    'tonalidad de una cancion',
    'saber el tono de una canción',
    'saber el tono de una cancion',
    'detectar tonalidad de una canción',
    'detector de tonalidad',
    'sacar tonalidad de una cancion',
    'key de una canción',
    'camelot',
  ],
  steps: [
    'Suelta la canción en la página. No se sube nada y no hay que descargar nada antes: esto es aritmética normal, no un modelo de IA, así que empieza a trabajar al momento.',
    'Lee la tonalidad. Tienes el nombre que usan los músicos, el código Camelot que piden los programas de DJ y una cifra de confianza.',
    'Si la confianza es baja, mira la segunda tonalidad. Hay música que de verdad está entre dos lecturas, y la herramienta te lo dice en lugar de elegir una y sonar segura.',
    'Si algo no te cuadra, mira el gráfico de notas de debajo. Muestra en qué notas pasa más tiempo la canción, y eso suele explicar la respuesta enseguida.',
  ],
  faq: [
    {
      q: '¿Cómo calcula la tonalidad?',
      a: 'En dos pasos. Primero pliega toda la canción sobre las doce notas de la escala, sin tener en cuenta la octava de cada una, y obtiene un perfil del tiempo que la música pasa en cada nota. Después compara ese perfil con las veinticuatro tonalidades posibles, usando unos perfiles de referencia de un experimento de escucha muy conocido: a los participantes se les ponía una tonalidad y puntuaban lo bien que encajaba cada nota en ella. Gana la tonalidad cuyo perfil de referencia más se parece al de tu canción.',
    },
    {
      q: '¿Por qué dice que la confianza es baja?',
      a: 'Porque las dos primeras candidatas sacaron casi la misma puntuación, y eso es una propiedad real de la música, no un fallo. El caso más común es una pareja de tonalidades relativas, como Do mayor y La menor, que tienen exactamente las mismas siete notas. Nada en el perfil de notas las separa; solo las separa el punto donde la música descansa, y eso no lo ve un recuento de notas. Cuando la confianza es baja, mira la segunda tonalidad y usa el oído.',
    },
    {
      q: '¿Para qué sirve el código Camelot?',
      a: 'Es la notación que usan los programas de DJ para mezclar en armonía sin pensar. Las tonalidades se colocan en una rueda numerada del 1 al 12, con A para las menores y B para las mayores, ordenadas para que las vecinas suenen bien juntas: el mismo número con la otra letra, o un paso más o menos en la rueda. Así, 8A mezcla bien con 8B, 7A y 9A. Lleva la misma información que el nombre de la tonalidad, en una forma que puedes usar al momento.',
    },
    {
      q: 'Se ha equivocado de tonalidad.',
      a: 'Conviene conocer las causas habituales. Una canción que cambia de tonalidad a mitad recibe una sola respuesta para todo, y esa respuesta es una mezcla de las dos. La música con mucha percusión y poco contenido tonal le da muy poco material al análisis. Y una pieza en un modo en lugar de una escala mayor o menor normal (dórico, mixolidio, mucho folk y mucho jazz) aparece como la tonalidad mayor o menor que comparte sus notas, porque esas son las únicas veinticuatro respuestas posibles.',
    },
    {
      q: '¿Influye el tempo?',
      a: 'No, y tampoco el arreglo. El análisis solo mira qué alturas suenan y durante cuánto tiempo, así que una balada lenta y un remix rápido de la misma canción dan la misma tonalidad. Si también quieres el tempo, el detector de BPM está justo al lado.',
    },
    {
      q: '¿Me puedo fiar de esto para mezclar una sesión?',
      a: 'Con la mayoría de la música electrónica y pop, sí, y la cifra de confianza te avisa cuando conviene comprobarlo. Ten cuidado con cualquier canción que cambie de tonalidad, con la música modal y con los temas que son casi todo batería. Una escucha rápida contra un tono de referencia lo resuelve, y el gráfico de notas suele mostrar qué confundió al análisis.',
    },
  ],
  ui: {
    suffix: 'tonalidad',
    title: 'Tonalidad',
    hint: 'Se mide a partir de las notas de la grabación. Sin subir nada y sin modelo que descargar.',
    key: 'Tonalidad',
    camelot: 'Camelot',
    confidence: 'Confianza',
    notesInTrack: 'Notas de esta canción',
    listening: 'Escuchando en qué notas pasa más tiempo la canción.',
    finding: 'Buscando la tonalidad',
    close:
      'Esta está muy reñida. {name} sacó casi la misma puntuación, y si las dos son relativas comparten todas las notas: solo las distingue el punto donde la música descansa.',
    next: 'La siguiente más cercana fue {name}.',
    noteTitle: '{note}: {pct} % de la nota más fuerte',
    wheelCaption:
      '{code} mezcla bien con {relative}, {down} y {up}. El anillo exterior son las mayores, el interior las menores, y la casilla discontinua es la segunda candidata.',
    keyName: '{note} {mode}',
    major: 'mayor',
    minor: 'menor',
    notes: ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'],
    flats: ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'],
  },
  prose: `<h2>Qué es en realidad una tonalidad</h2>
<p>Una tonalidad no es una propiedad de un sonido concreto: es un patrón de expectativas que se va formando con el tiempo. Cuando una pieza vuelve una y otra vez a la misma nota, y los acordes que la rodean tienden a resolver hacia ella, el oyente acaba oyéndola como su casa. Todo lo demás se oye en relación con esa nota: unas notas suenan estables, otras parecen inclinarse hacia algún lado y otras suenan claramente fuera.</p>
<p>Por eso, para saber la tonalidad de una canción, un programa cuenta en lugar de escuchar algo concreto. Una pieza en Re mayor pasa más tiempo en Re, Fa♯ y La que en cualquier otra nota, no porque el compositor lo decidiera así, sino porque estar en Re mayor consiste justo en eso. Suma en qué notas se detiene una grabación y la forma de la tonalidad sale sola del total.</p>
<h2>Por qué las tonalidades relativas son ambiguas de verdad</h2>
<p>Do mayor y La menor usan exactamente las mismas siete notas. No notas parecidas: las mismas. Cualquier método que funcione contando notas no puede distinguirlas, porque no hay nada distinto que contar.</p>
<p>Lo que las separa es dónde descansa la música: con qué acorde empieza, con cuál termina, cuál suena a llegada. Eso depende de la estructura y del tiempo, no del contenido de alturas, y por eso aquí una confianza baja es una respuesta honesta y no una forma de escurrir el bulto. Los perfiles de referencia ayudan, porque los oyentes dan un peso distinto a la tónica y a la tercera en mayor y en menor, pero en una música que flota entre las dos el margen es pequeño, y la herramienta te lo dice.</p>
<h2>Cómo obtener una lectura fiable</h2>
<p>Analiza una sección en lugar de la canción entera cuando la pieza modula. Una canción que empieza en Mi menor y sube a Fa♯ menor en el último estribillo no tiene una sola tonalidad, y la media de las dos da una respuesta que no es ninguna de ellas. <a href="/audio-trimmer">Corta el audio</a> para quedarte con una sola sección y vuelve a analizarla.</p>
<p>Si la canción es casi todo percusión, quédate con la parte con más contenido tonal. La batería es ruido de banda ancha y suma más o menos lo mismo a todas las notas, lo que aplana el perfil y deja menos información para la comparación.</p>
<p>Si la canción tiene una voz principal fuerte sobre un arreglo sencillo, puede ayudar <a href="/vocal-remover">quitar la voz de la canción</a> primero y analizar solo el acompañamiento. Una voz solista se desliza entre alturas mucho más que un instrumento, y ese deslizamiento aparece en el perfil como energía en notas que nadie tocó.</p>
<h2>Nombres de las notas y código Camelot</h2>
<p>Las tonalidades se muestran con los nombres que se usan en español, de Do a Si, con sostenidos o bemoles según cómo se escribe cada tonalidad. Al lado tienes el código Camelot, la notación de la rueda que usan los programas de DJ, para que puedas pasar de una canción a otra sin choques armónicos.</p>`,
} satisfies ToolLocale<Ui>;
