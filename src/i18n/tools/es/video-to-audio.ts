import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/video-to-audio.strings';

export default {
  slug: 'convertir-video-a-audio',
  name: 'Convertir video a audio',
  title: 'Convertir video a audio: MP4 a MP3 online gratis',
  description:
    'Extrae el audio de un video MP4, MOV o WEBM y guárdalo en MP3 o WAV. Gratis, sin registro y sin subir el video: todo pasa en tu navegador.',
  tagline: 'Saca la pista de sonido de cualquier video. El video no sale de tu dispositivo.',
  short: 'Extrae el audio de un video MP4, MOV o WEBM y guárdalo en MP3 o WAV.',
  keywords: [
    'convertir video a audio',
    'convertir mp4 a mp3',
    'extraer audio de video',
    'pasar video a audio',
    'convertir video a mp3',
    'sacar audio de un video',
    'convertir vídeo a audio',
  ],
  steps: [
    'Arrastra un archivo de video a la página. Los MP4, MOV, M4V o WEBM pasan directamente, porque tu navegador ya sabe leer la pista de audio que llevan dentro.',
    'La pista de sonido se decodifica y se dibuja como forma de onda. La imagen se ignora por completo; solo se toca la pista de audio.',
    'Reprodúcela para comprobar que es el archivo correcto y la pista correcta antes de dedicar tiempo a codificar.',
    'Elige un formato de salida y pulsa Descargar. MP3 y WAV se escriben al momento; M4A, OGG y FLAC cargan un convertidor una sola vez.',
  ],
  faq: [
    {
      q: '¿Qué videos funcionan sin descargar nada?',
      a: 'Todo lo que tu navegador ya puede reproducir: MP4, M4V y MOV con audio AAC, que incluye las grabaciones de iPhone y Android, los videos de GoPro y de drones, las grabaciones de pantalla de QuickTime y casi cualquier MP4 descargado de internet; y también WEBM con Vorbis u Opus, el formato de la mayoría de los grabadores de pantalla que funcionan en el navegador. En estos casos el audio se extrae al momento, sin descargar ningún convertidor.',
    },
    {
      q: '¿Cuáles necesitan el convertidor?',
      a: 'MKV, AVI, WMV, FLV y los flujos de programa MPEG, porque ningún navegador los abre. También los MP4 y MOV con una pista de audio poco común: AC-3 o E-AC-3 de una copia de Blu-ray, DTS, o PCM sin comprimir en un máster ProRes. Si un archivo no se puede leer, la página te lo dice en lugar de fallar sin avisar, y el convertidor de audio carga un decodificador más completo cuando hace falta.',
    },
    {
      q: '¿Se sube el video a algún servidor?',
      a: 'No. El archivo se lee desde tu disco a esta pestaña y el audio se decodifica ahí. Puedes comprobarlo con el panel de red de tu navegador mientras usas la página, o desconectándote de internet: la extracción sigue funcionando. Aquí importa más que en otras herramientas, porque los videos suelen ser grabaciones personales.',
    },
    {
      q: '¿Hay un límite de duración?',
      a: 'El límite es la memoria de tu dispositivo, porque el audio decodificado ocupa la RAM sin comprimir, unos 0,35 MB por segundo. Un equipo de escritorio suele aguantar alrededor de una hora; un iPhone o un iPad se niegan a partir de unos ocho o nueve minutos. La página comprueba la duración antes de decodificar y te avisa, en lugar de bloquear la pestaña a mitad de camino.',
    },
    {
      q: 'Mi video ocupa varios gigas. ¿Funcionará?',
      a: 'Probablemente no. El archivo entero se tiene que leer en memoria antes de localizar la pista de audio, así que un video muy grande ocupa en RAM todo su tamaño aunque la imagen se descarte. Los archivos de más de unos 2 GB se rechazan directamente. Recorta antes el video en un editor de video o extrae el audio con un programa de escritorio.',
    },
    {
      q: '¿Extraer el audio lo vuelve a codificar?',
      a: 'Sí. La pista de audio se decodifica a muestras sin procesar y luego se codifica en el formato que elijas, así que un video con sonido AAC a 128 kbps convertido en un MP3 de 128 kbps pierde un poco más. Elige un bitrate igual o superior al de la fuente, o exporta a WAV o FLAC si vas a editar el resultado antes de comprimirlo.',
    },
    {
      q: 'La herramienta dice que no hay audio. ¿Qué significa?',
      a: 'Que el contenedor se leyó, pero no tiene ninguna pista de audio. La causa habitual son las grabaciones de pantalla sin sonido, porque muchas herramientas de captura no graban por defecto ni el audio del sistema ni el micrófono. Algunos videos descargados también llegan solo con imagen, con el audio en un archivo aparte que hay que unir antes.',
    },
  ],
  ui: {
    suffix: 'audio',
    action: 'Extraer audio',
    dropTitle: 'Suelta un archivo de video aquí',
    dropHint: 'solo se lee la pista de sonido, la imagen se ignora',
    panelHint:
      'Solo se lee la pista de sonido y la imagen se descarta. El audio resultante dura exactamente lo mismo que el video.',
    title: 'Extracción',
    titleHint: 'La imagen se ignora; solo se lee la pista de audio.',
    noteTitle: 'La mayoría de los videos no necesitan descargar un convertidor',
    noteText:
      'MP4, M4V, MOV y WEBM los lee el propio motor multimedia del navegador, así que su sonido se extrae al momento. MKV, AVI, WMV y FLV no, y tampoco los MP4 con audio AC-3 o DTS: para esos, el convertidor de audio carga un decodificador más completo cuando hace falta.',
    pickNote:
      'Elige MP3 si solo quieres escucharlo, o WAV si el audio va a pasar después por un editor. Los dos se escriben sin descargar nada.',
  },
  prose: `<h2>Un archivo de video es una caja con dos cosas dentro</h2>
<p>La extensión de un video te habla del contenedor, no del audio. Un .mp4 es un archivo de medios ISO: una estructura de cajas anidadas que guarda una o varias pistas, cada una comprimida con su propio códec, más una tabla que indica qué fragmento corresponde a cada momento. Para convertir video a audio basta con leer esa tabla, ir a la pista de audio e ignorar todo lo demás. Los fotogramas del video nunca se decodifican, y por eso sacar el sonido de una grabación de veinte minutos tarda un segundo o dos, no los minutos que llevaría una conversión completa.</p>
<p>Los navegadores ya incluyen un separador de pistas y un conjunto de decodificadores de audio, porque reproducir video en la web necesita las dos cosas. Al pasar un MP4 a la interfaz de decodificación de audio, esta herramienta aprovecha justo esa maquinaria: encuentra la pista AAC, la decodifica y devuelve las muestras. No hace falta código adicional ni descargar nada pesado. Lo mismo ocurre con WEBM, donde el audio es Vorbis u Opus.</p>
<h2>Dónde deja de ayudar el navegador</h2>
<p>El soporte es más limitado de lo que se suele pensar, y no tiene que ver con que el archivo sea raro. Matroska es el ejemplo más claro: WEBM es un subconjunto recortado de Matroska que los navegadores sí implementan, pero un .mkv completo, el formato por defecto de muchos grabadores de escritorio y copias de discos, no lo abre ningún navegador, aunque el audio de dentro sea un AAC normal. AVI, WMV y FLV son contenedores antiguos que ningún navegador ha soportado nunca.</p>
<p>El otro caso es un contenedor compatible con un códec no compatible dentro. Un MP4 copiado de un Blu-ray suele llevar sonido envolvente AC-3 o DTS, y los navegadores no tienen licencia para esos códecs. Un máster ProRes de un programa de edición suele llevar PCM sin comprimir en un MOV, que unos navegadores leen y otros no. En los dos casos el contenedor se abre bien, pero la pista de audio no se puede leer, y la solución honesta es el <a href="/audio-converter">convertidor de audio</a>, que carga una versión completa de ffmpeg cuando hace falta.</p>
<h2>Qué formato elegir para el resultado</h2>
<p>Elijas lo que elijas, la pista de sonido se vuelve a codificar, porque no hay forma de meter una señal decodificada en un contenedor nuevo sin comprimirla otra vez. Si el audio del video ya tenía pérdida, y en una grabación de teléfono o en una descarga seguro que la tenía, estás en la segunda generación. Mantén el bitrate de salida igual o por encima del de la fuente para que la segunda pasada tenga margen: un MP3 de 192 kbps es un mínimo seguro para un video que llevaba AAC a 128 o 160 kbps.</p>
<p>Si el audio va a pasar por un editor, por una herramienta para <a href="/audio-transcriber">transcribir audio a texto</a> o por un flujo de pódcast, exporta en WAV y comprime una sola vez al final. Y si solo necesitas un fragmento, como una frase, un trozo de música o un efecto de sonido, extrae aquí el audio completo y <a href="/audio-trimmer">córtalo</a> después, en lugar de intentar adivinar los límites desde la línea de tiempo del video.</p>`,
} satisfies ToolLocale<Ui>;
