import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/m4a-converter.strings';

export default {
  slug: 'convertir-a-m4a',
  name: 'Convertir a M4A',
  title: 'Convertir a M4A (AAC) online: MP3, WAV y FLAC a M4A',
  description:
    'Convierte MP3, WAV, FLAC u OGG a M4A con AAC, el formato de Apple Music, en tu navegador. Gratis, sin registro y sin subir el archivo a ningún servidor.',
  tagline: 'Pasa cualquier audio a M4A con AAC: más calidad que un MP3 con la misma tasa de bits.',
  short: 'Pasa MP3, WAV o FLAC a M4A con AAC, más eficiente que el MP3.',
  keywords: [
    'convertir a m4a',
    'convertir mp3 a m4a',
    'convertir audio mp3 a m4a',
    'convertidor m4a',
    'convertir wav a m4a',
    'convertir a aac',
    'convertidor aac',
  ],
  steps: [
    'Suelta un archivo MP3, WAV, FLAC, OGG u Opus en la página. Se decodifica en tu navegador, no se envía a ningún sitio.',
    'Elige una tasa de bits en la barra de exportación. Un AAC a 128 kbps tiene más o menos la calidad de un MP3 a 192 kbps, así que normalmente puedes bajar un escalón respecto a lo que elegirías para MP3.',
    'Pulsa «Convertir a M4A». El primer M4A de tu sesión descarga el codificador AAC, de unos 31 MB, y la página lo muestra como un paso de progreso aparte.',
    'Una vez cargado, el codificador se queda en memoria, así que las siguientes exportaciones a M4A empiezan al momento.',
  ],
  faq: [
    {
      q: '¿Qué diferencia hay entre M4A, MP4, M4B y M4R?',
      a: 'Ninguna en la estructura. Son el mismo contenedor MPEG-4 con extensiones distintas que indican qué lleva dentro. M4A significa solo audio. MP4 suele indicar que también lleva video. M4B es un audiolibro, y los reproductores guardan la posición. M4R es un tono de llamada, lo único que iOS acepta para eso. M4P es una compra cifrada con FairPlay y nada puede convertirla.',
    },
    {
      q: '¿El AAC es de verdad mejor que el MP3, o es marketing?',
      a: 'Es mejor de forma medible, y las razones están en su diseño. El AAC usa un único banco de filtros MDCT limpio, mientras que el MP3 usa un diseño híbrido que deja escapar energía entre bandas; tiene modelado temporal del ruido para frenar el preeco en los ataques secos; y no está obligado a ser compatible con un estándar de 1991. En pruebas de escucha, el AAC a 128 kbps aguanta frente al MP3 a 160 o 192 kbps.',
    },
    {
      q: '¿Un M4A se reproduce en Android y Windows?',
      a: 'Sí. La decodificación de AAC viene integrada en todas las versiones de Android y Windows que alguien sigue usando, y en todos los navegadores, consolas y reproductores de streaming actuales. La brecha de compatibilidad de los años 2000 ya se cerró. Solo quedan fuera los reproductores MP3 baratos y las radios de coche de antes de 2010, más o menos.',
    },
    {
      q: '¿Convierto mi biblioteca de MP3 a M4A para ahorrar espacio?',
      a: 'No. El AAC comprime mejor que el MP3 una grabación original, pero tus MP3 ya no son originales. Volver a codificarlos suma una segunda generación de pérdida a la primera, y el resultado suena peor que el MP3 con cualquier tasa de bits que elijas. Convierte a M4A desde originales sin pérdida, o no conviertas.',
    },
    {
      q: '¿El M4A permite reproducción sin pausas?',
      a: 'Sí, y mejor que el MP3. El contenedor MPEG-4 lleva listas de edición e iTunes escribe valores explícitos de retardo del codificador, así que un reproductor compatible sabe exactamente qué muestras son relleno y las salta. Los discos en directo y las sesiones de DJ continuas pasan de una pista a otra sin el pequeño clic que el MP3 suele producir.',
    },
    {
      q: '¿Qué tasa de bits iguala a Apple Music?',
      a: 'Apple Music transmite AAC a 256 kbps, y la iTunes Store vende AAC a 256 kbps desde el cambio a «iTunes Plus» sin DRM en 2007. Elegir 256 aquí iguala lo que Apple considera suficiente para su propio catálogo. 192 es casi lo mismo para casi todo el mundo, y 128 va bien para escuchar sin exigencias en los altavoces de un teléfono o con auriculares.',
    },
    {
      q: '¿Por qué tarda tanto la primera conversión?',
      a: 'Ningún navegador ofrece un codificador AAC a las páginas web, solo un decodificador. Por eso codificar requiere una versión WebAssembly de ffmpeg de unos 31 MB, servida desde este sitio y no desde un tercero. Se descarga una vez por sesión y todos los M4A siguientes son rápidos. MP3 y WAV no necesitan esa descarga.',
    },
  ],
  ui: {
    suffix: 'm4a',
    action: 'Convertir a M4A',
    panelHint:
      'El AAC aguanta mejor que el MP3 con la misma tasa de bits, así que aquí 128 kbps equivalen más o menos a 160–192 kbps en MP3.',
    title: 'Salida AAC',
    titleHint: 'Fija la tasa de bits en la barra de exportación de abajo.',
    noteTitle: 'Una descarga y después va rápido',
    noteText:
      'Los navegadores saben decodificar AAC, pero ninguno sabe codificarlo, así que el primer M4A que creas carga desde este sitio un convertidor de unos 31 MB. Tu audio sigue sin salir de la pestaña. Después, el convertidor se queda en memoria y las siguientes exportaciones empiezan al momento.',
    ruleOfThumb:
      'Como regla general, un AAC un escalón por debajo de tu tasa de bits habitual en MP3 suena más o menos igual: aquí 128 kbps se comparan con un MP3 de 192 kbps, y 256 kbps es lo que transmite Apple Music.',
  },
  prose: `<h2>El AAC se creó para sustituir al MP3, y técnicamente lo consiguió</h2>
<p>El Advanced Audio Coding se estandarizó en 1997 como MPEG-2 Parte 7 y se amplió dos años después en MPEG-4 Parte 3, por un grupo que incluía a Fraunhofer IIS, Dolby, Sony, AT&amp;T y Nokia, varios de los mismos que habían creado el MP3. El encargo era diseñar un códec perceptual moderno sin obligación de ser compatible con nada anterior, y esa libertad se nota. Por eso convertir a M4A desde un original sin pérdida da archivos más pequeños que un MP3 con la misma calidad. Si lo que necesitas es lo contrario, pasar un M4A a MP3, usa la página para <a href="/mp3-converter">convertir a MP3</a>.</p>
<p>El MP3 heredó un banco de filtros polifásico de 32 bandas de las capas MPEG anteriores y le añadió encima una MDCT, un diseño híbrido que deja escapar energía entre bandas vecinas y gasta bits en corregirse a sí mismo. El AAC usa una única MDCT limpia con ventanas de 1024 muestras que pasan a 128 cuando la señal se vuelve percusiva. Añade modelado temporal del ruido, que lleva el ruido de cuantificación a la parte fuerte de un ataque en lugar de extenderlo hacia atrás como preeco. Admite frecuencias de muestreo de 8 kHz a 96 kHz y hasta 48 canales, mientras que el MP3 se queda en 48 kHz y dos canales en la práctica. En resumen, el AAC necesita más o menos dos tercios de la tasa de bits del MP3 para la misma calidad percibida.</p>
<h2>M4A es un nombre de archivo, no un formato</h2>
<p>El archivo que crea esta herramienta es un contenedor MPEG-4 Parte 14, el formato de archivo multimedia base de ISO, que desciende directamente de la estructura .mov de QuickTime de Apple. Todo lo que contiene se organiza en cajas anidadas: una guarda las muestras de audio y otras guardan la descripción de la pista, la tabla de tiempos, la lista de edición y los metadatos.</p>
<p>Apple introdujo la extensión .m4a con iTunes 4 en 2003 solo para que usuarios y programas pudieran distinguir un MP4 de solo audio de uno con video, y la costumbre se quedó. El mismo contenedor con .m4b indica a un reproductor que es un audiolibro y que debe recordar la posición; con .m4r indica a iOS que es un tono de llamada; con .m4p es una compra cifrada con FairPlay. Si cambias una extensión por otra, salvo el DRM, los reproductores suelen aceptarlo. Así funciona exactamente la herramienta para <a href="/ringtone-maker">crear tonos de llamada para iPhone</a>.</p>
<h2>Cuándo elegir otra cosa</h2>
<ul>
<li><strong>MP3</strong>, si el archivo va a una radio de coche o a un reproductor de antes de 2010, o si no quieres pensar en si el aparato de quien lo recibe podrá abrirlo.</li>
<li><strong>OGG Vorbis</strong>, si el audio es un recurso de un proyecto de Unity o Godot, donde es el formato esperado. Tienes la página para <a href="/ogg-converter">convertir a OGG</a>.</li>
<li><strong>Opus</strong>, si el contenido es voz y quieres el archivo más pequeño posible: por debajo de 96 kbps gana al AAC con holgura.</li>
<li><strong>FLAC o ALAC</strong>, si el objetivo es archivar, porque el AAC descarta información para siempre por alta que pongas la tasa de bits.</li>
</ul>
<p>Y no conviertas una biblioteca con pérdida a M4A con la esperanza de recuperar espacio. La ventaja de eficiencia vale para codificar una grabación original. Aplicada a un MP3, comprime los defectos junto con la música y te deja peor que al principio.</p>`,
} satisfies ToolLocale<Ui>;
