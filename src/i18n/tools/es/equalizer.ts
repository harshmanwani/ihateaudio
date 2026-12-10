import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/equalizer.strings';

export default {
  slug: 'ecualizador-online',
  name: 'Ecualizador de audio online',
  title: 'Ecualizador online gratis: ecualizador de 8 bandas',
  description:
    'Ecualizador online de 8 bandas para MP3 y otros audios: ajusta graves, medios y agudos y descarga el resultado. Gratis y sin subir el archivo.',
  tagline: 'Ajusta graves, medios y agudos con ocho bandas y descarga el resultado.',
  short: 'Ecualizador de 8 bandas para ajustar graves, medios y agudos de cualquier audio.',
  keywords: [
    'ecualizador online',
    'ecualizador de audio online',
    'ecualizador online mp3',
    'ecualizador online gratis',
    'ecualizar audio',
    'ecualizador de 8 bandas',
    'eq online',
  ],
  steps: [
    'Suelta un archivo de audio en la página. Tu navegador lo decodifica, así que una sesión de DJ larga se abre tan rápido como una nota de voz y no se sube nada.',
    'Elige un ajuste como punto de partida, o déjalo en Plano y ve directamente a los faders.',
    'Arrastra un fader hacia arriba o hacia abajo entre −12 y +12 dB. La curva detrás de los faders es la respuesta real del filtro que producen tus ajustes. La casilla sobre cada fader acepta un valor exacto, y con doble clic en un fader lo vuelves a cero.',
    'Escucha y compara. La versión ecualizada aparece en su propio reproductor debajo de los faders, con el original intacto en el reproductor de arriba.',
    'Elige un formato de salida y pulsa Descargar.',
  ],
  faq: [
    {
      q: '¿Por qué las bandas de los extremos se comportan distinto que las demás?',
      a: 'Los controles de 60 Hz y 16 kHz son filtros shelving (de estante): suben o bajan todo lo que está más allá de su frecuencia de corte en lugar de crear una campana en un punto. Las seis bandas intermedias son filtros de pico con un ancho de más o menos un tercio de octava, así que afectan a una zona alrededor del centro y dejan en paz a las vecinas. Los ecualizadores de hardware también usan shelving en los extremos, porque un pico estrecho en 16 kHz casi no se oiría.',
    },
    {
      q: '¿Es mejor subir o bajar?',
      a: 'Baja siempre que puedas. Un corte no gasta margen, mientras que cada decibelio de subida acerca el archivo a la saturación, y el oído nota menos un cambio que resta que uno que suma. Si una mezcla suena apagada, prueba a cortar en 400 Hz antes de subir 12 kHz. Normalmente obtienes el mismo brillo percibido con más margen libre.',
    },
    {
      q: '¿Por qué el archivo distorsiona después de subir los graves?',
      a: 'El audio digital tiene un techo fijo en 0 dBFS. Una pista masterizada cerca de ese techo no tiene sitio para 9 dB más en 60 Hz, así que los picos se aplanan y oyes un crujido en cada golpe de bombo. Baja las otras bandas una cantidad parecida en lugar de subir una, o pasa después el resultado por la herramienta para normalizar audio y devolver todo el archivo por debajo del techo.',
    },
    {
      q: 'Subir 16 kHz no hace nada en mi MP3. ¿Por qué?',
      a: 'Casi todos los codificadores con pérdida descartan todo lo que está por encima de un corte para ahorrar bits: hacia 16 kHz a 128 kbps y entre 19 y 20 kHz con bitrates más altos. Si ese contenido se eliminó al codificar, ahí arriba no hay nada que subir y solo ganas un poco de siseo. Revisa la fuente con las herramientas de forma de onda o de sonoridad, o parte de un archivo sin pérdida si la octava superior te importa.',
    },
    {
      q: '¿Qué hace el ajuste Radio?',
      a: 'Imita la limitación de banda de una cadena de emisión: una caída fuerte en los graves, un realce entre 1 y 2,4 kHz, donde está la inteligibilidad del habla, y un corte por encima de 12 kHz. Es un efecto de estilo, no una corrección. Para un sonido de teléfono o de walkie-talkie de verdad, el cambiador de voz tiene un ajuste con una banda más estrecha.',
    },
    {
      q: '¿Puede un ecualizador limpiar una grabación con ruido?',
      a: 'Solo cuando el ruido está en otra parte del espectro que lo que quieres conservar. El zumbido de la red eléctrica a 50 o 60 Hz, el retumbe del aire acondicionado y el ruido del tráfico están por debajo de la voz y puedes reducirlos con la banda más grave. El siseo de banda ancha se solapa del todo con la voz, así que cortarlo también quita la grabación. El ecualizador cambia el equilibrio entre frecuencias; no puede separar dos sonidos que comparten la misma.',
    },
    {
      q: '¿Ecualizar cambia el tiempo del audio?',
      a: 'Un poco. Son filtros biquad de fase mínima, del mismo tipo que usan todos los ecualizadores analógicos y casi todos los digitales, y desplazan la fase alrededor de cada banda que tocan. Con los ajustes suaves de aquí no se oye. Solo se nota con varias subidas grandes que se solapan, otra razón para hacer cambios pequeños en varias bandas en lugar de uno extremo.',
    },
  ],
  ui: {
    suffix: 'ecualizado',
    curve: 'Curva',
    curveHint: 'Los ajustes son un punto de partida. Si mueves cualquier banda, la curva pasa a ser personalizada.',
    preset: 'Ajuste',
    presetFlat: 'Plano, sin cambios',
    presetVoice: 'Voz / pódcast, claridad para el habla',
    presetMusic: 'Música, curva en sonrisa suave',
    presetBass: 'Más graves, peso abajo',
    presetTreble: 'Más agudos, detalle y aire',
    presetPodcast: 'Pódcast, sin retumbe y medios al frente',
    presetRadio: 'Radio, tono de emisión con banda limitada',
    presetCustom: 'Personalizado',
    bandGain: 'Ganancia de {band} en decibelios',
    headroomFlat: 'Plano. La exportación será idéntica al original, salvo por el cambio de formato.',
    headroomCuts:
      'Solo hay cortes, así que no hay riesgo de saturación y el archivo saldrá un poco más bajo.',
    headroomBoost:
      'La mayor subida es de {gain} en {band}. Si el original ya estaba cerca del máximo, deja activado el interruptor de abajo para que la subida no sature.',
    level: 'Nivel',
    fit: 'Bajar los picos a −1 dBFS si una subida fuera a saturar',
    previewLabel: 'Ecualizado',
  },
  prose: `<h2>Para qué sirve cada banda</h2>
<p>Un ecualizador de ocho bandas cubre el rango audible en pasos de una octava y un tercio más o menos, lo bastante grueso para ir rápido y lo bastante fino para corregir casi cualquier problema de tono. Saber qué hay en cada zona te ahorra mucho arrastrar a ciegas. Este ecualizador online funciona con MP3, WAV, M4A y cualquier audio que tu navegador pueda abrir; si solo quieres más graves con un control, usa el <a href="/bass-booster">potenciador de bajos</a>.</p>
<p><strong>60 Hz</strong> es el peso: el cuerpo del bombo, lo más grave del bajo y el retumbe de un camión al otro lado de la ventana. Los altavoces de un teléfono no lo reproducen, así que subir aquí solo compensa con auriculares y altavoces de verdad. <strong>150 Hz</strong> es la calidez, y también donde una habitación pequeña añade su retumbe; un corte aquí es la corrección más habitual para una grabación que suena turbia. <strong>400 Hz</strong> es la zona de sonido encajonado: con demasiado, una voz suena como si saliera de un armario. <strong>1 kHz</strong> lleva el carácter nasal; casi nunca conviene subirlo.</p>
<p><strong>2,4 kHz</strong> es la presencia, y el oído es más sensible aquí que en ningún otro sitio. Por eso una pequeña subida adelanta una voz, y una grande cansa en un minuto. <strong>6 kHz</strong> contiene el filo de las consonantes y la sibilancia; la diferencia entre nítido y áspero suele ser de dos decibelios aquí. <strong>12 kHz</strong> es el aire, la sensación de espacio alrededor de los platillos y de la respiración. <strong>16 kHz</strong> es el brillo, y a menudo falta del todo en los archivos con pérdida, porque los codificadores descartan primero la octava superior.</p>
<h2>Primero corta, después sube</h2>
<p>Para casi cualquier problema hay dos soluciones que suenan igual: subir lo que falta o cortar lo que lo tapa. El corte es casi siempre la mejor opción. No gasta margen, así que nada se acerca al techo de 0 dBFS; suele sonar menos procesado, porque el oído nota antes una resonancia añadida que una quitada; y te deja sitio para subir todo el archivo después, que es el mismo cambio percibido sin ningún riesgo.</p>
<p>Haz cambios pequeños. Tres decibelios son un cambio claro en una sola banda; seis, uno fuerte; doce, un efecto especial. Si una curva necesita más de unos pocos decibelios en varias bandas a la vez, el problema suele estar en la fuente y no en el tono: un micrófono mal colocado o una sala que necesitaba tratamiento.</p>
<h2>Shelving, picos y por qué los extremos son distintos</h2>
<p>Las seis bandas centrales son filtros de pico. Cada una crea una subida o una bajada en forma de campana centrada en su frecuencia, que se suaviza hacia las vecinas, así que las bandas se solapan un poco y puedes dibujar una curva continua sobre ellas. Los controles de 60 Hz y 16 kHz son de tipo shelving: actúan sobre todo lo que queda por debajo o por encima de su frecuencia de corte, no alrededor de un punto central.</p>
<p>Es una decisión pensada, no un atajo. Una campana centrada en 16 kHz tiene casi toda su energía por encima del límite del oído humano, así que casi no se oiría; un shelving sube toda la octava superior y hace lo que de verdad significa «más aire». La misma lógica sirve abajo, donde «más graves» significa todo lo que hay por debajo del corte, no una sola nota resonante en 60 Hz. Si después de ecualizar el archivo suena bajo, pásalo por la herramienta para <a href="/audio-normalizer">normalizar audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
