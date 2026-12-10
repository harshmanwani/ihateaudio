import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-looper.strings';

export default {
  slug: 'audio-en-bucle',
  name: 'Repetir audio en bucle',
  title: 'Audio en bucle: repetir un audio varias veces',
  description:
    'Repite un audio en bucle las veces que quieras y descárgalo como un solo archivo, con pausas opcionales. Gratis, sin registro y sin subir nada a un servidor.',
  tagline: 'Repite un clip las veces que necesites y guárdalo como un solo archivo.',
  short: 'Repite un clip las veces que quieras y guárdalo como un archivo más largo.',
  keywords: [
    'audio en bucle',
    'repetir audio en bucle',
    'repetir audio varias veces',
    'poner audio en bucle',
    'loop de audio',
    'repetir mp3',
    'bucle de audio online',
  ],
  steps: [
    'Suelta el clip que quieres repetir. Si el principio o el final están sucios, recórtalo antes: un bucle enseña cada defecto de sus bordes una y otra vez.',
    'Fija cuántas veces debe repetirse. El total que aparece junto al título se actualiza mientras arrastras, así que puedes buscar una duración en lugar de adivinar un número.',
    'Añade una pausa si las repeticiones no deben ir pegadas. Las pausas van entre repeticiones, así que el archivo sigue terminando en audio y no en silencio.',
    'Elige un formato y descarga. Las repeticiones son copias de las mismas muestras, así que el archivo se alarga sin empeorar.',
  ],
  faq: [
    {
      q: '¿El bucle quedará sin cortes?',
      a: 'Solo si tu clip ya lo es. Esta herramienta pega el final de una repetición al principio de la siguiente sin nada en medio, así que la unión es tan limpia como el clip. Si el clip termina a mitad de una nota o tiene unos fotogramas de silencio al principio, lo oirás una vez por repetición. Recórtalo al punto exacto del bucle y vuelve.',
    },
    {
      q: '¿Cuántas repeticiones puedo pedir antes de que falle?',
      a: 'El límite es la memoria, y es fácil de calcular. El audio decodificado ocupa unos 21 MB por minuto en estéreo a 44,1 kHz, y el resultado entero tiene que caber en la pestaña a la vez. Treinta repeticiones de una pista de cuatro minutos son dos horas, unos 2,5 GB: más de lo que la mayoría de las pestañas te da. Treinta repeticiones de un bucle de diez segundos son cinco minutos y unos 105 MB, que no es nada. Esta herramienta está pensada para clips cortos.',
    },
    {
      q: '¿Hay una pausa después de la última repetición?',
      a: 'No. La pausa es el espacio entre repeticiones, así que un archivo con cinco repeticiones y una pausa de dos segundos tiene cuatro pausas, no cinco. El audio termina justo cuando termina la última repetición. Si de verdad quieres silencio al final (por ejemplo, una música de espera que debe pararse antes de que el reproductor la reinicie), añádelo con la herramienta para cortar audio, o fija la pausa y acepta que el punto del bucle queda dentro del archivo.',
    },
    {
      q: '¿Por qué crear un archivo largo en lugar de pulsar repetir en un reproductor?',
      a: 'Porque muchos sitios no tienen botón de repetir. Los editores de video, los programas de presentaciones, las pantallas de quiosco, las centralitas telefónicas, las instalaciones de exposiciones y la mayoría de los reproductores integrados reproducen un archivo una sola vez. Un archivo de veinte minutos hecho con una base de treinta segundos lo resuelve sin que ninguno tenga que colaborar.',
    },
    {
      q: '¿Cada repetición pierde algo de calidad?',
      a: 'No. Cada repetición es una copia de las mismas muestras decodificadas, así que la repetición cuarenta es idéntica a la primera. La codificación se hace una sola vez al final, sobre el resultado completo, igual que en cualquier otra exportación. Con la repetición no se acumula pérdida de calidad, solo crece el tamaño del archivo.',
    },
    {
      q: '¿Puedo crear un archivo que se repita para siempre?',
      a: 'Un archivo tiene una duración, así que no. Lo que sí puedes hacer es crear uno que se repita sin cortes y dejar que el reproductor lo repita: en una página web es el atributo loop de un elemento audio, y en un motor de juegos es una opción del recurso de sonido. Crear un archivo largo es la solución para los casos en los que esa opción no existe.',
    },
    {
      q: '¿Cuánto ocupará el archivo exportado?',
      a: 'Casi en proporción directa al número de repeticiones. Diez repeticiones de un MP3 de 1 MB rondan los 10 MB, un poco menos si el codificador aprovecha la repetición. Las pausas casi no cuestan nada en un formato con pérdida y cuestan lo mismo que el audio en WAV, donde cada segundo de silencio ocupa exactamente los mismos bytes que un segundo de música.',
    },
  ],
  ui: {
    suffix: 'en-bucle',
    action: 'Descargar audio en bucle',
    repeats: 'Repeticiones',
    repeatsHint: 'Fija un número para ver la duración resultante.',
    seamReading: 'Analizando el punto del bucle…',
    times: 'Número de repeticiones',
    gap: 'Pausa entre repeticiones',
    gapNum: 'Pausa entre repeticiones en segundos',
    copiesGap: '{n} copias con {gap} s entre ellas',
    copiesBackToBack: '{n} copias seguidas',
    clipEnd: 'final del clip',
    nextStart: 'inicio de la siguiente copia',
    seamGapTick:
      'El clip todavía suena al {level}% de la escala completa cuando se corta, así que pasar de golpe a {gap} s de silencio hará un chasquido. Un fundido corto al final lo arregla.',
    seamGapClean:
      'Hay silencio entre las repeticiones, así que la unión no puede hacer clic. El clip ya termina casi en silencio, y eso es lo que permite que funcione.',
    seamStep:
      'Los dos bordes están separados un {step}% de la escala completa, así que cada repetición empieza con un escalón en la forma de onda, y un escalón es un clic. Recorta el clip para que los dos extremos caigan en un cruce por cero, o deja una pausa.',
    seamQuieter:
      'El clip termina unos {db} dB más bajo de lo que empieza, así que cada repetición arranca con un salto que se oye. La unión en sí es limpia; lo que no coincide son los niveles.',
    seamLouder:
      'El clip termina unos {db} dB más alto de lo que empieza, así que cada repetición arranca con un salto que se oye. La unión en sí es limpia; lo que no coincide son los niveles.',
    seamClean:
      'Los bordes se encuentran a menos de {db} dB el uno del otro y no hay escalón en la unión, así que el bucle no hará clic.',
    total: '{n} repeticiones · {total} en total',
    heavy:
      '{length} de audio necesitan unos {memory} de memoria mientras se crea el archivo. Es suficiente para fallar en un teléfono e ir lento en un portátil. Prueba con menos repeticiones.',
  },
  prose: `<h2>Qué hace que un bucle no se note</h2>
<p>Un audio en bucle suena continuo cuando el final y el principio del clip son intercambiables: mismo nivel, misma fase, misma posición musical. Repetir no crea esa propiedad; solo revela si ya la tenías. Lo único que esta herramienta puede hacer es unir copias a la perfección, y lo hace, así que cualquier salto que oigas en el punto del bucle ya estaba en el clip antes de llegar aquí. Por eso conviene preparar el clip antes con la herramienta para <a href="/audio-trimmer">cortar audio</a>.</p>
<p>En música, el borde que buscas casi siempre es una línea de compás, y la duración de un compás es aritmética, no intuición. Un compás de 4/4 dura 60 ÷ BPM × 4 segundos: exactamente 2 segundos a 120 BPM, 1,875 a 128 y unos 1,379 a 174. Recorta el clip a un número entero de compases con esa duración y el bucle encajará. Si no sabes el tempo, el <a href="/bpm-detector">detector de BPM</a> te lo dice, y los campos de tiempo de la herramienta para cortar aceptan centésimas de segundo, más fino que el error que llegarías a oír.</p>
<p>Para todo lo demás (ambiente de sala, lluvia, maquinaria, un pad de sintetizador), la regla es cortar donde la onda cruza el cero y el contenido no llama la atención. Un punto de bucle en mitad del canto de un pájaro se anuncia en cada vuelta; el mismo punto dos segundos después, en un fondo plano, pasa desapercibido.</p>
<h2>Dónde van las pausas</h2>
<p>La pausa se mide entre repeticiones, y a propósito no hay pausa después de la última. Cinco repeticiones con una pausa de dos segundos dan cuatro pausas, y el archivo termina en el instante en que termina la quinta repetición. Es lo que quieres casi siempre: un archivo que termina en silencio parece más largo de lo que es en cualquier editor, y esa pausa final se convierte en un hueco molesto cuando sueltas el archivo en una línea de tiempo.</p>
<p>Las pausas son silencio digital, no un fundido, así que solo sirven cuando el clip ya termina limpio. El uso clásico es un bucle de práctica con dos segundos entre pasadas: tiempo suficiente para recolocar las manos y lo bastante corto para no perder el tempo. Para una base continua, deja la pausa en cero.</p>
<h2>Saber cuándo parar</h2>
<p>El resultado completo se monta en memoria antes de codificar nada, así que la duración tiene un techo que depende de tu dispositivo y no de la herramienta. A unos 21 MB por minuto en estéreo a 44,1 kHz, media hora de resultado son unos 630 MB de memoria de trabajo, y la mayoría de los navegadores empiezan a negar memoria algo por encima de eso, y mucho antes en un teléfono.</p>
<p>Hay dos formas de ganar margen. Un clip mono reduce el coste a la mitad, y no pierdes nada si es una voz o un efecto mono; la herramienta para <a href="/stereo-to-mono">convertir estéreo a mono</a> lo hace. Y un bucle corto repetido muchas veces cuesta exactamente lo mismo que uno largo repetido menos: lo que cuenta es la duración total, no el número de repeticiones. Si necesitas horas de ambiente, crea aquí veinte minutos y deja que el reproductor los repita.</p>`,
} satisfies ToolLocale<Ui>;
