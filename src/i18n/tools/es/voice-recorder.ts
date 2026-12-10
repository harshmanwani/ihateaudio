import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-recorder.strings';

export default {
  slug: 'grabadora-de-voz',
  name: 'Grabadora de voz online',
  title: 'Grabadora de voz online gratis: graba en tu navegador',
  description:
    'Grabadora de voz online: graba con el micrófono en tu navegador y descarga en MP3, WAV o WebM. Gratis, sin registro y sin subir la grabación.',
  tagline: 'Graba tu voz en el navegador y descárgala en MP3, WAV o el archivo original.',
  short: 'Graba tu voz con el micrófono y descárgala en MP3, WAV o WebM, sin registro.',
  keywords: [
    'grabadora de voz online',
    'grabar audio online',
    'grabador de voz online',
    'grabar voz online',
    'grabar audio online y descargar',
    'grabadora de voz online gratis mp3',
    'grabar con el micrófono',
  ],
  steps: [
    'Pulsa Empezar a grabar. El navegador te pide permiso para usar el micrófono en ese momento y no antes. La página no toca tu micrófono al cargar, así que nada escucha hasta que tú lo decides.',
    'Mira el medidor de nivel mientras hablas. Intenta que llegue a unos dos tercios en tus frases más fuertes; si no se mueve, está seleccionada la entrada equivocada, y si se queda pegado al final, está saturando.',
    'Pausa y reanuda tantas veces como necesites. El contador solo cuenta el tiempo grabado, así que una pausa no aparece en el archivo final.',
    'Pulsa Detener. La grabación se dibuja como una forma de onda que puedes reproducir, recorrer y revisar antes de quedártela.',
    'Descárgala como el WebM original, como MP3 o como WAV. O pásala directamente a la herramienta para cortar audio o a la de quitar silencios sin guardar nada antes.',
  ],
  faq: [
    {
      q: '¿Dónde se guarda la grabación?',
      a: 'En esta pestaña, en memoria, y en ningún otro sitio. No hay subida, ni cuenta, ni copia en un servidor, y eso también significa que cerrar o recargar la pestaña borra la grabación para siempre. Descárgala antes de salir de la página.',
    },
    {
      q: '¿Por qué el navegador me pide permiso cada vez?',
      a: 'Es cosa del navegador, no de la página. Chrome y Edge recuerdan que permitiste el acceso en cada sitio con HTTPS; Firefox pregunta en cada sesión salvo que marques «Recordar esta decisión»; Safari pregunta en cada sesión por defecto, y puedes cambiarlo en los ajustes de este sitio web. Haga lo que haga, el permiso solo se pide cuando pulsas el botón de grabar.',
    },
    {
      q: '¿Por qué la grabación es un archivo WebM?',
      a: 'WebM con Opus es lo que Chrome, Edge y Firefox producen de forma nativa con la API de grabación. Es eficiente, tiene buena calidad con los bitrates propios de la voz y no necesita volver a codificar. Safari produce MP4 con AAC. Las opciones MP3 y WAV de esta página decodifican ese original y lo vuelven a codificar, y por eso tardan un momento más.',
    },
    {
      q: 'Me dice que otra aplicación está usando el micrófono.',
      a: 'Algunas apps toman el control exclusivo del dispositivo de entrada: Zoom, Teams, Discord, OBS y casi todos los programas de producción musical lo hacen. Cierra del todo la otra aplicación, no basta con salir de la reunión, y vuelve a intentarlo. En Windows, comprueba en Configuración → Privacidad → Micrófono que ninguna app en segundo plano está usando el dispositivo.',
    },
    {
      q: '¿Puede grabar el audio del sistema o a la otra persona de una llamada?',
      a: 'No. La API del micrófono da a una página la entrada del micrófono y nada más, a propósito. Una página web capaz de capturar en silencio lo que suena en tus altavoces sería un problema de seguridad grave. Para grabar algo que suena en tu equipo necesitas un dispositivo de bucle, como BlackHole en macOS o VB-Cable en Windows, seleccionado como entrada.',
    },
    {
      q: '¿Hay un límite de duración?',
      a: 'No en la grabación en sí, que se guarda en fragmentos comprimidos y ocupa solo unos pocos megabytes por hora. El límite está en la reproducción: para dibujar la forma de onda y ofrecer MP3 o WAV, el archivo tiene que decodificarse en memoria, y eso falla a partir de unos cuarenta minutos en un teléfono o un par de horas en un equipo de escritorio. Si ocurre, el archivo original sigue disponible para descargar intacto.',
    },
    {
      q: '¿Por qué mi voz suena procesada o extrañamente baja?',
      a: 'Los navegadores aplican cancelación de eco, supresión de ruido y control automático de ganancia a la señal del micrófono por defecto. El control de ganancia, en concreto, sube y baja tu nivel, lo que ayuda en una llamada y se nota en una grabación. Hablar siempre a la misma distancia, unos 15 a 20 centímetros, le da menos trabajo.',
    },
  ],
  ui: {
    suffix: 'grabacion',
    stateIdle: 'Todavía no hay nada grabado',
    stateWaiting: 'Esperando el permiso del micrófono',
    stateRecording: 'Grabando',
    statePaused: 'En pausa',
    statePreparing: 'Preparando la grabación',
    stateDone: 'Grabación lista. Pulsa grabar otra vez para sustituirla.',
    startRecording: 'Empezar a grabar',
    pause: 'Pausar',
    resume: 'Reanudar',
    stop: 'Detener',
    discardAria: 'Descartar esta grabación y empezar de nuevo',
    discard: 'Descartar',
    decodeTitle: 'Demasiado larga para abrirla y reproducirla',
    decodeBody:
      'La grabación está bien y puedes descargarla tal como se capturó. Solo es demasiado grande para decodificarla en la memoria de este dispositivo, y eso es lo que necesitan la reproducción, el MP3 y el WAV. Descarga el original y divídelo con la herramienta para dividir audio si necesitas editarlo.',
    waveformAria: 'Forma de onda de la grabación',
    play: 'Reproducir',
    jumpToStart: 'Ir al inicio',
    format: 'Formato',
    formatOriginal: 'Original (sin volver a codificar)',
    quality: 'Calidad',
    download: 'Descargar',
    chainLabel: 'Grabado. ¿Quieres limpiarlo?',
    mono: 'Mono',
    stereo: 'Estéreo',
    sizeAbout: 'unos {size}',
    blockedTitle: 'Se ha bloqueado el acceso al micrófono.',
    blockedBody:
      'El navegador rechazó la solicitud, porque se denegó el permiso o porque ya se había denegado aquí antes y lo recuerda. Haz clic en el candado o en el icono de la cámara de la barra de direcciones, pon Micrófono en Permitir y recarga la página. En macOS, comprueba también Ajustes del Sistema (Configuración del Sistema en algunos países) → Privacidad y seguridad → Micrófono y confirma que tu navegador aparece en la lista.',
    notFoundTitle: 'No se ha encontrado ningún micrófono.',
    notFoundBody:
      'El navegador no detecta ningún dispositivo de entrada de audio. Conecta unos auriculares con micrófono o un micrófono externo, o revisa los ajustes de sonido de tu sistema operativo para confirmar que hay una entrada, y vuelve a intentarlo.',
    inUseTitle: 'Otra aplicación está usando el micrófono.',
    inUseBody:
      'Otro programa ha tomado el control exclusivo del dispositivo, normalmente una videollamada, una grabadora o un programa de audio. Cierra esa aplicación del todo, no basta con salir de la llamada, y vuelve a intentarlo.',
    failedTitle: 'No se ha podido empezar a grabar.',
    failedBody:
      'El navegador rechazó el micrófono sin decir por qué. Recargar la página resuelve casi todas las causas pasajeras; si sigue pasando, prueba con otro navegador.',
    insecureTitle: 'Esta página necesita una conexión segura.',
    insecureBody:
      'Los navegadores solo dan acceso al micrófono a páginas servidas por HTTPS, o a localhost durante el desarrollo. Abre la versión https:// de esta dirección y vuelve a intentarlo.',
    unsupportedTitle: 'Este navegador no puede grabar audio.',
    unsupportedBody:
      'No ofrece las API de grabación del micrófono que necesita esta página. Las versiones actuales de Chrome, Edge, Firefox y Safari sí las ofrecen. Actualizar el navegador, o cambiar de navegador, lo soluciona.',
    recorderBody:
      'El navegador aceptó el micrófono, pero se negó a abrir una grabadora para él. Recarga la página e inténtalo de nuevo.',
    emptyTitle: 'No se ha grabado nada.',
    emptyBody:
      'El micrófono se abrió, pero no produjo audio. Comprueba que está seleccionada la entrada correcta en los ajustes de sonido de tu sistema y que no está silenciada en el propio dispositivo.',
    encodeTitle: 'No se ha podido codificar la grabación.',
    encodeBody:
      'Descargar el original siempre funciona, porque no necesita ninguna conversión.',
  },
  prose: `<h2>Qué hace realmente el navegador</h2>
<p>Al pulsar grabar, la página pide al navegador una señal del micrófono. Es el navegador, no esta página, quien decide si la concede. Por eso el aviso de permiso lo dibuja el propio navegador, por eso una página no puede ocultarlo, y por eso el indicador de grabación de la pestaña sigue encendido mientras la señal esté abierta. Esta grabadora de voz online cierra la señal en cuanto pulsas Detener, así que el indicador se apaga al momento.</p>
<p>La señal alimenta dos cosas a la vez. Una rama va a la grabadora, que codifica fragmentos comprimidos sobre la marcha en lugar de guardar audio sin comprimir, así que una hora de voz ocupa unos pocos megabytes y no varios cientos. La otra va a un analizador que lee la forma de onda sesenta veces por segundo solo para mover el medidor de nivel. Nunca se conecta a tus altavoces, y eso evita que la grabación se realimente.</p>
<p>El acceso al micrófono también exige un contexto seguro. Con HTTP sin cifrar el navegador ni siquiera muestra el aviso, porque cualquiera entre tú y el servidor podría haber modificado una página sin cifrar por el camino. O HTTPS o localhost, o no hay micrófono.</p>
<h2>Cómo conseguir un nivel que merezca la pena</h2>
<p>El nivel de grabación es lo que más gente hace mal, y el error casi siempre es el mismo: grabar demasiado bajo y después arreglarlo subiendo el volumen. Al amplificar una grabación baja amplificas también la sala, el ventilador y el siseo del preamplificador junto con la voz, y nada de eso se puede separar después.</p>
<p>Intenta que el medidor llegue a unos dos tercios en tus frases más fuertes y que se mueva de forma visible en las suaves. Ponte a unos 15 a 20 centímetros del micrófono: lo bastante cerca para que tu voz domine la sala y lo bastante lejos para que las oclusivas como la p y la b no den golpes. Hablar cruzando el micrófono, y no directamente hacia él, también ayuda con eso.</p>
<p>Ten en cuenta que la señal por defecto del micrófono en el navegador llega con cancelación de eco, supresión de ruido y control automático de ganancia aplicados antes de que el audio llegue a la página. El control de ganancia es el que vas a notar: sube los pasajes suaves y baja los fuertes, lo que favorece una videollamada y puede hacer que una grabación respire de forma poco natural. Una distancia constante y una voz constante le dan menos que corregir.</p>
<h2>Qué hacer después con el archivo</h2>
<p>Quédate con el original si solo necesitas archivarlo o enviarlo. Son los datos capturados tal cual, sin volver a codificar, y WebM con Opus es claramente mejor que MP3 con los bitrates propios de la voz. Elige MP3 cuando el programa de quien lo recibe sea antiguo o desconocido, porque es el formato que abre todo el mundo. Elige WAV cuando la grabación vaya a un editor, porque así cada edición posterior parte de audio sin pérdida.</p>
<p>Casi todas las grabaciones de voz mejoran con dos pasadas rápidas antes de ir a ningún sitio: <a href="/silence-remover">quitar los silencios</a> de cada extremo, donde estabas buscando el ratón, y <a href="/audio-normalizer">normalizar el audio</a> para que se reproduzca con un volumen constante. Las dos están a un clic debajo de la grabadora, y la grabación pasa directamente sin que tengas que guardarla y volver a abrirla. Si hay ruido de fondo, prueba también a <a href="/noise-remover">quitar el ruido de fondo</a>.</p>`,
} satisfies ToolLocale<Ui>;
