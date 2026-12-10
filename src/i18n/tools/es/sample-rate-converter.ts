import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/sample-rate-converter.strings';

export default {
  slug: 'frecuencia-de-muestreo',
  name: 'Cambiar la frecuencia de muestreo',
  title: 'Cambiar frecuencia de muestreo online: 44,1 kHz y 48 kHz',
  description:
    'Cambia la frecuencia de muestreo de un audio a 16 kHz, 44,1 kHz, 48 kHz u otra, con filtro antialiasing. Gratis, en tu navegador y sin subir nada.',
  tagline: 'Convierte un audio a la frecuencia de muestreo que te piden, sin aliasing y sin subirlo a ningún sitio.',
  short: 'Pasa un audio a 16, 44,1 o 48 kHz para un modelo de voz, un CD o un video.',
  keywords: [
    'cambiar frecuencia de muestreo',
    'cambiar frecuencia de muestreo online',
    'cambiar hz de un audio',
    'convertir 48 kHz a 44,1 kHz',
    'convertir 44.1 khz a 48 khz',
    'sample rate',
    'remuestrear audio',
  ],
  steps: [
    'Arrastra tu archivo de audio a la página. Su frecuencia de muestreo actual se lee de la cabecera del archivo y aparece debajo.',
    'Elige la frecuencia que necesita el sistema de destino: 16 kHz para modelos de voz, 44,1 kHz para CD y música, 48 kHz para todo lo que vaya a un video.',
    'Revisa los avisos. Elegir una frecuencia más alta que la original no añade detalle, y la página te lo dice en lugar de dejar que pienses lo contrario.',
    'Pulsa «Convertir y descargar» con WAV o FLAC para conservar exactamente la frecuencia elegida. MP3 solo admite una lista fija de frecuencias y te pasará a la más cercana.',
  ],
  faq: [
    {
      q: '¿Subir la frecuencia de muestreo mejora la calidad?',
      a: 'No. Remuestrear hacia arriba interpola entre muestras que ya existen: inventa valores verosímiles, no recupera nada. Una grabación de 22 kHz convertida a 96 kHz sigue sin tener nada por encima de 11 kHz, porque nada por encima de 11 kHz se grabó nunca. El único motivo para subir la frecuencia es que un programa o un aparato no acepte la más baja.',
    },
    {
      q: '¿Qué frecuencia quieren los modelos de reconocimiento de voz?',
      a: '16 kHz en mono, casi siempre. Whisper y la mayoría de los modelos de voz remuestrean todo a 16 kHz como primer paso interno, así que darles un archivo estéreo de 48 kHz solo les añade trabajo. Convertirlo antes hace el archivo entre tres y seis veces más pequeño sin ningún efecto en la transcripción.',
    },
    {
      q: '¿Por qué 44,1 kHz es un número tan raro?',
      a: 'Viene de las cintas de video. Antes de que existieran grabadoras de audio digital, los ingenieros guardaban el audio digital como si fuera imagen en cintas U-matic, con un adaptador PCM. Con tres muestras por línea útil, 245 líneas a 60 campos por segundo en NTSC y 294 líneas a 50 campos en PAL dan exactamente 44.100 muestras por segundo en los dos sistemas. El estándar del CD lo heredó en 1980 y nunca desapareció.',
    },
    {
      q: '¿Qué es el aliasing y esta herramienta lo evita?',
      a: 'Cuando bajas la frecuencia de muestreo, las frecuencias por encima del nuevo techo no tienen dónde ir y se pliegan hacia abajo, dentro del rango audible, como silbidos y aspereza sin relación armónica. Los buenos conversores aplican antes un filtro paso bajo muy pronunciado para quitarlas, y este también: un filtro sinc con ventana, plano con un margen de 0,05 dB hasta 18 kHz en frecuencias de CD. Lo que queda por encima del nuevo techo se elimina, así que una mezcla brillante llevada a 22,05 kHz pierde su octava más alta, pero no se convierte en ruido.',
    },
    {
      q: '¿Cambiar la frecuencia de muestreo cambia el tono o la duración?',
      a: 'Aquí no. Remuestrear recalcula los valores de las muestras para que el audio dure lo mismo con la nueva frecuencia. Lo que mucha gente tiene en mente es reinterpretar un archivo a otra frecuencia sin recalcularlo, y eso sí cambia el tono y la duración. Eso es lo que hace la herramienta para cambiar la velocidad, que es otra página.',
    },
    {
      q: 'Elegí 96 kHz pero el MP3 salió a 48 kHz. ¿Por qué?',
      a: 'MP3 solo admite nueve frecuencias de muestreo: 8; 11,025; 12; 16; 22,05; 24; 32; 44,1 y 48 kHz. Cualquier otra se remuestrea a la más cercana durante la codificación, y 96 kHz pasa a 48 kHz. Exporta en WAV o FLAC si necesitas conservar la frecuencia exacta; los dos aceptan cualquier frecuencia.',
    },
    {
      q: '¿Qué esperan los motores de videojuegos y los sistemas de telefonía?',
      a: 'Unity y Godot trabajan bien con 44,1 o 48 kHz y a menudo reducen ellos mismos la frecuencia de los efectos cortos para ahorrar memoria. Asterisk y la mayoría de los sistemas de VoIP quieren 8 kHz para los códecs de banda estrecha o 16 kHz para los de banda ancha. Los dispositivos integrados y las bibliotecas de audio para microcontroladores suelen exigir 22,05 kHz o 16 kHz en mono, y rechazan cualquier otra cosa.',
    },
  ],
  ui: {
    suffix: 'remuestreado',
    action: 'Convertir y descargar',
    title: 'Frecuencia de muestreo',
    titleHint: 'Se lee del archivo al cargarlo.',
    readingSpectrum: 'Leyendo el espectro…',
    convertTo: 'Convertir a',
    rate8000: '8 kHz, teléfono, VoIP de banda estrecha',
    rate16000: '16 kHz, modelos de voz, voz de banda ancha',
    rate22050: '22,05 kHz, mitad del CD, audio en dispositivos',
    rate32000: '32 kHz, emisión y DAT de larga duración',
    rate44100: '44,1 kHz, estándar del CD y la música',
    rate48000: '48 kHz, video, cine y audio profesional',
    rate96000: '96 kHz, producción en alta resolución',
    highestFrequency: 'Frecuencia más alta que puede contener',
    nyquist: 'La mitad de la frecuencia de muestreo, es decir, {half} a {rate}.',
    upsampleTitle: 'Esto es subir la frecuencia',
    mp3Title: 'MP3 no admite esta frecuencia',
    ceilingLabel: 'techo de {value} kHz',
    thisFileIs: 'Este archivo está a {rate}.',
    emptyRoom:
      'Este archivo no tiene nada por encima de {half}, así que el espacio extra que da {ceiling} queda vacío. No se pierde nada y no se gana nada.',
    notMoving: 'El techo no cambia, así que el espectro se conserva entero.',
    sharedAbove:
      'El {percent}% de este archivo está por encima de {ceiling}. El conversor lo filtra antes de remuestrear, así que se elimina en lugar de plegarse hacia el rango audible. {verdict}',
    inaudibleLoss: 'A este nivel no se pierde nada audible, por eso la voz se convierte sin problemas.',
    audibleLoss: 'Es suficiente para oír unos agudos más apagados.',
    upsampleText:
      'El archivo se grabó a {source}, así que no tiene nada por encima de {half}. Convertirlo a {rate} interpola muestras nuevas entre las que ya existen. El archivo crece y no gana un detalle que nunca se grabó. Hazlo solo si algo en el siguiente paso exige la frecuencia más alta.',
    mp3Text:
      'MP3 solo admite un conjunto fijo de frecuencias de muestreo, y {rate} no está entre ellas. El codificador volverá a remuestrear el archivo, a {nearest}. Elige WAV o FLAC en la barra de exportación para conservar la frecuencia que elegiste.',
  },
  prose: `<h2>Qué significa realmente el número</h2>
<p>Una grabación digital es una lista de medidas de amplitud tomadas a intervalos fijos. La frecuencia de muestreo es cuántas medidas se toman por segundo, y el teorema de Nyquist y Shannon fija la consecuencia: la frecuencia más alta que una grabación puede representar es exactamente la mitad de su frecuencia de muestreo. A 44,1 kHz el techo está en 22,05 kHz, con margen por encima de los 20 kHz que oye un oído joven y sano. A 8 kHz el techo está en 4 kHz, y por eso en una llamada de teléfono la «s» y la «f» suenan casi igual: la energía que las distingue está por encima de 4 kHz y simplemente no llega.</p>
<p>Todo lo demás sale de ahí. Duplicar la frecuencia no hace el audio el doble de bueno; mueve más arriba un techo que ya estaba por encima de tu oído, y a cambio duplica el espacio y el cálculo. Donde una frecuencia alta sí ayuda es durante la producción, porque los efectos que generan armónicos nuevos, como la distorsión, la saturación o una compresión agresiva, tienen sitio para ellos antes de que se plieguen hacia abajo.</p>
<h2>Por qué las frecuencias estándar son las que son</h2>
<p>Los 44,1 kHz son un resto del hardware de video de los años setenta. No había grabadoras de audio digital, así que los ingenieros usaban un adaptador PCM para escribir audio digital en cintas de video U-matic como si fuera imagen. Tres muestras por línea útil daban 44.100 muestras por segundo tanto en NTSC como en PAL, y cuando se escribió el estándar del Compact Disc en 1980 adoptó la frecuencia en la que ya estaban grabados los másteres.</p>
<p>Los 48 kHz vienen del video y el cine profesionales, donde se dividen bien entre las frecuencias de fotogramas y dejan algo más de margen para los filtros antialiasing; siguen siendo el valor por defecto de cualquier editor de video. Los 32 kHz sirvieron para la emisión y el modo de larga duración del DAT. Los 22,05 kHz, justo la mitad de 44,1, fueron la base del multimedia de los noventa y todavía aparecen en sistemas integrados. Los 16 kHz son la frecuencia de la voz de banda ancha, adoptada por AMR-WB y hoy por casi todos los modelos de reconocimiento de voz, como el que usa la herramienta para <a href="/audio-transcriber">transcribir audio a texto</a>. Y los 8 kHz son la red telefónica, igual desde que llegó la transmisión digital en los años sesenta.</p>
<h2>Lo que cuesta bajar la frecuencia</h2>
<p>Bajar la frecuencia no es gratis. Todo lo que está por encima del nuevo techo hay que quitarlo antes, y si no se quita no desaparece: se pliega hacia el rango audible como tonos sin relación armónica. Un platillo brillante se convierte en un trémolo metálico y las eses en aspereza. Los buenos conversores de frecuencia de muestreo aplican un filtro paso bajo muy pronunciado antes de descartar muestras, justo para evitarlo.</p>
<p>Esta herramienta lo hace. Remuestrea con un filtro sinc con ventana, plano con un margen de 0,05 dB hasta 18 kHz en frecuencias de CD, que elimina lo que la nueva frecuencia no puede contener antes de descartar ninguna muestra. Lo que no puede hacer es conservar esa banda: la música brillante llevada a 22,05 kHz o menos pierde todo lo que hay por encima de unos 10 kHz. Para la voz, las notas de voz y todo lo que vaya a un modelo de transcripción, ahí arriba no hay nada que perder. Si lo que quieres es que el audio suene más rápido o más lento, usa la herramienta para <a href="/speed-changer">cambiar la velocidad de un audio</a>.</p>`,
} satisfies ToolLocale<Ui>;
