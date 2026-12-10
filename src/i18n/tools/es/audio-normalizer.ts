import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-normalizer.strings';

export default {
  slug: 'normalizar-audio',
  name: 'Normalizar audio',
  title: 'Normalizar audio online gratis a LUFS para Spotify',
  description:
    'Normaliza un audio a −14 LUFS para Spotify y YouTube, −16 para pódcast o −23 para emisión, con techo de pico real. Gratis y sin subir el archivo.',
  tagline: 'Mide la sonoridad de tu audio y llévala al nivel que pide cada plataforma.',
  short: 'Mide la sonoridad en LUFS y lleva el audio al nivel de Spotify, YouTube o un pódcast.',
  keywords: [
    'normalizar audio',
    'normalizar audio online',
    'normalizar audio lufs',
    'nivelar el volumen de un audio',
    'normalizar audio mp3 online',
    'normalizar a -14 lufs',
    'normalizacion de audio',
  ],
  steps: [
    'Arrastra tu archivo a la página. Se mide al momento con el algoritmo ITU-R BS.1770-4, y el panel muestra la sonoridad integrada, el rango de sonoridad y el pico real.',
    'Elige la plataforma de destino, o fija a mano un objetivo en LUFS si trabajas con unas especificaciones propias.',
    'Deja el techo de pico real en −1 dBTP salvo que tengas un motivo para cambiarlo. Protege de los picos entre muestras que solo aparecen cuando el archivo se codifica.',
    'Lee la línea de resumen. Indica la ganancia exacta que se va a aplicar y dice claramente cuándo el techo la detiene antes de llegar a tu objetivo.',
    'Pulsa «Descargar normalizado». Normalizar aplica una sola ganancia fija a todo el archivo, así que el equilibrio y la dinámica de la grabación no cambian.',
  ],
  faq: [
    {
      q: '¿Qué mide realmente el LUFS?',
      a: 'La sonoridad promediada a lo largo de todo el programa, ponderada para parecerse al oído humano y no al voltaje sin más. La señal pasa por un filtro de ponderación K, se divide en bloques de 400 ms que se solapan, y los bloques silenciosos se descartan para que las pausas y los finales que se desvanecen no bajen la cifra. El resultado es un solo número que sigue lo fuerte que suena algo.',
    },
    {
      q: '¿Qué objetivo debo usar?',
      a: 'La música para Spotify, Apple Music, YouTube, Amazon Music o Tidal va a −14 LUFS. Los pódcast van a −16 LUFS. La emisión según EBU R128 va a −23 LUFS. Si no estás seguro y el audio va a internet, −14 LUFS con un techo de −1 dBTP es la opción segura.',
    },
    {
      q: '¿Qué pasa si entrego algo más fuerte que el objetivo?',
      a: 'La plataforma lo baja. Todos los servicios grandes lo miden al recibirlo y aplican una ganancia fija al reproducirlo, así que un máster a −8 LUFS suena exactamente al mismo volumen que uno a −14 LUFS. La única diferencia es que sacrificaste rango dinámico para llegar a −8 y no recibiste nada a cambio.',
    },
    {
      q: '¿Por qué la herramienta aplicó menos ganancia de la necesaria para llegar al objetivo?',
      a: 'Porque el techo de pico real la detuvo antes. Subir a −14 LUFS un archivo bajo pero con picos puede llevar esos picos por encima de 0 dBTP, así que la ganancia se limita a lo que lo mantiene bajo el techo, y el resumen te dice dónde quedó el archivo en realidad. Si necesitas la cantidad completa, comprime o limita antes los picos y luego normaliza.',
    },
    {
      q: '¿Qué es el pico real y por qué es más alto que el pico que muestra mi editor?',
      a: 'Tu editor suele mostrar el pico de muestra: el valor más alto guardado. El pico real estima la forma de onda entre las muestras, que el convertidor digital a analógico reconstruye y que puede subir por encima de todas las muestras de las que sale. Esta herramienta sobremuestrea cuatro veces para encontrarlo, y por eso un archivo que parece seguro a −0,2 dBFS puede marcar +0,3 dBTP.',
    },
    {
      q: '¿Normalizar cambia la dinámica de mi grabación?',
      a: 'No. La normalización de sonoridad es una sola multiplicación aplicada igual a todas las muestras, así que la diferencia entre los momentos más fuertes y los más suaves queda exactamente igual. Lo que cambia la dinámica es la compresión, que es otra herramienta. El rango de sonoridad del panel se muestra antes y sigue igual después.',
    },
    {
      q: '¿Es la misma medida que usan las plataformas?',
      a: 'Es el mismo estándar: ITU-R BS.1770-4, con ponderación K, bloques de 400 ms con un solapamiento del 75 por ciento, y las dos puertas, la absoluta de −70 LUFS y la relativa de −10 LU. Las lecturas deberían quedar a pocas décimas de LU de cualquier medidor que cumpla la norma. Aquí el pico real usa un sobremuestreo de 4×, y algunos medidores usan 8×, así que esa cifra puede variar en una o dos décimas.',
    },
  ],
  ui: {
    suffix: 'normalizado',
    action: 'Descargar normalizado',
    title: 'Medición',
    titleHint: 'ITU-R BS.1770-4, el mismo algoritmo que usan las plataformas.',
    tableCaption: 'Mediciones de sonoridad del archivo cargado',
    colMeasurement: 'Medida',
    colValue: 'Valor',
    colMeaning: 'Qué te indica',
    integrated: 'Sonoridad integrada',
    integratedMeaning: 'Lo fuerte que suena el archivo entero',
    range: 'Rango de sonoridad',
    rangeMeaning: 'Cuánto varía el nivel a lo largo del archivo',
    truePeak: 'Pico real (true peak)',
    truePeakMeaning: 'El punto más alto tras la reconstrucción',
    samplePeak: 'Pico de muestra',
    samplePeakMeaning: 'El valor más alto que hay guardado',
    platform: 'Plataforma',
    presetSpotify: 'Spotify, −14 LUFS',
    presetApple: 'Apple Music, −14 LUFS',
    presetYoutube: 'YouTube, −14 LUFS',
    presetAmazon: 'Amazon Music, −14 LUFS',
    presetTidal: 'Tidal, −14 LUFS',
    presetPodcast: 'Pódcast, Apple y Spotify, −16 LUFS',
    presetAes: 'Recomendación AES para streaming, −16 LUFS',
    presetEbu: 'Emisión, EBU R128, −23 LUFS',
    presetCustom: 'Objetivo personalizado',
    platformHint: 'Al elegir una plataforma se fijan el objetivo y su techo de pico.',
    targetLoudness: 'Sonoridad objetivo',
    targetAria: 'Sonoridad objetivo en LUFS',
    ceiling: 'Techo de pico real',
    ceilingAria: 'Techo de pico real en dBTP',
    ceilingHint: 'La ganancia se detiene aquí aunque no se llegue al objetivo.',
    planTitle: 'Qué se va a aplicar',
    waiting: 'Esperando un archivo.',
    limitedTitle: 'El techo de pico limitó la ganancia',
    markBroadcast: 'Emisión',
    markPodcast: 'Pódcast',
    markStreaming: 'Streaming',
    axisLoudness: 'Sonoridad',
    axisTruePeak: 'Pico real',
    axisCeiling: 'techo',
    short: 'faltan {n} LU',
    measuringLoudness: 'Midiendo la sonoridad',
    measuringPlan: 'Midiendo el archivo. La ganancia se calcula a partir de eso.',
    silent: 'Este archivo está en silencio, así que no hay nada que normalizar.',
    plan:
      '{gain} de ganancia, que deja el archivo en {level} con un pico real de {peak}. El rango de sonoridad de {range} LU no cambia: es una sola ganancia fija, no compresión.',
    limitedDetail:
      'Llegar a {target} necesita {wanted}, que llevaría el pico real a {peak}, por encima de tu techo. Solo se aplica {applied}, así que el archivo queda {short} LU por debajo del objetivo. Para conseguir el resto, comprime o limita antes los picos y vuelve a normalizar.',
  },
  prose: `<h2>Qué mide la sonoridad integrada</h2>
<p>LUFS significa unidades de sonoridad relativas a la escala completa (Loudness Units relative to Full Scale), y la cifra que muestra esta herramienta es <strong>integrada</strong>: un solo número para todo el programa, de la primera muestra a la última. Sale del algoritmo ITU-R BS.1770-4, que hace tres cosas que un medidor de nivel normal no hace. Aplica la ponderación K, una pareja de filtros que recorta los graves profundos y realza la zona de presencia, porque un retumbo de 40 Hz y una voz a 3 kHz con el mismo nivel eléctrico no suenan igual de fuertes para una persona. Trabaja en bloques de 400 milisegundos que se solapan, no instante a instante. Y aplica puertas: los bloques por debajo de −70 LUFS se descartan, y después también los que quedan más de 10 LU por debajo de la media de lo restante, para que las pausas entre frases y el final que se desvanece no bajen la cifra.</p>
<p>Esas puertas son la razón de que la sonoridad integrada coincida con lo que la gente dice oír, y de que sustituyera a la normalización por pico en todos los sitios importantes. Un medidor de pico describe una sola muestra, el instante más fuerte de un archivo de cuarenta millones, y no dice nada del resto. Dos pistas pueden llegar las dos a −0,1 dBFS de pico, una un máster pop muy limitado y otra una grabación de piano solo, y aun así diferenciarse en 12 LU en lo fuerte que suenan. Cuando los servicios empezaron a reproducir seguido material de miles de fuentes, igualar los picos dejó de servir. Para medir sin cambiar nada, usa el <a href="/loudness-meter">medidor LUFS</a>, y consulta los niveles de cada plataforma en <a href="/loudness-targets">esta tabla de objetivos</a>.</p>
<h2>Por qué entregar más fuerte que el objetivo no sirve de nada</h2>
<p>Todas las plataformas grandes miden tu archivo al recibirlo y aplican una ganancia fija al reproducirlo para dejarlo en su objetivo. Si entregas un máster a −8 LUFS a un servicio con objetivo de −14, no suena 6 dB más fuerte que los demás: suena a −14, con 6 dB de atenuación. Todo lo que sacrificaste para llegar a −8, los transitorios que limitaste y el rango dinámico que comprimiste, se ha perdido sin darte nada a cambio. Te queda una versión más plana y más cansada de tu propia mezcla, que suena al mismo volumen que la versión que no aplastaste.</p>
<p>Lo contrario es más seguro de lo que mucha gente cree. Las plataformas suben el material bajo además de bajar el fuerte, aunque varias no suben una pista si eso lleva su pico real por encima de su techo. Ese es justo el caso que indica esta herramienta: cuando el techo detiene la ganancia antes de tiempo, el archivo queda por debajo del objetivo a propósito, y la plataforma termina el trabajo al reproducirlo.</p>
<h2>Pico real frente a pico de muestra</h2>
<p>Un archivo digital guarda muestras, no una forma de onda. La forma de onda es lo que un convertidor reconstruye entre esas muestras de camino al altavoz, y esa reconstrucción puede subir por encima de la muestra más alta de la que sale. Un archivo cuyo valor más alto marca −0,2 dBFS puede llegar a +0,4 dBTP al reproducirse, y un codificador con pérdida lo sube todavía más, porque MP3 y AAC no se decodifican exactamente a las muestras que recibieron. Esta herramienta sobremuestrea cuatro veces para estimar el pico entre muestras. Mantener el techo en −1 dBTP cuesta un decibelio que nadie va a oír y evita la distorsión que, si no, solo aparece después de codificar, en el equipo de otra persona. Si solo quieres que el audio suene más fuerte sin un objetivo concreto, usa la herramienta para <a href="/volume-booster">subir el volumen de un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
