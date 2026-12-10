import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/waveform-generator.strings';

export default {
  slug: 'imagen-forma-de-onda',
  name: 'Generador de imágenes de forma de onda',
  title: 'Imagen de forma de onda: crea un PNG de tu audio gratis',
  description:
    'Crea una imagen de forma de onda de tu audio en PNG, con fondo transparente y el tamaño que quieras. Gratis, en tu navegador y sin subir el archivo.',
  tagline: 'Convierte cualquier audio en una imagen PNG de su forma de onda, lista para usar.',
  short: 'Crea un PNG con la forma de onda de tu audio, con fondo transparente si quieres.',
  keywords: [
    'imagen de forma de onda',
    'generador de forma de onda',
    'forma de onda imagen',
    'onda de sonido imagen',
    'imagen onda de audio',
    'waveform png',
    'forma de onda png',
  ],
  steps: [
    'Suelta un archivo de audio en la página. La forma de onda se dibuja a partir de las muestras decodificadas, no de una imagen de vista previa, así que la forma es la forma real de la grabación.',
    'Elige un tamaño. Los tamaños predefinidos cubren los formatos que más se usan (un banner ancho, una publicación cuadrada, un fotograma de video completo), y también puedes escribir las medidas que quieras.',
    'Elige entre Barras, Rellena o Línea y ajusta los dos colores. Activa el fondo transparente si la imagen va a ir encima de otra cosa.',
    'La vista previa se actualiza con cada cambio y es exactamente la imagen que vas a obtener. Cuando te guste, pulsa Descargar PNG.',
  ],
  faq: [
    {
      q: '¿Qué tamaño debo exportar?',
      a: 'El que pida el sitio donde va a ir. 1600 × 400 sirve para la cabecera de una página o el banner de un pódcast, 1080 × 1080 es una publicación cuadrada para redes y 1920 × 1080 es un fotograma de video completo para un editor. Exporta al tamaño final o más grande. Si amplías un PNG pequeño después, los bordes se ven borrosos; si reduces uno grande, queda bien.',
    },
    {
      q: '¿El fondo transparente es transparente de verdad?',
      a: 'Sí. El PNG tiene canal alfa y el fondo se deja sin pintar, así que la forma de onda se superpone a lo que haya detrás en un editor de video o de diseño. Ten en cuenta dos cosas: si conviertes el resultado a JPEG, la transparencia se vuelve negra, y una forma de onda de color claro desaparece sobre un fondo claro, así que elige el color pensando en el destino y no en la vista previa de aquí.',
    },
    {
      q: '¿La imagen muestra por separado el canal izquierdo y el derecho?',
      a: 'No. Cada columna toma el mínimo y el máximo de todos los canales, así que un archivo estéreo da una sola forma combinada. Es lo que hacen casi todos los gráficos de forma de onda que has visto. Si necesitas los canales por separado, divide el archivo con la herramienta para convertir estéreo a mono y genera una imagen por canal.',
    },
    {
      q: '¿Por qué toda la canción queda comprimida en una sola imagen?',
      a: 'La imagen siempre ocupa el archivo entero, de borde a borde, dure lo que dure. Una grabación de una hora da una imagen de una hora de ancho, en la que cada palabra ocupa una fracción de píxel. Si quieres detalle, recorta primero la parte que te interesa y genera la imagen a partir de ella.',
    },
    {
      q: '¿Qué diferencia hay entre los tres estilos?',
      a: 'Barras dibuja una columna redondeada por tramo, con un hueco entre ellas: el aspecto conocido de las apps de audio y el más legible en tamaños pequeños. Rellena dibuja una sola forma sólida que pasa por todos los picos, y se lee mejor en tamaños grandes y en papel. Línea traza solo el contorno superior con un trazo; es el más ligero y queda bien encima de una foto o de un video.',
    },
    {
      q: '¿Qué tamaño máximo puede tener la imagen?',
      a: 'Esta página permite hasta 4000 píxeles por lado, muy por dentro de lo que los navegadores pueden reservar para un lienzo. A partir de unos 16384 píxeles, un lienzo falla sin avisar en la mayoría de los navegadores y da una imagen en blanco, así que el límite de aquí te mantiene lejos de ese borde.',
    },
    {
      q: '¿Puedo animarla o hacer un video con ella?',
      a: 'Aquí no. Esta herramienta crea una sola imagen PNG fija. Eso sí, es un buen punto de partida: exporta a la resolución de tu video con fondo transparente, ponla en tu editor y anima allí una máscara o un cabezal de reproducción encima.',
    },
  ],
  ui: {
    suffix: 'forma-de-onda',
    presetBanner: '1600 × 400, banner',
    presetSquare: '1080 × 1080, publicación cuadrada',
    presetVideo: '1920 × 1080, fotograma de video',
    presetLink: '1200 × 630, vista previa de enlace',
    presetStrip: '800 × 200, franja pequeña',
    presetCustom: 'Tamaño personalizado',
    title: 'Imagen',
    hint: 'La vista previa es el archivo que descargas, píxel a píxel.',
    sizePreset: 'Tamaño predefinido',
    width: 'Ancho (px)',
    height: 'Alto (px)',
    style: 'Estilo',
    bars: 'Barras',
    filled: 'Rellena',
    line: 'Línea',
    waveColour: 'Color de la forma de onda',
    backgroundColour: 'Color de fondo',
    background: 'Fondo',
    transparent: 'Transparente',
    transparentHint:
      'La vista previa se ve sobre esta página, así que una forma de onda clara se verá tenue aquí y aun así quedará bien sobre un video oscuro.',
    downloadPng: 'Descargar PNG',
    previewAria: 'Vista previa de la imagen de forma de onda',
  },
  prose: `<h2>Qué muestra una imagen de forma de onda</h2>
<p>Una imagen de forma de onda no es el audio dibujado en pequeño. Una grabación tiene muchísimas más muestras que píxeles de ancho tiene una imagen: una canción estéreo de tres minutos guarda unos dieciséis millones de muestras. Por eso cada columna tiene que resumir miles de muestras a la vez.</p>
<p>El resumen que se usa aquí es la pareja de extremos: para cada columna, el valor de muestra más bajo y el más alto de ese tramo. Dibujar entre los dos hace que un golpe brusco siga apareciendo como un pico visible en lugar de quedar diluido en el silencio de alrededor, y por eso estas imágenes tienen el aspecto que tienen. También significa que la imagen muestra la amplitud y nada más. Puedes ver dónde están las partes fuertes, dónde caen los silencios y más o menos lo comprimido que está el material. No puedes ver el tono, la tonalidad, los instrumentos ni las palabras, por mucho que las películas den a entender lo contrario.</p>
<p>Hay una consecuencia que sorprende: un máster moderno con mucho limitador parece un ladrillo macizo, y una grabación con dinámica se ve viva y variada. Es una diferencia real del audio, no un defecto del dibujo, y es la forma más rápida de comprobar a simple vista lo aplastado que está un archivo.</p>
<h2>Elegir un tamaño que aguante en cada plataforma</h2>
<p>Exporta al tamaño en que se va a mostrar la imagen, o más grande. Ampliar un PNG después suaviza todos los bordes, y una forma de onda no es más que bordes. Reducirlo no hace ningún daño.</p>
<p>La proporción importa más que el número de píxeles. Una forma de onda en un cuadrado de 1080 × 1080 queda baja y ancha, y se lee como algo contundente; el mismo audio a 1600 × 400 se convierte en una cinta fina, que se lee como algo decorativo. Ninguna es mejor, pero son imágenes distintas, así que elige la forma antes de pararte en los colores. Si la imagen va a un video, usa exactamente el tamaño de fotograma del video y deja que el editor la coloque. Así evitas un reescalado que emborronaría las barras.</p>
<h2>Barras, rellena o línea</h2>
<p>Las barras dejan un hueco entre columnas, y sacrifican detalle a cambio de legibilidad. En tamaños pequeños es el único estilo que se sigue leyendo, porque una forma sólida de 200 píxeles de alto se convierte en una mancha. También es el estilo que la gente reconoce como «audio», porque lo usan todos los editores y reproductores de pódcast.</p>
<p>La forma rellena dibuja una sola figura continua que pasa por todos los picos, de arriba y de abajo. Conserva más detalle y queda mejor cuanto más grande es, así que es la opción adecuada para imprimir, para banners grandes y para cualquier uso en el que la textura de la forma de onda sea lo importante.</p>
<p>La línea traza solo el contorno superior, con un grosor que se ajusta a la altura de la imagen. Es con diferencia la más ligera, así que funciona sobre una foto o un fotograma de video donde una forma rellena lo taparía todo. Con fondo transparente es lo más parecido a un gráfico superpuesto que tienes aquí. Si solo quieres una parte de la grabación, <a href="/audio-trimmer">corta el audio</a> antes de crear la imagen.</p>`,
} satisfies ToolLocale<Ui>;
