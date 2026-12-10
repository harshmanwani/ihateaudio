import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-compressor.strings';

export default {
  slug: 'comprimir-audio',
  name: 'Comprimir audio',
  title: 'Comprimir audio online gratis: reduce el tamaño del MP3',
  description:
    'Comprime audio MP3, M4A o WAV para que pese menos y quepa en un correo o un chat. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Reduce el tamaño de un audio hasta que quepa donde lo tienes que enviar, sin subirlo a ningún sitio.',
  short: 'Reduce el tamaño de un MP3 o un WAV para que quepa en el límite de un correo o un chat.',
  keywords: [
    'comprimir audio',
    'reducir tamaño de audio',
    'compresor de audio mp3 online',
    'comprimir audio mp3',
    'compresor de audio',
    'reducir peso audio',
    'comprimir audio para whatsapp',
    'reducir tamano audio',
  ],
  steps: [
    'Arrastra a la página el archivo que pesa demasiado. Su tamaño real aparece en la tabla de abajo en cuanto se decodifica.',
    'Baja el bitrate objetivo hasta que el tamaño previsto quepa bajo el límite que tienes. La cifra se actualiza mientras lo cambias.',
    'Si la grabación es de voz, pásala a mono y baja la frecuencia de muestreo. Con las dos cosas el mismo bitrate tiene mucho menos que describir, así que el resultado suena mejor de lo que indica el número.',
    'Escúchalo antes de decidir. Los ajustes agresivos se notan en la música mucho antes que en una voz.',
    'Pulsa «Descargar el archivo reducido» cuando el tamaño previsto y el sonido te parezcan aceptables.',
  ],
  faq: [
    {
      q: '¿Por qué bajar la frecuencia de muestreo no reduce el MP3?',
      a: 'Porque un archivo con pérdida y bitrate constante ocupa exactamente el bitrate por la duración dividido entre ocho, tenga lo que tenga dentro. Bajar la frecuencia de muestreo no ahorra bytes. Reduce el rango de frecuencias que el codificador tiene que describir con los bytes que ya tiene, así que el mismo tamaño suena más limpio. Úsala para ganar calidad, no tamaño.',
    },
    {
      q: '¿Cuánto puede ocupar una grabación de una hora?',
      a: 'Una hora de voz a 64 kbps en mono ocupa unos 29 MB y se entiende perfectamente. A 96 kbps son unos 43 MB y suena bien. La música necesita más: 128 kbps son unos 58 MB por hora, y es donde la mayoría de la gente deja de notar diferencias. Por debajo de 64 kbps el MP3 se degrada mucho y Opus es la única opción razonable.',
    },
    {
      q: '¿Es lo mismo que el compresor de audio de un programa de edición?',
      a: 'No, y compartir la palabra causa confusión constante. Esta página reduce el tamaño del archivo en bytes. Un compresor de dinámica reduce la diferencia entre las partes fuertes y las suaves de una grabación y no cambia el tamaño del archivo. Si lo que quieres es que la grabación suene más pareja y no que ocupe menos, la herramienta que buscas es el compresor de dinámica.',
    },
    {
      q: '¿Conviene pasarlo a mono?',
      a: 'Para entrevistas, clases, notas de voz y la mayoría de los pódcast, sí. Normalmente no hay información estéreo útil, y el codificador puede gastar todos los bits en un canal en lugar de en dos, lo que mejora mucho la calidad con cualquier bitrate. Para música, no. Las mezclas dependen de la posición estéreo, y al juntarlas algunos instrumentos pueden desaparecer donde los dos canales se anulan.',
    },
    {
      q: '¿Qué formato da el archivo usable más pequeño?',
      a: 'Opus, con mucha diferencia, sobre todo para voz. Un Opus a 32 kbps se entiende mejor que un MP3 a 96 kbps. Le sigue M4A. MP3 es el menos eficiente de los tres, pero es el único que puedes enviar a cualquiera sin comprobar qué puede reproducir. Elige según adónde va el archivo y luego ajusta el bitrate para que quepa.',
    },
    {
      q: 'El archivo sigue pesando demasiado. ¿Qué más puedo hacer?',
      a: 'Acortarlo. La duración multiplica todo lo demás, así que cortar una grabación por la mitad ahorra más que cualquier cambio de bitrate que estés dispuesto a hacer. Corta las partes que nadie necesita o quita los silencios de una entrevista, y vuelve aquí para comprimir lo que quede.',
    },
    {
      q: '¿Comprimir un archivo ya comprimido lo empeora?',
      a: 'Sí. Volver a codificar un MP3 a un bitrate menor suma un segundo grupo de defectos al primero, y el resultado es peor que un archivo codificado una sola vez a ese bitrate. Aun así, muchas veces es lo correcto cuando tienes un límite de tamaño estricto. Si todavía tienes la grabación original, empieza desde ella.',
    },
  ],
  ui: {
    suffix: 'reducido',
    action: 'Descargar el archivo reducido',
    dropTitle: 'Suelta aquí el archivo que pesa demasiado',
    dropHint: 'de cualquier tamaño. No hay subida que lo limite',
    title: 'Ajustes de tamaño',
    titleHint: 'El bitrate es el control que cambia el número de bytes.',
    waiting: 'Esperando un archivo.',
    targetBitrate: 'Bitrate objetivo',
    sampleRate: 'Frecuencia de muestreo',
    keepOriginal: 'Mantener la original',
    rate48000: '48 kHz, video y emisión',
    rate44100: '44,1 kHz, estándar del CD',
    rate32000: '32 kHz, calidad de radio FM',
    rate22050: '22,05 kHz, aceptable para voz',
    rate16000: '16 kHz, voz de banda ancha',
    rate11025: '11,025 kHz, muy pobre',
    rate8000: '8 kHz, calidad de teléfono',
    channels: 'Canales',
    unchanged: 'Sin cambios',
    mono: 'Mono',
    originalFile: 'Archivo original',
    projectedOutput: 'Resultado previsto',
    saved: 'Ahorro',
    byteNote:
      'La frecuencia de muestreo y el número de canales no cambian el tamaño de un archivo con pérdida: eso lo decide solo el bitrate. Lo que cambian es cuánto tiene que describir el codificador con esos bytes, y por eso una grabación de voz mono a 16 kHz suena mucho mejor a 64 kbps que una estéreo a 44,1 kHz.',
    plotSize: 'Tamaño del resultado',
    plotBitrate: 'bitrate, kbps',
    plotOriginal: 'Original',
    mailServer: 'Servidor de correo',
    sourceInfo: 'Fuente: {rate} kHz, {channels}.',
    sourceMono: 'mono',
    sourceStereo: 'estéreo',
    limitAttached: '{label} {nominal} ({limit} una vez adjunto)',
    fitsUpTo: '{name}: hasta {kbps} kbps',
    outOfReach: '{name}: imposible con cualquier bitrate, el archivo es demasiado largo',
    fitsSummary: 'Ajuste más alto que todavía cabe: {lines}.',
    underEvery:
      'Este archivo ya está por debajo de todos los límites habituales para compartir, así que elige por calidad y no por tamaño.',
    aboutSize: 'unos {size}',
    smaller: '{n}% más pequeño',
    same: 'más o menos igual',
    larger: '{n}% más grande',
  },
  prose: `<h2>Cuatro cosas deciden cuánto pesa un archivo de audio</h2>
<p>La duración, el bitrate, la frecuencia de muestreo y el número de canales. En un formato con pérdida la cuenta es directa: los bytes son el bitrate por los segundos dividido entre ocho, más una cabecera. Un archivo de 128 kbps ocupa 16 kilobytes por segundo de audio, contenga una sinfonía o una tos. Por eso el bitrate es el único control de esta página que mueve el número directamente, y la duración lo único que lo mueve todavía más. Si quieres comprimir audio de verdad, empieza por esos dos.</p>
<p>Los otros dos actúan de forma indirecta, y eso no es una debilidad. La frecuencia de muestreo fija la frecuencia más alta que el archivo puede representar, la mitad de la frecuencia de muestreo según el teorema de Nyquist, así que pasar de 44,1 kHz a 16 kHz le dice al codificador que ya no tiene que describir nada por encima de 8 kHz. Pasar a mono reduce a la mitad el número de señales que describir. Ninguno de los dos ahorra un solo byte, pero los dos le dan al codificador un problema mucho más fácil, y con un bitrate fijo un problema más fácil suena mejor. Por eso la voz con calidad de teléfono sobrevive a tasas que destrozarían la música.</p>
<h2>Calcular hacia atrás desde un límite</h2>
<p>Casi todo el mundo llega aquí porque algo rechazó un archivo. Gmail se detiene en 25 MB por mensaje, muchos servidores de correo de empresa en 10 MB, y las plataformas de cursos y los foros suelen fijar límites propios más pequeños. Calcular hacia atrás desde el límite es aritmética sencilla: 10 MB para una grabación de 40 minutos son 10 megabytes entre 2400 segundos, unos 4,2 kilobytes por segundo, es decir, 33 kbps. Demasiado poco para MP3, cómodo para Opus, y una señal de que el mono y los 16 kHz no son opcionales. Para el correo, apunta más o menos una cuarta parte más abajo: el límite cuenta el adjunto después de codificarlo para el envío, lo que añade aproximadamente un tercio, así que los 25 MB de Gmail admiten un archivo de unos 18 MB. La página para <a href="/send-audio-by-email">enviar audio por correo</a> hace esa cuenta por ti.</p>
<p>Como referencia con ajustes normales: una hora de voz en mono ocupa unos 29 MB a 64 kbps y 43 MB a 96 kbps. Una hora de música en estéreo ocupa unos 58 MB a 128 kbps y 86 MB a 192 kbps. Si con esas cifras no bajas del límite, la solución es acortar la grabación y no seguir bajando el bitrate. <a href="/silence-remover">Quitar los silencios</a> de una entrevista suele eliminar una quinta parte de su duración sin tocar la calidad.</p>
<h2>Dos cosas distintas que se llaman compresión</h2>
<p>En audio la palabra tiene dos significados que no tienen nada que ver. Esta página hace compresión de datos: menos bytes en disco, a cambio de algo de fidelidad. Un <a href="/dynamic-compressor">compresor de dinámica</a> es una herramienta de mezcla que reduce la distancia entre las partes más fuertes y las más suaves de una interpretación, para que la grabación quede a un nivel más constante. Cambia cómo suena el audio y deja el tamaño del archivo exactamente igual.</p>
<p>Si has llegado porque una grabación de voz pasa de gritos a susurros, lo que buscas es el compresor de dinámica, en otra página. Si has llegado porque un formulario rechazó tu archivo, estás en el sitio correcto. Hacer las dos cosas tiene sentido: primero nivela, después reduce, porque un audio con la dinámica comprimida también es un poco más barato de codificar.</p>`,
} satisfies ToolLocale<Ui>;
