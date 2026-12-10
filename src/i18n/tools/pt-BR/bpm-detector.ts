import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/bpm-detector.strings';

export default {
  slug: 'detector-de-bpm',
  name: 'Detector de BPM',
  title: 'Detector de BPM online grátis: descubra o BPM da música',
  description:
    'Descubra o BPM de qualquer música direto no navegador. Grátis, sem cadastro e sem enviar o arquivo: a análise acontece no seu dispositivo.',
  tagline: 'Solte uma música e veja o andamento em BPM, com uma indicação clara de quanto confiar no número.',
  short: 'Descubra o BPM de uma música e veja quanto confiar no resultado.',
  keywords: [
    'detector de BPM',
    'descobrir bpm da música',
    'descobrir bpm da musica',
    'descobrir bpm online',
    'bpm da música',
    'bpm da musica',
    'detector de bpm online',
    'andamento da música',
  ],
  steps: [
    'Solte a música na página. A análise começa assim que o áudio é decodificado. Não há botão para apertar nem nada para baixar depois.',
    'Leia o andamento. A frase embaixo do número diz, em palavras simples, quão clara estava a batida, e isso importa mais do que o próprio número.',
    'Se a leitura parecer errada, arraste uma seleção sobre um trecho com batida constante, puxada pela bateria, e ative “Medir só a seleção”. Introduções, breakdowns e aplausos confundem a medição.',
    'Confira as linhas de meio tempo e tempo dobrado antes de confiar na resposta. A autocorrelação não distingue 87 BPM de 174 BPM, então escolha a que bate com o jeito que você conta a música.',
  ],
  faq: [
    {
      q: 'Como ele encontra o andamento?',
      a: 'Ele monta um envelope de energia com quadros de 10 milissegundos, guarda só as subidas, para que os ataques contem e os decaimentos não, e depois compara esse sinal de ataques com uma cópia dele mesmo deslocada no tempo. O deslocamento que melhor alinha os ataques é o período da batida. Sessenta dividido por esse período, em segundos, dá o BPM.',
    },
    {
      q: 'Por que ele mostrou metade ou o dobro do BPM que eu esperava?',
      a: 'Porque as duas respostas estão matematicamente certas. Se as batidas caem a cada 0,5 segundo, elas também se alinham a cada 1,0 e a cada 0,25 segundo, e a autocorrelação tem picos em todos esses pontos. O detector traz o resultado para a faixa de 70 a 180 BPM, onde fica a maior parte da música. Isso acerta em pop e house e erra em drum and bass ou numa balada lenta. As linhas de meio tempo e tempo dobrado existem para você escolher a que corresponde ao jeito que você realmente conta.',
    },
    {
      q: 'O que é uma boa leitura de confiança?',
      a: 'Uma leitura com confiança alta veio de um pico claro e repetido e costuma ser exata em música eletrônica feita em grade. Uma leitura razoável normalmente está certa com margem de cerca de uma batida. Uma leitura incerta quer dizer que nenhum espaçamento se destacou. Trate o número como palpite e meça de novo num trecho selecionado com percussão evidente.',
    },
    {
      q: 'Funciona numa música em que o andamento muda?',
      a: 'Não como um número único. A medição supõe um andamento constante em tudo o que recebe e devolve um só valor, então uma música que acelera no meio cai em algum ponto entre os dois. Selecione cada parte separadamente e meça uma de cada vez.',
    },
    {
      q: 'Ele encontra o tempo forte ou a fórmula de compasso?',
      a: 'Não. Ele mede o espaçamento entre as batidas e mais nada. Não sabe onde começa o primeiro compasso, se a música está em 4/4 ou 3/4, nem onde cai o primeiro bumbo. Isso pede outro tipo de análise. Para sincronizar batidas, o espaçamento é o que você precisa de qualquer forma.',
    },
    {
      q: 'Por que uma gravação ao vivo ou de música clássica dá um resultado ruim?',
      a: 'Rubato, crescendos de orquestra e a variação humana espalham os picos de ataque dos quais o método depende. Um naipe de cordas não tem ataque seco para detectar, e um baterista que respira com a música produz um espaçamento que varia alguns por cento. Tudo o que foi programado em grade mede de forma limpa. O que foi tocado no sentimento, não.',
    },
    {
      q: 'É preciso o bastante para mixar um set?',
      a: 'Para música produzida em grade, a leitura costuma ser exata ou ficar a um décimo de BPM. Para material tocado ao vivo, confira de ouvido antes de confiar. Em nenhum dos casos o arquivo é enviado, então você pode analisar uma faixa que ainda nem foi lançada.',
    },
  ],
  ui: {
    suffix: 'bpm',
    tempo: 'Andamento',
    bpmUnit: 'batidas por minuto',
    measuring: 'Medindo',
    reading: 'Leitura',
    whenToCount: 'Quando contar assim',
    halfName: 'Meio tempo',
    halfWhen:
      'Conte assim para drum and bass, jungle e tudo o que você marcaria com o pé a cada duas batidas.',
    mainName: 'Detectado',
    mainWhen: 'O espaçamento com a correlação mais forte, trazido para a faixa de 70 a 180.',
    doubleName: 'Tempo dobrado',
    doubleWhen:
      'Conte assim para hip-hop lento e baladas, em que o pulso que você sente é metade da grade programada.',
    whereTitle: 'Onde medir',
    whereHint: 'Arraste sobre a forma de onda para escolher um trecho.',
    selectionOnly: 'Medir só a seleção',
    selectionOnlyHint:
      'Útil quando uma introdução, um final ou um breakdown puxa o resultado para longe. Ative e selecione oito compassos de bateria constante.',
    noneLabel: 'Nenhum andamento encontrado',
    noneText:
      'Nada neste áudio se repete com regularidade suficiente para medir. Isso é normal em fala, música ambiente e voz sem acompanhamento.',
    highLabel: 'Confiança alta',
    highText:
      'Um espaçamento entre batidas se destacou com clareza acima de todos os outros. Em música produzida em grade, uma leitura assim costuma ser exata.',
    fairLabel: 'Confiança razoável',
    fairText:
      'A batida está lá, mas não é perfeitamente regular, como numa gravação ao vivo. O número deve estar certo com margem de cerca de uma batida.',
    unclearLabel: 'Incerto',
    unclearText:
      'Nenhum espaçamento se destacou, então trate isto como um palpite. Tente de novo num trecho com batida constante e audível, usando a chave abaixo.',
  },
  prose: `<h2>Como um computador encontra a batida</h2>
<p>Este detector de BPM mede o andamento de uma música, ou seja, quantas batidas ela tem por minuto. Ele não altera nada: para mudar o BPM de um arquivo, use a ferramenta para <a href="/tempo-changer">mudar o BPM da música</a>. E se você também quer saber em que tom a música está, a ferramenta para <a href="/key-finder">descobrir o tom da música</a> faz essa parte.</p>
<p>Uma batida não é algo que existe dentro de um arquivo de áudio. Não há nenhuma marca nos dados dizendo “bumbo aqui”. Há só uma longa lista de valores de amostra. Detectar o andamento é deduzir o pulso a partir de como a energia dessas amostras muda ao longo do tempo.</p>
<p>O primeiro passo é um <strong>envelope de ataques</strong>. O arquivo é picado em quadros de 10 milissegundos, a energia de cada um é medida, e a diferença entre quadros vizinhos só é guardada quando é positiva. Esse detalhe faz o método funcionar: uma batida de bateria é uma subida repentina de energia, e o decaimento depois dela é uma descida. Guardar só as subidas transforma uma forma de onda contínua em algo próximo de uma lista de ataques.</p>
<p>O segundo passo é a <strong>autocorrelação</strong>. O sinal de ataques é comparado com uma cópia dele mesmo deslocada no tempo, uma vez para cada espaçamento de batida possível. Quando o deslocamento coincide com o período real da batida, pico cai sobre pico e a correlação sobe. O deslocamento com a melhor pontuação é o período, e 60 dividido por ele dá as batidas por minuto. O quanto essa melhor pontuação se destaca da média das outras é o que a linha de confiança informa.</p>
<h2>Erros de oitava: por que 87 e 174 são a mesma resposta</h2>
<p>A autocorrelação tem uma fraqueza estrutural. Se os ataques se repetem a cada meio segundo, eles também se repetem a cada quarto de segundo e a cada segundo inteiro, e esses deslocamentos também correlacionam bem. O algoritmo não tem opinião musical sobre qual deles você chamaria de andamento: os três descrevem a mesma grade. Isso se chama erro de oitava, e todo detector de andamento tem esse problema, inclusive os que vêm dentro das DAWs profissionais.</p>
<p>A solução comum, usada aqui, é trazer a resposta para a faixa em que fica a maior parte da música, de 70 a 180 BPM. Isso acerta muito mais do que erra, e erra em lugares previsíveis: drum and bass roda de verdade a 174, não a 87, e um hip-hop lento feito a 140 normalmente é contado a 70. É exatamente por isso que as linhas de meio tempo e tempo dobrado aparecem ao lado do número principal. Escolha a que bate com o jeito que você marcaria o ritmo com o pé.</p>
<h2>Quando o número não quer dizer nada</h2>
<p>Alguns materiais não têm andamento mensurável, e um detector que devolve um número confiante mesmo assim está enganando você. Piano solo com pedal, cordas de orquestra, pads de música ambiente, fala e voz sem acompanhamento não têm os ataques secos de que o envelope depende. O mesmo vale para gravações com muito aplauso ou barulho de público, que enchem o envelope de subidas sem relação com a batida.</p>
<p>Gravações ao vivo são uma versão mais leve do mesmo problema. Um baterista humano varia um ou dois por cento ao longo de uma música, então o pico de correlação se espalha e a resposta vira uma média, não um valor exato. Se você precisa acertar o andamento de uma gravação ao vivo, meça um trecho curto e regular com a chave de seleção e use o resultado como ponto de partida, não como verdade.</p>`,
} satisfies ToolLocale<Ui>;
