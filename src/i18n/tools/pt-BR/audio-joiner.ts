import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-joiner.strings';

export default {
  slug: 'juntar-audios',
  name: 'Juntar áudios',
  title: 'Juntar áudios online grátis: una MP3 em um só arquivo',
  description:
    'Junte áudios e músicas em um só arquivo, na ordem que você quiser. MP3, WAV, M4A e mais, direto no navegador, grátis e sem enviar nada.',
  tagline: 'Junte vários áudios em um arquivo só. Tudo acontece no seu navegador.',
  short: 'Una vários áudios ou músicas em um único arquivo, na ordem que você escolher.',
  keywords: [
    'juntar áudios',
    'juntar audios',
    'juntar músicas',
    'juntar musicas',
    'unir áudios mp3',
    'unir audios',
    'mesclar áudio',
    'juntar áudios em um só',
    'juntar mp3',
  ],
  steps: [
    'Solte na página os arquivos que você quer juntar. Eles são decodificados no seu aparelho: nada é enviado e não há fila. Você pode adicionar mais depois sem perder os que já carregou.',
    'Coloque os arquivos na ordem certa. Arraste uma linha pela alça, ou use os botões de subir e descer em cada linha se preferir não arrastar. A primeira linha toca primeiro.',
    'Defina um intervalo entre as faixas se quiser uma pausa. Zero junta tudo sem espaço nenhum, que é o certo para pedaços de uma mesma gravação contínua.',
    'Escolha o formato de saída e clique em Baixar arquivo unido. O arquivo final é escrito a partir das amostras decodificadas, então as partes ficam exatamente onde a lista indica.',
  ],
  faq: [
    {
      q: 'Posso mudar a ordem depois que os arquivos carregam?',
      a: 'Pode, a lista serve para isso. Arraste uma linha pela alça da esquerda ou mova com os botões de subir e descer, que também funcionam pelo teclado. A ordem que você vê de cima para baixo é a ordem do arquivo exportado, e nada é definitivo até você clicar para baixar.',
    },
    {
      q: 'E se os arquivos tiverem taxas de amostragem ou números de canais diferentes?',
      a: 'Eles são ajustados antes da junção. Tudo sobe para a maior taxa de amostragem e para o maior número de canais presentes. Um áudio de voz mono a 44,1 kHz junto com uma faixa estéreo a 48 kHz é reamostrado para cima e copiado para os dois canais. O melhor arquivo nunca é rebaixado para combinar com o pior.',
    },
    {
      q: 'Por que aparece um clique onde duas faixas se encontram?',
      a: 'Uma junção sem intervalo é uma edição seca. Se um arquivo termina no meio da onda e o próximo começa em outro ponto, o sinal dá um salto numa única amostra e você ouve um estalo. Arquivos bem exportados terminam em silêncio e isso não acontece. Se não for o seu caso, coloque um pequeno intervalo, passe os arquivos antes pela ferramenta de fade ou use a junção com crossfade.',
    },
    {
      q: 'Dá para adicionar mais arquivos depois do primeiro lote?',
      a: 'Dá. O botão de adicionar arquivos, ao lado de Limpar no topo da área de trabalho, acrescenta ao que já está lá em vez de substituir. Os novos entram no fim da lista e a ordem que você já montou é mantida. Limpar continua disponível se você quiser começar de novo.',
    },
    {
      q: 'Quantos arquivos posso juntar e qual o tamanho máximo do resultado?',
      a: 'A ferramenta não limita a quantidade. O teto real é a memória: áudio decodificado ocupa cerca de 21 MB por minuto em estéreo a 44,1 kHz, e todos os arquivos mais o resultado ficam na memória ao mesmo tempo. Uma hora de material no total vai bem num notebook. Um celular começa a sofrer bem antes disso.',
    },
    {
      q: 'Juntar arquivos MP3 codifica tudo de novo?',
      a: 'Precisa codificar. Não existe jeito de emendar quadros MP3 de codificadores e configurações diferentes num fluxo válido, então os arquivos são decodificados, unidos e codificados uma única vez. É uma só geração de perda, que a 192 kbps ou mais ninguém percebe. Exporte em WAV ou FLAC se ainda for editar.',
    },
    {
      q: 'O intervalo é silêncio de verdade ou um fade?',
      a: 'Silêncio de verdade, zero digital, inserido entre as faixas. Ele não suaviza nada. Se uma faixa termina de forma brusca, o intervalo deixa isso ainda mais evidente, porque não sobra nada para disfarçar. Se o problema é esse, coloque um fade nas pontas antes.',
    },
  ],
  ui: {
    suffix: 'unido',
    action: 'Baixar arquivo unido',
    dropTitle: 'Solte os arquivos que você quer juntar',
    dropHint: 'escolha todos de uma vez, depois você muda a ordem',
    order: 'Ordem',
    orderHint: 'Arraste uma linha ou use as setas.',
    listLabel: 'Arquivos para juntar, na ordem de reprodução',
    previewNote: 'O player acima toca só o primeiro arquivo. O resultado unido é montado quando você baixa.',
    gap: 'Intervalo entre faixas',
    gapNumLabel: 'Intervalo entre faixas em segundos',
    runSilence: '{n} arquivos mais {silence} de silêncio',
    runNoGaps: '{n} arquivos, sem intervalos',
    track: 'Faixa {n}',
    trackGeneric: 'faixa',
    oneFile: 'Um arquivo só. Adicione mais para juntar.',
    total: '{n} arquivos · {total} no total',
    moveUp: 'Subir {name}',
    moveDown: 'Descer {name}',
  },
  prose: `<h2>O que acontece quando você junta áudios</h2>
<p>Quando dois arquivos são unidos aqui, não acontece nada sofisticado. As amostras do segundo arquivo são escritas na memória logo depois da última amostra do primeiro, e o resultado é salvo como um arquivo só. Não há análise, nenhuma tentativa de casar tom ou andamento, nenhum ajuste de tempo. Por isso termina mais ou menos no tempo de apertar o botão, e por isso o resultado é exatamente tão bom quanto o material que você colocou. Se você quer que uma música entre por cima da outra, com transição, use a ferramenta de <a href="/crossfade-joiner">juntar músicas com crossfade</a>. Esta aqui faz emendas secas ou com silêncio.</p>
<p>A única complicação são arquivos que discordam sobre o formato. Uma exportação estéreo a 48 kHz e uma gravação de voz mono a 44,1 kHz não podem simplesmente ficar uma atrás da outra, porque as amostras delas não representam as mesmas fatias de tempo e uma tem metade dos canais. Antes da junção, tudo é levado para a maior taxa de amostragem e o maior número de canais presentes. A gravação de voz é reamostrada para cima e copiada para os dois canais. O contrário, nivelar por baixo, estragaria em silêncio a sua melhor fonte para acomodar a pior.</p>
<h2>Ordem, intervalos e a emenda</h2>
<p>Uma junção sem intervalo é uma edição seca. Se o primeiro arquivo termina no meio da onda, digamos a 40 por cento da escala, e o seguinte começa a menos 30 por cento, o alto-falante precisa dar esse salto no espaço de uma amostra. O ouvido registra isso como um estalo. Arquivos exportados direito terminam em silêncio e o problema não aparece. Arquivos que foram recortados de algo maior quase sempre têm esse problema.</p>
<p>Vale conhecer as convenções de intervalo. Uns dois segundos entre faixas de um álbum soam intencionais. De um a dois segundos entre capítulos de audiolivro ou blocos de podcast dão tempo de o ouvinte perceber que algo mudou. Entre duas metades de uma mesma gravação contínua, qualquer intervalo soa como erro. Junte essas partes com zero e, se houver clique, resolva o clique com um <a href="/fade-in-out">fade curto</a> em vez de escondê-lo com silêncio.</p>
<h2>Uma codificação só, não uma por arquivo</h2>
<p>Cada arquivo é decodificado para amostras brutas, as amostras são unidas e o resultado é codificado uma vez no final. Juntar cinco MP3 não empilha cinco gerações de perda. Cada arquivo chega com a perda que já tinha, a junção não acrescenta nenhuma e a exportação acrescenta exatamente uma passada. A 192 kbps ou mais, essa passada é inaudível para quase todo mundo.</p>
<p>Se esta junção é só uma etapa, por exemplo se depois você vai <a href="/audio-normalizer">normalizar o áudio</a> ou <a href="/audio-trimmer">cortar o começo</a>, exporte em WAV ou FLAC. Os dois são sem perdas, então as etapas intermediárias não custam nada, e você codifica em MP3 uma vez no fim. O FLAC fica com mais ou menos metade do tamanho do WAV para o mesmo áudio, o que faz diferença quando o arquivo unido tem uma hora.</p>`,
} satisfies ToolLocale<Ui>;
