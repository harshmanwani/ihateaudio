import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-trimmer.strings';

export default {
  slug: 'cortar-audio',
  name: 'Cortar audio',
  title: 'Cortar audio online gratis, sin subir el archivo',
  description:
    'Corta audio online gratis en tu navegador. Recorta MP3, WAV o M4A con precisión de centésimas, sin subir el archivo, sin registro y sin marca de agua.',
  tagline: 'Recorta cualquier audio en tu navegador. El archivo nunca sale de tu dispositivo.',
  short: 'Recorta un fragmento o elimina una parte de cualquier audio, sin subirlo.',
  keywords: [
    'cortar audio',
    'cortar mp3',
    'recortar audio',
    'cortador de audio online',
    'cortar audio online gratis',
    'recortar mp3',
    'cortador de audio',
  ],
  steps: [
    'Suelta tu archivo de audio en la página o haz clic para buscarlo. No se sube nada: tu navegador lee el archivo directamente.',
    'Arrastra los dos tiradores sobre la forma de onda para marcar la parte que quieres conservar. También puedes escribir los tiempos exactos debajo de la forma de onda.',
    'Pulsa Reproducir para escuchar solo la selección y ajústala hasta que suene bien. Activa la reproducción en bucle si quieres comprobar los bordes.',
    'Elige entre «Conservar selección» y «Quitar selección», escoge un formato de salida y pulsa Descargar.',
  ],
  faq: [
    {
      q: '¿Hay un límite de tamaño de archivo?',
      a: 'No ponemos ningún límite, porque el archivo nunca se envía a ningún sitio. El límite real es la memoria de tu dispositivo: unos 40 minutos de audio en un teléfono y varias horas en un equipo de escritorio. Si un archivo es demasiado grande, la herramienta te avisa antes de intentarlo, en lugar de bloquear la pestaña.',
    },
    {
      q: '¿Cortar un MP3 reduce su calidad?',
      a: 'Un poco, si lo exportas de nuevo a MP3, porque el audio se decodifica y se vuelve a codificar. A 192 kbps o más la diferencia no se oye en la práctica. Si quieres evitarla del todo, exporta en WAV o FLAC: los dos son sin pérdida a partir de ese punto.',
    },
    {
      q: '¿Puedo quitar un trozo del medio?',
      a: 'Sí. Selecciona la parte que sobra y cambia el modo a «Quitar selección». Todo lo que queda fuera de la selección se vuelve a unir, con un fundido cruzado muy corto en la unión para que no se oiga un clic.',
    },
    {
      q: '¿Con qué precisión puedo cortar?',
      a: 'Los campos de tiempo aceptan centésimas de segundo, y las flechas del teclado mueven un tirador 0,05 segundos cada vez (con Mayús saltan un segundo entero). Es mucho más fino de lo que el oído detecta en un punto de corte.',
    },
    {
      q: '¿Por qué es más rápido que otros cortadores de audio online?',
      a: 'La mayoría sube tu archivo a un servidor, lo procesa allí y te lo devuelve. Esperas dos transferencias y además una cola. Esta herramienta hace el trabajo en tu navegador, así que el único límite es la velocidad de tu propio equipo. Con una canción normal, el recorte tarda bastante menos de un segundo.',
    },
    {
      q: '¿Qué formatos puedo abrir?',
      a: 'Todo lo que tu navegador sabe decodificar: MP3, WAV, M4A, AAC, OGG, Opus, FLAC y WebM. Los formatos que los navegadores no leen por sí solos (WMA, AIFF, AMR) pasan primero por el convertidor de audio, que carga un decodificador más completo cuando hace falta.',
    },
  ],
  ui: {
    suffix: 'recortado',
    selection: 'Selección',
    selectionHint: 'Arrastra los tiradores o escribe los tiempos exactos.',
    start: 'Inicio',
    end: 'Final',
    modeLabel: 'Qué hacer con ella',
    keep: 'Conservar selección',
    cut: 'Quitar selección',
    extras: 'Extras',
    fade: 'Suavizar los bordes (20 ms)',
  },
  prose: `<h2>Cortar audio sin subirlo a ningún servidor</h2>
<p>Casi todos los cortadores de audio gratuitos funcionan igual: entregas tu archivo a un servidor, él hace el trabajo y tú descargas el resultado. Eso significa esperar dos transferencias, confiar a otra persona una grabación que puede ser una nota de voz privada o una canción sin publicar y, casi siempre, chocar con un límite de tamaño que existe para que su factura de ancho de banda no suba.</p>
<p>Nada de eso hace falta. Los navegadores llevan más de diez años con un motor de audio completo, el mismo que mueve los juegos web y las videollamadas. Esta herramienta decodifica tu archivo con él, dibuja la forma de onda a partir de las muestras reales y escribe el resultado recortado. El archivo pasa del disco a la memoria de la pestaña y no viaja a ninguna parte. Puedes comprobarlo con la pestaña de red de tu navegador, o desconectándote de internet: la página sigue funcionando. Si lo que necesitas es partir un archivo largo en varios trozos, usa la herramienta para <a href="/audio-splitter">dividir audio en partes</a>, y si quieres juntar fragmentos después, la de <a href="/audio-joiner">unir audios</a>.</p>
<h2>Dónde cortar</h2>
<p>Los cortes suenan más limpios en un <strong>cruce por cero</strong>, un punto en el que la onda pasa por la línea central. Si cortas a mitad de onda, la señal da un salto brusco y el oído lo percibe como un clic. Si oyes uno en algún extremo, activa <em>Suavizar los bordes</em>: un fundido de 20 milisegundos es demasiado corto para oírse como fundido, pero basta de sobra para eliminar el clic.</p>
<p>Con voz, deja un poco de aire a cada lado en lugar de cortar pegado a la primera y a la última palabra. Unos 100 milisegundos de ambiente antes de que alguien empiece a hablar suenan naturales. Un corte seco justo sobre una consonante suena brusco, aunque la edición sea técnicamente limpia.</p>
<h2>Conservar la calidad original</h2>
<p>El MP3 es un formato con pérdida, así que decodificarlo y volver a codificarlo pierde un poco de calidad. Es una pérdida por generación, como fotocopiar una fotocopia. Una sola pasada a 192 kbps o más es inaudible para casi todo el mundo, y un recorte es una sola pasada. Solo se convierte en un problema real si pasas el mismo archivo por muchas ediciones con pérdida seguidas.</p>
<p>Si vas a seguir editando, exporta en WAV o FLAC entre un paso y otro. Los dos son sin pérdida, así que puedes recortar, normalizar, añadir fundidos y convertir sin acumular pérdidas, y codificar a MP3 una sola vez al final. Aquí el WAV es instantáneo; el FLAC ocupa más o menos la mitad con la misma calidad.</p>`,
} satisfies ToolLocale<Ui>;
