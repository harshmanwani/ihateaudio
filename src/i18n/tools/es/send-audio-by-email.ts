import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-by-email.strings';

export default {
  slug: 'enviar-audio-por-correo',
  name: 'Enviar un audio por correo',
  title: 'Enviar audio por correo: ajústalo a Gmail y Outlook',
  description:
    'Ajusta un audio pesado a los límites reales de Gmail, Outlook o un correo de empresa, o divídelo en partes. Gratis y sin subir el archivo.',
  tagline: 'Haz que una grabación quepa como adjunto y llegue de verdad, sin subirla a ningún sitio.',
  short: 'Ajusta un audio pesado al límite real de Gmail, Outlook o un correo de empresa.',
  keywords: [
    'enviar audio por correo',
    'enviar un audio pesado por correo',
    'enviar audio por gmail',
    'enviar audio por outlook',
    'enviar audio por email',
    'adjuntar audio en correo',
    'enviar audio por correo electronico',
  ],
  steps: [
    'Elige el límite al que te enfrentas de verdad. Tu proveedor limita lo que puedes enviar, pero el de quien lo recibe limita lo que puede llegar, y decide el menor de los dos.',
    'Arrastra la grabación a la página. El presupuesto que ves es el real, ya ajustado por la sobrecarga de codificación que hace que un límite de 25 MB se comporte como uno de 18 MB.',
    'Comprueba si la herramienta tomó el archivo por voz o por música. Una grabación de voz aguanta mucha más compresión que una mezcla, y corregir una suposición equivocada lleva un toque.',
    'Elige una opción y, si el archivo es importante, usa el botón para escucharlo antes: comprueba quince segundos con esos mismos ajustes.',
    'Pulsa Descargar y adjúntalo. Si el resultado son varias partes, envíalas en mensajes separados y no en uno solo. Un único mensaje con todas vuelve a pasar del límite.',
  ],
  faq: [
    {
      q: '¿Por qué un archivo de 25 MB no cabe en un límite de 25 MB?',
      a: 'Porque los adjuntos no se envían como bytes sin más. El correo se diseñó para llevar texto, así que todo lo binario se vuelve a codificar como texto con base64 antes de salir, y esa codificación lo hace crecer más o menos un tercio. Un archivo de 25 MB se convierte en unos 33 MB de mensaje real, que ya pasa del límite en el que parecía caber. El techo práctico de Gmail está cerca de 18 MB, y esa es la cifra con la que trabaja esta página.',
    },
    {
      q: '¿Qué límite cuenta, el mío o el suyo?',
      a: 'Los dos, y gana el menor. Tu proveedor decide si el mensaje sale; el suyo decide si llega. Gmail permite enviar 25 MB y recibir 50 MB, Outlook permite 20 MB, y los servidores de correo de empresa suelen estar configurados en 10 MB sin avisar a nadie. Si no sabes adónde va, la opción de dirección de trabajo es la suposición segura. Un mensaje que rebota cuando ya te has olvidado de él es peor que uno que hiciste un poco más pequeño de lo necesario.',
    },
    {
      q: 'Gmail me ofrece subirlo a Drive. ¿Por qué no dejarle?',
      a: 'Muchas veces deberías. Pero eso convierte lo que envías en un permiso y no en un archivo, y los permisos caducan, se retiran y fallan para personas de fuera de tu organización o que leen desde el teléfono. Un enlace de Drive tampoco sobrevive si se reenvía a alguien a quien nunca diste acceso. Cuando quien lo recibe necesita el audio en sí, sea un cliente, un editor, alguien que transcribe o cualquiera que lo vaya a abrir en otro programa, un adjunto que simplemente llega es más fiable.',
    },
    {
      q: '¿Lo comprimo antes en un ZIP?',
      a: 'No sirve de nada. El ZIP funciona buscando repeticiones, y un MP3, un M4A o un Opus ya han perdido toda su redundancia en el codificador. Comprimir uno en ZIP suele ahorrar menos del dos por ciento, y el archivo resultante también se codifica en base64 al salir, así que la sobrecarga vuelve igual. Lo único que reduce de verdad un audio comprimido es volver a codificarlo o acortarlo.',
    },
    {
      q: '¿Qué formato es el más seguro para alguien a quien no conozco?',
      a: 'MP3. No es el más eficiente, porque M4A da mejor calidad con el mismo tamaño y Opus todavía más, pero es el único que puedes adjuntar sin preguntarte qué tiene instalado la otra persona. Esta página ofrece M4A y MP3 para el correo y deja fuera Opus a propósito, porque un adjunto se abre con lo que haya en el equipo de la otra persona, y .opus sigue siendo el formato que más probablemente no se abrirá en un portátil de trabajo.',
    },
    {
      q: 'La herramienta dividió mi grabación en tres archivos. ¿Puedo adjuntarlos todos en un correo?',
      a: 'En el mismo mensaje no. El límite se aplica al mensaje entero, así que tres partes de 17 MB en un correo son un mensaje de 51 MB que rebotará igual que el original. Envíalos en tres mensajes, numerados como los nombres de archivo. Las partes se cortan en pausas naturales y no en intervalos exactos de tiempo, así que cada una empieza y termina en un punto con sentido.',
    },
  ],
  ui: {
    suffix: 'para-enviar',
    action: 'Ajustar el tamaño',
    dropTitle: 'Suelta aquí el adjunto que rebotó',
    dropHint: 'de cualquier tamaño. Se lee en tu dispositivo, no se sube',
  },
  prose: `<h2>El tercio que desaparece</h2>
<p>Los límites de los adjuntos de correo son los únicos de internet que te engañan, y lo hacen por un motivo que tiene casi cincuenta años. El correo se diseñó para llevar texto, en concreto ASCII de siete bits, y por debajo nunca ha dejado de serlo. Todo lo que no es texto se tiene que traducir a texto antes de viajar, y el sistema que se usa para eso, base64, representa cada tres bytes de tu archivo con cuatro caracteres.</p>
<p>Eso es un 33% más, sin contar las cabeceras. Así que un archivo de audio de 25 MB sale de tu bandeja como unos 33 MB de mensaje y lo rechaza un servidor que habría aceptado 25 sin problema. El límite nunca mintió sobre su cifra: medía el mensaje, y tú medías el archivo. El techo real detrás de los 25 MB de Gmail son unos 18 MB de audio, y detrás de los 20 MB de Outlook se acerca a 14.</p>
<p>Esta página trabaja con la cifra real y no con la anunciada, y por eso el límite que muestra es menor que el que indica tu proveedor. Es la misma aritmética que usan los demás destinos de este sitio, con un multiplicador más. Si quieres enviar un audio por correo y que llegue, esa es la cuenta que importa.</p>
<h2>Dos límites, y uno que no puedes ver</h2>
<p>La otra trampa es que enviar un correo implica dos políticas, no una. Tu proveedor decide si el mensaje puede salir. El proveedor de quien lo recibe decide si puede llegar. Se configuran por separado, y tú solo puedes ver una de las dos.</p>
<p>Gmail y Outlook son generosos para lo que se usa hoy. Los servidores de correo de empresa muchas veces no. Un límite de entrada de 10 MB es habitual, y se aplica sin avisar, así que lo primero que sabes de él es un mensaje de rebote unas horas después, o nada en absoluto. Si envías a una dirección de una empresa que no administras, suponer 10 MB te cuesta un archivo un poco más pequeño y te asegura un mensaje que llega de verdad.</p>
<p>Con el audio esto duele menos de lo que parece, porque la voz se comprime muy bien. Una hora de entrevista o de dictado cabe en 18 MB con un bitrate que se sigue entendiendo perfectamente, y muchas veces en 10 MB. La música es el caso difícil: necesita varias veces más bitrate para dejar de sonar degradada, así que una mezcla completa a menudo no se puede adjuntar sin dividirla o sin aceptar una pérdida de calidad real. Cuando pasa eso, un enlace es de verdad la mejor respuesta, y vale la pena decirlo en lugar de fingir lo contrario. Para otros destinos, mira cómo <a href="/send-audio-on-whatsapp">enviar un audio largo por WhatsApp</a> o <a href="/send-audio-on-discord">enviar audio por Discord</a>, o <a href="/audio-compressor">comprime el audio</a> con tus propios ajustes.</p>`,
} satisfies ToolLocale<Ui>;
