import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/fade-in-out.strings';

export default {
  slug: 'fade-in-fade-out',
  name: 'Fade in y fade out para audio',
  title: 'Fade in y fade out para audio, online y gratis',
  description:
    'Añade un fade in y un fade out a cualquier audio, con cuatro curvas y vista previa. Gratis, sin registro y sin subir el archivo: todo ocurre en tu navegador.',
  tagline: 'Haz que un audio entre y salga suavemente, con la curva que elijas.',
  short: 'Añade un fundido de entrada y de salida a cualquier audio, con cuatro curvas.',
  keywords: [
    'fade in audio',
    'fade out audio online',
    'desvanecer audio',
    'fundido de entrada y salida',
    'fade in fade out',
    'desvanecer audio al final',
    'fundido de salida',
  ],
  steps: [
    'Suelta la pista en la página. La forma de onda se dibuja a partir de las muestras reales, así que verás la forma del fundido en cuanto fijes uno.',
    'Fija cuánto deben durar el fade in y el fade out. La forma de onda se vuelve a dibujar con las rampas aplicadas, y eso suele bastar para saber si una duración es la adecuada.',
    'Elige una curva. La lineal es la opción segura para fundidos muy cortos; la curva en S es la que conviene para cualquier fundido de más de uno o dos segundos.',
    'La versión con fundidos aparece en su propio reproductor debajo de los controles, con el original intacto arriba. Escúchala ahí, elige un formato y descarga.',
  ],
  faq: [
    {
      q: '¿Qué curva elijo?',
      a: 'Lineal para fundidos de menos de medio segundo, en los que la forma es demasiado breve para notarse. Curva en S para fundidos largos, porque empieza y termina plana y no hay un instante audible en el que el fundido arranca. Exponencial para un fade out musical que debe hundirse y dejar una cola. Logarítmica para un fade in que tiene que oírse bien pronto en lugar de subir poco a poco.',
    },
    {
      q: '¿Por qué un fade out lineal parece que no hace nada y de repente desaparece?',
      a: 'Porque el oído funciona de forma más o menos logarítmica y un fundido lineal no. A mitad de un fundido lineal la señal está a media amplitud, que son solo 6 dB menos: se nota más bajo, pero ni de lejos la mitad de fuerte, porque para eso hacen falta unos 10 dB. Toda la desaparición que percibes se concentra en el último cuarto. Si un fade out parece caer por un precipicio al final, esa es la razón, y la curva en S o la exponencial lo corrigen.',
    },
    {
      q: '¿Cuánto debería durar un fundido?',
      a: 'De diez a veinte milisegundos es un antichasquido, no un fundido: basta para quitar un pop y es demasiado corto para oírse. De medio segundo a un segundo va bien para voz y fragmentos de pódcast. De tres a ocho segundos es el rango de casi cualquier canción que termina con fundido. Las músicas de fondo para video suelen pedir uno o dos segundos, para que el fundido acabe antes del corte.',
    },
    {
      q: '¿Puedo poner un fundido en mitad de la pista?',
      a: 'Aquí no. Esta herramienta hace el fade in desde la primera muestra y el fade out hasta la última. Para un fundido en un punto interior, corta el archivo en ese punto con la herramienta para cortar audio, aplica los fundidos a los dos trozos por separado y vuelve a unirlos. O usa la herramienta de crossfade, que hace esa operación en un solo paso.',
    },
    {
      q: 'El fade in se come la primera palabra o el primer golpe.',
      a: 'El fundido es más largo que la entrada del material. Un fade in solo llega al nivel completo al final, así que todo lo que cae dentro de esa ventana suena atenuado. Un fundido de un segundo en una pista que empieza a cantar a los 0,3 segundos siempre sonará mal. Acorta el fundido, o recorta antes el silencio del principio para que el fundido tenga sitio.',
    },
    {
      q: '¿Un fundido puede saturar o distorsionar el audio?',
      a: 'No. Un fundido solo multiplica las muestras por un número entre 0 y 1, así que cada muestra se queda donde está o se acerca al silencio. Nada puede superar el pico que el archivo ya tenía. Es lo contrario de subir el volumen, que sí puede saturar.',
    },
    {
      q: '¿Terminar en silencio hace que el archivo ocupe menos?',
      a: 'Un poco, en un formato con pérdida. Lo que está casi en silencio cuesta poco de codificar, así que un MP3 con fundido ocupa algo menos que la misma pista sin él. En WAV no cambia nada, porque cada muestra ocupa los mismos bytes tanto si suena fuerte como si vale cero.',
    },
  ],
  ui: {
    suffix: 'con-fundido',
    action: 'Descargar audio con fundidos',
    fade: 'Fundido',
    fadeHint: 'La versión con fundidos suena debajo de los controles; el original se queda arriba.',
    fadeIn: 'Fade in',
    fadeInNum: 'Duración del fade in en segundos',
    fadeOut: 'Fade out',
    fadeOutNum: 'Duración del fade out en segundos',
    curve: 'Curva',
    linear: 'Lineal, en línea recta',
    scurve: 'Curva en S, plana en los dos extremos',
    exponential: 'Exponencial, deja una cola',
    logarithmic: 'Logarítmica, cambia pronto',
    full: 'máximo',
    silent: 'silencio',
  },
  prose: `<h2>Qué es un fundido, en números</h2>
<p>Un fundido multiplica cada muestra por un número que pasa de 0 a 1 a lo largo de la duración que fijas. Esa es toda la operación. No se filtra nada, no interviene ningún seguidor de envolvente, y las muestras que quedan fuera del fundido se copian sin tocarlas. La única pregunta interesante es qué camino sigue ese multiplicador para ir de 0 a 1, y eso es lo que elige el control de curva. Si lo que buscas es que una canción entre mientras otra se desvanece, eso es un fundido cruzado: usa la herramienta para <a href="/crossfade-joiner">unir canciones con crossfade</a>.</p>
<p>Con <em>t</em> yendo de 0 a 1 a lo largo del fundido, las cuatro opciones calculan una ganancia de <em>t</em>, <em>t²</em>, <em>√t</em> y <em>3t² − 2t³</em>, en ese orden. Parece teoría hasta que lo pasas a decibelios en el punto medio, que es donde está la diferencia. A mitad de camino, la lineal está 6 dB por debajo, la exponencial 12 dB, la logarítmica solo 3 dB, y la curva en S está en 6 dB pero llega ahí con pendiente cero en los dos extremos.</p>
<h2>Por qué la forma cambia lo que oyes</h2>
<p>La percepción del volumen se parece más a una escala logarítmica que a una lineal. Hace falta atenuar unos 10 dB para que algo suene la mitad de fuerte, así que un fundido lineal, que pasa la mitad de su tiempo entre 0 y −6 dB, parece que casi no hace nada durante la primera mitad y luego desaparece con prisa. Es la queja más habitual sobre los fundidos, y no es culpa de la herramienta: es un desajuste entre la aritmética y el oído.</p>
<p>La exponencial hace lo contrario: el nivel cae rápido y después se va apagando, así que una canción que se desvanece deja sitio pronto pero conserva una cola larga y audible. La logarítmica mantiene el nivel arriba y cae al final, que es lo que quieres en un fade in que debe presentar el material enseguida. La curva en S es plana al principio y al final, de modo que no hay un instante perceptible en el que el fundido empieza o termina. Es la que más se parece a una mano moviendo un fader y la opción más segura para todo lo que dure más de un segundo.</p>
<h2>Fundidos para reparar, no para decorar</h2>
<p>En el trabajo profesional, la mayoría de los fundidos duran 15 milisegundos y nadie los oye nunca. Existen porque un audio que empieza o termina a mitad de onda obliga al cono del altavoz a saltar al instante del silencio a otro valor, y ese salto ocupa todo el espectro. Lo oyes como un clic o un golpe. Un fundido de unos pocos milisegundos elimina esa discontinuidad y es demasiado corto para sonar como fundido.</p>
<p>Por eso un fragmento sacado de una grabación más larga hace clic tan a menudo en los dos extremos, y un archivo bien exportado no. Si has llegado aquí por un clic y no porque quieras un fundido musical, pon los dos campos en 0,02 segundos y no toques nada más. Un valor más largo también funciona, pero empezarás a oírlo, y un fundido audible en un efecto de sonido de dos segundos es un problema distinto del que venías a resolver. Para recortar primero el clip, usa la herramienta para <a href="/audio-trimmer">cortar audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
