/**
 * The home page's copy in Spanish (neutral Spanish, tú). Same keys as ./en.ts.
 */
import type { HomeCopy } from './en';

export default {
  title: 'ihateaudio: herramientas de audio gratis en tu navegador',
  description:
    '49 herramientas de audio gratis que funcionan en tu navegador: cortar, convertir, unir, subir el volumen y más. No se sube nada y no hay registro.',
  crosspromo: '¿Necesitas editar video? Prueba {site}',
  h1: 'Editar audio es un suplicio. Nosotros lo hacemos más llevadero.',
  lede: '{n} herramientas que funcionan aquí mismo, en tu navegador. Suelta un archivo y recíbelo arreglado. Sin subir nada, sin registro y todo gratis.',
  claude: '¿Usas Claude? Añade estas herramientas como conector',
  searchPlaceholder: 'Buscar entre {n} herramientas…',
  searchLabel: 'Buscar herramientas',
  filterLabel: 'Filtrar herramientas por categoría',
  all: 'Todas',
  searchEmpty: 'No hay nada. Prueba con «cortar», «mp4 a mp3», «volumen» o «tono de llamada».',
  toolCount: '{n} herramientas',
  itemListName: 'Herramientas de audio gratis en el navegador',
  trust: {
    heading: 'Tu audio nunca sale de tu dispositivo.',
    lede: 'Cada herramienta funciona dentro de tu navegador, en tu propio dispositivo. No tienes que creértelo sin más. Comprobarlo lleva unos treinta segundos, y preferimos que lo hagas.',
    steps: [
      {
        title: 'Suelta tu archivo',
        body: 'Se lee directamente desde tu dispositivo. Nada que transferir, ninguna cola de espera, ningún límite de tamaño. Una grabación de dos horas se abre tan rápido como tu dispositivo puede leerla.',
      },
      {
        title: 'Haz lo que necesitas',
        body: 'Tu navegador lleva años con un motor de audio completo dentro, el mismo que mueve juegos web y videollamadas. Nosotros solo le pusimos unos buenos botones. El trabajo lo hace tu dispositivo, así que nada espera a un servidor lejano.',
      },
      {
        title: 'Descárgalo y listo',
        body: 'La misma página escribe el archivo final y lo deja en tus descargas. Cierra la pestaña y cualquier rastro de tu audio desaparece con ella. Ese es todo el recorrido.',
      },
    ],
    facts: [
      {
        title: 'Cero subidas, y lo puedes comprobar',
        body: 'Mira la pestaña de red mientras trabajas. Ninguna petición lleva tu archivo a ninguna parte.',
      },
      {
        title: 'Funciona con el wifi del avión',
        body: 'Carga una herramienta, desconéctate y sigue trabajando. Ningún sitio que sube archivos puede hacer eso.',
      },
      {
        title: 'Nada en lo que iniciar sesión',
        body: 'Aquí no existen cuentas, así que no hay contraseña, perfil ni lista de correo que pueda acabar donde no debe.',
      },
    ],
    cared: {
      title: 'Hecho con cuidado',
      body: 'Dedicamos una cantidad absurda de horas a cosas como la precisión de la forma de onda, para que tú nunca tengas que pensar en ellas.',
      about: 'Qué hay detrás',
      and: 'y',
      privacy: 'qué hacemos con tus datos',
    },
  },
  faqHeading: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿De verdad es gratis o hay truco?',
      a: 'Es gratis de verdad. No hay prueba que caduque, ni versión «pro» que esconda lo bueno, ni marca de agua en tu archivo, ni límite diario, ni cuenta. Nadie te pedirá un correo. De verdad no hay ninguna versión superior que comprar.',
    },
    {
      q: '¿Mi archivo se sube a algún sitio?',
      a: 'No. Tu navegador lee el archivo directamente desde tu dispositivo y hace todo el trabajo ahí. Tampoco tienes que fiarte de nosotros: abre la pestaña de red mientras editas, o activa el modo avión cuando la página haya cargado. Todo sigue funcionando, porque nunca hubo nada al otro lado.',
    },
    {
      q: '¿Qué tamaño de archivo admite?',
      a: 'No ponemos ningún límite, porque no hay subida que limitar. El tope real es tu propio dispositivo: unos 40 minutos de audio a la vez en un teléfono y varias horas en un portátil. Si tu archivo es demasiado grande, la herramienta te lo dice desde el principio en lugar de fallar a mitad del proceso.',
    },
    {
      q: '¿Qué formatos funcionan?',
      a: 'MP3, WAV, M4A, AAC, OGG, Opus, FLAC y WebM se abren al momento. WMA, AIFF y otros formatos raros pasan por el convertidor, que descarga un decodificador más completo la primera vez que lo necesitas. Los archivos de video también sirven si solo quieres sacarles el audio.',
    },
    {
      q: '¿Puedo usarlo en el teléfono?',
      a: 'Sí, y está pensado para eso. Cada control tiene tamaño de pulgar, la forma de onda responde bien al arrastrar con el dedo, y los creadores de tonos de llamada dan por hecho que estás en el teléfono donde quieres el tono. También se instala en tu pantalla de inicio si lo quieres ahí.',
    },
    {
      q: '¿Funciona sin conexión?',
      a: 'Sí, una vez cargada la página. Úsalo en un avión, con el wifi de un hotel que casi no funciona, donde sea. La única excepción es el convertidor de formatos, que necesita una descarga la primera vez que pides algo poco habitual.',
    },
    {
      q: '¿Por qué debería creerme lo de que no se sube nada?',
      a: 'Porque lo puedes comprobar en unos treinta segundos y no tienes que fiarte de nuestra palabra. Abre las herramientas de tu navegador, mira la red y edita un archivo. No sale nada. Luego desconecta el wifi y sigue editando. Ningún sitio que sube tu audio puede hacer eso.',
    },
  ],
} satisfies HomeCopy;
