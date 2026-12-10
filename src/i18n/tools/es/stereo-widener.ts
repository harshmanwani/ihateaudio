import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-widener.strings';

export default {
  slug: 'stereo-widener',
  name: 'Ampliar la imagen estéreo (stereo widener)',
  title: 'Stereo widener online gratis: amplía la imagen estéreo',
  description:
    'Stereo widener online: abre o estrecha la imagen estéreo de una mezcla y comprueba cuánto se pierde en mono. Gratis y sin subir el archivo.',
  tagline: 'Abre o estrecha el estéreo de una mezcla, sin perder de vista cómo suena en mono.',
  short: 'Abre o estrecha la imagen estéreo de una mezcla y comprueba cómo suena en mono.',
  keywords: [
    'stereo widener',
    'stereo widener online',
    'ampliar la imagen estéreo',
    'ampliar imagen estereo',
    'abrir el estéreo',
    'abrir el estereo',
    'ensanchar estéreo',
    'mid side',
  ],
  steps: [
    'Suelta un archivo estéreo en la página. La herramienta necesita dos canales que sean distintos entre sí. Un archivo mono no tiene nada que ampliar, y la herramienta te lo dirá.',
    'Mueve el control de anchura. 1 es el original, por encima de 1 los laterales se abren hacia fuera y 0 lleva toda la mezcla al centro.',
    'Mira la línea debajo del control: indica cuánto sonido desaparece cuando el resultado se suma a mono, que es lo que pasa en casi todos los altavoces de teléfono y altavoces inteligentes.',
    'Reproduce el resultado debajo de los controles para oír el cambio, reduce la anchura hasta que la imagen sea amplia pero el centro siga firme, y descarga.',
  ],
  faq: [
    {
      q: '¿Qué multiplica exactamente el número de anchura?',
      a: 'La señal lateral. La herramienta reconstruye el archivo como un canal central (todo lo que los dos canales tienen en común) y un canal lateral (aquello en lo que se diferencian), multiplica el lateral por la anchura y vuelve a construir izquierdo y derecho. A 1 el lateral no cambia y el archivo es, en la práctica, idéntico al original. A 0 el lateral desaparece. A 3 tiene el triple de su nivel original respecto al centro.',
    },
    {
      q: '¿Por qué mi mezcla suena hueca cuando se reproduce en mono?',
      a: 'Porque la suma a mono junta los dos canales, y todo lo que estaba en la señal lateral aparece en ellos igual y con signo contrario, así que se anula por completo. Ampliar no cambia el volumen de la versión mono. Cambia cuánto del sonido total está en la parte que va a desaparecer. Esa diferencia entre la versión estéreo y la mono es lo que mide la lectura debajo del control.',
    },
    {
      q: '¿Dónde va a oír la gente esto en mono?',
      a: 'En más sitios de los que crees. Todos los altavoces de teléfono, casi todos los altavoces Bluetooth portátiles, los altavoces inteligentes de un solo cono, los altavoces de portátil tan juntos que se comportan como una sola fuente, los sistemas de techo de supermercados y cafeterías, y la señal de los subgraves de cualquier equipo de discoteca. Si una pista va a acabar en redes sociales, cuenta con que una gran parte del público la oirá sumada a mono.',
    },
    {
      q: 'El control no hace nada con mi archivo. ¿Qué pasa?',
      a: 'Seguramente el archivo es mono duplicado: dos canales con el mismo audio, algo habitual cuando una grabación mono se exporta como estéreo. Si los canales son idénticos, la señal lateral es silencio, y silencio multiplicado por tres sigue siendo silencio. La herramienta lo detecta y te lo dice al cargar el archivo.',
    },
    {
      q: '¿Anchura 0 es lo mismo que la herramienta de estéreo a mono?',
      a: 'Suena igual, pero no es el mismo archivo. Con anchura 0 te quedan dos canales con el mismo audio, así que la exportación sigue ocupando lo de un estéreo. La herramienta para convertir estéreo a mono produce un archivo de un solo canal de verdad, que ocupa más o menos la mitad y es la opción correcta para grabaciones de voz y pódcast.',
    },
    {
      q: '¿Por qué el archivo distorsiona al ampliarlo?',
      a: 'El canal izquierdo reconstruido es el central más el lateral escalado, así que triplicar el lateral puede llevar un pico por encima del máximo aunque ninguno de los canales originales lo hiciera. Las muestras que pasarían del techo se recortan, y eso se oye como un crujido en los pasajes más fuertes. El aviso debajo del control aparece cuando la anchura actual va a saturar, y bajar el nivel del original antes de ampliar lo evita.',
    },
    {
      q: '¿Cuánto puedo ampliar antes de que suene mal?',
      a: 'En música, el margen útil suele estar entre 1,2 y 1,5. A partir de ahí el centro (donde suelen estar la voz principal, el bombo y el bajo) empieza a sonar vaciado, y con auriculares la mezcla suena desenfocada y con problemas de fase. La señal es que la pista impresiona durante diez segundos y cansa al cabo de un minuto.',
    },
  ],
  ui: {
    suffix: 'ancho',
    width: 'Anchura',
    widthHint: '1 es el original. Por debajo de 1 se estrecha hacia el centro.',
    correlation: 'Correlación',
    corrNegative:
      'Por debajo de cero los canales están en parte fuera de fase. Todo lo que sume esto a mono (el altavoz de un teléfono, el equipo de una discoteca, un altavoz Bluetooth) anulará parte de la mezcla.',
    corrVeryWide:
      'Muy ancho. Aguanta en mono, pero el centro queda delgado y la imagen está cerca del punto en el que deja de sostenerse.',
    corrMono:
      'En la práctica es mono: casi todo está en el centro, así que hay poca señal lateral que ampliar.',
    corrHealthy:
      'Una imagen estéreo sana. El centro se mantiene firme y la suma a mono conserva la mezcla.',
    monoTitle: 'Este archivo es mono',
    monoBody:
      'No hay señal lateral que ampliar, así que los controles están desactivados. Convierte antes el archivo a estéreo, o usa la herramienta de audio 8D, que crea una imagen estéreo a partir de una fuente mono en lugar de estirar una que ya existe.',
    dualMonoTitle: 'Los dos canales son idénticos',
    dualMonoBody:
      'Es un archivo mono duplicado: dos canales con el mismo audio. La señal lateral es silencio, y multiplicar silencio no tiene efecto, así que ampliar no puede hacer nada con él.',
    stereoWidth: 'Anchura estéreo',
    stereoWidthNum: 'Multiplicador de anchura estéreo',
    jumpTo: 'Ir a',
    presetMono: 'Mono',
    presetOriginal: 'Original',
    presetWide: 'Ancho',
    monoLoss: 'Sumado a mono, se pierden {n} dB de lo que oye alguien en estéreo.',
    clipWarning:
      'Con esta anchura los picos más fuertes llegan a {level} por encima del máximo y se recortarán. Baja la anchura, o reduce el nivel con la herramienta de volumen antes de ampliar.',
  },
  prose: `<h2>Central y lateral: las dos señales que hay en todo archivo estéreo</h2>
<p>Un archivo estéreo se guarda como un canal izquierdo y uno derecho, pero esa no es la única forma de describirlo. Si sumas los dos y divides entre dos obtienes el <strong>central</strong> (mid): todo aquello en lo que coinciden los dos canales, que en una mezcla típica es la voz principal, el bombo, la caja y el bajo. Si restas uno del otro y divides entre dos obtienes el <strong>lateral</strong> (side): todo aquello en lo que no coinciden, que es la reverb, la sala, los sintetizadores abiertos y las guitarras panoramizadas a los lados. Juntos contienen exactamente la misma información que izquierdo y derecho, y cada pareja se puede reconstruir a partir de la otra sin perder nada.</p>
<p>Ese es todo el mecanismo de este stereo widener. El archivo se convierte en central y lateral, el lateral se multiplica por la anchura, y el izquierdo y el derecho se reconstruyen como central más lateral y central menos lateral. Si subes el multiplicador, las diferencias entre canales se exageran, y el oído lo percibe como una imagen más amplia. Si lo pones a cero, el lateral desaparece y queda el central en los dos canales: un archivo centrado que suena a mono. No se retrasa nada, no se invierte la fase de nada y no se añade nada; lo único que cambia es la proporción entre lo que los canales comparten y lo que no. Si tu archivo es mono, esta herramienta no puede hacer nada con él: usa la de <a href="/8d-audio-maker">audio 8D</a>, que crea una imagen estéreo desde cero.</p>
<h2>Compatibilidad con mono, y por qué sigue importando</h2>
<p>La aritmética tiene una trampa. Una suma a mono es izquierdo más derecho, y la señal lateral aparece en ellos con signos opuestos, así que se anula del todo. Lo que hayas empujado a los laterales no suena más bajo en mono: desaparece. Por eso ampliar nunca hace que la versión mono suene más fuerte o más grande; solo agranda la diferencia entre lo que oye quien escucha en estéreo y quien escucha en mono.</p>
<p>Sería un detalle teórico si la reproducción en mono fuera rara, y no lo es. Los altavoces de teléfono, casi todos los altavoces Bluetooth portátiles y los altavoces inteligentes de un solo cono son mono. Las tiendas y los gimnasios usan sistemas de techo en mono, y los equipos de discoteca suman los graves antes de enviarlos a los subgraves, porque dos subgraves con graves distintos se pelean en la sala.</p>
<p>La lectura debajo del control lo hace concreto: compara el nivel de la suma a mono con el resultado estéreo a la anchura actual. Menos de un decibelio es normal en una mezcla comercial. Cuatro o cinco significan que la mitad de la energía percibida de la pista está en material que el altavoz de un teléfono nunca reproducirá.</p>
<h2>Cuánto ampliar, y cuándo ir en la otra dirección</h2>
<p>En música funcionan las cantidades pequeñas. Entre 1,1 y 1,4 la imagen se abre sin que el centro pierda firmeza. A partir de 1,5 la voz y el bajo empiezan a sonar vaciados y toda la pista suena con problemas de fase en auriculares: impresiona unos segundos y cansa al cabo de un minuto. El extremo del rango está para efectos buscados, no para masterizar.</p>
<p>Estrechar es la dirección que más se olvida. Bajar la anchura a 0,7 u 0,8 compacta una mezcla grabada con micrófonos muy separados y a menudo hace que suene mejor en altavoces pequeños. Para la voz hablada casi siempre es lo correcto: una voz va en el centro, y cualquier apertura es sonido de sala que preferirías no tener. Para la voz, plantéate ir hasta un archivo mono de verdad con la herramienta para <a href="/stereo-to-mono">convertir estéreo a mono</a>: mismo resultado y la mitad de tamaño.</p>`,
} satisfies ToolLocale<Ui>;
