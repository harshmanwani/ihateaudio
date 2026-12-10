import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ogg-converter.strings';

export default {
  slug: 'convertir-a-ogg',
  name: 'Convertir a OGG',
  title: 'Convertir a OGG Vorbis online: MP3 y WAV a OGG',
  description:
    'Convierte MP3, WAV, FLAC o M4A a OGG Vorbis para Unity, Godot o la web, en tu navegador. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Pasa cualquier audio a OGG Vorbis, el formato que esperan Unity y Godot.',
  short: 'Pasa MP3, WAV o FLAC a OGG Vorbis, listo para Unity, Godot o la web.',
  keywords: [
    'convertir a ogg',
    'convertir mp3 a ogg',
    'convertir a ogg online',
    'convertidor ogg vorbis',
    'convertir wav a ogg',
    'ogg vorbis',
    'audio ogg para unity',
  ],
  steps: [
    'Suelta un archivo MP3, WAV, FLAC, M4A u Opus en la página. La decodificación ocurre en la pestaña, así que no se sube nada.',
    'Elige una tasa de bits en la barra de exportación. El Vorbis es eficiente en la zona media: de 128 a 192 kbps cubre bien casi toda la música.',
    'Pulsa «Convertir a OGG». El primer OGG de tu sesión carga el codificador Vorbis, de unos 31 MB, que aparece como un paso de progreso propio.',
    'Lleva el .ogg resultante directamente a Unity, Godot o un proyecto web. Los dos motores lo tratan como un recurso de audio comprimido nativo.',
  ],
  faq: [
    {
      q: '¿OGG es un formato o un contenedor?',
      a: 'Ogg es un contenedor, y Vorbis es el códec que va dentro. Van juntos tan a menudo que en el uso diario «OGG» ha pasado a significar «Ogg Vorbis», pero un archivo .ogg también puede llevar Opus, FLAC, Speex o video Theora. Esta herramienta escribe Vorbis, que es lo que casi siempre espera un programa que pide un OGG.',
    },
    {
      q: '¿Por qué existe el OGG si ya existía el MP3?',
      a: 'Porque el MP3 tenía patentes. En septiembre de 1998, Fraunhofer y Thomson anunciaron que cobrarían derechos por los codificadores y decodificadores de MP3, lo que dejó el formato fuera del alcance del software libre y lo encareció para todos los demás. Xiph.Org creó Vorbis como sustituto libre de patentes y publicó la versión 1.0 en julio de 2002 con una licencia de tipo BSD.',
    },
    {
      q: '¿Qué programas prefieren de verdad el OGG?',
      a: 'Unity comprime el audio importado a Vorbis por defecto, y Godot usa Ogg Vorbis como recurso estándar de audio comprimido. Minecraft guarda sus sonidos en .ogg. Wikipedia y Wikimedia Commons exigen formatos libres de patentes, así que el audio allí es Ogg o WebM. El streaming de Spotify lleva mucho tiempo usando Ogg Vorbis, a unos 96, 160 y 320 kbps según el ajuste de calidad.',
    },
    {
      q: '¿Un archivo OGG se reproduce en un iPhone?',
      a: 'No de forma fiable. Apple fue el último gran fabricante en admitir Ogg, y el soporte llegó a Safari hace relativamente poco, así que cualquier versión anterior rechaza el archivo directamente. Si envías audio a alguien con un aparato de Apple y no sabes qué versión tiene, envía M4A o MP3.',
    },
    {
      q: '¿El Vorbis es mejor que el MP3 con la misma tasa de bits?',
      a: 'Sí, en general con una diferencia apreciable por debajo de unos 160 kbps, y nunca aplica el filtro paso bajo agresivo que hace sonar apagado al MP3 de baja tasa de bits. En la zona media es más o menos comparable al AAC. El Opus supera a los dos, y por eso hoy el Vorbis está casi en modo de mantenimiento fuera de los motores de juegos que lo adoptaron como estándar.',
    },
    {
      q: '¿Por qué el Vorbis suele usar tasa de bits variable?',
      a: 'El codificador está diseñado alrededor de una escala de calidad de -1 a 10 y no de una tasa fija: gasta bits donde la música es compleja y los ahorra donde no lo es. La tasa de bits que eliges aquí fija la calidad que da esa media con un audio típico, así que la música densa puede salir hasta un 28 % más grande a 44,1 o 48 kHz, y la voz suele salir más pequeña. El Vorbis también puede mantener una tasa estricta, pero en nuestras pruebas codificaba de tres a ocho veces más lento, así que esta página no lo usa. El tamaño que se muestra antes de descargar tiene en cuenta el caso más grande.',
    },
  ],
  ui: {
    suffix: 'ogg',
    action: 'Convertir a OGG',
    panelHint:
      'El Vorbis está cerca del AAC en calidad. 128 kbps es la elección habitual para audio de juegos y de la web.',
    title: 'Salida Vorbis',
    titleHint: 'La tasa de bits se fija en la barra de exportación de abajo.',
    noteTitle: 'El codificador Vorbis se carga una vez',
    noteText:
      'Ningún navegador trae un codificador Vorbis integrado, así que el primer OGG de tu sesión descarga desde este sitio un convertidor de unos 31 MB. El audio nunca sale de la pestaña, y todos los OGG después del primero se codifican sin más esperas.',
    enginesNote:
      'Los motores de juegos son el destino más habitual de estos archivos. Unity y Godot aceptan .ogg directamente y no lo vuelven a comprimir, así que lo que exportas aquí es lo que se publica.',
  },
  prose: `<h2>Un códec escrito para ser libre</h2>
<p>El Vorbis existe por un anuncio de licencias. En septiembre de 1998, Fraunhofer y Thomson dejaron claro que los codificadores y decodificadores de MP3 estaban sujetos a derechos, lo que dejó el formato de audio dominante fuera del alcance del software libre y lo convirtió en un gasto fijo para todos los demás. Christopher Montgomery, que llevaba varios años experimentando con la codificación de audio, reorientó su trabajo hacia un códec libre de patentes a propósito y fundó a su alrededor lo que acabó siendo la Fundación Xiph.Org. Vorbis 1.0 salió en julio de 2002 con una licencia de tipo BSD y sin patentes asociadas. Si lo que buscas es pasar un OGG a MP3, por ejemplo una nota de voz, usa la página para <a href="/mp3-converter">convertir a MP3</a>; esta sirve para convertir a OGG.</p>
<p>Ogg es la otra pieza: un contenedor de streaming de uso general del mismo proyecto, diseñado para que un decodificador encuentre los límites de las tramas en un flujo al que se ha unido a mitad. Lo más habitual es que lleve Vorbis, pero también lleva Opus, FLAC sin pérdida, Speex y el códec de video Theora. Por eso decir que un archivo es «un OGG» es un poco impreciso, igual que decir que un MP4 es «un video».</p>
<h2>En qué se diferencia el Vorbis por dentro</h2>
<p>El Vorbis divide cada bloque del espectro en dos partes y las codifica por separado: un «suelo» aproximado que describe la envolvente espectral general y un «residuo» con la estructura fina que va encima. Las dos se codifican con libros de códigos de cuantificación vectorial y, algo poco habitual, esos libros no los fija el estándar: se escriben en la cabecera de cada archivo. Esa decisión permitió que los codificadores mejoraran durante años sin romper ningún decodificador existente, y por eso un archivo Vorbis creado hoy se reproduce en un decodificador de 2003.</p>
<p>También significa que el Vorbis usa de forma natural una tasa de bits variable. Su control nativo es un número de calidad de -1 a 10, donde 3 queda cerca de 112 kbps, 5 cerca de 160 y 8 cerca de 256, según el material. Esta página pide una tasa de bits, y el codificador la convierte en la calidad que da esa media con un audio típico, así que el archivo sigue adaptándose a la música. En nuestras pruebas a 44,1 kHz, la música densa salió hasta un 28 % por encima del número y casi toda la voz quedó por debajo. El Vorbis también tiene un modo gestionado que mantiene la tasa con un margen de pocos puntos, pero codificaba de tres a ocho veces más lento, así que esta página no lo activa. El tamaño que se muestra antes de descargar tiene en cuenta ese exceso.</p>
<h2>Dónde encaja el OGG y dónde no</h2>
<p>Los motores de juegos son el caso más claro. La compresión por defecto de Unity para el audio importado es Vorbis, Godot trata Ogg Vorbis como su recurso estándar de audio comprimido, y los dos lo decodifican con tan poco coste que pueden sonar decenas de sonidos a la vez. Las plataformas abiertas son el segundo: los proyectos de Wikimedia exigen formatos libres de patentes, así que el audio que encuentras allí es Ogg, y buena parte del escritorio Linux da por hecho que funciona.</p>
<p>Fuera de esos mundos, piénsalo dos veces. Apple se resistió a admitir Ogg durante dos décadas, y los iPhone y iPad antiguos simplemente no pueden abrir el archivo. Las radios de coche y los reproductores físicos casi nunca pueden. Los teléfonos no tienen decodificador Vorbis por hardware, así que una reproducción larga gasta más batería que con AAC. Y para trabajos nuevos en los que controlas los dos extremos, el Opus es mejor códec en casi todo. La ventaja real del Vorbis hoy es la enorme cantidad de software que ya espera recibirlo. Para enviar audio a un aparato de Apple, mejor <a href="/m4a-converter">convertir a M4A</a>.</p>`,
} satisfies ToolLocale<Ui>;
