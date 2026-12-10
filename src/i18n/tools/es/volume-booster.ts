import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/volume-booster.strings';

export default {
  slug: 'subir-volumen-audio',
  name: 'Subir el volumen de un audio',
  title: 'Subir el volumen de un audio online: amplifica un MP3',
  description:
    'Sube el volumen de un audio o un MP3 en decibelios, o normaliza su pico, con aviso antes de que distorsione. Gratis, sin registro y sin subir nada.',
  tagline: 'Haz más fuerte un audio que suena bajo y comprueba antes si va a distorsionar.',
  short: 'Sube el volumen de un audio que suena bajo, con aviso antes de que distorsione.',
  keywords: [
    'subir volumen audio',
    'aumentar volumen audio',
    'amplificar audio',
    'subir volumen mp3',
    'aumentar volumen audio sin perder calidad',
    'subir volumen de un audio online',
    'audio bajo de volumen',
  ],
  steps: [
    'Arrastra a la página el archivo que suena bajo. Antes de que toques nada, la herramienta mide la muestra más fuerte y te dice cuánto margen te queda.',
    'Elige un método: «Subir una cantidad» añade un número fijo de decibelios, y «Normalizar al pico» deja el momento más fuerte justo en el nivel que elijas.',
    'Pulsa Reproducir. El reproductor suena con la versión amplificada y no con el original, así que lo que oyes es lo que vas a descargar.',
    'Si aparece el aviso de saturación, baja la ganancia la cantidad que indica o cambia a normalizar. Ese método mide primero y no puede saturar.',
    'Elige un formato de salida y pulsa Descargar. El archivo original de tu disco nunca se modifica.',
  ],
  faq: [
    {
      q: '¿Cuánto más fuerte suena +6 dB?',
      a: 'Exactamente el doble de amplitud en la forma de onda, pero no el doble de fuerte para tu oído. La sonoridad percibida se duplica más o menos cada 10 dB, así que +6 dB es una subida clara y evidente, no espectacular. Si una grabación apenas se oye, lo normal es buscar entre +15 y +25 dB.',
    },
    {
      q: '¿Por qué la herramienta me avisa de la saturación?',
      a: 'Porque el audio digital no puede guardar un valor por encima de la escala completa. Cuando una subida empuja las muestras más allá de ese punto, se aplanan en el techo, las ondas suaves se vuelven cuadradas y se oye un chasquido o un zumbido. El aviso te dice exactamente cuántos decibelios perderías para que bajes esa misma cantidad.',
    },
    {
      q: '¿Qué diferencia hay aquí entre subir y normalizar?',
      a: 'Subir multiplica todas las muestras por la misma cantidad fija, contenga lo que contenga el archivo. Normalizar mide primero la muestra más fuerte y luego aplica justo la ganancia necesaria para dejarla en tu objetivo. Por eso nunca puede saturar, pero un solo golpe aislado puede limitar el nivel de toda la grabación.',
    },
    {
      q: 'Sigue sonando bajo con la ganancia al máximo. ¿Qué hago?',
      a: 'Eso significa que los picos ya están cerca del techo aunque el nivel medio sea bajo, por ejemplo una voz que murmura y luego se ríe. La ganancia no lo arregla, porque no queda margen. Pásalo antes por el compresor de dinámica para bajar los picos y después sube el volumen.',
    },
    {
      q: '¿Subir el volumen también sube el ruido de fondo?',
      a: 'Sí, exactamente en la misma cantidad. La ganancia es una sola multiplicación que se aplica a todo el archivo, así que la relación entre la voz y el ruido no cambia nada. Si el ruido se nota después de subir el volumen, siempre estuvo ahí; simplemente estaba por debajo de tu atención.',
    },
    {
      q: '¿Puedo subir el volumen de solo una parte del archivo?',
      a: 'En esta herramienta no. La ganancia se aplica al archivo entero. Corta la parte baja con la herramienta para cortar audio, súbela aquí y vuelve a juntarla con la herramienta para unir audios. Debajo del botón de descarga aparecen enlaces para pasar el archivo directamente a la siguiente herramienta.',
    },
    {
      q: '¿A qué nivel conviene normalizar el pico?',
      a: 'Alrededor de −1 dBFS es lo habitual. Dejar un decibelio de margen hace que, cuando el archivo se codifique después a MP3 o AAC, la reconstrucción de la forma de onda que hace el codificador todavía tenga sitio. La codificación con pérdida puede subir los picos un poco por encima de donde estaban en el original.',
    },
  ],
  ui: {
    suffix: 'mas-alto',
    title: 'Volumen',
    titleHint: 'La vista previa reproduce el audio amplificado, no el original.',
    method: 'Método',
    modeBoost: 'Subir una cantidad',
    modeNormalize: 'Normalizar al pico',
    boost: 'Ganancia',
    boostAria: 'Ganancia en decibelios',
    boostHint:
      'Los valores negativos bajan el volumen. +6 dB duplica la forma de onda; +20 dB la multiplica por diez.',
    targetPeak: 'Pico objetivo',
    targetAria: 'Pico objetivo en dBFS',
    targetHint:
      'La muestra más fuerte del archivo se lleva exactamente a este nivel. −1 dBFS deja un poco de margen para el codificador.',
    thisFile: 'Este archivo',
    measuring: 'Midiendo el nivel de pico…',
    clipTitle: 'Esta subida va a saturar',
    meterNow: 'Ahora',
    meterAfter: 'Después',
    silence: 'silencio',
    readout:
      'La muestra más fuerte está en {level}, con {headroom} dB de margen antes de que algo sature.',
    noSignal: 'Este archivo no contiene ninguna señal, así que no hay nada que subir.',
    clipDetail:
      '{gain} deja el pico más fuerte en {level}, es decir, {over} dB por encima del techo. Todo lo que pasa de 0 dBFS se recorta en lugar de guardarse, y en esos momentos se oirán chasquidos. Baja la ganancia a {safe} o menos, o cambia a normalizar.',
  },
  prose: `<h2>Qué añade de verdad un decibelio</h2>
<p>Los decibelios son una proporción, no una cantidad. Subir 6 dB duplica la amplitud de la forma de onda; subir 20 dB la multiplica por diez. La sonoridad percibida se mueve mucho más despacio. Como regla aproximada, hacen falta unos 10 dB para que la mayoría de la gente diga que un sonido suena el doble de fuerte. Así que +3 dB es un ajuste discreto, +10 dB cambia de verdad el carácter, y si necesitas +25 dB la grabación original estaba casi en silencio.</p>
<p>Los niveles digitales se expresan en <strong>dBFS</strong>, decibelios respecto a la escala completa, y siempre son negativos o cero. El cero no es un volumen: es el techo, el número más grande que el formato puede guardar. Un archivo cuya muestra más fuerte marca −18 dBFS tiene 18 dB de margen: puedes subir 18 dB antes de que nada toque el techo, y cada decibelio de más empieza a aplanar las crestas de las ondas.</p>
<h2>Subir una cantidad o normalizar</h2>
<p>Añadir una cantidad fija es hacerlo a ciegas. Le dices a la herramienta que multiplique todas las muestras por el mismo número, y que salga bien depende por completo de lo que ya contenía el archivo. Es la opción correcta cuando sabes cuánto te falta, o cuando varios archivos necesitan el mismo tratamiento para que sus niveles mantengan la misma relación entre ellos.</p>
<p>Normalizar mide primero. La herramienta encuentra la muestra más fuerte, calcula cuánto está por debajo de tu objetivo y aplica exactamente esa ganancia y nada más. No puede saturar, porque la cuenta se hace a partir del pico. Su punto débil es el contrario: un clic suelto, el arrastre de una silla o una puerta que se cierra fijan el nivel de toda la grabación, y todo lo demás queda más bajo de lo necesario. Si un archivo normalizado sigue sonando flojo, busca ese pico, <a href="/audio-trimmer">córtalo</a> o bájalo, y vuelve a normalizar.</p>
<h2>Cuándo más ganancia no es la solución</h2>
<p>La ganancia no distingue nada. Sube la voz y el zumbido del aire acondicionado en la misma cantidad, así que la relación entre los dos, que es lo que de verdad te importa, no cambia. Una grabación que suena baja porque se hizo desde el otro lado de la sala se convierte en una grabación más fuerte de una sala, no en una más cercana. Ninguna ganancia deshace la distancia. Para el ruido constante, prueba a <a href="/noise-remover">quitar el ruido de fondo</a>.</p>
<p>El otro caso que la ganancia no resuelve es un archivo con un nivel medio bajo pero con picos ya cerca del techo: una voz que baja a un murmullo y luego se ríe. No queda margen que darle. Eso necesita un <a href="/dynamic-compressor">compresor de dinámica</a> que baje los picos antes de que la ganancia sirva de algo. Y si el objetivo es cumplir un nivel de entrega y no simplemente sonar más fuerte, como en un servicio de pódcast o una plataforma de streaming, <a href="/audio-normalizer">normaliza el audio a LUFS</a>, que mide la sonoridad de todo el programa y no una sola muestra.</p>`,
} satisfies ToolLocale<Ui>;
