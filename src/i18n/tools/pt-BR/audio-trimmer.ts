import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-trimmer.strings';

export default {
  slug: 'cortar-audio',
  name: 'Cortar áudio',
  title: 'Cortar áudio online grátis: corte MP3 sem enviar',
  description:
    'Corte áudio online grátis no navegador. Recorte MP3, WAV ou M4A com precisão de centésimos, sem enviar o arquivo, sem cadastro e sem marca d’água.',
  tagline: 'Corte qualquer áudio no navegador. O arquivo nunca sai do seu aparelho.',
  short: 'Recorte um trecho ou tire uma parte de qualquer áudio, direto no navegador.',
  keywords: [
    'cortar áudio',
    'cortar audio',
    'cortar música',
    'cortar musica',
    'cortar mp3 online',
    'cortador de áudio',
    'cortador de audio',
    'cortar áudio do whatsapp',
    'recortar áudio',
  ],
  steps: [
    'Solte o arquivo de áudio na página ou clique para escolher. Nada é enviado: o próprio navegador lê o arquivo.',
    'Arraste as duas alças sobre a forma de onda para marcar a parte que você quer manter. Você também pode digitar os tempos exatos abaixo da forma de onda.',
    'Aperte reproduzir para ouvir só a seleção e ajuste até soar certo. Repita a reprodução se quiser conferir os limites.',
    'Escolha entre manter a seleção ou remover a seleção, escolha o formato de saída e clique em Baixar.',
  ],
  faq: [
    {
      q: 'Existe limite de tamanho de arquivo?',
      a: 'Nós não impomos nenhum, porque o arquivo nunca é enviado para lugar nenhum. O limite real é a memória do seu aparelho: cerca de 40 minutos de áudio no celular e várias horas no computador. Se o arquivo for grande demais, a ferramenta avisa antes de tentar, em vez de travar a aba.',
    },
    {
      q: 'Cortar um MP3 piora a qualidade?',
      a: 'Um pouco, se você exportar de novo em MP3, porque o áudio é decodificado e codificado outra vez. A 192 kbps ou mais a diferença não se ouve na prática. Para evitar qualquer perda, exporte em WAV ou FLAC. Os dois são sem perdas daqui para a frente.',
    },
    {
      q: 'Dá para tirar um trecho do meio?',
      a: 'Dá. Selecione a parte que você quer eliminar e mude o modo para “Remover seleção”. Tudo o que está fora da seleção é unido de novo, com um crossfade muito curto na emenda para você não ouvir um clique.',
    },
    {
      q: 'Qual é a precisão do corte?',
      a: 'Os campos de tempo aceitam centésimos de segundo, e as setas do teclado movem uma alça 0,05 segundo por vez (segure Shift para saltos de um segundo). Isso é muito mais fino do que o ouvido percebe num ponto de corte.',
    },
    {
      q: 'Por que este cortador é mais rápido que os outros sites?',
      a: 'A maioria envia o arquivo para um servidor, processa lá e devolve. Você espera duas transferências e ainda uma fila. Aqui o trabalho acontece no navegador, então o único limite é a velocidade do seu aparelho. Numa música comum, o corte leva bem menos de um segundo.',
    },
    {
      q: 'Quais formatos eu consigo abrir?',
      a: 'Qualquer formato que o navegador decodifica: MP3, WAV, M4A, AAC, OGG, Opus, FLAC e WebM. Formatos que o navegador não lê sozinho (WMA, AIFF, AMR) devem passar antes pelo conversor de áudio, que carrega um decodificador mais completo quando precisa.',
    },
  ],
  ui: {
    suffix: 'cortado',
    selection: 'Seleção',
    selectionHint: 'Arraste as alças ou digite os tempos exatos.',
    start: 'Início',
    end: 'Fim',
    modeLabel: 'O que fazer com ela',
    keep: 'Manter seleção',
    cut: 'Remover seleção',
    extras: 'Extras',
    fade: 'Suavizar as bordas (20 ms)',
  },
  prose: `<h2>Cortar áudio sem enviar o arquivo para ninguém</h2>
<p>Quase todo cortador de áudio grátis funciona do mesmo jeito: você entrega o arquivo para um servidor, ele faz o corte e você baixa o resultado. Isso significa esperar duas transferências, confiar a outra pessoa uma gravação que pode ser um áudio particular do WhatsApp ou uma música que ainda não saiu, e quase sempre esbarrar num limite de tamanho que existe só para baratear a conta de banda de alguém.</p>
<p>Nada disso é necessário. Os navegadores têm um motor de áudio completo há mais de dez anos, o mesmo que faz funcionar jogos na web e chamadas de vídeo. Esta ferramenta decodifica o arquivo com ele, desenha a forma de onda a partir das amostras reais e grava o trecho cortado de volta. O arquivo vai do disco para a memória da aba e não viaja para lugar nenhum. Você pode conferir isso abrindo a aba de rede do navegador enquanto usa a página, ou desligando a internet: a página continua funcionando.</p>
<h2>Onde cortar</h2>
<p>O corte soa mais limpo num <strong>cruzamento por zero</strong>, o ponto em que a forma de onda passa pela linha do meio. Cortar no meio de uma onda deixa um salto brusco no sinal, e o ouvido percebe esse salto como um clique. Se você ouvir um clique em alguma das pontas, ative <em>Suavizar as bordas</em>: um fade de 20 milissegundos é curto demais para soar como fade, mas é mais do que suficiente para eliminar o clique.</p>
<p>Em gravações de voz, deixe um pouco de respiro dos dois lados em vez de cortar colado na primeira e na última palavra. Uns 100 milissegundos de som ambiente antes de a pessoa começar a falar soam naturais. Um corte seco direto numa consoante soa abrupto, mesmo quando a edição está tecnicamente perfeita.</p>
<h2>Como manter a qualidade original</h2>
<p>O MP3 é um formato com perdas, então decodificar e codificar de novo tira um pouco de qualidade. É a chamada perda de geração, como tirar xerox de uma xerox. Uma passada a 192 kbps ou mais é inaudível para quase todo mundo, e um corte é uma passada só. O problema só aparece quando o mesmo arquivo passa por muitas edições com perdas, uma atrás da outra.</p>
<p>Se você ainda vai editar mais, exporte em WAV ou FLAC entre uma etapa e outra. Os dois são sem perdas, então você pode cortar, <a href="/audio-normalizer">normalizar</a>, colocar <a href="/fade-in-out">fade in e fade out</a> e converter sem acumular perda, e só no final codificar em MP3 uma única vez. Aqui o WAV sai na hora, e o FLAC fica com mais ou menos metade do tamanho, com a mesma qualidade.</p>
<p>Precisa do contrário, juntar vários trechos num arquivo só? Use a ferramenta de <a href="/audio-joiner">juntar áudios</a>. Para quebrar uma gravação longa em vários pedaços de uma vez, a ferramenta de <a href="/audio-splitter">dividir áudio em partes</a> faz isso sem você marcar cada corte à mão.</p>`,
} satisfies ToolLocale<Ui>;
