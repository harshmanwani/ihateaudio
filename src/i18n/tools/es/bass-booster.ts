import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bass-booster.strings';

export default {
  slug: 'aumentar-bajos',
  name: 'Potenciador de bajos',
  title: 'Aumentar los bajos de un audio: potenciador de bajos online',
  description:
    'Aumenta los bajos de una canción o un MP3 con un filtro de estante grave y control de nivel para que no distorsione. Gratis y sin subir nada.',
  tagline: 'Da más peso a los graves de una canción y escucha el resultado antes de descargarlo.',
  short: 'Sube los graves de una canción con un estante de graves que no satura el archivo.',
  keywords: [
    'aumentar bajos',
    'potenciador de bajos online',
    'bass booster online',
    'subir bajos a una canción',
    'subir bajos a una cancion',
    'bass boost mp3',
    'aumentar graves audio',
  ],
  steps: [
    'Arrastra la pista a la página. La forma de onda se redibuja con la versión potenciada y el reproductor suena con esa versión, así que escuchas el resultado y no el original.',
    'Ajusta la cantidad. Unos 6 dB dan una subida firme y evidente; por encima de 10 dB ya estás creando un efecto y no una corrección.',
    'Mueve la frecuencia de corte para decidir cuántos medios graves entran: más baja para el peso del subgrave solo, más alta para cuerpo y calidez.',
    'Deja activado el ajuste de nivel salvo que quieras controlar el pico por tu cuenta. Subir una banda sube con ella todo el archivo, y ese extra tiene que ir a algún sitio.',
    'Elige un formato y pulsa Descargar. El archivo de tu disco no se toca.',
  ],
  faq: [
    {
      q: '¿Por qué los bajos suenan peor en mi teléfono después de subirlos?',
      a: 'Porque el altavoz de un teléfono no puede mover físicamente el aire suficiente para reproducir 60 Hz. Si le das unos graves potenciados, el altavoz llega a sus límites mecánicos y lo que sale es distorsión armónica repartida por los medios: una vibración encima de la voz. Los bajos no suenan más fuertes; solo están forzando el altavoz.',
    },
    {
      q: '¿Qué cambia exactamente la frecuencia de corte?',
      a: 'Fija dónde empieza a subir el estante. Todo lo que está por debajo del corte recibe la subida completa; la transición por encima es gradual, así que un estante a 100 Hz todavía añade varios decibelios a 150 Hz. Los cortes bajos mantienen la subida en la zona del subgrave, y los altos traen los medios graves, que se oyen como cuerpo y calidez.',
    },
    {
      q: '¿Puede añadir bajos que nunca se grabaron?',
      a: 'No. Un filtro solo puede amplificar lo que ya hay en la señal. Si una grabación se hizo con un teléfono que aplica un filtro paso alto, no hay nada por debajo de 100 Hz que subir, y al subir el estante solo amplificas ruido. Potenciar una banda vacía da un vacío más fuerte.',
    },
    {
      q: '¿Cuánto es demasiado?',
      a: 'En altavoces de rango completo o auriculares, de 3 a 6 dB es un ajuste musical y 12 dB es un efecto buscado. En los altavoces de portátiles y teléfonos, cualquier cosa por encima de unos 4 dB por debajo de 100 Hz suele empeorar el sonido en lugar de mejorarlo. Una subida menor con un corte más alto hace más por la sensación de peso.',
    },
    {
      q: 'Mi archivo distorsiona después de subir los bajos, incluso en buenos altavoces. ¿Por qué?',
      a: 'Añadir ganancia a una banda añade ganancia al archivo. Una pista que ya tiene picos cerca de la escala completa no tiene sitio para 9 dB más, así que los picos se recortan al exportar. Deja activado el ajuste de nivel y todo el archivo se reduce después del estante: se conserva el cambio de tono y solo se descarta el nivel que de todos modos no se podía guardar.',
    },
    {
      q: '¿Por qué un estante y no una banda de ecualizador normal?',
      a: 'Una banda de pico es una joroba centrada en una frecuencia con una caída a cada lado. Es una herramienta de corrección. «Más bajos» significa que todo lo que está por debajo de un punto debe ser más grande, y eso es justo lo que hace un estante de graves: ganancia completa por debajo del corte y plana hasta el fondo. Si quieres controlar cada banda por separado, el ecualizador tiene ocho.',
    },
    {
      q: '¿Funciona para el equipo del coche o un subwoofer?',
      a: 'Sí, y ahí es donde tienen sentido las subidas profundas. Los equipos con un altavoz de graves de verdad pueden reproducir lo que añades, así que un estante entre 60 y 80 Hz hace lo que esperas. Recuerda que la mayoría de los equipos de coche y de los teléfonos ya aplican su propio refuerzo de graves, así que puedes estar sumando dos subidas.',
    },
  ],
  ui: {
    suffix: 'bajos',
    title: 'Estante de graves',
    titleHint: 'La zona sombreada es lo que se sube, y cuánto.',
    amount: 'Cantidad',
    amountAria: 'Cantidad de refuerzo de bajos en decibelios',
    amountHint: 'De 3 a 6 dB es un ajuste. 12 dB es un efecto.',
    corner: 'Frecuencia de corte',
    cornerAria: 'Frecuencia de corte en hercios',
    cornerHint: 'De 60 a 80 Hz solo para el subgrave, 100 Hz para dar peso en general, de 150 a 250 Hz para cuerpo, aunque ahí el sonido también se embarra.',
    level: 'Nivel',
    fit: 'Devolver el archivo a −1 dBFS después de la subida',
    loudTitle: 'Es mucho estante',
    loudDetail:
      '{amount} por debajo de {corner} Hz es más de lo que puede reproducir un teléfono, un portátil o un altavoz Bluetooth pequeño. Esos altavoces responden a una subida que no pueden seguir con distorsión repartida por los medios, y la pista acaba sonando a vibración en lugar de más profunda. En auriculares, en el coche o en cualquier equipo con un altavoz de graves de verdad no hay problema. Pruébalo en lo que la gente vaya a usar de verdad.',
  },
  prose: `<h2>Un estante, no una joroba</h2>
<p>La mayoría de los controles llamados «bass boost» son un filtro de pico: una joroba centrada en una frecuencia que se va reduciendo a los dos lados. Es una forma útil para corregir una resonancia concreta, pero no es lo que nadie quiere decir cuando pide más graves en una pista. Lo que quiere es que todo lo de abajo sea más grande, el bombo, la línea de bajo, la sala y el subgrave, y no un bulto en 80 Hz con una caída a cada lado.</p>
<p>Un estante de graves hace eso. Por debajo de su frecuencia de corte la ganancia llega a la cantidad completa que pediste y se mantiene plana hasta el fondo; por encima, la ganancia vuelve a cero. El corte no es un muro, es el centro de una transición gradual, así que un estante a 100 Hz todavía aporta varios decibelios a 150 Hz y un poco a 250 Hz. Subir el corte trae más medios graves, que se oyen como peso y calidez. Bajarlo limita la subida al material profundo, que se oye como subgrave sin engordar la voz. Así es como esta herramienta te permite aumentar bajos sin convertir la mezcla en una masa.</p>
<h2>Por qué los altavoces pequeños suenan peor, no más graves</h2>
<p>Un altavoz de teléfono, un portátil, un cubo Bluetooth de bolsillo: ninguno puede mover aire suficiente para producir 60 Hz a un nivel útil. Enviarles unos graves potenciados no hace que los bajos suenen más fuertes, porque el altavoz no los puede reproducir. Lo que hace es llevar el altavoz a sus límites mecánicos, y lo que se oye es distorsión armónica repartida por los medios: un zumbido o una vibración justo encima de la voz. La pista suena peor y no más profunda.</p>
<p>Así que prueba la subida en lo que la gente vaya a usar para escuchar. Si son altavoces de teléfono, +3 dB a 150 Hz harán mucho más por la sensación de peso que +12 dB a 60 Hz, porque el estante más alto cae en un rango que el altavoz sí reproduce, y el oído deduce la fundamental que falta a partir de sus armónicos. En auriculares, en el coche o en cualquier equipo con un altavoz de graves de verdad, la subida profunda hace lo que esperas y este aviso no se aplica.</p>
<h2>El margen, y de dónde viene de verdad la distorsión</h2>
<p>Añadir ganancia a una banda añade ganancia al archivo. Una pista con picos en −1 dBFS antes de un estante de +9 dB intentará llegar cerca de +8 dBFS después, y ningún formato de audio puede guardar eso: las crestas de las ondas se aplanan al exportar, y esa distorsión es mucho más fea que cualquiera que produzca un altavoz. Para eso sirve el ajuste de nivel. Después de aplicar el estante, todo el archivo se reduce para que la muestra más fuerte quede en −1 dBFS, lo que conserva el cambio de tono y descarta solo el nivel que nunca ibas a poder guardar. Desactívalo solo si piensas fijar el nivel tú después, con la herramienta para <a href="/volume-booster">subir el volumen</a> o para <a href="/audio-normalizer">normalizar el audio</a>. Si quieres controlar más bandas que los graves, usa el <a href="/equalizer">ecualizador online</a>.</p>`,
} satisfies ToolLocale<Ui>;
