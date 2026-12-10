import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ringtone-maker.strings';

export default {
  slug: 'tono-de-llamada-iphone',
  name: 'Crear tonos de llamada para iPhone',
  title: 'Crear un tono de llamada para iPhone: MP3 a M4R',
  description:
    'Crea un tono de llamada para iPhone desde cualquier canción: elige 30 segundos y descarga un M4R. Gratis, sin registro y sin subir el archivo.',
  tagline: 'Elige los mejores 30 segundos de una canción y descárgalos como tono M4R para iPhone.',
  short: 'Convierte un fragmento de cualquier canción en un tono de llamada M4R para iPhone.',
  keywords: [
    'crear tono de llamada iphone',
    'hacer tono de llamada para iphone',
    'convertir mp3 a m4r',
    'crear ringtone iphone',
    'tono de llamada iphone',
    'm4r',
    'poner una canción de tono de llamada en iphone',
  ],
  steps: [
    'Suelta la canción en la página. Se lee directamente desde tu disco, así que una mezcla sin publicar está aquí tan protegida como en tu propia carpeta de música.',
    'Arrastra los tiradores sobre la parte que quieres. La selección tiene un máximo de 30 segundos porque iOS no instala nada más largo, y la herramienta la recorta por ti en lugar de dejar que lo descubras después de sincronizar.',
    'Pulsa reproducir con el bucle activado y escucha el primer segundo. Un tono de llamada se juzga casi solo por cómo empieza, así que haz que el inicio caiga en un pulso y no en mitad de una palabra.',
    'Activa el fundido de salida si el fragmento termina a mitad de frase, y pulsa Descargar tono de llamada para obtener un archivo M4R.',
    'Sincroniza el M4R con el iPhone desde el Finder en macOS o desde iTunes en Windows. Las instrucciones completas aparecen debajo de la herramienta cuando el archivo se ha guardado.',
  ],
  faq: [
    {
      q: '¿Por qué el límite es de 30 segundos?',
      a: 'Lo impone iOS, no esta página. Un tono de más de 30 segundos se sincroniza sin error, pero nunca aparece en la lista de Sonidos y vibraciones, así que acabas buscando el fallo de un archivo que nunca iba a funcionar. La herramienta limita la selección, y por eso el tirador final deja de seguir el cursor al llegar al medio minuto.',
    },
    {
      q: '¿Qué es exactamente un archivo M4R?',
      a: 'Un flujo de audio AAC dentro de un contenedor MP4, byte a byte lo mismo que un M4A. iOS decide si un archivo es una canción o un tono solo por la extensión, y por eso renombrar un M4A a M4R funciona y renombrar un MP3 no. El contenedor tiene que ser MP4 desde el principio.',
    },
    {
      q: '¿Puedo instalar el tono directamente desde el iPhone?',
      a: 'No, y nadie puede. Safari en iOS descarga sin problema el .m4r en la app Archivos, pero iOS no ofrece ningún camino de Archivos a la lista de tonos. Las dos únicas vías posibles son sincronizar desde un Mac o un PC, o importar el audio en GarageBand en el teléfono y usar Compartir → Tono de llamada. Cualquier web que diga otra cosa describe un paso que no existe.',
    },
    {
      q: '¿Por qué tarda más que la herramienta para cortar audio?',
      a: 'Los navegadores incluyen un decodificador AAC, pero no un codificador AAC, así que escribir un M4R real necesita un codificador de verdad. La primera exportación descarga una versión WebAssembly de ffmpeg (unos 31 MB) y el navegador la guarda en caché, así que el segundo tono se exporta al instante. Un iPhone con una versión anterior a iOS 16.4 no puede ejecutar esa versión, así que ahí la página usa solo el codificador AAC de ffmpeg, una descarga de unos 200 KB que escribe el mismo M4R. Tu audio nunca sale de tu dispositivo: es el código el que va hacia el archivo.',
    },
    {
      q: '¿De dónde sale el nombre que aparece en la lista de tonos?',
      a: 'Del nombre del archivo, sin la extensión. La descarga lleva el nombre de tu archivo original con «-tono» al final, así que cámbialo antes de sincronizar si quieres algo más limpio en la lista. Después no se puede cambiar en el teléfono sin volver a sincronizar.',
    },
    {
      q: '¿Funciona un M4R en un teléfono Android?',
      a: 'No. Android no reconoce la extensión y casi ningún selector de tonos llega a mostrar el archivo. Usa la herramienta para crear tonos de llamada para Android, que produce un MP3 y no tiene límite de duración.',
    },
    {
      q: '¿Puedo usar el mismo archivo como tono de mensaje o de alarma?',
      a: 'Sí. Los tonos sincronizados con un iPhone aparecen en todas las listas de tonos, así que el mismo M4R se puede elegir como tono de llamada, de mensaje o de nuevo buzón de voz. Para un tono de mensaje, corta algo de dos o tres segundos. Un aviso de 30 segundos repetido durante toda la jornada cansa enseguida.',
    },
  ],
  ui: {
    suffix: 'tono',
    action: 'Descargar tono de llamada',
    title: 'Tono de llamada',
    selectionHint: 'Arrastra los tiradores o escribe los tiempos exactos.',
    start: 'Inicio',
    end: 'Final',
    length: 'Duración',
    lengthHint: 'Máximo 30 segundos. iOS no muestra un tono más largo.',
    fadeOut: 'Fundido de salida al final',
    fadeLength: 'Duración del fundido',
    fadeLengthAria: 'Duración del fundido de salida en segundos',
    limitTitle: 'Recortado a 30 segundos',
    limitBody:
      'iOS solo instala tonos de 30 segundos o menos. Uno más largo se sincroniza sin error y luego nunca aparece en la lista de tonos, así que aquí la selección se limita. Mueve el tirador de inicio para elegir qué 30 segundos conservas.',
    encoderNote:
      'El M4R necesita un codificador AAC real, y los navegadores no lo incluyen. La primera exportación descarga uno (unos 31 MB, o 200 KB en iPhones con una versión anterior a iOS 16.4) y lo guarda en caché, así que el siguiente tono es inmediato. Tu audio sigue sin subirse nunca.',
    installHeading: 'Cómo instalar el tono en tu iPhone',
    installWarn:
      'No hay forma de instalar un tono personalizado desde un navegador en iOS. Safari puede guardar el .m4r en Archivos, pero iOS no ofrece ningún camino de Archivos a la lista de tonos. Necesitas un Mac, un PC o GarageBand. Abajo tienes los dos métodos.',
    macHeading: 'Con un Mac (macOS Catalina 10.15 o posterior)',
    macSteps: [
      'Pasa el archivo .m4r al Mac si lo descargaste en otro sitio.',
      'Conecta el iPhone con un cable y abre el Finder. El teléfono aparece en la barra lateral, en Ubicaciones; haz clic en él y, si el iPhone te lo pide, toca Confiar.',
      'Arrastra el archivo .m4r desde el Finder directamente sobre el iPhone en la barra lateral. Se copia en un par de segundos; el Finder no tiene una pestaña de Tonos aparte.',
      'En el teléfono, abre Ajustes (Configuración en algunos países) → Sonidos y vibraciones → Tono de llamada. El tono nuevo aparece arriba de la lista, por encima de los que trae el sistema.',
    ],
    windowsHeading: 'Con Windows, o con macOS Mojave y anteriores',
    windowsSteps: [
      'Instala iTunes, o la app Dispositivos Apple en Windows 11, y ábrela.',
      'Conecta el iPhone y haz clic en el icono del dispositivo en la barra de herramientas.',
      'Selecciona Tonos en la barra lateral y arrastra el archivo .m4r a la lista de tonos.',
      'Haz clic en Sincronizar. Cuando termine, elige el tono en el teléfono, en Sonidos y vibraciones → Tono de llamada.',
    ],
    phoneHeading: 'Solo con el iPhone',
    phoneSteps: [
      'Instala GarageBand desde el App Store. Es gratis, y es la única vía que Apple permite sin cable.',
      'GarageBand no importa archivos .m4r. Convierte antes tu fragmento a M4A o MP3 con el convertidor de audio y guárdalo en Archivos.',
      'Crea un proyecto vacío de Grabadora de audio, abre el explorador de loops (el icono del bucle), elige Archivos y añade el fragmento.',
      'Vuelve a Mis canciones, mantén pulsado el proyecto, elige Compartir → Tono de llamada, ponle nombre y toca Exportar. GarageBand aplica el mismo límite de 30 segundos y te ofrecerá recortarlo.',
    ],
    renameHint:
      'El nombre que aparece en la lista de tonos es el nombre del archivo sin la extensión, así que cámbiale el nombre antes de sincronizar si quieres algo más corto.',
  },
  prose: `<h2>Qué es de verdad un archivo M4R</h2>
<p>Un M4R es un flujo de audio AAC en un contenedor MP4, lo mismo que un M4A con tres letras distintas al final. iOS nunca mira dentro del archivo para decidir qué es: mira la extensión. Por eso renombrar un M4A a M4R funciona, renombrar un MP3 a M4R no, y el formato de tonos es menos un formato que una convención de nombres que se quedó. Esta página sirve para crear un tono de llamada para iPhone; si tu teléfono es Android, usa la herramienta para <a href="/android-ringtone-maker">crear tonos de llamada para Android</a>, que guarda un MP3 sin límite de duración.</p>
<p>La consecuencia es un paso de codificación. Todos los navegadores decodifican AAC, porque tienen que reproducir video, pero ninguno ofrece un codificador AAC a JavaScript. Para producir un M4R real hace falta un codificador de verdad, y esta página carga una versión WebAssembly de ffmpeg la primera vez que exportas uno. Es una descarga grande que solo ocurre una vez, porque después el navegador la guarda en caché. La decodificación, el recorte y el fundido son instantáneos antes de ese punto, y el audio nunca sale de la pestaña: el codificador viaja hasta tu archivo, y no tu archivo hasta un servidor.</p>
<h2>Cómo elegir 30 segundos que funcionen como tono</h2>
<p>Un tono de llamada no es una canción corta. Se oye desde un bolsillo, normalmente desde el otro lado de una habitación, y casi siempre durante menos tiempo del que dura: la mayoría de la gente contesta o silencia una llamada en cinco o seis segundos. Todo lo que importa está al principio.</p>
<p>Por eso conviene empezar en un primer tiempo con algo reconocible de inmediato: el gancho de la voz, un riff, un drop. Las intros largas, las notas sostenidas y las subidas lentas se desperdician, porque la llamada se contesta antes de que lleguen a su punto. Evita empezar en una respiración o en un hueco de silencio, que suena como un retraso del teléfono y no como parte de la música. Reproduce la selección en bucle mientras la pruebas (el botón de bucle del reproductor está para eso) y escucha sobre todo la unión en la que el final vuelve a encontrarse con el inicio.</p>
<p>El fundido de salida importa menos de lo que parece, porque el tono rara vez llega al final, pero conviene activarlo cuando un fragmento se corta a mitad de frase. Dos segundos bastan para que un corte cualquiera suene intencionado sin comerse la parte que elegiste.</p>
<h2>Por qué iOS lo pone más difícil de lo necesario</h2>
<p>Android trata un tono de llamada como un archivo de audio normal: pones un MP3 en cualquier sitio que el teléfono pueda ver, eliges el archivo en el selector y listo. iOS trata los tonos como una biblioteca que se sincroniza, así que un archivo en el teléfono no es un tono hasta que algo le dice al sistema que lo es. Y nada en iOS lo hace: ni la app Archivos, ni Safari, ni ninguna página web, digan lo que digan sus instrucciones.</p>
<p>Las dos vías que Apple sí permite son sincronizar desde un Mac o un PC, que funciona igual en los dos cuando encuentras la ventana correcta, y GarageBand en el teléfono, que puede exportar cualquier proyecto como tono de llamada. Ninguna es difícil. Las dos son pasos que sobran y existen porque los tonos siguen siendo uno de los últimos rincones de iOS que nunca dejaron el modelo de sincronizar por cable. Si tu fragmento necesita algo más que un recorte, prepáralo antes con la herramienta para <a href="/audio-trimmer">cortar audio</a> o la de <a href="/fade-in-out">fade in y fade out</a>.</p>`,
} satisfies ToolLocale<Ui>;
