import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/mp3-converter.strings';

export default {
  slug: 'convertir-a-mp3',
  name: 'Convertir a MP3',
  title: 'Convertir a MP3 gratis: WAV, M4A, OGG y FLAC a MP3',
  description:
    'Convierte WAV, M4A, OGG, FLAC u Opus a MP3 en tu navegador, con la tasa de bits que elijas. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Pasa cualquier audio a MP3, el formato que abre cualquier dispositivo.',
  short: 'Pasa WAV, M4A, OGG o FLAC a MP3 con la tasa de bits que elijas.',
  keywords: [
    'convertir a mp3',
    'convertir audio a mp3',
    'convertir wav a mp3',
    'convertir m4a a mp3',
    'convertir ogg a mp3',
    'convertir flac a mp3',
    'convertidor de audio a mp3',
    'convertir audio de whatsapp a mp3',
  ],
  steps: [
    'Suelta un archivo WAV, M4A, OGG, FLAC, Opus o WebM en la página. Se decodifica en la pestaña, no se sube a ningún sitio.',
    'Lee la tabla de tasas de bits de abajo y decide cuánta calidad estás dispuesto a cambiar por tamaño.',
    'Fija la tasa de bits en el campo «Calidad» de la barra de exportación. El tamaño estimado del MP3 se actualiza en cuanto la cambias.',
    'Pulsa «Convertir a MP3». El codificador LAME funciona en tu navegador y escribe el MP3 directamente en tu carpeta de descargas.',
  ],
  faq: [
    {
      q: '¿Qué tasa de bits elijo?',
      a: 'Para música, 192 kbps es la respuesta que casi nunca da problemas. La diferencia con 320 no se oye con un equipo normal, y el archivo ocupa más de un 40 por ciento menos. Para voz, 96 kbps sobra y 64 kbps se puede usar. Sube a 320 solo si estás archivando y los megas de más no te cuestan nada.',
    },
    {
      q: '¿Por qué mi MP3 suena un poco peor que el archivo original?',
      a: 'Porque el MP3 es un formato con pérdida por diseño. El codificador crea un modelo psicoacústico de tu audio, calcula qué partes quedan tapadas por sonidos más fuertes cercanos y no las guarda. Esa es la idea del formato, y por eso un MP3 ocupa más o menos una décima parte que el WAV del que salió.',
    },
    {
      q: '¿Puedo convertir un MP3 a MP3 con más tasa de bits para mejorarlo?',
      a: 'No. Pasar de 128 kbps a 320 kbps da un archivo dos veces y media más grande que suena un poco peor, porque la segunda codificación suma sus propias pérdidas a las de la primera. La única razón para volver a codificar un MP3 hacia arriba es que algún programa no acepte nada por debajo de cierta tasa de bits.',
    },
    {
      q: '¿Cambia la frecuencia de muestreo?',
      a: 'Solo si no hay más remedio. El MP3 admite 8; 11,025; 12; 16; 22,05; 24; 32; 44,1 y 48 kHz. Un original a 44,1 kHz se queda en 44,1 kHz. Uno a 96 kHz se remuestrea automáticamente a 48 kHz, porque el formato no puede llevar 96 kHz. Si necesitas conservar una frecuencia alta, exporta en WAV o FLAC.',
    },
    {
      q: '¿El MP3 sigue teniendo patentes?',
      a: 'No. Las últimas patentes relevantes caducaron en 2017, y Fraunhofer cerró oficialmente su programa de licencias en abril de ese año. Hoy el MP3 se puede codificar, decodificar y distribuir libremente, y esa es buena parte de la razón por la que sigue en todas partes aunque haya formatos técnicamente mejores.',
    },
    {
      q: '¿Por qué algunos MP3 tienen un pequeño silencio al principio de la pista?',
      a: 'El codificador añade relleno al principio y al final del flujo porque trabaja con tramas fijas de 1152 muestras. LAME escribe la cantidad exacta de relleno en una etiqueta de información para que un buen reproductor la salte, pero muchos reproductores la ignoran. Si la reproducción sin pausas importa (un disco en directo, una sesión de DJ), M4A o FLAC lo resuelven mejor.',
    },
  ],
  ui: {
    suffix: 'mp3',
    action: 'Convertir a MP3',
    panelHint:
      'Si tu original ya es un MP3, usar su misma tasa de bits mantiene un tamaño parecido sin añadir una segunda pérdida de calidad mayor de la necesaria.',
    title: 'Elegir una tasa de bits',
    titleHint: 'Los tamaños son por minuto de audio estéreo.',
    colBitrate: 'Bitrate',
    colPerMinute: 'Por minuto',
    colUse: 'Para qué sirve',
    bitrateUses: [
      'Solo voz. La música suena hueca y con remolinos.',
      'Notas de voz, clases, audiolibros.',
      'El valor clásico al pasar CD a MP3. Se nota en los platos.',
      'Cómodo para escuchar música sin exigencias.',
      'El valor sensato para música. Difícil ponerle pegas.',
      'Prácticamente transparente con casi cualquier material.',
      'El máximo del MP3. Úsalo cuando el espacio no importe.',
    ],
    cbrNote:
      'Aquí el MP3 usa tasa de bits constante, así que el tamaño depende solo de la tasa de bits y de la duración. Una pista acústica tranquila y una mezcla densa a 192 kbps ocupan exactamente lo mismo.',
  },
  prose: `<h2>Por qué el MP3 no desaparece</h2>
<p>El MPEG-1 Audio Layer III se estandarizó en 1993, a partir del trabajo del Fraunhofer IIS y la Universidad de Erlangen a finales de los años ochenta. En cualquier medida técnica ha sido superado varias veces desde entonces: el AAC hace lo mismo con unos dos tercios de los bits, el Opus es todavía mejor por debajo de 96 kbps, y los dos tratan mejor los ataques y las frecuencias altas. Nada de eso ha movido al MP3 de su sitio, porque la compatibilidad se acumula. Un formato que reproducen todos los reproductores, teléfonos, radios de coche, controladores de DJ, altavoces inteligentes y decodificadores desde hace un cuarto de siglo es un formato que puedes enviar a cualquiera sin preguntar qué aparato tiene. Por eso convertir a MP3 sigue siendo la forma más segura de compartir un audio, y por eso esta página también se ocupa de la dirección contraria a las demás: convertir M4A, OGG o FLAC a MP3. Si necesitas otro formato de salida, usa el <a href="/audio-converter">convertidor de audio</a>.</p>
<p>Las patentes que antes convertían los codificadores de MP3 en un producto con licencia caducaron en 2017. Eso eliminó el último argumento práctico en su contra para quien escribe software, y es la razón de que exista un codificador de MP3 lo bastante pequeño para cargarse en una página web.</p>
<h2>Qué descarta el codificador</h2>
<p>La compresión MP3 se basa en el enmascaramiento auditivo. Cuando dos sonidos están cerca en frecuencia y uno es mucho más fuerte, el más débil deja de oírse: el oído no lo registra. El codificador divide la señal en bloques de 576 muestras, pasa cada uno a una representación en frecuencia, calcula cuánto ruido puede esconder cada banda y reparte los bits en consecuencia. Las partes de la señal que no habrías oído se guardan con poca precisión o no se guardan.</p>
<p>El modelo falla en dos sitios conocidos. Los ataques muy secos, como unas castañuelas, un golpe en el aro de la caja o una cuerda de clave, pueden extender ruido hacia atrás en el tiempo dentro de su bloque. Es el llamado preeco, que se oye como un leve soplido justo antes del golpe. Y a tasas de bits bajas el codificador suele aplicar un filtro paso bajo que descarta todo lo que pasa de unos 16 kHz, y por eso un archivo a 128 kbps suena algo apagado en los platos y en las eses comparado con el original.</p>
<h2>Cuándo el MP3 no es la opción adecuada</h2>
<p>Evita el MP3 si necesitas más de dos canales, una frecuencia de muestreo por encima de 48 kHz o una reproducción sin pausas fiable en un disco entero. Evítalo para voz que tenga que ocupar lo mínimo posible, porque ahí el Opus a 32 kbps gana claramente al MP3 a 96 kbps. Evítalo también si el archivo va a un proyecto de Unity o Godot, donde se espera OGG Vorbis y decodificar MP3 es incómodo: para eso está la página para <a href="/ogg-converter">convertir a OGG</a>.</p>
<p>Y sobre todo, evítalo como paso intermedio. Si después vas a recortar, normalizar o añadir efectos, guarda la copia de trabajo en un formato sin pérdida, como el que obtienes al <a href="/wav-converter">convertir a WAV</a>, y codifica a MP3 una sola vez, al final. Cada pasada con pérdida se acumula, y a la tercera o la cuarta deja de ser sutil.</p>`,
} satisfies ToolLocale<Ui>;
