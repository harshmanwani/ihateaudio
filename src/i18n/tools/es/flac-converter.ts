import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/flac-converter.strings';

export default {
  slug: 'convertir-a-flac',
  name: 'Convertir a FLAC',
  title: 'Convertir a FLAC online gratis: audio sin pérdida',
  description:
    'Convierte WAV, AIFF y otros archivos a FLAC sin pérdida, a 16 bits, en tu navegador. Gratis, sin registro y sin subir el audio a ningún servidor.',
  tagline: 'Pasa un WAV a FLAC sin perder ni una muestra. El archivo no sale de tu dispositivo.',
  short: 'Convierte WAV o AIFF a FLAC sin pérdida, en más o menos la mitad de espacio.',
  keywords: [
    'convertir a flac',
    'convertir mp3 a flac',
    'convertir wav a flac',
    'convertir a flac 16 bits',
    'convertidor flac',
    'wav a flac',
    'flac sin perdida',
  ],
  steps: [
    'Arrastra a la página un WAV, un AIFF u otro archivo sin pérdida. Convertir a FLAC tiene sentido desde una fuente sin pérdida; desde un MP3 solo gasta espacio.',
    'No hay ajuste de calidad que elegir. El FLAC se escribe a 16 bits, la resolución del CD, y conserva exactas todas las muestras de una fuente de 16 bits. Una fuente de 24 bits se redondea a 16 bits, y el panel te lo indica cuando ocurre.',
    'Pulsa «Convertir a FLAC». El primer FLAC de la sesión carga el codificador, de unos 31 MB, y verás ese paso en la barra de progreso.',
    'Cuenta con un archivo de más o menos la mitad del WAV equivalente. El material tranquilo o con silencios se comprime más; los másteres densos y fuertes, menos.',
  ],
  faq: [
    {
      q: '¿El FLAC es de verdad sin pérdida o solo de muy alta calidad?',
      a: 'Es sin pérdida de verdad, y se puede demostrar. Al decodificar un FLAC obtienes exactamente los mismos valores de muestra que entraron, y el formato guarda en su cabecera una suma de comprobación MD5 del audio original para que el decodificador verifique que coinciden. Es una garantía matemática, no una opinión de oído.',
    },
    {
      q: '¿Cuánto ocupa un FLAC comparado con un WAV?',
      a: 'Normalmente entre el 50 y el 60 por ciento del original en pop, rock y música electrónica actual. Los másteres fuertes y densos se comprimen peor, a veces solo hasta el 70 por ciento. El piano solo, las grabaciones acústicas, los audiolibros y todo lo que tenga silencios reales pueden bajar al 30 o 40 por ciento. El ruido puro casi no se comprime, porque no tiene ningún patrón que predecir.',
    },
    {
      q: '¿Debería convertir mi colección de MP3 a FLAC?',
      a: 'No. Es el error más frecuente con este formato. El FLAC conserva fielmente cada defecto que añadió el codificador MP3 y te da un archivo entre tres y cinco veces más grande. El audio no mejora nada. Solo vale la pena crear un FLAC a partir de una fuente que ya sea sin pérdida.',
    },
    {
      q: '¿Por qué no hay un control de calidad?',
      a: 'Porque no hay nada que negociar. El FLAC tiene niveles de compresión del 0 al 8, pero solo cambian cuánto esfuerzo dedica el codificador a buscar una predicción mejor. El audio decodificado es idéntico en todos los niveles. El nivel 8 suele ahorrar menos del uno por ciento respecto al 5 y tarda varias veces más, por eso el nivel 5 es el valor por defecto casi en todas partes.',
    },
    {
      q: '¿El FLAC se reproduce en mi teléfono y en el coche?',
      a: 'Android reproduce FLAC de forma nativa desde hace años, igual que Windows, la mayoría de los televisores inteligentes actuales y los reproductores de red. Apple es el caso difícil: el iPhone reproduce un FLAC en la app Archivos o en un reproductor de terceros, pero la app Música espera ALAC, el formato sin pérdida de Apple. En los equipos de coche depende del modelo. Si dudas, guarda el FLAC como archivo de referencia y haz una copia en MP3 o M4A para escucharla fuera de casa.',
    },
    {
      q: '¿Quién distribuye música en FLAC?',
      a: 'Bandcamp, Qobuz y el nivel sin pérdida de Tidal lo ofrecen, igual que la mayoría de las tiendas de descargas en alta resolución. La colección de música en directo del Internet Archive se basa en él, y las instituciones culturales lo usan para sus copias de conservación porque la especificación es abierta, libre de patentes y hoy está documentada como estándar del IETF.',
    },
    {
      q: '¿El FLAC conserva las etiquetas y la portada?',
      a: 'El formato sí: admite comentarios Vorbis e imágenes incrustadas, una de sus ventajas frente al WAV. Esta herramienta no las conserva, porque decodifica el audio a muestras sin procesar y lo vuelve a codificar, y así descarta el contenedor original. Vuelve a etiquetar el resultado después en tu reproductor o en un editor de etiquetas.',
    },
  ],
  ui: {
    suffix: 'flac',
    action: 'Convertir a FLAC',
    panelHint:
      'El tamaño de un FLAC depende del material. Las grabaciones tranquilas o con pocos sonidos se comprimen mucho más que las densas, así que toma la estimación como aproximada.',
    title: 'Salida sin pérdida',
    titleHint: 'No hay bitrate que elegir y no se descarta nada.',
    noteTitle: 'El codificador FLAC se carga una sola vez',
    noteText:
      'Ningún navegador sabe escribir FLAC por sí solo, así que la primera conversión de la sesión descarga desde este sitio un codificador de unos 31 MB. Tu archivo se queda en la pestaña todo el tiempo. Las conversiones siguientes reutilizan el codificador y empiezan al momento.',
    warnTitle: 'Solo vale la pena desde una fuente sin pérdida',
    warnText:
      'Si el archivo que has soltado es un MP3, M4A, OGG u Opus, el audio ya pasó por un codificador con pérdida y el daño es permanente. El FLAC lo conservará tal cual y te dará un archivo mucho más grande sin ninguna mejora. Convierte desde un WAV, un AIFF o una copia de un CD.',
  },
  prose: `<h2>Cómo puede existir una compresión sin pérdida</h2>
<p>Los códecs con pérdida reducen el audio decidiendo qué no vas a echar de menos. El FLAC lo reduce porque el audio es muy predecible de una muestra a la siguiente. El codificador toma un bloque de muestras y le ajusta un predictor matemático: un polinomio fijo de orden bajo o un predictor lineal con coeficientes calculados para ese bloque. Después guarda solo la diferencia entre lo que el predictor esperaba y lo que pasó de verdad.</p>
<p>Esas diferencias se agrupan muy cerca de cero, y ese es justo el caso que la codificación Rice resuelve bien: los números pequeños reciben códigos cortos y los grandes, códigos largos. En ningún momento se descarta nada; el predictor y las diferencias juntos reconstruyen el original exacto. Por eso la tasa de compresión cambia tanto según el material. Una línea de violonchelo solo es fácil de predecir y se comprime mucho. Un máster fuerte, limitado y lleno de platillos se parece más al ruido, y el ruido es impredecible por definición.</p>
<h2>De dónde viene el FLAC y por qué se impuso</h2>
<p>Josh Coalson empezó el FLAC en 2000 y publicó la versión 1.0 en julio de 2001, con la implementación de referencia bajo licencia BSD y una especificación libre de patentes desde el principio. Xiph.Org acogió el proyecto en 2003, junto a Vorbis y más tarde Opus. En 2024 el formato quedó escrito como especificación formal del IETF, el RFC 9639, algo importante para los archivos y las instituciones que necesitan un documento de estándar antes de confiar sus colecciones a un formato.</p>
<p>Había otros códecs sin pérdida, y algunos comprimían un poco más, pero eran propietarios, lentos al decodificar o las dos cosas. El FLAC se decodifica tan rápido que funciona en hardware barato, permite saltar a cualquier punto gracias a su tabla de búsqueda y no cuesta nada implementarlo. Por esa combinación acabó en Android, en los reproductores de red, en las descargas de Bandcamp y en los flujos de conservación, y sus rivales no.</p>
<h2>Para qué no sirve el FLAC</h2>
<p>No repara nada. Todo lo que hace es conservar lo que recibe, así que un FLAC hecho a partir de un MP3 de 192 kbps es una copia grande y fiel de un MP3 de 192 kbps. Tampoco es un formato para compartir sin más: la mitad de un WAV sigue siendo cinco o seis megabytes por minuto, demasiado para una app de mensajería o un correo. Para eso, <a href="/audio-compressor">comprime el audio</a> o <a href="/mp3-converter">conviértelo a MP3</a>.</p>
<p>Y no es el formato sin pérdida que espera el mundo de Apple. Apple Music y la app Música del iPhone trabajan con ALAC, que es técnicamente parecido e igual de fiel, pero es otro archivo. Si tu biblioteca vive en programas de Apple, el FLAC funciona bien como copia guardada en disco y mal como el archivo que escuchas a diario. Conserva el FLAC y haz una copia con pérdida para el dispositivo, por ejemplo <a href="/m4a-converter">en M4A</a>.</p>`,
} satisfies ToolLocale<Ui>;
