import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/acapella-extractor.strings';

export default {
  slug: 'extrair-voz-da-musica',
  name: 'Extrair a voz da música (acapella)',
  title: 'Extrair voz da música grátis: acapella com IA',
  description:
    'Extraia a voz de qualquer música com IA e baixe a acapella isolada. Funciona no navegador, grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Isole a voz de uma música e baixe a acapella, com o processamento todo no seu dispositivo.',
  short: 'Isole a voz de uma música com IA e baixe a acapella.',
  keywords: [
    'extrair voz da música',
    'extrair voz da musica',
    'isolar voz de música',
    'isolar voz de musica',
    'separar acapella de música',
    'tirar acapella de música',
    'acapella',
    'a capella',
  ],
  steps: [
    'Solte a música na página. Se você já usou o removedor de voz neste dispositivo, não há nada para baixar, porque as duas ferramentas usam o mesmo modelo de IA e ele já está aqui.',
    'Clique em Extrair a voz. O modelo de IA lê a música inteira em blocos, calculando que parte de cada momento é voz, e o contador mostra quanto já foi feito.',
    'Ouça antes de baixar. Toque só a voz para ouvi-la sozinha: uma voz isolada é a coisa mais difícil de acertar, então preste atenção em vazamento de pratos e em caudas de reverb em vez de supor que está tudo certo.',
    'Baixe em WAV se o arquivo vai para uma DAW. É o formato que não acrescenta uma segunda camada de artefatos por cima da separação.',
  ],
  faq: [
    {
      q: 'A voz fica tão limpa quanto o instrumental?',
      a: 'Normalmente um pouco menos, e vale saber o motivo. O modelo prevê o instrumental diretamente, então a voz sai como o que sobra quando o instrumental é subtraído do original. Isso quer dizer que cada pequeno erro na estimativa do instrumental cai na voz. Na prática, ela serve bem para referência, remix, transcrição ou guia de ensaio, mas não serve de base para masterizar um lançamento.',
    },
    {
      q: 'Por que não precisa baixar nada se o removedor de voz precisou?',
      a: 'É o mesmo modelo de 64 MB, guardado uma vez só. A separação produz as duas metades numa única passada, então a ferramenta que você usar primeiro paga o download e a outra fica livre a partir daí. Isso também quer dizer que o modelo fica guardado com um nome só, e limpar os dados do site apaga o modelo uma vez só, não duas.',
    },
    {
      q: 'Tem vazamento de pratos na voz toda.',
      a: 'Pratos são o caso difícil clássico. Um prato de ataque é ruído de banda larga espalhado exatamente nas frequências de um “s” sibilante, e no espectrograma os dois são de fato parecidos. Modelos treinados com música real aprendem a manter as consoantes inteligíveis, o que significa deixar passar um pouco de prato em vez de deixar a voz com a língua presa. Se o vazamento incomoda mais do que a sibilância, um corte suave de agudos em torno de 8 kHz no resultado tira muito pouco da voz.',
    },
    {
      q: 'Dá para separar cada backing vocal?',
      a: 'Não, e nenhuma ferramenta consegue. O modelo separa voz de não voz. Ele não tem nenhuma noção de qual voz é qual. Dois cantores, ou uma voz principal e a própria dobra, são um objeto só para ele. O que sai são todas as vozes da música, misturadas.',
    },
    {
      q: 'A voz soa fina ou aguada.',
      a: 'Isso é artefato de separação e tem uma causa específica. O modelo decide quanto de cada frequência em cada momento pertence à voz, e onde não tem certeza ele divide a diferença. Essas decisões parciais, espalhadas pelo espectro e mudando a cada poucos milissegundos, são o que o ouvido percebe como um som aguado e com efeito de fase. Mixagens mais densas geram mais disso. Começar de um arquivo de melhor qualidade reduz o problema, porque o modelo tem mais detalhe para trabalhar.',
    },
    {
      q: 'Funciona com fala em vez de canto?',
      a: 'Pior do que você gostaria. O modelo foi treinado com música, então aprendeu como uma voz cantada sobre instrumentos aparece. Um podcast com música de fundo até é separado, mas um redutor de ruído feito para isso funciona melhor. Use a ferramenta para remover ruído de fundo, feita para tirar uma voz de uma sala barulhenta, e não de um arranjo.',
    },
  ],
  ui: {
    suffix: 'voz',
    action: 'Baixar a voz',
    title: 'Extração',
    hint: 'O mesmo modelo do removedor de voz, guardando a outra metade. Se você já usou aquela ferramenta, não há nada para baixar.',
    aiWhat:
      'É um modelo de IA que aprendeu a distinguir uma voz cantando dos instrumentos por trás dela, e ele roda no seu dispositivo, não num servidor. É o mesmo que o removedor de voz usa.',
    aiSpeed:
      'A extração leva mais ou menos o tempo da própria música, então uma faixa de quatro minutos leva uns quatro minutos.',
    runLabel: 'Extrair a voz',
    runBusy: 'Extraindo',
    runHint: 'Nada é baixado antes de você ouvir o resultado.',
    runDone: 'Extraída. A voz tem o próprio player abaixo. Ouça e depois baixe.',
    settingUp: 'Preparando o estúdio de IA',
    starting: 'Iniciando o motor',
    extracting: 'Extraindo',
    extractingVocal: 'Extraindo a voz',
    downloadingModel: 'Baixando o modelo de IA (uma vez só)',
    writing: 'Gravando o áudio',
    longTrack:
      'Este arquivo tem {duration}, então a extração vai demorar e precisa de bastante memória. Normalmente é melhor cortar antes só a parte de que você precisa.',
    stemVocal: 'Voz',
  },
  prose: `<h2>Por que uma voz isolada é mais difícil que um instrumental</h2>
<p>Esta ferramenta extrai a voz da música e entrega a acapella, sem os instrumentos. Se você quer o contrário, o instrumental sem a voz, use o <a href="/vocal-remover">removedor de voz</a>, que usa o mesmo modelo. Para separar bateria, baixo e o resto, use a ferramenta para <a href="/stem-splitter">separar instrumentos da música</a>.</p>
<p>As duas metades saem da mesma decisão, então parece que deveriam ter a mesma qualidade. Não têm, e essa diferença vale a pena entender, porque ela diz o que esperar.</p>
<p>Um instrumental é quase só um problema de subtração. Há muita música e pouca voz, então tirar a voz deixa algo cujos erros ficam escondidos debaixo de tudo o que continua tocando. Um pedaço de voz que escapou fica dentro de um arranjo completo, onde você talvez nem perceba.</p>
<p>Uma voz isolada não tem onde se esconder. Sem o arranjo, cada erro fica exposto contra um quase silêncio: um pedaço de caixa que ficou para trás aparece na hora, e um momento em que o modelo tirou demais vira um buraco audível. A mesma separação, julgada pela metade mais silenciosa, soa pior só porque não sobrou nada para mascarar os erros.</p>
<h2>O que fazer com o resultado</h2>
<p>Para aprender uma parte, isto é quase ideal. Ouvir exatamente o que um cantor faz com o tempo e o fraseado, sem nada no caminho, vale mais do que qualquer partitura, e os artefatos não atrapalham nada nesse caso.</p>
<p>Para um remix, trate o resultado como ponto de partida que vai precisar de ajuda. Uma voz isolada costuma melhorar com um filtro passa-altas em torno de 80 Hz, para tirar o embolado de graves que a separação deixou, e com um reverb novo, já que a sala original fica espalhada e incompleta. Dar um espaço novo e proposital a uma voz quase seca soa muito melhor do que tentar salvar um reverb tirado pela metade.</p>
<p>Para transcrição, passe o resultado depois pela ferramenta para <a href="/audio-transcriber">transcrever áudio</a>. O reconhecimento de fala é bem mais preciso numa voz sem a banda, porque o modelo que transcreve não precisa mais competir com instrumentos nas mesmas frequências da voz.</p>
<h2>Como conseguir uma acapella melhor</h2>
<p>Comece pela melhor cópia da música que você tiver. Um MP3 de bitrate baixo já perdeu detalhes finos que o modelo usa para separar a voz dos instrumentos, e esses detalhes não voltam. Um arquivo sem perdas ou um MP3 de 320 kbps dá uma acapella mais limpa.</p>
<p>Corte antes o trecho de que você precisa. A extração leva mais ou menos a duração do áudio e usa bastante memória, então separar só um refrão é muito mais rápido e muito mais leve do que separar a música inteira.</p>`,
} satisfies ToolLocale<Ui>;
