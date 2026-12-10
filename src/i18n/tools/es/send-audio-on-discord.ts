import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/send-audio-on-discord.strings';

export default {
  slug: 'enviar-audio-por-discord',
  name: 'Enviar audio por Discord',
  title: 'Enviar audio por Discord dentro del límite de 10 MB',
  description:
    'Ajusta un audio al límite de subida de Discord (10 MB gratis, más con Nitro o mejoras del servidor). Gratis, sin registro y sin subir tu archivo.',
  tagline: 'Haz que una pista quepa en el límite de Discord y llegue con su reproductor en el canal.',
  short: 'Ajusta una pista al límite de 10 MB de Discord, o al de tu Nitro o tu servidor.',
  keywords: [
    'enviar audio por discord',
    'enviar audio pesado por discord',
    'límite de 10 MB de Discord',
    'limite de subida discord',
    'comprimir audio para discord',
    'subir audio a discord',
  ],
  steps: [
    'Fija primero tu límite real. Es el único ajuste que esta página no puede averiguar por ti, porque depende de tu nivel de Nitro y del servidor en el que publicas.',
    'Arrastra la pista a la página. Su duración y su tamaño real aparecen al momento, comparados con el límite que elegiste.',
    'Mira la línea que indica si es voz o música. Una pista producida y una grabación de voz tienen mínimos de bitrate muy distintos, y corregir una suposición equivocada lleva un toque.',
    'Elige una opción y, si quieres, usa el botón para escucharlo antes: comprueba quince segundos con esos mismos ajustes antes de procesar el archivo entero.',
    'Pulsa Descargar y arrastra el resultado al canal. Todo lo que Discord puede reproducir aparece con un reproductor integrado y no como un simple adjunto.',
  ],
  faq: [
    {
      q: '¿Cuál es ahora el límite de subida de Discord?',
      a: 'Diez megabytes en una cuenta gratuita. Durante años fueron 8 MB, después llegó a 25 MB durante un tiempo y en septiembre de 2024 quedó en 10 MB, y por eso tantos consejos sobre el tema están desactualizados. Nitro Basic lo sube a 50 MB y Nitro completo a 500 MB. Es el límite más estricto de todas las plataformas grandes, y por eso una pista de cinco minutos con un bitrate normal no entra.',
    },
    {
      q: '¿Por qué el límite parece distinto en cada servidor?',
      a: 'Porque hay dos cosas distintas que lo suben y no funcionan igual. Nitro va con tu cuenta y te acompaña a todos los servidores. Las mejoras de servidor van con el servidor y se aplican a todos los que publican en él, paguen o no. El nivel 2 sube un servidor a 50 MB y el nivel 3 a 100 MB. Así que el mismo archivo puede subirse sin problema en un canal y ser rechazado en el siguiente, y la cifra que cuenta es la mayor de las dos en el sitio donde publicas.',
    },
    {
      q: '¿Por qué no usar un servicio de archivos y pegar un enlace?',
      a: 'Para un archivo de proyecto grande, es la mejor respuesta. Para audio normalmente no lo es, porque un enlace es algo en lo que la gente tiene que decidir hacer clic, mientras que un archivo subido tiene un reproductor integrado que se pulsa sin salir de la conversación. En un canal donde compartes un trabajo a medias y esperas reacciones, esa diferencia es casi todo. Vale la pena cuando el archivo es realmente grande y la alternativa es destrozar la calidad.',
    },
    {
      q: '¿Qué formato subo para pedir opiniones sobre una mezcla?',
      a: 'El que aguante el límite con el bitrate más alto, y para música eso suele ser Opus. Entre 96 y 128 kbps se mantiene lo bastante bien como para que las decisiones de mezcla se sigan oyendo, mientras que un MP3 del mismo tamaño suena claramente más apagado en los agudos. Lo que debes evitar es subir algo tan comprimido que la gente acabe comentando los defectos de compresión en lugar de tu mezcla, y eso es justo lo que esta página intenta evitar.',
    },
    {
      q: '¿Discord vuelve a codificar lo que subo?',
      a: 'No. A diferencia de las imágenes y los videos, un audio adjunto se guarda y se sirve con los mismos bytes que subiste, y el reproductor integrado reproduce ese archivo. Lo que creas aquí es lo que oyen todos en el canal, sin una segunda pérdida de calidad que tener en cuenta.',
    },
    {
      q: 'La opción con partes me da cuatro archivos. ¿De verdad es mejor?',
      a: 'A veces, y la página te muestra las dos opciones para que lo decidas. Cuatro archivos con un bitrate que suena bien son la mejor respuesta para algo que la gente va a escuchar con atención: una sesión, un pódcast, una toma larga. Un solo archivo muy comprimido es mejor cuando se trata de una referencia rápida que solo necesita oírse. La lista de opciones está ordenada por menor número de archivos, pero siempre se ofrece también un archivo único más comprimido, porque «suficiente para ahora» es algo legítimo.',
    },
  ],
  ui: {
    suffix: 'para-enviar',
    action: 'Ajustar el tamaño',
    dropTitle: 'Suelta aquí el archivo que Discord rechazó',
    dropHint: 'de cualquier tamaño. Se lee en tu dispositivo, no se sube',
  },
  prose: `<h2>El límite más estricto de todas las plataformas, y el más confuso</h2>
<p>El límite de subida de Discord es raro por dos motivos. Es realmente pequeño, porque diez megabytes en una cuenta gratuita es menos de un tercio de lo que permite Gmail y bastante menos que los dieciséis de WhatsApp, y es el único que cambia según dónde estés. El mismo archivo, desde la misma cuenta, puede subirse en un servidor y fallar en el siguiente. Si quieres enviar audio por Discord sin sorpresas, lo primero es saber cuál es tu límite en ese canal.</p>
<p>Esto pasa porque hay dos cosas independientes que suben el techo. Nitro pertenece a la cuenta: Basic te lleva a 50 MB y Nitro completo a 500 MB, en todos los sitios. Las mejoras de servidor pertenecen al servidor: con el nivel de mejora 2 el límite pasa a 50 MB para todos los que publican allí, y con el nivel 3 a 100 MB, incluso para quien nunca ha pagado nada a Discord. Tu límite efectivo es el mayor de los dos, y por eso el selector de la parte superior de esta página es lo primero que tienes que fijar. Todo lo que hay debajo es aritmética con ese número.</p>
<p>La historia explica la confusión. El límite gratuito fue de 8 MB durante años, luego de 25 MB durante un tiempo, y en septiembre de 2024 se redujo a 10 MB. La mayoría de los consejos que hay en internet se escribieron con una de las reglas anteriores, así que es fácil encontrar una guía muy segura que cita una cifra que lleva tiempo sin ser correcta.</p>
<h2>Lo que cabe en diez megabytes</h2>
<p>A los 128 kbps que la mayoría considera normales, 10 MB son unos diez minutos de audio. Una sola canción suele caber. Una sesión de DJ, un episodio de pódcast, la grabación de un ensayo o una toma larga no caben, y ningún ajuste lo cambia, porque el tamaño de un archivo con pérdida es su bitrate por su duración y nada más.</p>
<p>Lo que sí cambia es cuánta calidad compra cada uno de esos bits. Aquí el códec deja de ser un detalle: Opus a 96 kbps está más cerca de sonar como el original que un MP3 a 160, y en material hablado la diferencia es todavía mayor. En una plataforma tan limitada, elegir el mejor códec es muchas veces la diferencia entre un solo archivo limpio y tres archivos peores. El precio es que Opus necesita descargar un convertidor una vez antes de funcionar, y por eso todas las listas de opciones incluyen también un MP3 que funciona al momento.</p>
<p>Para la música en concreto hay un mínimo que conviene respetar. Por debajo de unos 96 kbps los defectos de compresión dejan de ser sutiles y pasan a ser lo que la gente comenta, y si publicas una mezcla para recibir opiniones, las opiniones sobre tu codificador no te sirven de nada. Cuando la cuenta dice que un solo archivo quedaría por debajo de ese mínimo, esta página recomienda dividirlo. Varios archivos que suenan como tu trabajo son mejores que uno que no. Si el destino es otro, mira cómo <a href="/send-audio-on-whatsapp">enviar un audio largo por WhatsApp</a> o <a href="/send-audio-by-email">enviar un audio por correo</a>.</p>`,
} satisfies ToolLocale<Ui>;
