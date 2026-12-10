import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/vocal-remover.strings';

export default {
  slug: 'quitar-voz-cancion',
  name: 'Quitar la voz de una canción',
  title: 'Quitar la voz de una canción gratis con IA',
  description:
    'Quita la voz de una canción con IA y quédate con la pista sin voz. Gratis, sin registro y en tu navegador: la canción no se sube a ningún servidor.',
  tagline: 'Saca el instrumental de cualquier canción con un modelo de IA que funciona en tu dispositivo.',
  short: 'Quita la voz de una canción con IA y descarga la pista instrumental.',
  keywords: [
    'quitar voz de una canción',
    'quitar voz de una cancion',
    'eliminar voz de una canción',
    'eliminar voz de una cancion',
    'sacar instrumental de una canción',
    'sacar instrumental de una cancion',
    'pista sin voz',
    'pista sin voz para cantar',
    'karaoke',
  ],
  steps: [
    'Suelta la canción en la página. La primera vez, la herramienta descarga un modelo de IA de 64 MB, una sola vez, y lo guarda. A partir de ahí funciona con el wifi apagado.',
    'Pulsa «Separar la voz». El modelo de IA recorre la canción por bloques y la barra de progreso los va contando, así que ves cuánto falta en lugar de adivinarlo.',
    'Escucha antes de decidir. Tienes las dos mitades en un pequeño mezclador: reprodúcelas juntas, silencia la voz para comprobar que ha desaparecido de verdad y no solo ha bajado, o escúchala sola para oír exactamente qué se ha quitado.',
    'Elige un formato y pulsa Descargar. Elige WAV si va a un editor; MP3 vale si va directo a un video o a una noche de karaoke.',
  ],
  faq: [
    {
      q: '¿Qué tal funciona comparado con las webs de pago?',
      a: 'Usa la misma clase de modelo. Es UVR-MDX-NET-Inst_HQ_3, uno de los mejores modelos de separación disponibles en abierto, y muchos servicios de pago usan ese mismo modelo sin decirlo. En una prueba controlada (un instrumental conocido con una voz conocida mezclada encima) recuperó el acompañamiento con unos 14 dB de relación señal-distorsión, el rango en el que quien escucha ya no oye un hueco donde estaba la voz. Lo que no tienes aquí es una granja de servidores, así que tarda minutos en lugar de segundos.',
    },
    {
      q: '¿Por qué tarda unos minutos?',
      a: 'Porque funciona en tu dispositivo y no en el nuestro. El modelo hace más o menos un segundo de cálculo por cada segundo de audio y por cada núcleo del procesador, así que una canción de cuatro minutos son unos minutos de trabajo. Un servicio de pago parece más rápido porque usa una máquina con una tarjeta gráfica grande y te cobra por ello. Aquí cambias tiempo por dinero y privacidad, y en un portátil enchufado es un buen trato.',
    },
    {
      q: '¿Se sube mi música a algún sitio?',
      a: 'No. Lo único que pasa por la red es el propio modelo, que baja hacia ti, y se sirve desde nuestro dominio, no desde un tercero. El audio se decodifica, se separa y se codifica dentro de la pestaña del navegador. Puedes comprobarlo: usa la herramienta una vez para que el modelo se guarde, apaga el wifi y vuelve a usarla con otra canción. Sigue funcionando.',
    },
    {
      q: 'Todavía queda un poco de voz en las partes tranquilas.',
      a: 'Es el fallo normal, y conviene saber por qué. El modelo trabaja sobre el espectrograma y decide, para cada instante y cada frecuencia, qué parte pertenece a la voz. Cuando una voz va sola sobre un arreglo sencillo, hay poco que la tape y la separación queda limpia. Cuando está enterrada bajo una mezcla densa en las mismas frecuencias (un estribillo fuerte con varias guitarras), el modelo tiene que adivinar, y lo que deja suele ser un fantasma tenue más que una línea audible. Las colas de reverberación son el caso más difícil, porque la sala donde se grabó la voz queda repartida por toda la mezcla.',
    },
    {
      q: '¿Puedo quedarme con la voz en lugar de la música?',
      a: 'Sí, y sin una segunda descarga. La herramienta para extraer la voz de una canción usa este mismo modelo y conserva la otra mitad. Como el modelo predice directamente el instrumental, la voz sale como la diferencia entre el original y el instrumental. Queda algo menos limpia que una voz predicha directamente, pero es perfectamente útil como pista de referencia o para un remix.',
    },
    {
      q: '¿Y las frecuencias altas?',
      a: 'Este modelo es de banda completa, y por eso pesa 64 MB y no 28. Muchos modelos de separación solo miran las frecuencias por debajo de unos 15 kHz y descartan todo lo de arriba, lo que deja los instrumentales con unos agudos apagados, como tapados con una manta. Este conserva todas las bandas hasta el límite del archivo, así que los platillos y el aire se mantienen.',
    },
    {
      q: 'Dice que se ha quedado sin memoria.',
      a: 'Una canción larga necesita mucho espacio: el audio se guarda como números de 32 bits a 44,1 kHz, y la separación necesita a la vez el original, el resultado y los espectrogramas de trabajo. Un archivo de una hora puede pedir un par de gigabytes. Cierra otras pestañas o recorta primero la parte que de verdad necesitas: separar un fragmento de tres minutos es más rápido y mucho más ligero que separar una sesión de DJ entera.',
    },
    {
      q: '¿Por qué el archivo pesa más que el original?',
      a: 'Si exportaste en WAV, porque el WAV no tiene compresión. Además hay un buen motivo para no volver a codificar en MP3 si puedes evitarlo: el resultado de la separación ya tiene pequeños artefactos, y la compresión con pérdida funciona peor justo con ese tipo de contenido difuso y parecido al ruido. Quédate con WAV mientras sigas trabajando y comprime una sola vez al final.',
    },
  ],
  ui: {
    suffix: 'instrumental',
    title: 'Separación',
    hint: 'Funciona en tu dispositivo. Cuenta más o menos con la duración de la canción, menos si tu procesador tiene núcleos libres.',
    aiWhat:
      'Es un modelo de IA que ha aprendido a distinguir una voz cantada de los instrumentos que la acompañan, y funciona en tu dispositivo, no en un servidor. Es el mismo que usa la herramienta para extraer la voz de una canción.',
    aiSpeed:
      'La separación tarda más o menos lo mismo que dura la canción: una canción de cuatro minutos tarda unos cuatro minutos.',
    runLabel: 'Separar la voz',
    runBusy: 'Separando',
    runHint: 'No se descarga nada hasta que hayas escuchado el resultado.',
    runDone: 'Separado. Escucha las dos mitades abajo y después descarga.',
    settingUp: 'Preparando el estudio de IA',
    starting: 'Iniciando el motor',
    separating: 'Separando',
    downloadingModel: 'Descargando el modelo de IA (solo una vez)',
    writing: 'Escribiendo el audio',
    longTrack:
      'Este audio dura {duration}, así que la separación va a tardar y necesita mucha memoria. Suele ser mejor recortar primero la parte que de verdad necesitas.',
    stemMusic: 'Música',
    stemVocal: 'Voz',
  },
  prose: `<h2>Quitar la voz de una canción: qué hace de verdad</h2>
<p>Esta herramienta quita la voz de una canción y te deja la música, la pista sin voz para cantar encima o para usar de fondo. Si lo que quieres es lo contrario, quedarte solo con la voz, usa la herramienta para <a href="/acapella-extractor">extraer la voz de una canción</a>. Y si necesitas separar también la batería y el bajo, ve a <a href="/stem-splitter">separar las pistas de una canción</a>.</p>
<p>Una mezcla es una suma. Cuando una voz y una guitarra se han sumado en una sola forma de onda, ningún cálculo recupera las originales, porque hay infinitas parejas que dan el mismo total. Así que separar no es deshacer la mezcla: es una estimación, hecha por un modelo de IA al que se le han enseñado miles de canciones en las que se conocían la mezcla y las partes por separado, y que ha aprendido cómo suele verse una voz cuando se dibuja como una imagen de frecuencia frente a tiempo.</p>
<p>Esa imagen es la clave de todo. La canción se corta en ventanas cortas que se solapan, cada ventana se convierte en un espectro y el resultado es una imagen: el tiempo en un eje, la altura en el otro y el brillo para la energía. En esa imagen, una nota cantada es un grupo de líneas horizontales que ondulan juntas, un golpe de batería es una mancha vertical y una nota de bajo es una banda gruesa cerca del fondo. El trabajo del modelo es mirar esa imagen y decidir, para cada punto, qué parte pertenece a la voz. Después la imagen se vuelve a convertir en sonido.</p>
<p>Por eso la calidad de la separación depende tanto de la canción y no tanto de la herramienta. Una voz sola sobre un piano son dos cosas que apenas se solapan en la imagen, y cualquier modelo decente las separa limpiamente. Un estribillo gritado sobre guitarras distorsionadas son dos cosas que ocupan los mismos píxeles, y el modelo tiene que repartir una energía que de verdad podría venir de cualquiera de las dos. Donde se equivoca, lo oyes como un sonido algo acuoso, porque el error se reparte en muchas frecuencias en lugar de concentrarse en una.</p>
<h2>Por qué esto no es el viejo truco de cancelar la fase</h2>
<p>Hay un método mucho más antiguo que todavía se recomienda: invertir un canal, sumarlo al otro, y todo lo que esté justo en el centro de la imagen estéreo se anula. Las voces suelen ir centradas, así que casi desaparecen. No cuesta nada y es instantáneo.</p>
<p>También se lleva el bajo, el bombo y la caja, porque también van centrados. Lo que queda es la reverberación y las guitarras, en mono, como un ensayo oído a través de una pared. El truco no separa nada: borra el centro del campo estéreo y espera que la voz fuera lo único que había ahí. Un modelo que ha aprendido cómo es una voz puede quitar una voz centrada y dejar el bombo centrado justo donde estaba, y esa diferencia es lo que importa.</p>
<h2>Los límites, sin rodeos</h2>
<p>La reverberación y el delay son el problema más difícil. Cuando una voz se graba en una sala, o se le añade reverberación, su energía se reparte en el tiempo y se mezcla con toda la canción. El modelo puede identificar la voz directa con limpieza y aun así dejar la cola, y por eso una voz de pop muy producida puede desaparecer mientras queda un halo tenue de ella.</p>
<p>Los coros son una ambigüedad real, no un fallo. Un modelo al que se le pide quitar la voz suele quitar también las armonías, porque también son voces. Si querías conservar los coros, no hay ningún ajuste para eso: el modelo nunca se entrenó para distinguirlos.</p>
<p>Todo lo que ya esté muy comprimido se separa peor. Un MP3 de baja tasa de bits ha perdido el detalle fino en el codificador, y parte de ese detalle es justo lo que el modelo usa para distinguir una voz de un instrumento. Parte de la mejor copia que tengas: separar un archivo a 96 kbps da un resultado bastante más áspero que separar la misma canción a 320.</p>`,
} satisfies ToolLocale<Ui>;
