import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-transcriber.strings';

export default {
  slug: 'transcribir-audio',
  name: 'Transcribir audio a texto',
  title: 'Transcribir audio a texto gratis, online y sin registro',
  description:
    'Transcribe audio a texto en español con IA, gratis y sin registro. Funciona en tu navegador: la grabación no se sube a ningún servidor.',
  tagline: 'Convierte audio a texto con un modelo de IA que funciona en tu dispositivo.',
  short: 'Convierte una grabación en texto con IA, sin subirla a ningún servidor.',
  keywords: [
    'transcribir audio a texto',
    'transcribir audio a texto gratis',
    'audio a texto',
    'convertir audio a texto',
    'convertidor de audio a texto',
    'pasar audio a texto',
    'transcripcion de audio',
    'whisper',
  ],
  steps: [
    'Suelta la grabación en la página. La primera vez se descarga el modelo de IA, de unos 41 MB, una sola vez. Después funciona sin conexión a internet.',
    'Comprueba el idioma hablado en el selector. Por defecto es el español; cámbialo si la grabación está en otro idioma o deja que lo detecte automáticamente.',
    'Pulsa Transcribir. El modelo escucha en ventanas de treinta segundos con un pequeño solapamiento, para que las palabras no se corten por la mitad en las uniones.',
    'Lee el texto y corrige lo que haga falta. Los nombres, los términos técnicos y las siglas son donde fallan todos los reconocedores de voz, y corregir cuatro palabras es más rápido que escribir cuatrocientas.',
    'Cópialo al portapapeles o descárgalo como archivo de texto. Si quieres los tiempos en lugar de texto corrido, el generador de subtítulos crea la misma transcripción en SRT.',
  ],
  faq: [
    {
      q: '¿Qué precisión tiene?',
      a: 'Con voz clara en una sala tranquila, acierta bien las palabras corrientes. Con una grabación de teléfono en una cafetería, bastante peor. En esta página se usa el modelo multilingüe tiny de Whisper, elegido porque con unos 41 MB cabe en una descarga única. Es más débil que los modelos grandes con los acentos marcados, el ruido de fondo, las voces que se pisan y los nombres propios. Esos modelos pesan varios cientos de megabytes, y eso es otro producto.',
    },
    {
      q: '¿Qué idiomas reconoce?',
      a: 'En esta página transcribe español por defecto. Si la grabación está en otro idioma, elige el idioma hablado en el selector (inglés, portugués, alemán o francés) o deja la detección automática. El modelo tiny es pequeño, así que en cualquier idioma acierta menos que un modelo grande; revisa siempre el texto, sobre todo los nombres y las cifras.',
    },
    {
      q: '¿Se sube mi grabación?',
      a: 'No. La única petición de red es el modelo bajando hacia ti, y se sirve desde este dominio, no desde Hugging Face ni ningún otro tercero. Nada del audio, de su contenido ni del hecho de que hayas abierto esta página llega a nadie. Por eso tiene sentido usarlo para una cita médica, una llamada con un abogado, una entrevista bajo embargo o cualquier cosa que no pegarías en una web.',
    },
    {
      q: 'Se ha inventado una frase que nadie dijo.',
      a: 'Es un comportamiento conocido y algo inquietante que se llama alucinación, y ocurre sobre todo en los silencios. Whisper se entrenó con voz, así que cuando recibe un tramo sin voz (una pausa larga, un zumbido de fondo, música) a veces escribe lo más probable que podría haber dicho una persona. Pasar antes la grabación por la herramienta para quitar los silencios ayuda de verdad, porque borra los tramos donde no hay nada que transcribir.',
    },
    {
      q: 'Hablan dos personas y junta sus palabras.',
      a: 'Whisper transcribe lo que se dice; no identifica quién lo dice. Separar una grabación por hablante es otra tarea, que se llama diarización y necesita otro modelo. Lo que obtienes aquí es lo que se dijo, sin indicar quién lo dijo, así que en una entrevista tendrás que añadir tú los nombres.',
    },
    {
      q: '¿Cuánto puede durar la grabación?',
      a: 'No hay un límite fijo, y el audio se procesa por bloques para que la memoria no crezca con la duración. El límite real es el tiempo: la transcripción va varias veces más rápida que el tiempo real, así que una hora de audio es cuestión de minutos, no de una hora. Las grabaciones largas son justo el caso en el que más compensa frente a los servicios de pago, porque no hay cobro por minuto ni subida.',
    },
    {
      q: '¿Puedo transcribir un video?',
      a: 'Sí: suelta el archivo de video directamente y se extrae su audio. Si el archivo es muy grande, es más rápido pasarlo antes por la herramienta para convertir video a audio y transcribir el resultado, porque así no se decodifica el video dos veces.',
    },
  ],
  ui: {
    suffix: 'transcripcion',
    action: 'Transcribir',
    title: 'Transcripción',
    hint: 'Funciona en tu dispositivo. Una grabación de diez minutos tarda un par de minutos.',
    paragraphs: 'Separar en párrafos cuando quien habla hace una pausa',
    paragraphsHint:
      'Desactivado te da un solo bloque continuo, más fácil de pegar en algo que va a recolocar el texto de todos modos.',
    aiWhat:
      'Es un modelo de IA que escucha la voz y escribe lo que oye, y funciona en tu dispositivo, no en un servidor. Es el mismo que usa el generador de subtítulos.',
    aiSpeed: 'Transcribir es rápido: una grabación de diez minutos tarda un par de minutos.',
    runLabel: 'Transcribir',
    runBusy: 'Escuchando',
    runHint: 'Funciona en tu dispositivo. No se descarga nada hasta que copies o guardes el texto.',
    runDone: 'Listo. La transcripción está abajo. Léela y después cópiala o guárdala.',
    copy: 'Copiar',
    downloadTxt: 'Descargar .txt',
    settingUp: 'Preparando el estudio de IA',
    starting: 'Iniciando el motor',
    listening: 'Escuchando',
    listeningRecording: 'Escuchando la grabación',
    noSpeech:
      'No se encontró voz en ese archivo. Si es música o ruido y no alguien hablando, aquí no hay nada que transcribir.',
    meta: '{words} palabras, {segments} segmentos',
    copied: 'Transcripción copiada al portapapeles.',
    copyFailed: 'El navegador no nos dejó escribir en el portapapeles. Selecciona el texto y cópialo.',
    language: 'Idioma hablado',
    detectLanguage: 'Detectar automáticamente',
  },
  prose: `<h2>Qué hace el modelo al transcribir audio a texto</h2>
<p>Whisper no reconoce palabras como lo hacían los sistemas antiguos, comparando sonidos con un diccionario de pronunciaciones. Se entrenó con una cantidad enorme de audio emparejado con su transcripción, y lo que aprendió se parece más a traducir: dado este tramo de sonido, qué texto lo acompaña con más probabilidad. Por eso pone puntuación, mayúsculas y números sin que nadie se lo pida: estaban en las transcripciones de las que aprendió.</p>
<p>Eso explica también su punto fuerte y su fallo típico. Como predice el texto más probable en lugar de descifrar fonemas, se defiende bien con los acentos, las palabras masculladas y el ruido de fondo, y rellena por contexto como haría una persona. Y como predice el texto más probable, cuando no tiene nada en qué apoyarse predice algo igualmente. La entrada peligrosa es el silencio, no el ruido.</p>
<p>En esta página se usa el modelo multilingüe tiny, el más pequeño de Whisper que entiende español. Es rápido y cabe en una descarga de unos 41 MB, pero es más débil que los modelos grandes con acentos muy marcados, con ruido de fondo y con nombres propios. Si la grabación está en otro idioma, cámbialo en el selector de idioma hablado antes de transcribir.</p>
<h2>Cómo conseguir una transcripción mejor</h2>
<p>Limpia el audio antes de transcribir, no después. Todo lo que hace que una persona entienda mejor la voz también ayuda al modelo: <a href="/noise-remover">quitar el ruido de fondo</a> si la grabación tiene siseo o mucha sala, <a href="/silence-remover">quitar los silencios</a> para borrar los tramos donde nadie habla, y <a href="/volume-booster">subir el volumen</a> si la grabación es tan floja que la voz queda cerca del ruido de fondo.</p>
<p>Si la grabación tiene música debajo de la voz, <a href="/acapella-extractor">extraer la voz</a> antes de transcribir suena raro, pero funciona sorprendentemente bien, porque esa herramienta está hecha para separar una voz de un arreglo.</p>
<p>No te molestes en convertir antes a una tasa de bits o una frecuencia de muestreo más alta. El modelo trabaja a 16 kHz en mono y el audio se reduce a eso de todos modos, así que todo lo que haya por encima se descarta antes de que el modelo lo vea. Un archivo impecable a 96 kHz y un MP3 decente dan la misma transcripción.</p>
<h2>Qué revisar antes de fiarte</h2>
<p>Primero, los nombres propios. Los nombres de personas, lugares, empresas y productos concentran los errores, porque el modelo elige la grafía más probable de un sonido y un nombre poco común, por definición, no es probable.</p>
<p>Después, las cifras, sobre todo cuando importan. «Sesenta» y «setenta» se parecen mucho y las dos son verosímiles, así que conviene comprobar con el audio cualquier número del que dependa algo.</p>
<p>Y lee con atención cualquier pasaje que suene demasiado fluido para su posición en la grabación. Una frase limpia y bien formada donde recuerdas una pausa larga es la señal de que el modelo ha rellenado un hueco en lugar de transcribirlo.</p>`,
} satisfies ToolLocale<Ui>;
