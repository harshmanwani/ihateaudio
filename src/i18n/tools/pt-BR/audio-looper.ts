import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-looper.strings';

export default {
  slug: 'loop-de-audio',
  name: 'Áudio em loop',
  title: 'Loop de áudio online: repita um áudio várias vezes',
  description:
    'Crie um loop de áudio: repita um trecho quantas vezes quiser, com ou sem intervalo, e baixe um arquivo só. Grátis, no navegador, sem enviar nada.',
  tagline: 'Repita um trecho quantas vezes quiser e baixe tudo num arquivo só.',
  short: 'Repita um áudio várias vezes num único arquivo, com ou sem intervalo.',
  keywords: [
    'loop de áudio',
    'loop de audio',
    'áudio em loop',
    'audio em loop',
    'repetir áudio várias vezes',
    'repetir audio varias vezes',
    'criar loop de áudio online',
    'fazer loop de áudio',
  ],
  steps: [
    'Solte o trecho que você quer repetir. Corte antes se o começo ou o fim estiverem irregulares: um loop expõe cada defeito das bordas, de novo e de novo.',
    'Defina quantas vezes ele deve repetir. O total ao lado do título muda enquanto você arrasta, então você pode mirar numa duração em vez de chutar uma quantidade.',
    'Coloque um intervalo se as repetições não devem emendar uma na outra. Os intervalos ficam entre as repetições, então o arquivo termina em áudio e não em silêncio.',
    'Escolha um formato e clique em Baixar áudio em loop. As repetições são cópias das mesmas amostras, então o arquivo fica mais longo sem ficar pior.',
  ],
  faq: [
    {
      q: 'O loop vai ficar perfeito, sem emenda?',
      a: 'Só se o seu trecho já for assim. Esta ferramenta emenda o fim de uma repetição direto no começo da seguinte, sem nada entre elas, então a emenda é tão limpa quanto o trecho. Se ele termina no meio de uma nota ou tem uns quadros de silêncio no início, você vai ouvir isso a cada repetição. Corte no ponto exato do loop antes e volte.',
    },
    {
      q: 'Quantas repetições posso pedir antes de dar erro?',
      a: 'O limite é a memória, e a conta é fácil. Áudio decodificado ocupa cerca de 21 MB por minuto em estéreo a 44,1 kHz, e o resultado inteiro precisa existir na aba de uma vez. Trinta repetições de uma faixa de quatro minutos dão duas horas, uns 2,5 GB, mais do que a maioria das abas do navegador libera. Trinta repetições de um loop de dez segundos dão cinco minutos e uns 105 MB, o que não é nada. Trechos curtos são o ponto forte desta ferramenta.',
    },
    {
      q: 'Fica um intervalo depois da última repetição?',
      a: 'Não. O intervalo é definido como o espaço entre repetições, então um arquivo com cinco repetições e intervalo de dois segundos tem quatro intervalos, não cinco. O áudio termina no instante em que a última repetição termina. Se você quer silêncio no final (para uma música de espera que deve pausar antes de o player recomeçar), coloque com a ferramenta de cortar áudio, ou defina o intervalo e aceite que o ponto do loop agora fica dentro do arquivo.',
    },
    {
      q: 'Por que criar um arquivo longo em vez de apertar repetir no player?',
      a: 'Porque muitos lugares não têm botão de repetir. Editores de vídeo, programas de apresentação, totens, sistemas de telefone, instalações em exposições e a maioria dos players embutidos tocam o arquivo uma vez só. Um arquivo de vinte minutos feito de uma base de trinta segundos resolve isso sem depender de nenhum deles.',
    },
    {
      q: 'Cada repetição perde um pouco de qualidade?',
      a: 'Não. Cada repetição é uma cópia das mesmas amostras decodificadas, então a repetição quarenta é idêntica à primeira. A codificação acontece uma vez no final, sobre o resultado inteiro, como em qualquer outra exportação. Aqui a qualidade não se acumula com as repetições, só o tamanho do arquivo.',
    },
    {
      q: 'Posso fazer um arquivo que repete para sempre?',
      a: 'Um arquivo tem duração, então não. O que dá para fazer é um arquivo que repete sem emenda e deixar o player repetir: numa página web, isso é o atributo loop do elemento de áudio, num motor de jogo é uma opção no recurso de som. Criar um arquivo longo é a saída para os casos em que essa opção não existe.',
    },
    {
      q: 'Qual vai ser o tamanho do arquivo exportado?',
      a: 'Quase proporcional ao número de repetições. Dez repetições de um MP3 de 1 MB ficam perto de 10 MB, com uma pequena variação se o codificador achar a repetição um pouco mais barata de descrever. Intervalos quase não custam nada num formato com perdas e custam preço cheio em WAV, em que cada segundo de silêncio ocupa exatamente os mesmos bytes que um segundo de música.',
    },
  ],
  ui: {
    suffix: 'em-loop',
    action: 'Baixar áudio em loop',
    repeats: 'Repetições',
    repeatsHint: 'Defina a quantidade para ver a duração final.',
    seamReading: 'Lendo o ponto do loop…',
    times: 'Número de repetições',
    gap: 'Intervalo entre repetições',
    gapNum: 'Intervalo entre repetições em segundos',
    copiesGap: '{n} cópias com {gap} s entre elas',
    copiesBackToBack: '{n} cópias emendadas',
    clipEnd: 'fim do trecho',
    nextStart: 'início da próxima cópia',
    seamGapTick:
      'O trecho ainda está tocando a {level}% da escala máxima quando para, então cortar direto para {gap} s de silêncio vai estalar. Um fade curto no final resolve.',
    seamGapClean:
      'Há silêncio entre as repetições, então a emenda não tem como estalar. O trecho já termina baixo, e é isso que faz funcionar.',
    seamStep:
      'As duas bordas estão a {step}% da escala máxima de distância, então cada repetição começa com um degrau na forma de onda, e um degrau é um clique. Corte o trecho para as duas pontas caírem num cruzamento por zero, ou deixe um intervalo.',
    seamQuieter:
      'O trecho termina cerca de {db} dB mais baixo do que começa, então cada repetição recomeça com um salto audível. A emenda em si está limpa: são os níveis que não combinam.',
    seamLouder:
      'O trecho termina cerca de {db} dB mais alto do que começa, então cada repetição recomeça com um salto audível. A emenda em si está limpa: são os níveis que não combinam.',
    seamClean:
      'As bordas se encontram com diferença de até {db} dB e não há degrau na emenda, então o loop vai repetir sem clique.',
    total: '{n} repetições · {total} no total',
    heavy:
      '{length} de áudio precisam de cerca de {memory} de memória enquanto o arquivo é montado. Isso basta para falhar num celular e ficar lento num notebook. Tente menos repetições.',
  },
  prose: `<h2>O que faz um loop sem emenda</h2>
<p>Um loop fica perfeito quando o fim e o começo do trecho são intercambiáveis: mesmo nível, mesma fase, mesma posição musical. A repetição não cria essa propriedade, ela só mostra se você já tinha. Tudo o que esta ferramenta pode fazer é juntar as cópias com perfeição, e ela faz. Qualquer tranco que você ouvir no ponto do loop já estava no trecho antes de chegar aqui. Se você quer juntar arquivos diferentes, e não repetir o mesmo, use a ferramenta de <a href="/audio-joiner">juntar áudios</a>.</p>
<p>Em música, o limite certo é quase sempre uma barra de compasso, e a duração de um compasso é conta, não opinião. Um compasso de 4/4 dura 60 ÷ BPM × 4 segundos: exatamente 2 segundos a 120 BPM, 1,875 a 128, cerca de 1,379 a 174. Corte o trecho num número inteiro de compassos com essa duração e o loop encaixa. Se você não sabe o andamento, o <a href="/bpm-detector">detector de BPM</a> diz, e os campos de tempo da ferramenta de <a href="/audio-trimmer">cortar áudio</a> aceitam centésimos de segundo, o que é mais fino do que o erro que você ouviria.</p>
<p>Para todo o resto (som ambiente, chuva, máquinas, uma base de sintetizador) a regra é cortar onde a onda cruza o zero e o conteúdo é neutro. Um ponto de loop no meio do canto de um pássaro se denuncia a cada ciclo. O mesmo ponto dois segundos depois, num fundo uniforme, passa despercebido.</p>
<h2>Onde ficam os intervalos</h2>
<p>O intervalo é medido entre as repetições, e de propósito não existe intervalo depois da última. Então cinco repetições com intervalo de dois segundos geram quatro intervalos, e o arquivo termina no instante em que a quinta repetição termina. É o comportamento certo quase sempre: um arquivo que termina em silêncio parece mais longo do que é em qualquer editor, e a pausa final vira um buraco estranho quando o arquivo entra numa linha do tempo.</p>
<p>Os intervalos são silêncio digital, não fade, então só servem quando o trecho já termina limpo. Um loop de estudo com dois segundos entre as passadas é o uso clássico: tempo suficiente para reposicionar as mãos e curto o bastante para manter o andamento na cabeça. Para uma base contínua, deixe o intervalo em zero. Se o final do trecho estala, coloque antes um <a href="/fade-in-out">fade out</a> curto.</p>
<h2>Quando parar</h2>
<p>O resultado inteiro é montado na memória antes de qualquer codificação, então a duração tem um teto rígido que depende do seu aparelho, não da ferramenta. Com cerca de 21 MB por minuto em estéreo a 44,1 kHz, meia hora de saída dá uns 630 MB de memória de trabalho, e os navegadores começam a recusar memória um pouco acima disso na maioria das máquinas, e muito antes nos celulares.</p>
<p>Duas coisas dão mais espaço. Uma fonte mono corta o custo pela metade na hora, o que não custa nada se o trecho é uma voz ou um efeito mono. E um loop curto repetido muitas vezes custa exatamente o mesmo que um loop longo repetido poucas vezes: o que pesa é a duração total, não a quantidade. Se você precisa de horas de ambiente, gere vinte minutos aqui e deixe o player repetir esse arquivo.</p>`,
} satisfies ToolLocale<Ui>;
