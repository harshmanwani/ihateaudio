import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/android-ringtone-maker.strings';

export default {
  slug: 'tono-de-llamada-android',
  name: 'Crear tonos de llamada para Android',
  title: 'Crear un tono de llamada para Android gratis, en MP3',
  description:
    'Crea un tono de llamada para Android a partir de cualquier canción: elige el fragmento y descarga un MP3. Gratis, sin registro y sin subir el archivo.',
  tagline: 'Elige un fragmento de cualquier canción y guárdalo como tono de llamada MP3 para Android.',
  short: 'Convierte un fragmento de cualquier canción en un tono de llamada MP3 para Android.',
  keywords: [
    'crear tono de llamada android',
    'como hacer tono de llamada android',
    'tono de llamada mp3',
    'crear ringtone android',
    'tonos de llamada android',
    'sonido de notificación',
    'sonido de notificacion',
  ],
  steps: [
    'Suelta la pista en la página. El propio navegador decodifica el archivo, así que no se sube nada y no hay cola de espera.',
    'Arrastra los tiradores sobre la parte que quieres. Android no pone límite de duración, pero una llamada solo suena unos 25 segundos antes de pasar al buzón de voz, así que lo que venga después nunca se oye.',
    'Reproduce la selección en bucle y revisa el primer segundo. Esa es la parte que tiene que reconocerse desde un bolsillo.',
    'Añade un fundido de salida si el fragmento termina de golpe, y pulsa Descargar tono de llamada para guardar un MP3.',
    'Pasa el MP3 a tu teléfono y añádelo desde los ajustes de sonido. La ruta de los menús para Samsung, Pixel y otros teléfonos Android aparece debajo de la herramienta cuando el archivo se ha guardado.',
  ],
  faq: [
    {
      q: '¿Hay un límite de duración en Android?',
      a: 'No. Android acepta sin problema un archivo de diez minutos como tono de llamada. El límite práctico es que una llamada sin contestar suena unos 25 a 30 segundos antes de pasar al buzón de voz, así que el final nunca se reproduce. Entre 15 y 30 segundos es una duración sensata.',
    },
    {
      q: '¿Por qué MP3 y no M4R?',
      a: 'El M4R es una convención solo de Apple, y los selectores de tonos de Android normalmente no lo muestran. Android lee MP3, OGG, M4A, WAV y FLAC como tonos, y el MP3 funciona sin problemas en cualquier teléfono de los últimos quince años. Además, aquí se codifica al instante, sin descargar ningún convertidor.',
    },
    {
      q: 'He copiado el archivo al teléfono, pero no aparece en la lista de tonos.',
      a: 'Hay dos causas probables. O el escáner de medios aún no lo ha indexado (reiniciar fuerza un nuevo escaneo), o el archivo está en una carpeta que el selector no revisa. La solución fiable es olvidarte de las carpetas y usar el botón más o «Añadir tono» dentro del selector de tonos, que abre un explorador de archivos y te deja elegir el archivo esté donde esté, normalmente en Descargas.',
    },
    {
      q: '¿En qué cambia esto en los teléfonos Samsung y Pixel?',
      a: 'Solo en los nombres, que además cambian con la versión y el idioma del sistema. En un Samsung con One UI entras en Ajustes, después en Sonidos y vibración y en el tono de llamada, y el botón más está arriba a la derecha. En un Pixel entras en Sonido y vibración, abres el tono del teléfono y el botón más está en la sección de tus propios sonidos. Los dos abren por debajo el mismo selector de archivos del sistema.',
    },
    {
      q: '¿Puedo poner un tono distinto para un contacto?',
      a: 'Sí, y es lo más útil que puedes hacer con un tono propio. Abre la app Contactos, elige a la persona, toca Editar o el menú de tres puntos y busca la opción del tono de llamada. Los tonos de un contacto sustituyen al tono por defecto y te permiten saber quién llama sin mirar.',
    },
    {
      q: '¿Puedo usar el mismo archivo para notificaciones o alarmas?',
      a: 'Sí. Android no marca un archivo según su uso, así que un mismo MP3 puede servir como tono de llamada, sonido de notificación y alarma. Para las notificaciones, eso sí, corta un fragmento mucho más corto: de dos a cuatro segundos está bien, y algo más largo molesta a partir del décimo mensaje del día.',
    },
    {
      q: '¿Un teléfono con doble SIM me deja poner un tono para cada SIM?',
      a: 'En casi todas las versiones de Android, sí. La opción de tono de llamada en Ajustes se divide en una fila por SIM cuando las dos están activas, y cada fila acepta su propio archivo. Los pasos para añadir el archivo son los mismos.',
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
    lengthHint: 'Sin límite, pero una llamada deja de sonar a los 25 segundos más o menos.',
    fadeOut: 'Fundido de salida al final',
    fadeLength: 'Duración del fundido',
    fadeLengthAria: 'Duración del fundido de salida en segundos',
    longNote:
      'Esa selección dura más de lo que suena una llamada. Android la acepta, pero la última parte solo se oirá si alguien deja sonar el teléfono hasta el buzón de voz.',
    installHeading: 'Cómo poner el MP3 como tono de llamada',
    installGet:
      'Pasa el archivo al teléfono. Si lo descargaste en el teléfono, ya está en Descargas. Desde otro equipo, usa un cable USB, Google Drive, Quick Share o envíatelo por correo: cualquier cosa que deje un archivo real en el almacenamiento y no un enlace de streaming.',
    installOpen: 'Abre el ajuste de tono de llamada de tu teléfono:',
    samsungLabel: 'Samsung (One UI):',
    samsungPath: 'Ajustes → Sonidos y vibración → el tono de llamada.',
    pixelLabel: 'Pixel (Android puro):',
    pixelPath: 'Ajustes → Sonido y vibración → el tono del teléfono → tus propios sonidos.',
    otherLabel: 'Xiaomi, OnePlus, Motorola y otros:',
    otherPath:
      'Ajustes → Sonido (o Sonido y vibración) → el tono de llamada. Los nombres cambian según la marca y el idioma; la pantalla, no. En algunos teléfonos, Ajustes se llama Configuración.',
    installAdd:
      'Toca el botón más (normalmente arriba a la derecha en Samsung y al final de la lista en un Pixel) y elige el MP3 en Descargas. Este es el paso importante: copia el archivo a la biblioteca de tonos del sistema, y por eso funciona aunque el archivo esté en una carpeta que el selector nunca habría revisado.',
    installSave:
      'Selecciona el tono nuevo y confirma con Guardar o con el gesto de volver. A partir de ahora aparece siempre en la lista, junto a los tonos del sistema.',
    installHint:
      'Para un solo contacto, abre a la persona en Contactos y busca la opción del tono en Editar o en el menú de tres puntos. Para un sonido de notificación, el mismo archivo aparece en el ajuste de notificaciones del mismo apartado de sonido.',
  },
  prose: `<h2>A Android no le importa cómo se llama el archivo</h2>
<p>Un tono de llamada en Android es solo un archivo de audio. No hay un contenedor especial, ni una extensión reservada, ni nada parecido al truco del M4R que exige el iPhone. El sistema lee MP3, OGG, M4A, WAV y FLAC como tonos, y decide qué es un archivo preguntando a su decodificador, no leyendo las tres últimas letras del nombre. Esta página sirve para crear un tono de llamada para Android; si tienes un iPhone, usa la herramienta para <a href="/ringtone-maker">crear tonos de llamada para iPhone</a>, que guarda el M4R que necesita iOS.</p>
<p>Por eso esta página exporta solo MP3. Se codifica al instante en el navegador sin descargar ningún convertidor, funciona en todas las versiones de Android que siguen en uso, y un fragmento de 30 segundos a 192 kbps ocupa menos de un megabyte. Un tono sin pérdida no tendría sentido: ningún altavoz de teléfono permite oír la diferencia, y el archivo ocuparía veinte veces más para un sonido que oyes desde el otro lado de una habitación.</p>
<h2>Cuánto debe durar un tono de llamada</h2>
<p>No hay límite técnico, y por eso la gente se equivoca. El operador desvía una llamada sin contestar al buzón de voz a los 25 segundos más o menos, y la mayoría de la gente contesta en cinco. Un tono de 90 segundos no es un tono más largo: es un tono de 25 segundos con un minuto de audio pegado al final que nadie ha oído nunca.</p>
<p>Corta entre 15 y 30 segundos, y pon primero la parte reconocible. El gancho de la voz y los riffs funcionan; las intros ambientales y las subidas lentas no, porque la llamada se contesta antes de que lleguen. Reproduce la selección en bucle mientras la pruebas y escucha la unión. Un tono se repite hasta que contestas, así que el paso del final al inicio se oye tantas veces como el propio fragmento. Un fundido de salida corto suaviza esa unión y hace que un punto de corte cualquiera suene intencionado. Si quieres un fundido más largo o al principio, usa la herramienta de <a href="/fade-in-out">fade in y fade out</a>.</p>
<h2>Dónde guarda Android los tonos, y por qué cambió</h2>
<p>Las versiones antiguas de Android esperaban los tonos en una carpeta <code>Ringtones</code> del almacenamiento interno o de la tarjeta SD, y un escáner de medios indexaba lo que encontraba allí. Muchas guías todavía te dicen que crees esa carpeta. Suele funcionar, pero ya no es el mecanismo en el que se basa el sistema.</p>
<p>Android 10 introdujo el almacenamiento con acceso limitado, que impidió a las apps recorrer todo el sistema de archivos y llevó la elección de tonos al selector de archivos del sistema. El botón más de la lista de tonos abre ese selector, copia tu archivo a la biblioteca de tonos del teléfono y lo registra como es debido. Es un toque más y elimina todas las dudas sobre carpetas, todos los «por qué no aparece mi archivo» y toda la espera hasta que el escáner de medios lo detecte. Úsalo aunque el truco de la carpeta hubiera funcionado.</p>
<p>Una consecuencia que conviene saber: como el archivo se copia a la biblioteca de tonos, borrar el original de Descargas después no elimina el tono. Puedes ordenar tu carpeta de Descargas sin miedo.</p>`,
} satisfies ToolLocale<Ui>;
