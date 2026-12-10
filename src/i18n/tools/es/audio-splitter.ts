import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-splitter.strings';

export default {
  slug: 'dividir-audio',
  name: 'Dividir audio en partes',
  title: 'Dividir audio en partes iguales o por silencios',
  description:
    'Divide un audio en partes iguales, por duración fija o en cada silencio. Gratis y sin registro: el archivo se procesa en tu navegador y no se sube.',
  tagline: 'Parte un archivo largo en trozos iguales, de duración fija o por los silencios.',
  short: 'Parte un audio largo en trozos iguales, de duración fija o en cada silencio.',
  keywords: [
    'dividir audio',
    'dividir audio en partes',
    'separar audio en partes',
    'dividir audio en dos',
    'dividir mp3',
    'dividir audio en varias partes gratis',
    'partir audio',
  ],
  steps: [
    'Suelta el archivo que quieres dividir. Una grabación de dos horas se abre tan rápido como una de dos minutos, porque se lee desde el disco y no se envía a ningún servidor.',
    'Elige dónde van los cortes: un número fijo de partes iguales, una duración fija para cada parte o un corte en cada silencio de la grabación.',
    'Lee el resumen antes de seguir. Te dice cuántos trozos vas a obtener y cuánto dura cada uno, más o menos, y se actualiza al mover los controles.',
    'Pulsa «Dividir archivo». Cada trozo aparece en una lista con su propio botón de descarga, numerado en orden de reproducción.',
  ],
  faq: [
    {
      q: '¿Cuál de los tres métodos me conviene?',
      a: 'Partes iguales cuando importa más el total que los bordes, por ejemplo para dividir un archivo de 60 minutos en cuatro subidas de 15. Duración fija cuando una plataforma impone un tope estricto, como un límite de 10 minutos. Silencios cuando la grabación tiene una estructura real, como las preguntas de una entrevista o canciones separadas por aplausos.',
    },
    {
      q: 'El modo de silencios no encontró pausas, o solo una. ¿Por qué?',
      a: 'El umbral se mide en dBFS, donde 0 es lo más fuerte que puede sonar un archivo y todo lo real es negativo. El ruido de ambiente de una grabación normal en interior está en torno a -50 dBFS, así que un umbral de -45 lo detecta y uno de -60 no detecta nada. Sube el umbral hasta que la cuenta parezca correcta, y baja la duración mínima de la pausa si las pausas de tu grabación son cortas.',
    },
    {
      q: '¿Puedo dividir una sesión de DJ continua en canciones?',
      a: 'Por duración, sí. Por silencios, no. Una sesión mezclada a tempo está hecha justamente para no tener pausas, así que el detector no encuentra nada. Pasa lo mismo con un disco en directo con aplausos entre canciones, porque los aplausos suenan demasiado fuerte para contar como silencio. En esos casos, busca las transiciones a oído en la herramienta para cortar audio.',
    },
    {
      q: '¿Qué nombre reciben los trozos?',
      a: 'Cada uno lleva el nombre del archivo original más «-parte-1», «-parte-2» y así sucesivamente. Cuando hay diez o más, los números llevan ceros delante («parte-01» a «parte-12») para que tu explorador de archivos y tu reproductor los ordenen bien y no coloquen la parte 10 justo después de la 1.',
    },
    {
      q: '¿Se pierde algo en los puntos de corte?',
      a: 'No. Los cortes se hacen en posiciones de muestra exactas, y los trozos quedan uno detrás de otro sin solaparse y sin huecos. Si los vuelves a juntar con la herramienta para unir audios, recuperas el original muestra a muestra, siempre que exportes sin pérdida. Si exportas a MP3, cada parte lleva una generación de codificación, igual que cualquier exportación a MP3.',
    },
    {
      q: '¿Puedo descargar todas las partes a la vez?',
      a: 'Cada parte tiene su propio botón, así que es un clic por archivo. Los navegadores hacen incómodas las descargas masivas a propósito: la mayoría muestra un aviso de permiso después del segundo o tercer archivo seguido. Acéptalo una vez y el resto se descarga sin problema.',
    },
    {
      q: 'Quería separar el canal izquierdo del derecho, no cortar el tiempo.',
      a: 'Eso es otra operación y está en la herramienta para convertir estéreo a mono. Esta corta a lo largo del tiempo; aquella corta por canales y te da un archivo con todo lo que sonaba a la izquierda y otro con lo de la derecha.',
    },
  ],
  ui: {
    suffix: 'parte',
    action: 'Dividir archivo',
    howTo: 'Cómo dividir',
    howToHint: 'Cada trozo se copia de las muestras originales, sin cambiar el tiempo.',
    method: 'Método de división',
    equal: 'Partes iguales',
    length: 'Duración fija',
    silence: 'En cada silencio',
    parts: 'Número de partes',
    partLength: 'Duración de cada parte',
    partLengthNum: 'Duración de cada parte en segundos',
    threshold: 'Cuenta como silencio por debajo de',
    thresholdNum: 'Umbral de silencio en decibelios relativos a la escala completa',
    gap: 'La pausa debe durar al menos',
    gapNum: 'Duración mínima de la pausa en segundos',
    planEmpty: 'Con estos ajustes no hay nada que dividir.',
    sizeEach: '{size} cada una',
    sizeRange: 'de {min} a {max} cada una',
    partsOne: '{n} parte',
    partsOther: '{n} partes',
    plan: '{parts}, {sizes}. Arrastra un punto de corte para moverlo, haz doble clic en la forma de onda para añadir uno o pulsa × para quitarlo.',
    crowded: 'Son muchas descargas por separado. Es posible que tu navegador te pida permiso a mitad del proceso.',
  },
  prose: `<h2>Tres formas de dividir un archivo</h2>
<p>Dividir audio es uno de los pocos trabajos de edición en los que la decisión importante no es <em>cómo</em> cortar, sino <em>dónde</em>. El corte en sí es trivial: copiar un rango de muestras a un archivo nuevo. Por eso los tres métodos de esta herramienta solo se diferencian en cómo eligen los bordes, y cada uno responde a una pregunta distinta. Si solo quieres quedarte con un fragmento o quitar un trozo, la herramienta adecuada es la de <a href="/audio-trimmer">cortar audio</a>.</p>
<ul>
<li><strong>Partes iguales</strong> responde a «lo necesito en <em>n</em> trozos»: fijas el número y las duraciones salen solas.</li>
<li><strong>Duración fija</strong> responde a «nada puede pasar de <em>x</em>»: fijas la duración y el número sale solo, con un último trozo más corto con lo que sobra.</li>
<li><strong>En cada silencio</strong> responde a «corta donde la grabación ya tiene costuras». Es el único de los tres que escucha el audio en lugar de mirar el reloj.</li>
</ul>
<h2>Cómo coloca un corte la detección de silencios</h2>
<p>El archivo se recorre en ventanas de 20 milisegundos y el nivel RMS de cada ventana se compara con tu umbral. Veinte milisegundos es lo bastante corto para notar una respiración y lo bastante largo para que los cruces por cero de una onda normal no cuenten como silencio. Varias ventanas tranquilas seguidas forman una pausa candidata, que solo cuenta si dura al menos el mínimo que fijas. Eso es lo que evita confundir una pausa de dos segundos entre dos personas con la décima de segundo que hay entre palabras.</p>
<p>El corte va en el centro de cada pausa, no al principio ni al final. Así los dos trozos vecinos se quedan con la mitad del silencio: el anterior no termina de golpe y el siguiente no empieza en la primera sílaba sin nada de aire. Es un detalle pequeño que hace que los trozos suenen a grabaciones y no a fragmentos.</p>
<p>El umbral es el control que importa. Está en dBFS, decibelios relativos a la escala completa: 0 es el máximo que cabe en un archivo digital y cualquier nivel real es negativo. El ambiente de una sala tranquila queda cerca de -50, una grabación de teléfono con siseo cerca de -35 y una toma de estudio bien limpia por debajo de -60. Si no aparece ningún corte, tu umbral está por debajo del ruido de ambiente: súbelo hasta que la cuenta tenga sentido.</p>
<h2>Qué hereda cada parte</h2>
<p>Cada trozo conserva la frecuencia de muestreo, la profundidad de bits y el número de canales del original, porque las muestras se copian y no se procesan. Por eso las partes encajan exactamente: pásalas en orden por la herramienta para <a href="/audio-joiner">unir audios</a> y recuperas el archivo original, siempre que exportes sin pérdida. Si exportas a MP3, cada parte recibe una generación de codificación, la misma que añadiría una exportación normal, no una por parte.</p>
<p>Un aviso práctico: muchos trozos significan muchas descargas, y los navegadores las frenan. A partir de unas veinte partes el proceso deja de ser cómodo. Si necesitas cien clips de un solo archivo, dividir por duración en varias pasadas es menos pesado que hacerlo de una vez.</p>`,
} satisfies ToolLocale<Ui>;
