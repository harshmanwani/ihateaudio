import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-whatsapp.strings';

export default {
  slug: 'enviar-audio-por-whatsapp',
  name: 'Enviar un audio largo por WhatsApp',
  title: 'Enviar audio largo por WhatsApp sin pasar de 16 MB',
  description:
    'Ajusta un audio largo o pesado al límite de 16 MB de WhatsApp, o divídelo en partes. Gratis, sin registro y sin subir la grabación a ningún sitio.',
  tagline: 'Haz que una grabación larga quepa en los 16 MB de WhatsApp y llegue como un audio que se reproduce en el chat.',
  short: 'Ajusta un audio largo a los 16 MB de WhatsApp para que llegue con su botón de reproducir.',
  keywords: [
    'enviar audio largo por whatsapp',
    'enviar audios pesados por whatsapp',
    'enviar audios largos por whatsapp',
    'comprimir audio para whatsapp',
    'limite audio whatsapp',
    'audio muy pesado whatsapp',
    'enviar audio grande por whatsapp',
  ],
  steps: [
    'Arrastra la grabación a la página. Al momento aparecen su duración y su tamaño real, y si ya está por debajo de los 16 MB de WhatsApp.',
    'Mira la línea que indica si es voz o música. Todo lo demás depende de eso, y si la herramienta se equivoca, lo corriges con un toque.',
    'Elige una opción. La que viene marcada es la que te da menos archivos sin que suene mal; las demás aparecen porque a veces otro equilibrio es el adecuado.',
    'Usa el botón para escucharlo antes: codifica quince segundos con esos mismos ajustes y los reproduce, para que decidas antes de procesar el archivo entero.',
    'Pulsa Descargar y adjunta el archivo en WhatsApp con la opción Audio, no con Documento. Si no, llega como una ficha de archivo en lugar de algo que se toca y se reproduce.',
  ],
  faq: [
    {
      q: '¿El límite de audio de WhatsApp sigue siendo de 16 MB?',
      a: 'Sí. No ha cambiado, y se aplica a todo lo que se envía como multimedia: fotos, videos y audios por igual, en todas las plataformas. La cifra de 2 GB que circula es real, pero corresponde a otro camino: es el límite de los documentos, no de los archivos multimedia. Nada que envíes como audio reproducible en el chat puede pasar de 16 MB.',
    },
    {
      q: 'Si los documentos pueden ocupar 2 GB, ¿por qué no enviar siempre el audio así?',
      a: 'Puedes, y para un archivo que no quieres comprimir de ninguna manera es la respuesta correcta. El precio es cómo llega. Un documento aparece como una ficha con un nombre y un tamaño; quien lo recibe lo toca, espera la descarga y lo abre en el reproductor que elija su teléfono. Un audio aparece en la conversación con un botón de reproducir y una barra de avance. En un clip de dos minutos esa diferencia lo es todo, y por eso esta página trata el envío como documento como una opción y no como la opción por defecto.',
    },
    {
      q: '¿Puede convertir mi archivo en una nota de voz de verdad?',
      a: 'No, y ninguna otra herramienta puede. WhatsApp decide si algo es una nota de voz según cómo se creó, no según su contenido. Las notas de voz son las que se graban con el botón del micrófono, y la app las marca como tales en ese momento. Un archivo adjunto llega como mensaje de audio: se reproduce en el chat con su forma de onda, pero no tiene el comportamiento del punto azul de una nota grabada en la app. Las herramientas que dicen lo contrario describen un truco antiguo que ya no funciona.',
    },
    {
      q: '¿Por qué quiere dividir mi archivo en lugar de comprimirlo más?',
      a: 'Porque a partir de cierto punto comprimir más deja de ser un equilibrio y pasa a ser un daño. Un archivo con pérdida ocupa el bitrate por la duración, así que una grabación de tres horas metida a la fuerza en 16 MB queda en unos 12 kbps, por debajo de donde incluso la voz se mantiene entendible. Las opciones con partes codifican a un bitrate que sigue sonando como el original y aceptan más archivos a cambio. Cuando un solo archivo es posible con un bitrate decente, eso es lo que se recomienda.',
    },
    {
      q: '¿La persona que lo recibe podrá reproducir un archivo Opus?',
      a: 'Sí. Opus no es una elección rara aquí: es el códec que WhatsApp ya usa para todas las notas de voz de la app, y su especificación de multimedia menciona OGG/Opus de forma explícita. Por eso se ofrece: a 32 kbps en mono se entiende más o menos igual que un MP3 que ocupa el triple, y eso suele ser la diferencia entre un archivo y tres. Si prefieres no depender de él, todas las listas de opciones incluyen un MP3, y el MP3 tampoco necesita descargar ningún convertidor.',
    },
    {
      q: 'Decidió que mi archivo era música, pero es un pódcast. ¿Importa?',
      a: 'Importa mucho, y por eso la herramienta muestra su suposición en lugar de aplicarla sin avisar. La música se mantiene en estéreo y con un bitrate mínimo mucho más alto, así que una grabación hablada tomada por música da un archivo más grande, más partes o las dos cosas. Al tocar la corrección se vuelve a calcular todo el plan. El error contrario hace más daño, así que cuando las pruebas son dudosas la herramienta se inclina a propósito hacia la música: equivocarse así te cuesta tamaño, y equivocarse al revés te deja una grabación que suena hueca.',
    },
    {
      q: '¿WhatsApp vuelve a comprimir el audio cuando lo envío?',
      a: 'No en el caso de los archivos de audio. Las fotos y los videos se vuelven a codificar por el camino, y por eso una foto enviada por WhatsApp llega menos nítida que la original. Los audios adjuntos pasan tal cual, así que lo que recibe la otra persona es exactamente el archivo que creaste aquí, byte a byte. Tampoco hay una segunda pérdida de calidad que tener en cuenta.',
    },
  ],
  ui: {
    suffix: 'para-enviar',
    action: 'Ajustar el tamaño',
    dropTitle: 'Suelta aquí el archivo que WhatsApp rechazó',
    dropHint: 'de cualquier tamaño. Se lee en tu dispositivo, no se sube',
  },
  prose: `<h2>De dónde salen los 16 megabytes</h2>
<p>WhatsApp tiene dos límites totalmente distintos, y casi todas las discusiones sobre ellos vienen de personas que hablan de límites diferentes. Todo lo que se envía como <em>multimedia</em>, es decir, una foto, un video o un archivo de audio adjuntado con la opción de audio, tiene un máximo de 16 MB. Todo lo que se envía como <em>documento</em> puede llegar a 2 GB. La misma app, el mismo chat y el mismo archivo dan dos respuestas distintas según el menú de adjuntos que uses.</p>
<p>Ese límite es antiguo, y sigue ahí porque en realidad no tiene que ver con el almacenamiento. WhatsApp entrega mensajes a teléfonos conectados a redes que en buena parte del mundo todavía son lentas y se pagan por datos, y 16 MB es más o menos lo que se puede enviar a un teléfono sin que la transferencia se convierta en un problema. Es una decisión de entrega, no técnica, y por eso no ha subido como sí subió el límite de los documentos.</p>
<p>En la práctica, el límite equivale a unos diecisiete minutos de audio estéreo normal a 128 kbps. Basta para una canción, pero ni de lejos para una clase, un sermón, una entrevista o cualquiera de las otras cosas que la gente intenta enviar. La cuenta no perdona, porque el tamaño de un archivo con pérdida es su bitrate por su duración: si reduces el bitrate a la mitad, reduces los bytes a la mitad, y no hay ningún truco intermedio. Por eso, para enviar un audio largo por WhatsApp hay que elegir bien el bitrate, el número de canales y, a veces, el número de partes.</p>
<h2>Por qué la voz y la música se tratan tan distinto</h2>
<p>El factor más importante es el tipo de grabación. La voz ocupa una banda estrecha de frecuencias, tiene pausas largas y casi no lleva nada útil en la imagen estéreo, así que un codificador la puede describir con muy pocos bits. La música no cumple nada de eso. Es amplia, densa y continua, y a menudo depende de la posición estéreo para que los instrumentos se distingan.</p>
<p>Por eso pasar una grabación a mono vale la pena en una nota de voz y hace daño en una canción. El mono no hace más pequeño un archivo con pérdida, porque el bitrate por la duración sigue siendo toda la historia, pero deja que el codificador gaste todos esos bits en un solo canal en lugar de repartirlos entre dos. Con bitrates bajos eso casi duplica la calidad sin coste. En la música, la misma operación puede hacer desaparecer instrumentos donde los dos canales se anulan. Si quieres hacerlo a mano, usa la herramienta para <a href="/stereo-to-mono">convertir estéreo a mono</a>.</p>
<p>El efecto práctico es una gran diferencia en lo que cabe. La voz codificada en Opus mono se mantiene limpia hasta unos 32 kbps, y así cabe más o menos una hora en los 16 MB de WhatsApp. La música necesita algo más cerca de 96 kbps para dejar de sonar comprimida, y con eso el mismo límite da unos veinte minutos. Dividir solo hace falta a partir de esos puntos, y entonces es la respuesta honesta: tres archivos que suenan bien son mejores que uno que no. Para otros destinos, mira cómo <a href="/send-audio-on-discord">enviar audio por Discord</a> o <a href="/send-audio-by-email">por correo</a>, o <a href="/audio-compressor">comprime el audio</a> con tus propios ajustes.</p>`,
} satisfies ToolLocale<Ui>;
