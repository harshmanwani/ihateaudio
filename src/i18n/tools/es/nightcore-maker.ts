import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/nightcore-maker.strings';

export default {
  slug: 'hacer-nightcore',
  name: 'Hacer nightcore',
  title: 'Hacer nightcore online gratis, sin marca de agua',
  description:
    'Haz nightcore online: acelera cualquier canción y sube su tono a la vez, como un disco a más velocidad. Gratis, sin registro y sin subir el archivo.',
  tagline: 'Acelera una canción y sube su tono a la vez. Ese es el sonido nightcore.',
  short: 'Acelera una canción y sube su tono para hacer una versión nightcore o sped up.',
  keywords: [
    'hacer nightcore',
    'nightcore maker',
    'hacer nightcore online',
    'canción sped up',
    'cancion sped up',
    'sped up',
    'acelerar canción y subir tono',
  ],
  steps: [
    'Suelta la canción en la página. Se decodifica en la pestaña, así que no hay subida, ni cola, ni marca de agua en el resultado.',
    'Deja la velocidad en 1,25x para el sonido clásico, o elige Sutil o Hiper. La lectura te dice cuánto ha subido el tono y cuánto va a durar la pista.',
    'Reproduce el resultado debajo de los controles. La vista previa es el resultado real: acelerar audio es un cálculo ligero que se hace al momento, así que lo que oyes es lo que se descarga.',
    'Ajusta hasta que la voz quede donde quieres. Hacia 1,2x suena con energía; a 1,4x ya parece otro cantante.',
    'Descarga en MP3 y llévalo directamente a tu editor de video.',
  ],
  faq: [
    {
      q: '¿El nightcore es solo una canción más rápida?',
      a: 'En esencia, sí. Pero más rápida en el sentido de una cinta o un disco que gira de más, así que el tono sube junto con el tempo. Esa unión es lo que produce la voz brillante y ligera en la que se basa el estilo. Si subes el tempo y mantienes el tono, obtienes una versión apresurada del original, no nightcore.',
    },
    {
      q: '¿Qué velocidad es nightcore de verdad?',
      a: 'La mayoría de las versiones clásicas están entre 1,2x y 1,3x, que es donde empieza esta herramienta. Por debajo de 1,15x suena a error de reproducción más que a un estilo buscado. Por encima de 1,4x la voz se adelgaza y los graves desaparecen, algo que algunas personas buscan y la mayoría no.',
    },
    {
      q: '¿Por qué la voz sube si solo cambio la velocidad?',
      a: 'Porque el tono es simplemente cuántas veces se repite la onda por segundo. Si lees las mismas muestras un 25 % más rápido, cada ciclo termina un 25 % antes, y todas las frecuencias de la grabación suben en esa misma proporción. Una velocidad de 1,25x equivale a unos 3,9 semitonos (casi una tercera mayor) para todo a la vez.',
    },
    {
      q: '¿En qué se diferencia de las versiones «sped up» de las plataformas de streaming?',
      a: 'Técnicamente, casi en nada. La mayoría de las versiones sped up oficiales hacen el mismo cambio de velocidad y tono a la vez, con una proporción más suave, a menudo entre 1,1x y 1,2x, y luego se mezclan y masterizan. El nightcore es la versión más antigua y extrema de la misma idea, y lleva consigo la estética de su escena: ilustraciones de anime, una imagen fija y la canción entera en lugar de un fragmento de quince segundos.',
    },
    {
      q: '¿Qué tipo de canciones funcionan mejor?',
      a: 'Todo lo que ya tenga un pulso constante de bombo a negras: eurodance, trance, happy hardcore y casi todo el pop de las dos últimas décadas. El estilo nació de esa música y sus arreglos aguantan que los aceleres. Las baladas lentas y lo que se basa en un batería en directo suelen desmoronarse, porque el ritmo lo tocó una persona a un tempo concreto y no escala.',
    },
    {
      q: '¿Acelerar una canción le quita calidad?',
      a: 'El cambio de velocidad en sí no quita nada. Es un remuestreo directo y no se descarta ningún detalle. La única pérdida es la habitual al decodificar un MP3 y codificar uno nuevo, que no se oye en una sola pasada a 192 kbps o más. Exporta en WAV si vas a seguir editando después.',
    },
    {
      q: '¿Cómo hago la versión contraria?',
      a: 'Ralentizar una canción y bajar su tono es el estilo slowed and reverb, que tiene su propia página en esta web. Algunas personas llaman daycore a la versión solo ralentizada. Es la misma operación con una velocidad por debajo de 1, y la herramienta de slowed + reverb añade el sonido de sala que suele acompañarla.',
    },
  ],
  ui: {
    suffix: 'nightcore',
    title: 'Velocidad nightcore',
    titleHint: 'La velocidad y el tono se mueven juntos: ese es el efecto.',
    rate: 'Velocidad',
    rateNum: 'Multiplicador de velocidad nightcore',
    presets: 'Ajustes rápidos',
    presetSubtle: 'Sutil',
    presetClassic: 'Clásico',
    presetHyper: 'Hiper',
    pitchRise: 'Subida de tono',
    semitonesUp: '+{n} semitonos',
    pitchHint: 'Doce semitonos serían una octava completa.',
    newLength: 'Duración nueva',
    lengthEmpty: 'Carga una pista para ver la duración nueva.',
    lengthWas: 'Antes: {time}.',
  },
  prose: `<h2>De dónde viene el nightcore</h2>
<p>El nombre pertenece a un dúo noruego. En 2002, dos estudiantes, Thomas S. Nilsen y Steffen Ojala Søderholm, montaron un proyecto llamado Nightcore y publicaron una serie de temas de eurodance acelerados y con el tono subido. Era tanto un trabajo de clase como un lanzamiento. Los archivos circularon, la idea sobrevivió al proyecto y, a finales de los 2000, «nightcore» ya no significaba ese dúo sino el tratamiento en sí: tomar una canción, reproducirla más o menos un cuarto más rápido, dejar que las voces suban y publicarla sobre una imagen fija.</p>
<p>Esta página acelera y sube el tono a la vez. Si quieres lo contrario, una versión lenta y grave con sala, usa la herramienta de <a href="/slowed-reverb">slowed + reverb</a>. Si quieres acelerar sin que cambie el tono, usa la de <a href="/tempo-changer">cambiar el tempo sin cambiar el tono</a>.</p>
<p>Durante una larga etapa de YouTube, fue una de las cosas más populares que se podían publicar. Las normas se fijaron (ilustraciones de anime, un fotograma fijo, la canción entera y no un fragmento) y el sonido se extendió mucho más allá del eurodance del que salió. La ola reciente de versiones «sped up» oficiales en las plataformas de streaming es la misma operación, con el control más bajo y un ingeniero de masterización de por medio.</p>
<h2>Por qué acelerar sube el tono</h2>
<p>Una grabación es una lista de valores de muestra y una velocidad a la que leerlos. Si lees la lista más rápido, cada ciclo de la onda termina antes, y todas las frecuencias del archivo suben exactamente en la misma proporción. No es un efecto secundario que haya que corregir: es lo que siempre ha hecho un disco puesto a la velocidad equivocada, y es todo el sonido del nightcore.</p>
<p>La cantidad es fácil de calcular. El tono es logarítmico, así que la subida en semitonos es doce veces el logaritmo en base dos de la velocidad. A 1,15x son unos 2,4 semitonos. A 1,25x son 3,9, algo menos que una tercera mayor. A 1,4x son 5,8, casi una cuarta justa. Duplicar la velocidad sería una octava completa, y por eso todo lo que pasa de 1,5x deja de sonar como una versión rápida de la canción y empieza a sonar como otra grabación.</p>
<p>Lo otro que se mueve son los <strong>formantes</strong>, las resonancias fijas de la garganta y la boca del cantante que le dicen a tu oído lo grande que es la persona. En una voz real se quedan quietas cuando cambia la nota. Aquí suben con todo lo demás, y tu oído interpreta el resultado como un cantante más pequeño y más joven. Esa impresión es buena parte de lo que define el estilo, y es justo lo que eliminaría un estiramiento que conserva el tono.</p>
<h2>Cómo elegir la velocidad</h2>
<p>Empieza en 1,25x. Es el centro de la tradición y funciona en casi cualquier material sin pensarlo. Baja hacia 1,15x cuando la voz ya es aguda o la canción está muy cargada, porque las dos cosas hacen que el efecto pese más de lo que dice el número. Sube hacia 1,4x con una pista que ya era lenta, o cuando quieras que el resultado suene claramente procesado.</p>
<p>A velocidades altas fallan dos cosas. Los graves se adelgazan, porque el bombo y los sintetizadores graves suben a una zona en la que tienen menos peso, y la percusión empieza a sonar quebradiza cuando los platillos suben a lo más alto del espectro. Si una pista suena delgada a 1,4x, vuelve a 1,3x y añade un poco de grave con el <a href="/bass-booster">potenciador de bajos</a> en lugar de pelear con ello aquí. Si necesitas una velocidad fuera del margen de esta página, la herramienta para <a href="/speed-changer">cambiar la velocidad de un audio</a> va de 0,25x a 4x con el mismo comportamiento.</p>`,
} satisfies ToolLocale<Ui>;
