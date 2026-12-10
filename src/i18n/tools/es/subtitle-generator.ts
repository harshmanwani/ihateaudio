import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/subtitle-generator.strings';

export default {
  slug: 'generador-de-subtitulos',
  name: 'Generador de subtítulos',
  title: 'Generador de subtítulos SRT gratis con IA',
  description:
    'Generador de subtítulos con IA: crea subtítulos SRT o VTT de un video o un audio, gratis y sin registro. El archivo no sale de tu navegador.',
  tagline: 'Crea subtítulos SRT o VTT automáticamente, con un modelo de IA en tu dispositivo.',
  short: 'Crea subtítulos SRT o VTT de un video o un audio, con los tiempos ya puestos.',
  keywords: [
    'generador de subtítulos',
    'generador de subtitulos',
    'crear subtítulos srt',
    'crear subtitulos srt',
    'generador de subtítulos srt',
    'crear subtítulos automáticamente',
    'crear subtitulos automaticamente',
    'subtítulos para videos',
    'vtt',
  ],
  steps: [
    'Suelta el archivo de audio o de video en la página. El video funciona directamente: se extrae su audio y el video no se sube ni se modifica.',
    'Comprueba el idioma hablado en el selector. Por defecto es el español; cámbialo si el video está en otro idioma o deja que lo detecte automáticamente.',
    'Pulsa «Generar subtítulos». Whisper escucha en ventanas que se solapan y anota cuándo empieza y termina cada frase, que es lo que convierte una transcripción en subtítulos.',
    'Revisa los subtítulos de la lista. Los tiempos son donde fallan los subtítulos automáticos, y hay dos cosas que vigilar: subtítulos que se solapan y subtítulos que pasan demasiado rápido para leerlos.',
    'Descarga SRT para casi todo, o VTT para la web. Los dos tienen los mismos subtítulos; los formatos solo se diferencian en la puntuación y en una línea de cabecera.',
  ],
  faq: [
    {
      q: '¿SRT o VTT?',
      a: 'SRT si no estás seguro. Es el formato más antiguo y más compatible, y lo aceptan YouTube, Premiere, Resolve, VLC y todas las redes sociales. VTT es el formato que pide el video en HTML, así que úsalo si los subtítulos van en un elemento track de una página web. Los subtítulos son idénticos en los dos: VTT añade una cabecera WEBVTT y escribe la fracción de segundo con punto donde SRT usa coma.',
    },
    {
      q: '¿Qué precisión tienen los tiempos?',
      a: 'Suficiente para leer siguiendo el audio, pero no precisa al fotograma. Whisper genera los tiempos emitiendo marcas de tiempo mientras transcribe, con una resolución de unos veinte milisegundos, y acierta más con el momento en que empieza a hablarse que con el momento en que se deja de hablar. En la práctica, los subtítulos tienden a aparecer un poco antes y a durar un poco más, que es la dirección menos molesta: un subtítulo que aparece un instante antes apenas se nota, y uno que aparece tarde se nota enseguida.',
    },
    {
      q: '¿Qué idiomas reconoce?',
      a: 'En esta página usa el modelo multilingüe tiny de Whisper y transcribe español por defecto. Si el video está en otro idioma, elige el idioma hablado en el selector (inglés, portugués, alemán o francés) o deja la detección automática. Es un modelo pequeño: con acentos marcados, ruido de fondo o nombres propios acierta menos que los modelos grandes, así que revisa el texto antes de publicarlo.',
    },
    {
      q: 'Los subtítulos son demasiado largos para leerlos.',
      a: 'Whisper corta en las pausas naturales de la voz y no según una longitud cómoda de lectura, así que una frase larga sin pausas se convierte en un solo subtítulo largo. En televisión se usan como máximo dos líneas de unos cuarenta caracteres, en pantalla durante algo más de un segundo como mínimo. Si estás subtitulando algo en serio, dividir a mano los subtítulos largos es el paso que separa unos subtítulos legibles de una transcripción con tiempos.',
    },
    {
      q: '¿Puedo usarlo con un video sin volver a codificarlo?',
      a: 'Sí, y es lo recomendable. Un archivo de subtítulos va junto al video, no dentro, así que el video no se toca. La mayoría de los reproductores cargan un .srt automáticamente si tiene el mismo nombre de archivo y está en la misma carpeta. Incrustar los subtítulos en la imagen es otro paso, que no se puede deshacer, así que conviene tener el texto bien revisado antes.',
    },
    {
      q: 'Ha escrito algo en un tramo en silencio.',
      a: 'Eso es una alucinación, y el silencio es donde ocurre. El modelo se entrenó con voz y a veces escribe lo más probable que podría haber dicho una persona cuando recibe un tramo sin voz. En subtítulos se nota más que en una transcripción, porque el texto aparece en pantalla sobre un plano en silencio. Quitar antes los silencios ayuda, pero cambia todos los tiempos, así que para subtítulos suele ser mejor generar primero y borrar después los subtítulos que sobran.',
    },
    {
      q: '¿Indica quién habla?',
      a: 'No. Identificar a quien habla es otra tarea, que se llama diarización y necesita otro modelo. En una entrevista entre dos personas tendrás que añadir tú los guiones o los nombres, algo rápido en cualquier editor de texto, porque los subtítulos ya están cortados en las pausas, que es donde suele cambiar quien habla.',
    },
  ],
  ui: {
    suffix: 'subtitulos',
    action: 'Generar subtítulos',
    title: 'Subtítulos',
    hint: 'El archivo nunca sale del navegador, tampoco el video.',
    runLabel: 'Generar subtítulos',
    runBusy: 'Escuchando los tiempos',
    runHint: 'Funciona en tu dispositivo. No se descarga nada hasta que elijas .srt o .vtt.',
    runDone: 'Listo. Los subtítulos están abajo. Revisa los tiempos y después descarga .srt o .vtt.',
    aiWhat:
      'Es un modelo de IA que escucha la voz y escribe lo que oye, y funciona en tu dispositivo, no en un servidor. Es el mismo que usa la herramienta para transcribir audio a texto.',
    aiSpeed: 'Crear los subtítulos es rápido: un archivo de diez minutos tarda un par de minutos.',
    downloadSrt: 'Descargar .srt',
    settingUp: 'Preparando el estudio de IA',
    starting: 'Iniciando el motor',
    listening: 'Escuchando',
    listeningTimings: 'Escuchando los tiempos',
    noSpeech:
      'No se encontró voz con tiempos útiles. Si el archivo es música o ruido y no alguien hablando, aquí no hay nada que subtitular.',
    tooQuick: 'Unos {cps} caracteres por segundo, demasiado rápido para leer',
    metaTightOne: '{n} subtítulo, {tight} demasiado rápido para leer con comodidad',
    metaTightOther: '{n} subtítulos, {tight} demasiado rápidos para leer con comodidad',
    metaReadableOne: '{n} subtítulo, legible',
    metaReadableOther: '{n} subtítulos, todos legibles',
    language: 'Idioma hablado',
    detectLanguage: 'Detectar automáticamente',
  },
  prose: `<h2>De dónde salen los tiempos de los subtítulos</h2>
<p>Este generador de subtítulos usa Whisper, un modelo que se entrenó para escribir no solo palabras sino también marcas de tiempo, como parte del mismo texto. Así que, mientras transcribe, va prediciendo de vez en cuando «y ahora vamos más o menos por aquí» junto al texto. Por eso un solo modelo produce las palabras y los tiempos, sin necesitar una segunda pasada de alineación.</p>
<p>Ese diseño tiene una consecuencia que conviene conocer. Como las marcas de tiempo son predicciones y no mediciones, dependen de lo que el modelo espera que sea la voz, no solo de lo que oyó. Por eso los tiempos se desvían un poco con material poco habitual (voz muy rápida, acentos marcados, voces que se pisan), igual que las palabras. Cuando la transcripción es buena, los tiempos casi siempre también lo son, y cuando las palabras empiezan a fallar, los tiempos fallan con ellas.</p>
<p>En esta página se usa el modelo multilingüe tiny, que entiende español. Es pequeño y rápido, pero es más débil que los modelos grandes con acentos, ruido de fondo y nombres. Si el video está en otro idioma, elígelo en el selector de idioma hablado.</p>
<h2>Qué hace que unos subtítulos se puedan leer, además de ser correctos</h2>
<p>La velocidad de lectura es el límite en el que nadie piensa hasta que ve sus propios subtítulos en pantalla. Un subtítulo tiene que estar visible el tiempo suficiente para leerlo a unos quince o veinte caracteres por segundo, así que una línea de cuarenta caracteres necesita al menos dos segundos. Los subtítulos automáticos siguen a la voz, así que una frase dicha deprisa recibe un subtítulo técnicamente correcto e imposible de leer.</p>
<p>La longitud de línea es el otro límite. Dos líneas de unos cuarenta caracteres es la convención de televisión, y existe porque el ojo capta una línea corta de un solo vistazo. Una sola línea larga obliga a recorrerla de lado a lado y compite con mirar la imagen.</p>
<p>Ninguna de las dos cosas la puede arreglar un modelo por ti, porque las dos exigen renunciar a algo de fidelidad: hacer legibles unos subtítulos significa resumir lo que se dijo de verdad. Eso es una decisión editorial, y por eso el subtitulado profesional es un oficio y no una conversión.</p>
<h2>Primero, que el texto esté bien</h2>
<p>Un audio limpio da mejores subtítulos, y las mejoras más baratas son las mismas que para transcribir: <a href="/noise-remover">quitar el ruido de fondo</a> si la grabación tiene siseo o mucha sala, y <a href="/volume-booster">subir el volumen</a> si la voz queda cerca del ruido de fondo. Si hay música debajo de los diálogos, la herramienta para <a href="/vocal-remover">quitar la voz de una canción</a> funciona mejor de lo que parece, porque separar una voz de un arreglo es justo lo que hace.</p>
<p>Si quieres las palabras sin los tiempos, la herramienta para <a href="/audio-transcriber">transcribir audio a texto</a> produce la misma transcripción como texto corrido con párrafos, que es mejor punto de partida para un artículo o unas notas.</p>`,
} satisfies ToolLocale<Ui>;
