import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/wav-converter.strings';

export default {
  slug: 'convertir-a-wav',
  name: 'Convertir a WAV',
  title: 'Convertir a WAV online: MP3 a WAV en 16, 24 o 32 bits',
  description:
    'Convierte MP3, M4A, OGG o FLAC a WAV en 16, 24 o 32 bits, al instante y en tu navegador. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Pasa cualquier audio a WAV sin comprimir, con la profundidad de bits que necesites.',
  short: 'Pasa MP3, M4A u OGG a WAV sin comprimir, en 16, 24 o 32 bits.',
  keywords: [
    'convertir a wav',
    'convertir mp3 a wav',
    'convertir mp3 a wav sin perder calidad',
    'convertir a wav 16 bits',
    'convertir m4a a wav',
    'convertidor wav',
    'pasar mp3 a wav',
  ],
  steps: [
    'Suelta un archivo MP3, M4A, OGG, FLAC u Opus en la página. Se decodifica en la pestaña; no se sube nada.',
    'Elige una profundidad de bits. 16 bits es la del CD y la que espera casi todo el software; 24 bits es la de los estudios; 32 bits escribe coma flotante IEEE.',
    'Mira el tamaño previsto. El WAV no está comprimido, así que crece rápido, y el número de abajo te dice exactamente cuánto.',
    'Pulsa «Convertir a WAV». El WAV no necesita codificador, así que el archivo se escribe en cuanto haces clic y no hay nada que esperar.',
  ],
  faq: [
    {
      q: '¿Convertir un MP3 a WAV mejora el sonido?',
      a: 'No, y no puede. El WAV guarda exactamente las muestras que recibe, y las muestras que salen de un decodificador de MP3 siguen teniendo todos los defectos que introdujo el codificador. Acabas con un archivo unas diez veces más grande que suena exactamente igual. Convierte a WAV porque un programa lo exige, no para reparar nada.',
    },
    {
      q: '¿Elijo 16, 24 o 32 bits?',
      a: 'Elige 16 bits salvo que algo concreto pida otra cosa: lo admite todo y es la calidad del CD. Elige 24 bits si entregas archivos a un estudio o a un ingeniero de mastering, que es la norma profesional. Elige 32 bits en coma flotante si el archivo vuelve directamente a un DAW y quieres conservar exactamente los valores internos del motor, incluido lo que haya pasado de la escala completa.',
    },
    {
      q: '¿Exportar un original de 16 bits a 24 bits lo mejora?',
      a: 'No. Los bits de más son relleno. La profundidad de bits fija con qué finura se describen las amplitudes, y el detalle fino que podría guardar un archivo de 24 bits se perdió cuando se creó el original. Una profundidad mayor solo ayuda con audio que todavía va a procesarse, porque el margen extra evita que se acumulen errores de redondeo.',
    },
    {
      q: '¿Cuánto ocupará el archivo?',
      a: 'En estéreo sin comprimir a 44,1 kHz, unos 10,1 MB por minuto a 16 bits, 15,1 MB a 24 bits y 20,2 MB a 32 bits en coma flotante. Eso son unos 600 MB para una entrevista de una hora con calidad de CD. Si solo necesitas que sea sin pérdida y no sin comprimir, el FLAC guarda el mismo audio en más o menos la mitad de espacio.',
    },
    {
      q: '¿Por qué mi WAV falla por encima de unos 4 GB?',
      a: 'El WAV heredó los tamaños de bloque del contenedor RIFF, y esos tamaños son enteros de 32 bits sin signo, así que el formato llega como mucho a algo menos de 4 GB: unas seis horas y tres cuartos de audio estéreo de 16 bits a 44,1 kHz. Extensiones como RF64 y Wave64 suben ese techo, pero no tienen mucho soporte. Para algo tan largo, divide la grabación o usa FLAC.',
    },
    {
      q: '¿Se conservan las etiquetas y la portada?',
      a: 'No. El WAV no tiene un sistema de etiquetas estándar en el que se pueda confiar. Algunos programas escriben bloques ID3 o LIST y la mayoría los ignora. Lo que sale de aquí es audio más una cabecera de 44 bytes, nada más. Si te importan los metadatos, FLAC o M4A son contenedores mucho mejores para eso.',
    },
    {
      q: '¿Se conserva la frecuencia de muestreo?',
      a: 'Sí. El WAV admite cualquier frecuencia de muestreo, así que el resultado declara la misma que el original: 44,1 kHz sigue en 44,1 kHz y 96 kHz sigue en 96 kHz. Es una de las razones por las que el WAV es un formato intermedio seguro, y por las que el MP3, limitado a 48 kHz o menos, no lo es.',
    },
  ],
  ui: {
    suffix: 'wav',
    action: 'Convertir a WAV',
    title: 'Ajustes del WAV',
    titleHint: 'PCM sin comprimir. Sin codificador y sin esperas.',
    bitDepth: 'Profundidad de bits',
    depth16: '16 bits',
    depth24: '24 bits',
    depth32: '32 bits flotante',
    dynamicRange: 'Rango dinámico',
    note16:
      'Entero de 16 bits. Unos 96 dB de rango, lo que usa el audio de CD. La opción segura para cualquier archivo que vayas a pasar a otro programa.',
    note24:
      'Entero de 24 bits. Unos 144 dB de rango. El estándar para entregar a un estudio, y la mejor opción cuando el archivo todavía va a pasar por más procesos.',
    note32:
      'Coma flotante IEEE de 32 bits. Guarda exactamente lo que tiene el motor de audio del navegador, incluido lo que pase de la escala completa, pero algunos aparatos y programas antiguos no lo abren.',
  },
  prose: `<h2>El WAV es un envoltorio, no un códec</h2>
<p>Un archivo WAV es una cabecera de 44 bytes seguida de las muestras sin comprimir, en orden y sin tocar. Microsoft e IBM lo definieron en 1991 dentro de la especificación Multimedia PC, a partir de RIFF, la versión little-endian que hizo Microsoft del Interchange File Format de Electronic Arts. La cabecera indica cuántos canales hay, cuántas muestras por segundo y cuántos bits usa cada muestra. Después solo hay números. Por eso convertir a WAV es la forma más directa de obtener un archivo que cualquier programa abra, y por eso convertir MP3 a WAV no cambia el sonido: solo lo desempaqueta.</p>
<p>Eso explica que el WAV se abra en todas partes y que escribir uno no cueste nada: no hay compresión que deshacer ni códec que negociar. También explica que el formato se quede corto en todo lo demás. No hay un sitio acordado para el título o el artista, ni portada, ni indicaciones para reproducción sin pausas, y hay un techo fijo cerca de 4 GB porque las longitudes de bloque de RIFF son enteros de 32 bits sin signo.</p>
<h2>Qué controla de verdad la profundidad de bits</h2>
<p>La profundidad de bits es la resolución de cada medida de amplitud, y se corresponde casi exactamente con el rango dinámico: unos 6,02 dB por bit. Dieciséis bits dan unos 96 dB entre la señal más fuerte que se puede representar y el ruido de fondo, mucho más de lo que distingue cualquier sala de escucha fuera de una cámara anecoica. Veinticuatro bits dan unos 144 dB, algo que ningún micrófono ni conversor puede ofrecer: su valor es el margen durante la producción, no la fidelidad al reproducir.</p>
<p>La coma flotante de 32 bits es otra cosa. En lugar de enteros guarda valores en coma flotante IEEE, así que una muestra puede pasar del límite nominal de la escala completa y volver a bajar sin saturarse. Así funcionan por dentro los motores de audio digital, incluido el de tu navegador, de modo que un WAV de 32 bits flotante es una copia exacta, bit a bit, de lo que tenía el motor. Es la opción correcta para pasar audio a un DAW y la equivocada para un sampler físico: la mitad de ellos simplemente rechazan el archivo.</p>
<h2>Cuándo compensa su tamaño y cuándo no</h2>
<p>Usa WAV cuando un programa o un aparato exija PCM sin comprimir:</p>
<ul>
<li>la mayoría de los samplers y cajas de ritmos físicos;</li>
<li>centralitas telefónicas y sistemas de respuesta de voz antiguos;</li>
<li>la creación de CD;</li>
<li>motores de juegos que cargan efectos cortos que no deben gastar CPU al decodificarse;</li>
<li>flujos de trabajo de radio y televisión basados en BWF, que es un WAV con un bloque extra de código de tiempo y datos de origen.</li>
</ul>
<p>Úsalo también como formato de trabajo entre ediciones, donde no estar comprimido es una ventaja: nada se degrada por muchas veces que guardes.</p>
<p>No lo uses para distribuir. Diez megas por minuto es demasiado para cualquier cosa que tenga que viajar por la red, y el FLAC entrega las mismas muestras, comprobables bit a bit, en más o menos la mitad de espacio y con metadatos de verdad. El único argumento a favor del WAV frente al FLAC hoy es la compatibilidad con equipos viejos o tozudos, y ese argumento sigue valiendo lo bastante a menudo como para que el formato esté en todas partes. Para compartir, mejor <a href="/mp3-converter">convertir a MP3</a>, y para otros formatos tienes el <a href="/audio-converter">convertidor de audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
