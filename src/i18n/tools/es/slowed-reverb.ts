import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/slowed-reverb.strings';

export default {
  slug: 'slowed-reverb',
  name: 'Slowed + reverb online',
  title: 'Slowed and reverb online gratis, sin registro',
  description:
    'Haz versiones slowed and reverb de cualquier canción en tu navegador: un control para la velocidad y la reverb. Gratis, sin registro y sin marca de agua.',
  tagline: 'Ralentiza una canción y añade reverb con un solo control.',
  short: 'Convierte cualquier canción en una versión slowed + reverb con un solo control.',
  keywords: [
    'slowed and reverb',
    'slowed reverb online',
    'slowed and reverb maker',
    'slowed and reverb generator',
    'canción lenta con reverb',
    'cancion lenta con reverb',
    'super slowed',
  ],
  steps: [
    'Suelta la canción en la página. Se lee directamente desde tu dispositivo. No se sube nada, así que no hay cola de espera ni marca de agua.',
    'Elige un ajuste rápido o mueve el control Intensidad. Un solo control mueve la ralentización y la reverb a la vez, que es como se comportan los dos ajustes en este estilo.',
    'Pulsa Escuchar para procesarla y reproduce el resultado debajo de los controles. Escucha un estribillo y no la intro, porque es ahí donde primero se nota el exceso de reverb.',
    'Abre Controles avanzados si quieres separar los dos efectos: la velocidad por un lado, la cantidad de reverb por otro, y cuánto dura la cola.',
    'Descarga en MP3. El archivo conserva el nombre de la canción con -slowed-reverb.mp3 al final y está listo para llevarlo a un editor de video.',
  ],
  faq: [
    {
      q: '¿Qué convierte una canción en «slowed and reverb»?',
      a: 'Dos cosas y nada más. La pista se reproduce a un 80 o 90 % de su velocidad original, lo que baja el tono dos o tres semitonos como consecuencia, y se mezcla con reverb para desdibujar los bordes y hacer que suene en una sala grande y vacía. Todo lo demás que se suele añadir (más bajos, ruido de vinilo, sonido apagado) es decoración encima de esos dos pasos.',
    },
    {
      q: '¿El tono debe bajar o lo mantengo?',
      a: 'Debe bajar. La voz más grave es el sonido que buscas, no un fallo que haya que corregir. Esta herramienta ralentiza el audio a la manera clásica, como un disco a la velocidad equivocada, así que el tono baja con el tempo. Si mantienes el tono y solo estiras el tiempo, obtienes algo que suena procesado con cuidado y no nostálgico, que es lo contrario del efecto.',
    },
    {
      q: '¿Qué velocidad usan la mayoría de las versiones?',
      a: 'El punto de referencia está en 0,85x: lo bastante lento para notarse en los dos primeros segundos, sin que la voz empiece a arrastrarse. 0,9x suena sutil y funciona bien debajo de un video en el que alguien habla. Por debajo de 0,8x la voz empieza a emborronarse y la pista parece de otro género; ahí viven las versiones «deep» y «super slowed».',
    },
    {
      q: '¿Cuánta reverb es demasiada?',
      a: 'Fíjate en las consonantes. Cuando dejas de oír con claridad el final de las palabras, la mezcla de reverb es demasiado alta para esa canción. Las pistas con mucho espacio vacío aguantan un 45 % y una cola larga; una mezcla densa con muchas capas suele desmoronarse por encima de un 30 %, porque la reverb no tiene dónde colocarse y solo sube el ruido de fondo.',
    },
    {
      q: '¿Por qué el archivo exportado dura más que el original?',
      a: 'Los dos efectos añaden duración. Ralentizar a 0,85x alarga la canción un 18 % por sí solo, y la cola de la reverb tiene que seguir sonando después de la última nota para no cortarse a mitad. Una canción de tres minutos a 0,85x con una cola de tres segundos sale con unos tres minutos y medio.',
    },
    {
      q: '¿Puedo aplicar solo uno de los dos efectos?',
      a: 'Sí. Abre Controles avanzados: con la mezcla de reverb a 0 tienes una ralentización simple, y con la velocidad a 1,00 tienes solo reverb. Si lo que quieres es solo reverb, la herramienta para añadir reverb a un audio te da más control sobre la sala que esta página.',
    },
    {
      q: '¿Una versión slowed evita una reclamación de copyright en TikTok o YouTube?',
      a: 'No cuentes con ello. Los sistemas automáticos de detección reconocen cambios de tono y de velocidad desde hace años, y las versiones slowed se detectan a menudo. Que una coincidencia acabe en silencio, en reclamación o en nada depende de lo que haya decidido el titular de los derechos para esa grabación, no de cuánto la hayas ralentizado.',
    },
  ],
  ui: {
    suffix: 'slowed-reverb',
    intensity: 'Intensidad',
    intensityHint: 'Un solo control para la ralentización y la reverb.',
    howSlowed: 'Cuánto se ralentiza',
    intensityNum: 'Intensidad de 0 a 100',
    presets: 'Ajustes rápidos',
    presetSubtle: 'Sutil, 0,92x con reverb ligera',
    presetClassic: 'Slowed clásico, 0,85x con reverb media',
    presetDeep: 'Slowed profundo, 0,80x con mucha reverb',
    levelBarely: 'Casi nada',
    levelSubtle: 'Sutil',
    levelClassic: 'Clásico',
    levelDeep: 'Profundo',
    levelVeryDeep: 'Muy profundo',
    newLength: 'Duración nueva',
    dropHint: 'El tono baja con la velocidad.',
    dropNone: 'Sin ralentización. El tono se queda igual.',
    dropAmount: 'El tono baja unos {n} semitonos. Antes: {time}.',
    runLabel: 'Escuchar',
    runBusy: 'Procesando',
    runHint:
      'Ralentizar y añadir reverb a una canción entera es un cálculo pesado, así que se hace cuando lo pides. La descarga funciona en los dos casos.',
    runDone: 'Listo. La versión slowed tiene su propio reproductor debajo; el original sigue arriba.',
    previewLabel: 'Slowed + reverb',
    advancedShow: 'Controles avanzados',
    advancedHide: 'Ocultar controles avanzados',
    advanced: 'Avanzado',
    advancedHint: 'Al mover Intensidad cambian estos tres. Si editas uno aquí, tu valor tiene prioridad.',
    speed: 'Velocidad',
    speedNum: 'Multiplicador de velocidad de reproducción',
    reverbMix: 'Mezcla de reverb',
    reverbMixNum: 'Porcentaje de mezcla de reverb',
    tailLength: 'Duración de la cola',
    tailLengthNum: 'Duración de la cola de reverb en segundos',
  },
  prose: `<h2>De dónde viene este sonido</h2>
<p>Ralentizar discos no es un invento de TikTok. DJ Screw ya lo hacía en Houston a principios de los noventa: bajaba las cintas casi hasta arrastrarse y creó el estilo chopped and screwed que marcó a una generación del rap del sur de Estados Unidos. El vaporwave retomó la idea en los años 2010 y la aplicó al pop y la música lounge antiguos. La versión concreta «slowed + reverb», una canción normal ralentizada un quince por ciento y ahogada en reverb de sala, publicada entera, se extendió por SoundCloud y YouTube hacia 2016 y después se convirtió en una de las formas habituales de crear ambiente en el video corto.</p>
<p>Esta página hace las dos cosas a la vez con un solo control. Si solo quieres la reverb, sin ralentizar, usa la herramienta para <a href="/reverb-adder">añadir reverb a un audio</a>; si quieres el efecto contrario, más rápido y más agudo, prueba a <a href="/nightcore-maker">hacer nightcore</a>.</p>
<p>Todas estas versiones tienen algo en común: el tono baja. Ese es el objetivo. Una voz un par de semitonos más grave suena más pesada, más cansada, más lejana. La reverb hace el resto: saca la grabación de tus auriculares y la lleva a una sala en la que tú estás al fondo. Juntas convierten una canción conocida en algo que suena recordado más que tocado.</p>
<h2>Qué hacen los controles con el audio</h2>
<p>La velocidad es un cambio real de la velocidad de reproducción, la misma operación que un tocadiscos que gira lento. A 0,85x cada frecuencia de la grabación baja al 85 % de su valor, una caída de unos 2,8 semitonos, algo menos que una tercera menor. A 0,8x son unos 3,9 semitonos, cerca de una tercera mayor. Nada se estira ni se reconstruye, así que no hay artefactos de procesado: es simplemente una versión más grave y más larga del mismo archivo.</p>
<p>La reverb es por convolución. Una ráfaga corta de ruido que decae y se oscurece poco a poco sustituye a la respuesta de una sala, y cada muestra de tu canción pasa a través de ella. <em>Mezcla de reverb</em> fija cuánta señal con efecto se mezcla con la pista original. Un 20 % sugiere espacio; un 45 % ya suena a cueva. <em>Duración de la cola</em> fija cuánto tiempo sigue sonando la sala después de que un sonido se detiene. Las colas largas van bien con canciones lentas y con poco contenido; todo lo que esté muy cargado necesita una cola corta, o la reverb de un compás se seguirá oyendo en el siguiente.</p>
<h2>Cómo conseguir una versión que suene bien, no solo lenta</h2>
<p>El error más común es pensar que en los dos controles más es mejor. Por encima de un 45 % la reverb deja de sonar a ambiente y empieza a sonar a mala grabación en una sala, porque las consonantes que llevan las palabras quedan enterradas bajo la cola. Si la voz pierde claridad, baja la mezcla antes de subir la velocidad. La ralentización hace la mayor parte del trabajo y la reverb solo la acompaña.</p>
<p>El audio ralentizado también sale más bajo, en parte porque la reverb reparte la energía en el tiempo. Si el resultado suena débil al lado del original, pásalo después por la herramienta para <a href="/audio-normalizer">normalizar audio</a> en lugar de añadir más efecto. Y escucha la vista previa antes de decidir: un ajuste que suena perfecto en la intro suele ser excesivo cuando entra el arreglo completo.</p>`,
} satisfies ToolLocale<Ui>;
