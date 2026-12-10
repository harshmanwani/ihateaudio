import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-trimmer.strings';

export default {
  slug: 'cortar-audio',
  name: 'Cortar audio',
  title: 'Cortar audio online gratis, sin subir el archivo',
  description:
    'Corta audio online gratis en tu navegador. Recorta MP3, WAV o M4A con precisión de centésimas, sin subir el archivo, sin registro y sin marca de agua.',
  tagline: 'Recorta cualquier audio en tu navegador. El archivo nunca sale de tu dispositivo.',
  short: 'Recorta un fragmento o elimina una parte de cualquier audio.',
  keywords: ['cortar audio', 'cortar mp3', 'recortar audio', 'cortador de audio online'],
  steps: [
    'Arrastra tu archivo de audio a la página o haz clic para buscarlo. No se sube nada: tu navegador lee el archivo directamente.',
    'Arrastra los dos tiradores sobre la forma de onda para marcar la parte que quieres. También puedes escribir los tiempos exactos debajo.',
    'Pulsa reproducir para escuchar solo la selección y ajústala hasta que suene bien.',
    'Elige si quieres conservar la selección o quitarla, escoge un formato y pulsa Descargar.',
  ],
  faq: [
    {
      q: '¿Hay un límite de tamaño de archivo?',
      a: 'No ponemos ningún límite, porque el archivo nunca se envía a ningún sitio. El límite real es la memoria de tu dispositivo: unos 40 minutos de audio en un móvil y varias horas en un ordenador.',
    },
    {
      q: '¿Cortar un MP3 reduce su calidad?',
      a: 'Un poco, si lo exportas de nuevo a MP3, porque el audio se decodifica y se vuelve a codificar. A 192 kbps o más la diferencia no se oye. Si quieres evitarla del todo, exporta en WAV o FLAC.',
    },
    {
      q: '¿Puedo quitar un trozo del medio?',
      a: 'Sí. Selecciona la parte que sobra y cambia el modo a «Quitar selección». Lo que queda fuera se une de nuevo con un fundido muy corto para que no se oiga un clic.',
    },
    {
      q: '¿Con qué precisión puedo cortar?',
      a: 'Los campos de tiempo aceptan centésimas de segundo, con punto o con coma decimal. Las flechas del teclado mueven un tirador 0,05 segundos, y con Mayús saltan un segundo entero.',
    },
  ],
  ui: {
    suffix: 'recortado',
    selection: 'Selección',
    selectionHint: 'Arrastra los tiradores o escribe los tiempos exactos.',
    start: 'Inicio',
    end: 'Fin',
    modeLabel: 'Qué hacer con ella',
    keep: 'Conservar selección',
    cut: 'Quitar selección',
    extras: 'Extras',
    fade: 'Suavizar los bordes (20 ms)',
  },
  prose: `<h2>Cortar audio sin subirlo a ningún servidor</h2>
<p>Casi todos los cortadores de audio gratuitos funcionan igual: entregas tu archivo a un servidor, él hace el trabajo y tú descargas el resultado. Eso significa esperar dos transferencias y confiar a otra persona una grabación que puede ser una nota de voz privada.</p>
<p>Nada de eso hace falta. Los navegadores llevan más de diez años con un motor de audio completo. Esta herramienta decodifica tu archivo con él, dibuja la forma de onda a partir de las muestras reales y escribe el resultado recortado. Si quieres unir varios fragmentos después, usa la herramienta para <a href="/audio-joiner">unir audio</a>.</p>
<h2>Dónde cortar</h2>
<p>Los cortes suenan más limpios en un <strong>cruce por cero</strong>, un punto en el que la onda pasa por la línea central. Si oyes un clic en algún extremo, activa <em>Suavizar los bordes</em>: un fundido de 20 milisegundos es demasiado corto para oírse como fundido, pero basta para eliminar el clic.</p>`,
} satisfies ToolLocale<Ui>;
