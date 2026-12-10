import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-converter.strings';

export default {
  slug: 'convertidor-de-audio',
  name: 'Convertidor de audio',
  title: 'Convertidor de audio online: MP3, WAV, M4A, OGG',
  description:
    'Convertidor de audio gratis que funciona en tu navegador: pasa tus archivos a MP3, WAV, M4A, OGG, FLAC y más. Sin registro y sin subir nada a un servidor.',
  tagline: 'Convierte cualquier audio a otro formato sin que el archivo salga de tu dispositivo.',
  short: 'Convierte audio entre MP3, WAV, M4A, OGG, FLAC y otros formatos, sin subirlo.',
  keywords: [
    'convertidor de audio',
    'conversor de audio',
    'convertir audio',
    'convertidor de audio online',
    'conversor de audio online',
    'cambiar formato de audio',
    'convertidor de audio gratis',
  ],
  steps: [
    'Suelta tu archivo de audio en la página o haz clic para buscarlo. El archivo se lee directamente desde tu disco y nunca se envía a un servidor.',
    'Mira la forma de onda y reprodúcelo, para saber que el archivo se decodificó bien antes de dedicar tiempo a codificarlo.',
    'Elige el formato de salida. MP3 y WAV se codifican al momento; los demás formatos cargan un convertidor una vez, y la página te avisa antes de empezar.',
    'En los formatos con pérdida, elige una tasa de bits. El tamaño estimado del resultado se actualiza al cambiarla.',
    'Pulsa «Convertir y descargar». El archivo final se escribe en la pestaña y se guarda directamente en tu carpeta de descargas.',
  ],
  faq: [
    {
      q: '¿Qué formatos puede abrir y cuáles puede crear?',
      a: 'Abre todo lo que tu navegador decodifica: MP3, WAV, M4A, AAC, OGG, Opus, FLAC, WebM y la pista de audio de la mayoría de los archivos MP4 y MOV. Crea MP3, WAV, M4A, AAC, OGG, Opus, FLAC, AIFF, WMA y M4R. Unos pocos formatos de entrada (WMA, AIFF, AMR, APE) no los decodifica ningún navegador, y la herramienta los rechaza con una explicación en lugar de fallar sin decir nada.',
    },
    {
      q: '¿Por qué algunos formatos descargan un convertidor y otros no?',
      a: 'Los navegadores no traen un codificador de MP3 integrado, pero el WAV es trivial de escribir a mano y para MP3 hay un codificador pequeño en JavaScript de unos 110 KB. Todo lo demás (AAC, Vorbis, Opus, FLAC, WMA) necesita un códec de verdad, que llega como una versión WebAssembly de ffmpeg de unos 31 MB. Se descarga una vez por sesión y se reutiliza en todas las exportaciones siguientes.',
    },
    {
      q: '¿Convertir un MP3 a otro formato con pérdida le quita calidad?',
      a: 'Sí, y no hay forma de evitarlo. El MP3 se decodifica a muestras sin comprimir, con sus defectos incluidos, y después un segundo codificador descarta otro conjunto de información. Es lo que se llama pérdida por generación. Convertir un MP3 a M4A con la misma tasa de bits siempre suena un poco peor que el MP3, nunca mejor.',
    },
    {
      q: '¿Recupero calidad si convierto un archivo con pérdida a FLAC o WAV?',
      a: 'No. Los formatos sin pérdida conservan exactamente lo que les das, y lo que les das es un audio que ya está dañado. Obtienes un archivo de tres a ocho veces más grande que suena igual que el MP3 original. Convierte a FLAC solo cuando el original también sea sin pérdida, o cuando un dispositivo lo exija.',
    },
    {
      q: '¿Hay un límite de tamaño de archivo?',
      a: 'No ponemos ninguno, porque no se sube nada. El techo es la memoria de tu dispositivo: el audio decodificado ocupa unos 0,35 MB por segundo en estéreo a 44,1 kHz, así que un teléfono aguanta unos 40 minutos y un equipo de escritorio varias horas. La página comprueba la duración antes de decodificar y te avisa en lugar de bloquear la pestaña.',
    },
    {
      q: '¿Se conservan las etiquetas, la portada y los capítulos?',
      a: 'No. El proceso decodifica y vuelve a codificar, así que el resultado solo contiene audio: ni etiquetas ID3, ni portada, ni marcas de capítulo, ni valores ReplayGain. Vuelve a etiquetar el archivo después en tu reproductor de música o en un editor de etiquetas.',
    },
    {
      q: '¿Uso esta herramienta o las páginas de cada formato?',
      a: 'Usa esta cuando no tengas claro qué formato quieres, o cuando quieras probar dos y comparar tamaños. Las páginas dedicadas a MP3, WAV, M4A, OGG y FLAC codifican igual, pero explican en detalle las ventajas y los inconvenientes de ese formato.',
    },
  ],
  ui: {
    suffix: 'convertido',
    action: 'Convertir y descargar',
    panelHint:
      'Cambia el formato en la barra de abajo y esto se actualiza. WAV y MP3 no necesitan ninguna descarga; los demás formatos cargan un convertidor una vez.',
    output: 'Salida',
    outputHint: 'Elige el formato y la tasa de bits en la barra de abajo.',
    tierTitle: '{label} necesita el convertidor',
    tierText:
      'Ningún navegador sabe codificar este formato por sí solo, así que la primera exportación de tu sesión descarga desde este sitio un convertidor de unos 31 MB. Después se reutiliza en todas las conversiones, y en ningún caso se sube nada. Si prefieres evitar la descarga, elige MP3 o WAV.',
    instantTitle: '{label} se codifica al momento',
    instantWav:
      'El WAV se escribe directamente a partir de las muestras decodificadas, así que el archivo aparece tan rápido como tu disco lo acepta. No hay nada que descargar ni que esperar.',
    instantMp3:
      'El codificador de MP3 ocupa unos 110 KB y se carga cuando hace falta, así que la codificación empieza un instante después del clic. Por este camino no hay ninguna descarga grande.',
  },
  prose: `<h2>Qué hace de verdad una conversión</h2>
<p>No existe eso de cambiar el formato de un archivo de audio sin más. Toda conversión son dos operaciones separadas: un decodificador convierte el flujo comprimido en una simple lista de números, un valor de amplitud por canal decenas de miles de veces por segundo, y después un codificador vuelve a empaquetar esos números con un conjunto de reglas completamente distinto. La etapa intermedia es la misma señal sin comprimir sea cual sea el origen, y por eso un archivo que ha pasado por varios formatos lleva las cicatrices de todos. Si solo quieres un MP3, la página para <a href="/mp3-converter">convertir a MP3</a> explica las tasas de bits en detalle.</p>
<p>Esa etapa intermedia también explica por qué el archivo resultante no tiene metadatos. Las etiquetas, la portada, los capítulos y las indicaciones para reproducción sin pausas viven en el contenedor, no en el audio, y el contenedor se descarta al decodificar. Aquí nada los lee y nada los escribe. Si conviertes un episodio de pódcast que llega con capítulos, los capítulos desaparecen.</p>
<h2>Sin pérdida, con pérdida y en qué dirección vas</h2>
<p>WAV, AIFF y FLAC son formatos sin pérdida: al decodificarlos recuperas exactamente los números que entraron. MP3, AAC, Vorbis, Opus y WMA son con pérdida, y funcionan modelando lo que el oído humano no detecta (sobre todo sonidos débiles junto a otros fuertes en frecuencias cercanas) y sencillamente no lo guardan. Esa información desaparece para siempre.</p>
<p>Por eso la dirección importa tanto:</p>
<ul>
<li><strong>De sin pérdida a con pérdida</strong> es una operación normal y razonable: tú eliges cuánto descartar.</li>
<li><strong>De con pérdida a sin pérdida</strong> casi siempre es un error, porque conserva fielmente el daño y multiplica el tamaño.</li>
<li><strong>De un formato con pérdida a otro</strong> es el peor caso, porque el segundo codificador gasta bits describiendo los defectos del primero como si fueran música. Si tienes que hacerlo, dale al segundo codificador más margen del que tuvo el primero: un MP3 de 128 kbps pasado a AAC de 192 kbps aguanta mejor que uno pasado a 128.</li>
</ul>
<h2>Por qué unos formatos son instantáneos y otro necesita una descarga</h2>
<p>El WAV no necesita codificador. Es una cabecera de 44 bytes seguida de las muestras sin comprimir, así que se escribe en el instante en que haces clic. El MP3 usa una adaptación compacta a JavaScript del codificador LAME, de unos 110 KB, que carga más rápido que la mayoría de las imágenes de una página web normal.</p>
<p>AAC, Vorbis, Opus, FLAC, AIFF y WMA no tienen nada equivalente. Llevarlos al navegador exige una versión WebAssembly de ffmpeg de unos 31 MB. Se sirve desde el propio dominio de este sitio, se descarga una vez y se queda en memoria el resto de la sesión, así que la segunda conversión y las siguientes van tan rápido como lenta fue la primera. Elegir un formato que la necesita siempre es una decisión tuya, y la página te lo dice antes de que empiece la descarga, no después. Para pasar a otros formatos con explicaciones propias, tienes las páginas para <a href="/wav-converter">convertir a WAV</a>, <a href="/m4a-converter">convertir a M4A</a> y <a href="/ogg-converter">convertir a OGG</a>.</p>`,
} satisfies ToolLocale<Ui>;
