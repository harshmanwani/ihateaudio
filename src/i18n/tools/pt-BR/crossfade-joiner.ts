import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/crossfade-joiner.strings';

export default {
  slug: 'crossfade',
  name: 'Juntar músicas com crossfade',
  title: 'Crossfade online: transição entre músicas grátis',
  description:
    'Junte músicas com crossfade de potência constante: uma faixa entra enquanto a outra sai, sem queda de volume. Grátis, no navegador e sem enviar nada.',
  tagline: 'Faça uma música entrar enquanto a outra sai, sem buraco no volume.',
  short: 'Junte músicas com transição suave, uma entrando por cima da outra.',
  keywords: [
    'crossfade',
    'crossfade online',
    'transição entre músicas',
    'transicao entre musicas',
    'mixar duas músicas online',
    'mixar duas musicas',
    'juntar músicas com transição',
    'juntar musicas com transicao',
  ],
  steps: [
    'Solte os arquivos que você quer misturar. Eles são decodificados no seu aparelho, então um conjunto de faixas inteiras abre tão rápido quanto um de trechos, e o botão de adicionar arquivos traz mais sem bagunçar a ordem que você montou.',
    'Coloque as faixas na ordem de reprodução. Arraste uma linha pela alça ou use os botões de subir e descer, que funcionam pelo teclado.',
    'Defina a duração do crossfade. Cada junção se sobrepõe nesse tanto, então o arquivo final fica mais curto que a soma das partes. O total mostra quanto.',
    'Escolha um formato e clique em Baixar arquivo mixado. Cada junção é feita com uma mistura de potência constante, então o nível fica estável durante toda a transição.',
  ],
  faq: [
    {
      q: 'O que quer dizer potência constante, e por que não só baixar uma enquanto a outra sobe?',
      a: 'Esse jeito mais simples (ganho constante) deixa as duas faixas a 50 por cento no ponto do meio. Para materiais diferentes, o que se soma é a potência, não a amplitude, então 0,5 mais 0,5 dá metade da potência inicial: uma queda audível de 3 dB bem no meio de cada transição. Um crossfade de potência constante usa curvas de cosseno e seno, e como cos² mais sen² é sempre 1, a potência total fica igual do começo ao fim. Você ouve uma coisa virar outra, sem buraco entre elas.',
    },
    {
      q: 'Por que o arquivo final é mais curto que a soma das partes?',
      a: 'Porque as faixas se sobrepõem em vez de ficarem em fila. Cada junção tira uma duração de crossfade do total, então juntar quatro faixas de quatro minutos com crossfade de oito segundos dá 16 minutos menos três vezes oito segundos: 15 minutos e 36 segundos. O total no painel já leva isso em conta.',
    },
    {
      q: 'Quanto tempo deve durar o crossfade?',
      a: 'Para música eletrônica com batida casada, de quatro a doze segundos, mais ou menos oito a dezesseis compassos no andamento de pista. Para ambientes e drones, de três a cinco segundos, o bastante para nenhum instante isolado ser a transição. Para fala e blocos de podcast, de 0,3 a 1 segundo. Mais que isso e duas pessoas ficam falando ao mesmo tempo, o que soa como erro e não como mistura.',
    },
    {
      q: 'A ferramenta casa as batidas ou alinha os andamentos?',
      a: 'Não. O crossfade é só uma operação de nível: não analisa andamento, não detecta o tempo forte e não estica nada. Se duas faixas têm andamentos diferentes, você vai ouvir os dois ao mesmo tempo na sobreposição. Descubra o andamento de cada uma com o detector de BPM e iguale com a ferramenta de mudar o BPM antes, depois volte aqui.',
    },
    {
      q: 'E se o crossfade for mais longo que um dos arquivos?',
      a: 'O controle não deixa chegar lá. O máximo dele é metade da duração do arquivo mais curto, depois que tudo é decodificado, porque uma sobreposição maior que o próprio arquivo não faz sentido: a faixa começaria a sair antes de terminar de entrar. Se você precisa de um crossfade longo, o arquivo curto é o que precisa mudar.',
    },
    {
      q: 'Quando devo usar a junção simples?',
      a: 'Sempre que a passagem de uma faixa para outra precisa ficar clara. Faixas de álbum, capítulos de audiolivro, tomadas separadas e qualquer coisa com aplausos ou anúncios entre os blocos pedem uma emenda seca, às vezes com intervalo. O crossfade é para material que deve soar contínuo: sets, mixagens, bases de ambiente e montagens.',
    },
    {
      q: 'A sobreposição soa oca ou metálica em vez de suave.',
      a: 'Isso acontece quando os dois arquivos têm o mesmo material gravado ou algo muito parecido: duas exportações da mesma mix, ou duas tomadas do mesmo instrumento. Sobrepor as cópias faz uma interferir na outra, cancelando algumas frequências e reforçando outras. É o chamado filtro pente, e soa metálico. O crossfade funciona melhor entre áudios realmente diferentes. Se os dois lados vêm da mesma fonte, use um corte seco.',
    },
  ],
  ui: {
    suffix: 'mixado',
    action: 'Baixar arquivo mixado',
    dropTitle: 'Solte os arquivos que você quer misturar',
    dropHint: 'escolha todos de uma vez, depois você muda a ordem',
    order: 'Ordem e mistura',
    orderHint: 'Arraste uma linha ou use as setas.',
    listLabel: 'Arquivos para misturar, na ordem de reprodução',
    previewNote: 'O player acima toca só o primeiro arquivo. O resultado mixado é montado quando você baixa.',
    fade: 'Duração do crossfade',
    fadeNum: 'Duração do crossfade em segundos',
    endToEnd: 'Um depois do outro',
    overlap: '{n} × {fade} s de sobreposição, {shorter} a menos que a soma',
    dip: 'queda de −3 dB, fade reto',
    holds: 'o nível se mantém na junção',
    outgoing: 'saindo',
    incoming: 'entrando',
    track: 'Faixa {n}',
    trackGeneric: 'faixa',
    oneFile: 'Um arquivo só. Adicione mais para misturar.',
    totalOne: '{files} arquivos · {length} depois de {n} crossfade',
    totalOther: '{files} arquivos · {length} depois de {n} crossfades',
    moveUp: 'Subir {name}',
    moveDown: 'Descer {name}',
  },
  prose: `<h2>Potência constante, não ganho constante</h2>
<p>Existem dois jeitos de passar de um áudio para outro, e o óbvio está errado. O crossfade de ganho constante abaixa a faixa que sai em linha reta enquanto sobe a que entra pela linha espelhada, e no meio do caminho as duas ficam em 50 por cento. Parece equilibrado, e é, em amplitude. O problema é que a percepção de volume segue a potência, não a amplitude, e para dois sinais diferentes as potências se somam. Metade mais metade dá metade da potência inicial: um buraco de 3 dB no meio de cada transição. Se você só quer emendar as faixas, sem sobreposição, a ferramenta de <a href="/audio-joiner">juntar áudios</a> faz isso.</p>
<p>Um crossfade de potência constante troca as retas por um quarto de cosseno e um quarto de seno. A faixa que sai é multiplicada por cos(t·π/2) e a que entra por sen(t·π/2), com <em>t</em> indo de 0 a 1. Como cos² mais sen² dá 1 para qualquer t, a potência somada fica constante em toda a sobreposição. É o crossfade que toda DAW usa por padrão para materiais diferentes, e é o que esta ferramenta aplica em cada junção.</p>
<p>A exceção que vale conhecer é o áudio correlacionado: duas cópias da mesma gravação, ou duas tomadas da mesma parte. Nesse caso a amplitude se soma, não a potência, então a potência constante dá um <em>pico</em> de 3 dB em vez de uma queda, mais o filtro pente dos dois sinais quase iguais interferindo. Isso não se resolve com ajuste: é sinal de que o crossfade é a junção errada.</p>
<h2>A duração é a única decisão criativa</h2>
<p>Todo o resto de um crossfade é conta, então a duração é onde entra o julgamento. A pergunta útil é: por quanto tempo você quer que o ouvinte fique em dúvida sobre qual faixa está ouvindo? Numa mixagem de pista, oito a dezesseis compassos de dúvida são o objetivo, essa ambiguidade é o ofício, e a 128 BPM dezesseis compassos dão trinta segundos. Entre duas bases de ambiente, três a cinco segundos bastam para nenhum instante ser a emenda. Se as faixas têm andamentos diferentes, descubra cada um com o <a href="/bpm-detector">detector de BPM</a> e iguale com a ferramenta de <a href="/tempo-changer">mudar o BPM</a> antes.</p>
<p>A fala é o caso oposto. Duas vozes sobrepostas por mais de um segundo deixam de soar como transição e passam a soar como erro de edição, então junções de podcast e entrevista pedem de 300 milissegundos a um segundo, no máximo. Tempo suficiente para tirar o clique, curto o bastante para ninguém notar.</p>
<h2>O que a sobreposição custa</h2>
<p>Cada junção consome uma duração de crossfade do tempo total, porque o fim de uma faixa e o começo da próxima ocupam os mesmos segundos. Com <em>n</em> arquivos há <em>n</em>−1 junções, então o resultado dura a soma das partes menos o crossfade vezes <em>n</em>−1. Vale conferir quando você mira numa duração exata, e é por isso que um crossfade longo em muitos trechos curtos pode tirar uma quantidade surpreendente de material.</p>
<p>Isso também quer dizer que o áudio dentro da sobreposição deixa de existir sozinho. Se os últimos oito segundos de uma faixa têm algo que precisa ser ouvido com clareza, um crossfade de oito segundos vai enterrar isso debaixo do que vem depois. <a href="/audio-trimmer">Corte as faixas</a> para que as regiões sobrepostas sejam as partes que você aceita perder. Introduções e finais costumam ser, e é exatamente para isso que eles existem.</p>`,
} satisfies ToolLocale<Ui>;
