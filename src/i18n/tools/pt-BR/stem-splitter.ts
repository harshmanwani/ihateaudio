import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stem-splitter.strings';

export default {
  slug: 'separar-instrumentos',
  name: 'Separar instrumentos da música',
  title: 'Separar instrumentos da música: voz, bateria e baixo',
  description:
    'Separe voz, bateria, baixo e o resto de uma música em faixas (stems) com IA no navegador. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Divida uma música em voz, bateria, baixo e outros, e baixe só as faixas que você quer.',
  short: 'Separe voz, bateria, baixo e outros instrumentos em faixas com IA.',
  keywords: [
    'separar instrumentos da música',
    'separar instrumentos de uma musica',
    'separador de faixas de áudio',
    'separador de faixas de audio',
    'separar stems online',
    'separar faixas de uma música',
    'stems',
    'separar bateria da música',
  ],
  steps: [
    'Solte a música e marque as faixas (stems) que você realmente quer. Cada uma é um modelo de IA separado de 28 MB e uma passada separada sobre o áudio, então pedir duas em vez de quatro corta pela metade o download e a espera.',
    'Corte antes se você só precisa de uma parte da música. A ferramenta trabalha com o que estiver carregado, e separar um refrão leva uma fração do tempo da música inteira.',
    'Clique em Separar em faixas. As faixas são feitas uma depois da outra, e o contador de progresso mostra qual está rodando.',
    'No fim você recebe um mixer: toque tudo junto, silencie uma parte ou ouça só uma. Julgue a separação de ouvido antes de baixar qualquer coisa e depois baixe as faixas que quiser, uma por uma, ou uma mixagem com o equilíbrio que você ajustou.',
  ],
  faq: [
    {
      q: 'Quanto tempo isso leva de verdade?',
      a: 'Mais ou menos a duração da música para cada faixa pedida, num núcleo do processador. Quatro faixas de uma música de quatro minutos dão algo como quinze minutos num notebook, e menos se o navegador puder usar vários núcleos. É o custo real de rodar no seu dispositivo em vez de numa GPU alugada, e é por isso que as faixas podem ser escolhidas uma a uma: a maioria das pessoas quer a bateria ou o baixo, não as quatro.',
    },
    {
      q: 'Por que as quatro faixas somadas não dão o original?',
      a: 'Por dois motivos, e o primeiro é proposital. Cada modelo lê só parte da faixa de frequências: o modelo de baixo olha abaixo de uns 5,5 kHz, porque é ali que fica o baixo e a resolução rende mais, e o modelo de outros para em torno de 11 kHz. O que fica acima desses limites não está em nenhuma faixa. O segundo motivo é que os quatro modelos foram treinados separadamente e nunca precisaram concordar entre si, então eles se sobrepõem e discordam nas bordas. A soma chega perto do original, mas não é igual.',
    },
    {
      q: 'Qual faixa vale a pena para quê?',
      a: 'Bateria e baixo são as mais confiáveis, porque as duas são bem marcadas no ritmo e no espectro, e os modelos as encontram com facilidade. A voz é boa. Outros é a mais fraca, e não tem como ser diferente: ela é definida como tudo o que não é as três primeiras, ou seja, guitarras, teclados, cordas, metais e sintetizadores ao mesmo tempo, identificados por exclusão e não pelo que são. Se o seu objetivo é um playback sem o cantor, o removedor de voz faz um trabalho melhor do que somar três faixas.',
    },
    {
      q: 'Dá para tirar só a guitarra?',
      a: 'Não com estes modelos. A separação em quatro faixas é um padrão de um benchmark de pesquisa, e outros é onde cai todo o resto. Existem modelos que isolam um instrumento específico, mas eles são treinados para cada instrumento e seriam mais um download cada, para um resultado bem menos confiável do que estas quatro faixas.',
    },
    {
      q: 'Acabou a memória no meio do processo.',
      a: 'Quatro faixas significam guardar quatro resultados com a duração inteira, mais o original, mais os espectrogramas de trabalho. Numa música longa isso cresce rápido, e o modelo de baixo é o que mais consome, porque a transformada dele é a maior. Peça menos faixas de cada vez (elas ficam guardadas uma a uma, então dá para fazer a bateria agora e o baixo depois sem baixar nada de novo) ou corte a música antes.',
    },
    {
      q: 'São os mesmos modelos dos artigos de pesquisa?',
      a: 'Sim. É o conjunto de quatro faixas da KUIELab, do Music Demixing Challenge, e cada faixa usa o tamanho de transformada com que foi treinada, que é diferente para cada uma: 6144 para voz, 4096 para bateria, 16384 para baixo e 8192 para outros. Esses valores foram confirmados aqui por medição, não supostos, porque um tamanho de transformada errado não dá erro: ele só separa pior, sem avisar.',
    },
  ],
  ui: {
    suffix: 'stem',
    title: 'Faixas',
    hint: 'Um modelo de IA e uma passada por faixa. Escolha só o que você precisa: é a diferença entre alguns minutos e um quarto de hora.',
    vocals: 'Voz',
    drums: 'Bateria',
    bass: 'Baixo',
    other: 'Outros',
    vocalsLower: 'voz',
    drumsLower: 'bateria',
    bassLower: 'baixo',
    otherLower: 'outros',
    aiWhat:
      'Cada parte que você marca é um download separado de 28 MB, guardado depois para acontecer uma vez só. São modelos de IA que aprenderam como uma voz, uma bateria ou um baixo soam sozinhos, e eles rodam no seu dispositivo, não num servidor.',
    aiSpeed: 'Conte com mais ou menos a duração da música para cada parte escolhida.',
    runLabel: 'Separar em faixas',
    runBusy: 'Separando',
    runHint: 'Nada é baixado antes de você ouvir o resultado.',
    runDone: 'Separado. Ouça as partes abaixo e depois baixe as que quiser.',
    settingUp: 'Preparando o estúdio de IA',
    starting: 'Iniciando o motor',
    splitting: 'Separando',
    pickOne: 'Escolha pelo menos uma faixa.',
    pickOneFirst: 'Escolha pelo menos uma faixa antes.',
    costPaidOne: '{n} faixa: {size} para baixar e depois cerca de {duration} de processamento.',
    costPaidOther: '{n} faixas: {size} para baixar e depois cerca de {duration} de processamento.',
    costFreeOne: '{n} faixa: nada para baixar, cerca de {duration} de processamento.',
    costFreeOther: '{n} faixas: nada para baixar, cerca de {duration} de processamento.',
    stemProgress: '{stem}, {i} de {n}',
    separatingStem: 'Separando {label}',
    downloadingStem: 'Baixando o modelo de {stem}',
    loadingStem: 'Carregando o modelo de {stem}',
    writingStem: 'Gravando a faixa de {stem}',
    failedOneError:
      'A faixa de {stem} não pôde ser separada. Normalmente é o navegador ficando sem memória. Tente um trecho mais curto ou feche outras abas.',
    failedAllError:
      'Nenhuma faixa pôde ser separada. Normalmente é o navegador ficando sem memória numa música longa. Tente cortar antes ou pedir menos faixas.',
    joiner: ' e ',
    failedOneNote:
      'A faixa {stems} não pôde ser separada, por isso ela não aparece abaixo. O resto saiu normalmente. Rodar só essa faixa, ou um trecho mais curto, costuma funcionar.',
    failedOtherNote:
      'As faixas {stems} não puderam ser separadas, por isso elas não aparecem abaixo. O resto saiu normalmente. Rodar só essas faixas, ou um trecho mais curto, costuma funcionar.',
  },
  prose: `<h2>O que é uma faixa (stem), e o que estas não são</h2>
<p>Esta ferramenta separa os instrumentos da música em quatro faixas: voz, bateria, baixo e outros. Ela não corta a música no tempo: para dividir um arquivo em pedaços, use a ferramenta para <a href="/audio-splitter">dividir áudio em partes</a>. E se você só quer a música sem a voz, o <a href="/vocal-remover">removedor de voz</a> faz isso melhor e numa passada só.</p>
<p>Num estúdio, stems são as gravações separadas de verdade, exportadas da sessão antes de alguém mixar tudo. Elas são perfeitas porque nunca foram juntadas.</p>
<p>O que esta ferramenta produz é uma estimativa dessas gravações, reconstruída a partir da mixagem final por um modelo de IA que aprendeu como bateria, baixo e vozes costumam aparecer. É útil de verdade e não é a mesma coisa. Se você vai fazer um remix oficial, peça as faixas originais. Se você quer aprender uma linha de baixo, montar um mashup, tocar junto ou entender o que um produtor fez, uma estimativa basta.</p>
<h2>Por que os limites de frequência importam mais aqui</h2>
<p>Cada um destes modelos lê um número fixo de bandas de frequência, e como o tamanho da transformada muda de uma faixa para outra, o teto também muda. O baixo é analisado com uma janela muito longa, o que dá ótima resolução de frequência nos graves (exatamente o que você precisa para separar uma nota de baixo de um bumbo) ao custo de cobrir só o quarto de baixo do espectro. Nada acima de uns 5,5 kHz aparece na faixa de baixo, e tudo bem, porque nada do que você quer de um baixo está lá em cima.</p>
<p>Isso aparece quando você soma as faixas de novo e percebe que faltam os agudos. Não é um defeito para contornar: é assim que estes modelos são. Se você precisa do complemento completo de uma faixa, subtraia essa faixa do original por conta própria em vez de somar as outras três.</p>
<h2>Como conseguir um resultado melhor</h2>
<p>Comece pela melhor fonte que você tiver. Um MP3 de 320 kbps ou um arquivo sem perdas dá aos modelos detalhes que um arquivo de 128 kbps já jogou fora, e parte desses detalhes é o que distingue um chimbal de um “s” sibilante.</p>
<p>Separe um trecho em vez da música inteira quando puder. Não é só mais rápido: o resultado é idêntico, porque os modelos trabalham em blocos curtos e não têm memória do resto da música, então não há nada a perder cortando antes com a ferramenta para <a href="/audio-trimmer">cortar áudio</a>.</p>
<p>Espere que a bateria seja a faixa mais convincente, e julgue a ferramenta pela faixa de que você precisa, não pela mais fraca. Uma faixa Outros mediana diz muito pouco sobre a qualidade da bateria.</p>`,
} satisfies ToolLocale<Ui>;
