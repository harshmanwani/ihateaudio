import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/fade-in-out.strings';

export default {
  slug: 'fade-in-fade-out',
  name: 'Fade in e fade out',
  title: 'Fade in e fade out online grátis em MP3 e áudio',
  description:
    'Adicione fade in e fade out a uma música ou áudio, com quatro curvas e prévia na hora. Grátis, no navegador, sem cadastro e sem enviar o arquivo.',
  tagline: 'Faça o áudio entrar e sair suavemente, com a curva que você escolher.',
  short: 'Coloque fade in e fade out em qualquer áudio, com quatro formatos de curva.',
  keywords: [
    'fade in e fade out',
    'fade in fade out online',
    'adicionar fade out online',
    'fade out em música',
    'fade out musica',
    'fade in online',
    'colocar fade no áudio',
    'fade mp3',
  ],
  steps: [
    'Solte a faixa na página. A forma de onda que aparece é desenhada a partir das amostras reais, então o formato do fade fica visível assim que você definir um.',
    'Defina quanto tempo o fade in e o fade out devem durar. A forma de onda é redesenhada com as rampas aplicadas, o que geralmente basta para saber se a duração está boa.',
    'Escolha uma curva. Linear é a escolha segura para fades bem curtos. A curva em S é a que você quer em qualquer coisa acima de um ou dois segundos.',
    'A versão com fade aparece num player próprio abaixo dos controles, com o original intacto acima. Ouça ali, escolha um formato e clique em Baixar áudio com fade.',
  ],
  faq: [
    {
      q: 'Qual curva devo escolher?',
      a: 'Linear para fades de menos de meio segundo, em que o formato é breve demais para importar. Curva em S para fades longos, porque começa e termina plana e não tem um momento audível em que o fade começa. Exponencial para um fade out musical que deve afundar e deixar uma cauda. Logarítmica para um fade in que precisa ficar bem audível logo, em vez de subir devagar.',
    },
    {
      q: 'Por que um fade out linear parece não fazer nada e depois some de repente?',
      a: 'Porque a audição é mais ou menos logarítmica e o fade linear não é. Na metade de um fade linear o sinal está com metade da amplitude, o que dá só 6 dB a menos. Fica mais baixo, mas longe de soar com metade do volume, o que exige uns 10 dB. Toda a sensação de sumir fica espremida no último quarto. Se o seu fade out parece cair de um penhasco no final, é por isso, e a curva em S ou a exponencial resolve.',
    },
    {
      q: 'Quanto tempo deve durar um fade?',
      a: 'De dez a vinte milissegundos é um anticlique, não um fade: tempo suficiente para tirar um estalo e curto demais para se ouvir. De meio segundo a um segundo serve para fala e blocos de podcast. De três a oito segundos é a faixa em que cai quase todo final de música com fade. Trilhas de fundo de vídeo costumam pedir um a dois segundos, para o fade terminar antes do corte.',
    },
    {
      q: 'Posso colocar um fade no meio da faixa?',
      a: 'Aqui não. Esta ferramenta faz o fade in a partir da primeira amostra e o fade out até a última. Para fazer um fade num ponto interno, corte o arquivo nesse ponto com a ferramenta de cortar áudio, aplique o fade nas duas partes e junte de novo com a ferramenta de juntar áudios. Ou use a junção com crossfade, que faz essa operação numa etapa só.',
    },
    {
      q: 'O fade in come a primeira palavra ou a primeira batida.',
      a: 'O fade está mais longo que o espaço antes do som começar. Um fade in só chega ao volume total no final, então tudo o que está dentro dessa janela sai atenuado. Um fade de um segundo numa faixa em que o canto começa aos 0,3 segundo sempre vai soar errado. Encurte o fade, ou corte o silêncio do começo antes para o fade ter onde ficar.',
    },
    {
      q: 'Um fade pode causar clipping ou distorção?',
      a: 'Não. Um fade só multiplica as amostras por um número entre 0 e 1, então cada amostra fica onde está ou se aproxima do silêncio. Nada pode passar do pico que o arquivo já tinha. É o oposto de aumentar o volume, que pode clipar e clipa.',
    },
    {
      q: 'Fazer fade out até o silêncio deixa o arquivo menor?',
      a: 'Um pouco, num formato com perdas. Quase silêncio é barato de codificar, então um MP3 com fade fica levemente menor que a mesma faixa sem fade. Em WAV não faz diferença nenhuma, porque cada amostra ocupa os mesmos bytes, seja alta ou zero.',
    },
  ],
  ui: {
    suffix: 'com-fade',
    action: 'Baixar áudio com fade',
    fade: 'Fade',
    fadeHint: 'A versão com fade toca abaixo dos controles. O original fica acima.',
    fadeIn: 'Fade in',
    fadeInNum: 'Duração do fade in em segundos',
    fadeOut: 'Fade out',
    fadeOutNum: 'Duração do fade out em segundos',
    curve: 'Curva',
    linear: 'Linear, linha reta',
    scurve: 'Curva em S, plana nas duas pontas',
    exponential: 'Exponencial, deixa uma cauda',
    logarithmic: 'Logarítmica, muda logo no início',
    full: 'cheio',
    silent: 'silêncio',
  },
  prose: `<h2>O que é um fade, em números</h2>
<p>Um fade multiplica cada amostra por um número que vai de 0 a 1 ao longo da duração que você define. A operação inteira é essa. Nada é filtrado, nenhum seguidor de envelope entra em cena, e as amostras fora da região do fade são copiadas sem mudança. A única pergunta interessante é qual caminho esse multiplicador faz de 0 até 1, e é isso que o controle de curva escolhe. Se você quer passar de uma música para outra em vez de entrar ou sair do silêncio, use a ferramenta de <a href="/crossfade-joiner">crossfade</a>.</p>
<p>Com <em>t</em> indo de 0 a 1 ao longo do fade, as quatro opções calculam um ganho de <em>t</em>, <em>t²</em>, <em>√t</em> e <em>3t² − 2t³</em>, nessa ordem. Parece coisa de livro até você converter para decibéis no ponto do meio, que é onde mora a diferença. Na metade, a linear está 6 dB abaixo, a exponencial 12 dB, a logarítmica só 3 dB, e a curva em S está em 6 dB mas chega ali com inclinação zero nas duas pontas.</p>
<h2>Por que o formato muda o que você ouve</h2>
<p>A percepção de volume é mais logarítmica que linear. São precisos uns 10 dB de atenuação para um som parecer metade do volume, então um fade linear, que passa metade do tempo entre 0 e −6 dB, parece não fazer quase nada na primeira metade e depois some com pressa. Essa é a reclamação mais comum sobre fades, e a culpa não é da ferramenta: é um desencontro entre a aritmética e o ouvido.</p>
<p>A exponencial faz o contrário: o nível cai rápido e depois vai sumindo aos poucos, então uma música em fade out sai cedo do caminho do ouvinte mas mantém uma cauda longa e audível. A logarítmica segura o nível e cai no final, o que serve para um fade in que precisa firmar o material logo. A curva em S é plana no início e no fim, então não existe um instante perceptível em que o fade começa ou termina. É a que mais parece uma mão num fader de verdade, e o padrão mais seguro para tudo acima de um segundo.</p>
<h2>Fade como conserto, não enfeite</h2>
<p>A maioria dos fades em trabalho profissional tem 15 milissegundos e ninguém nunca ouve. Eles existem porque um áudio que começa ou para no meio da onda pede ao cone do alto-falante que pule do silêncio para um valor qualquer num instante, e esse pulo ocupa todo o espectro. Você ouve um clique ou uma pancada. Um fade de poucos milissegundos tira essa descontinuidade e é curto demais para ser notado como fade.</p>
<p>É por isso que um trecho recortado de uma gravação maior tantas vezes estala nas duas pontas, e um arquivo bem exportado não. Se você chegou aqui por causa de um clique, e não porque quer um fade musical, coloque 0,02 segundo nos dois campos e pare por aí. Mais longo também funciona, mas você começa a ouvir, e um fade audível num efeito sonoro de dois segundos é outro problema, diferente do que você veio resolver. Se o clique está numa emenda entre dois arquivos, a ferramenta de <a href="/audio-joiner">juntar áudios</a> e a de <a href="/audio-trimmer">cortar áudio</a> ajudam a trabalhar as partes separadas.</p>`,
} satisfies ToolLocale<Ui>;
