import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/equalizer.strings';

export default {
  slug: 'equalizador-de-audio',
  name: 'Equalizador de áudio online',
  title: 'Equalizador de áudio online grátis: EQ de 8 bandas para MP3',
  description:
    'Equalizador de áudio online com oito bandas e predefinições para voz, música, podcast e grave. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Ajuste o timbre de qualquer arquivo de áudio com oito bandas e veja a curva real.',
  short: 'Equalizador de oito bandas com predefinições para voz, música e podcast.',
  keywords: [
    'equalizador de áudio',
    'equalizador de audio',
    'equalizador online',
    'equalizar áudio online',
    'equalizar audio online',
    'equalizador online mp3',
    'equalizador grátis',
    'eq online',
  ],
  steps: [
    'Solte um arquivo de áudio na página. Ele é decodificado pelo seu navegador, então um set longo de DJ abre tão rápido quanto um áudio de voz, e nada é enviado.',
    'Escolha uma predefinição como ponto de partida, ou deixe em Plano e vá direto aos controles.',
    'Arraste um controle para cima ou para baixo, entre −12 e +12 dB. A curva atrás dos controles é a resposta real do filtro que os seus ajustes produzem. A caixa acima de cada controle aceita um valor exato, e um clique duplo no controle volta para zero.',
    'Ouça e compare. A versão equalizada aparece num player próprio embaixo dos controles, e o original sem mudança continua no player acima.',
    'Escolha um formato de saída e clique em Baixar.',
  ],
  faq: [
    {
      q: 'Por que as bandas das pontas se comportam diferente das outras?',
      a: 'Os controles de 60 Hz e 16 kHz são filtros shelf (de prateleira): eles sobem ou descem tudo o que fica além da frequência de corte, em vez de criar uma lombada num ponto. As seis bandas do meio são filtros de pico com cerca de um terço de oitava de largura, então afetam uma faixa em volta do centro e deixam as vizinhas em paz. Os equalizadores físicos também usam filtros shelf nas pontas, porque um pico estreito em 16 kHz quase não se ouviria.',
    },
    {
      q: 'Devo reforçar ou cortar?',
      a: 'Corte sempre que puder. Um corte não gasta margem (headroom), enquanto cada decibel de reforço aproxima o arquivo da distorção, e o ouvido percebe menos uma mudança que tira do que uma que acrescenta. Se uma mixagem soa abafada, tente cortar 400 Hz antes de subir 12 kHz. O resultado costuma ser o mesmo brilho percebido, com mais espaço sobrando.',
    },
    {
      q: 'Por que o arquivo distorce depois que reforço o grave?',
      a: 'O áudio digital tem um teto rígido em 0 dBFS. Uma faixa masterizada perto desse teto não tem espaço para mais 9 dB em 60 Hz, então os picos achatam e você ouve estalos a cada bumbo. Baixe as outras bandas numa quantidade parecida em vez de subir uma, ou passe o resultado depois pelo normalizador para trazer o arquivo inteiro de volta para baixo do teto.',
    },
    {
      q: 'Reforçar 16 kHz não muda nada no meu MP3. Por quê?',
      a: 'A maioria dos codificadores com perda descarta tudo acima de uma frequência de corte para economizar bits: cerca de 16 kHz a 128 kbps, e 19 a 20 kHz em taxas maiores. Se o conteúdo foi jogado fora na codificação, não há nada lá em cima para subir, e você só ganha um pouco de chiado. Comece de um arquivo sem perda se a oitava de cima for importante.',
    },
    {
      q: 'O que a predefinição Rádio faz?',
      a: 'Ela imita a limitação de banda de uma transmissão: uma queda forte embaixo, um reforço na faixa de 1 a 2,4 kHz, onde fica a clareza da fala, e um corte acima de 12 kHz. É um efeito de estilo, e não uma correção. Para um som de telefone ou de rádio comunicador de verdade, o modificador de voz tem uma predefinição com a banda mais estreita.',
    },
    {
      q: 'O equalizador limpa uma gravação com ruído?',
      a: 'Só quando o ruído fica numa parte do espectro diferente da que você quer manter. O zumbido da rede elétrica em 50 ou 60 Hz, o ronco do ar-condicionado e o barulho do trânsito ficam abaixo da voz e podem ser reduzidos com a banda de baixo. Um chiado de banda larga se sobrepõe à voz inteira, então cortá-lo também corta a própria voz. O equalizador muda o equilíbrio entre frequências; ele não separa dois sons que dividem a mesma.',
    },
    {
      q: 'Equalizar muda o tempo do áudio?',
      a: 'Um pouco. Estes são filtros biquad de fase mínima, o mesmo tipo usado em todo equalizador analógico e na maioria dos digitais, e eles deslocam a fase em volta de cada banda que tocam. Nos ajustes suaves daqui, isso não se ouve. Só fica perceptível com vários reforços grandes sobrepostos, o que é mais um motivo para fazer mudanças pequenas em algumas bandas em vez de uma mudança extrema numa só.',
    },
  ],
  ui: {
    suffix: 'eq',
    curve: 'Curva',
    curveHint: 'As predefinições são um ponto de partida. Mova qualquer banda e a curva vira personalizada.',
    preset: 'Predefinição',
    presetFlat: 'Plano, sem mudança',
    presetVoice: 'Voz / podcast, clareza para a fala',
    presetMusic: 'Música, curva suave em sorriso',
    presetBass: 'Mais grave, peso embaixo',
    presetTreble: 'Mais agudo, detalhe e ar',
    presetPodcast: 'Podcast, sem ronco, médios à frente',
    presetRadio: 'Rádio, timbre de transmissão com banda limitada',
    presetCustom: 'Personalizado',
    bandGain: 'Ganho de {band} em decibéis',
    headroomFlat: 'Plano. A exportação vai ser idêntica à fonte, fora a mudança de formato.',
    headroomCuts:
      'Só cortes, então não há risco de distorção e o arquivo vai sair um pouco mais baixo.',
    headroomBoost:
      'O maior reforço é {gain} em {band}. Se a fonte já estava perto do máximo, deixe a opção abaixo ligada para o reforço não distorcer.',
    level: 'Nível',
    fit: 'Baixar os picos para −1 dBFS se um reforço for distorcer',
    previewLabel: 'Equalizado',
  },
  prose: `<h2>Para que serve cada banda do equalizador</h2>
<p>Este equalizador de áudio ajusta o timbre inteiro de um arquivo. Se você só quer mais grave, com um controle só, use a ferramenta de <a href="/bass-booster">aumentar o grave</a>.</p>
<p>Um equalizador de oito bandas cobre a faixa audível em passos de mais ou menos uma oitava e um terço, o que é largo o bastante para ser rápido e fino o bastante para resolver a maioria dos problemas de timbre. Saber o que fica em cada faixa poupa muito tempo de tentativa e erro.</p>
<p><strong>60 Hz</strong> é peso: o corpo do bumbo, o fundo do baixo e o ronco do caminhão lá fora. Alto-falantes de celular não reproduzem essa faixa, então reforçar aqui só vale a pena em fones e caixas de verdade. <strong>150 Hz</strong> é calor, e também onde uma sala pequena acrescenta um ronco grave; um corte aqui é a correção mais comum para uma gravação que soa embolada. <strong>400 Hz</strong> é a região de som de caixa: em excesso, a voz parece vir de dentro de um armário. <strong>1 kHz</strong> carrega o som anasalado; raramente é lugar de reforçar.</p>
<p><strong>2,4 kHz</strong> é presença, e o ouvido é mais sensível aqui do que em qualquer outro ponto. Por isso um pequeno reforço faz a voz saltar para a frente, e um grande cansa em um minuto. <strong>6 kHz</strong> guarda a borda das consoantes e os chiados do “s”; a diferença entre nítido e áspero muitas vezes são dois decibéis aqui. <strong>12 kHz</strong> é ar, a sensação de espaço aberto em volta dos pratos e da respiração. <strong>16 kHz</strong> é brilho, e muitas vezes some de vez em arquivos com perda, porque os codificadores descartam primeiro a oitava de cima.</p>
<h2>Corte primeiro, reforce depois</h2>
<p>Para a maioria dos problemas existem dois caminhos que soam iguais: reforçar o que falta ou cortar o que está escondendo. O corte quase sempre é o melhor. Ele não gasta margem, então nada é empurrado para o teto de 0 dBFS. Costuma soar menos processado, porque o ouvido nota uma ressonância acrescentada mais rápido do que uma retirada. E deixa espaço para subir o arquivo inteiro depois com o <a href="/audio-normalizer">normalizador de áudio</a>, o que dá a mesma mudança percebida sem nenhum risco.</p>
<p>Mexa pouco. Três decibéis já são uma mudança clara numa banda; seis são uma mudança forte; doze são um efeito especial. Se uma curva precisa de mais do que alguns decibéis em várias bandas ao mesmo tempo, o problema costuma estar na fonte, e não no timbre: um microfone no lugar errado ou uma sala que precisava de tratamento.</p>
<h2>Filtros shelf, filtros de pico e por que as pontas são diferentes</h2>
<p>As seis bandas do meio são filtros de pico. Cada uma faz uma lombada ou um vale em forma de sino centrado na sua frequência, que diminui em direção às vizinhas, então as bandas se sobrepõem um pouco e dá para desenhar uma curva suave entre elas. Os controles de 60 Hz e 16 kHz são filtros shelf: agem sobre tudo abaixo ou acima da frequência de corte, e não em volta de um ponto central.</p>
<p>Isso é uma escolha de propósito, e não um atalho. Um sino centrado em 16 kHz teria a maior parte da energia acima do limite da audição humana, então quase não se ouviria. Um filtro shelf sobe a oitava de cima inteira e faz o que “mais ar” quer dizer de verdade. A mesma lógica vale embaixo, onde “mais grave” quer dizer tudo abaixo da frequência de corte, e não uma única nota ressonante em 60 Hz.</p>`,
} satisfies ToolLocale<Ui>;
