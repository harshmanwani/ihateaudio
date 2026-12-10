import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/dynamic-compressor.strings';

export default {
  slug: 'compressor-de-voz',
  name: 'Compressor de áudio (dinâmica)',
  title: 'Compressor de voz online grátis: nivelar o volume',
  description:
    'Compressor de voz online: nivele o volume de podcasts, aulas e gravações com threshold, ratio, attack e release. Grátis e sem enviar o arquivo.',
  tagline: 'Aproxime as partes altas e baixas de uma gravação para a voz ficar num nível constante.',
  short: 'Nivele o volume de uma voz ou música com um compressor de dinâmica completo.',
  keywords: [
    'compressor de voz',
    'compressor de voz online',
    'nivelar volume de áudio',
    'nivelar volume de audio',
    'compressor de dinâmica',
    'compressor para podcast',
    'compressor de audio online',
  ],
  steps: [
    'Solte a gravação na página. O player toca o resultado comprimido, então cada mudança que você faz fica audível na hora, comparada com o arquivo de origem.',
    'Comece por uma predefinição. Voz / podcast serve para qualquer coisa falada; Suave é o ponto de partida menos agressivo para música.',
    'Mova o threshold até os momentos altos serem pegos e os baixos ficarem de fora, e depois ajuste o ratio para decidir com que firmeza eles são segurados.',
    'Molde o caráter com attack e release: um attack mais lento mantém o impacto das consoantes e dos transientes, e um release mais longo impede que o nível fique pulsando entre as palavras.',
    'Suba o makeup gain para trazer o arquivo inteiro de volta a um nível útil, escolha um formato e baixe.',
  ],
  faq: [
    {
      q: 'O que o threshold define?',
      a: 'O nível a partir do qual o compressor começa a agir. Tudo abaixo dele passa sem nenhuma mudança; tudo acima é abaixado de acordo com o ratio. Baixar o threshold faz mais partes da gravação serem processadas, e é por isso que thresholds muito baixos em material calmo soam esmagados em vez de controlados.',
    },
    {
      q: 'Que ratio devo usar?',
      a: 'Para fala, de 3:1 a 5:1 deixa a voz uniforme sem chamar atenção. Em torno de 2:1 quase não se ouve e serve para dar coesão à música de forma suave. Acima de uns 10:1 o compressor funciona como limitador: nada passa muito do threshold, o que é certo para controlar picos e errado para o timbre.',
    },
    {
      q: 'Por que um attack rápido deixa o som sem vida?',
      a: 'Porque os primeiros milissegundos de um som carregam a maior parte da identidade dele. Segurar em 1 ms tira o transiente de cada consoante, batida de bateria e ataque de palheta, e o resultado soa macio e distante. Um attack de 15 a 30 ms deixa o transiente passar e comprime só o corpo do som que vem depois, o que mantém o impacto.',
    },
    {
      q: 'Minha voz parece estar respirando entre as palavras. O que é isso?',
      a: 'É o chamado pumping, e vem de um release curto demais. O compressor se recupera por completo em cada pausa, então o ruído da sala por baixo da voz sobe e desce a cada sílaba. Leve o release para perto de 200 a 300 ms e o movimento fica lento demais para ser ouvido como efeito.',
    },
    {
      q: 'Isto é o mesmo que normalizar?',
      a: 'Não, e os dois resolvem problemas opostos. Normalizar aplica um único ganho fixo ao arquivo inteiro e deixa a dinâmica exatamente como estava. A compressão muda o ganho o tempo todo conforme o sinal, e é isso que reduz a distância entre as partes altas e baixas. Comprima primeiro, se precisar, e normalize depois.',
    },
    {
      q: 'Para que serve o knee?',
      a: 'Ele controla o quão de repente o ratio entra em ação em volta do threshold. Um knee duro de 0 dB quer dizer que o compressor está totalmente desligado um decibel abaixo e totalmente ligado um decibel acima, o que se ouve em material que fica perto da linha. Um knee suave de 10 dB ou mais faz o ratio entrar aos poucos e combina com voz e instrumentos acústicos.',
    },
    {
      q: 'Devo comprimir antes ou depois de remover o silêncio?',
      a: 'Remova o silêncio primeiro. Um removedor de silêncio funciona com um limiar de nível, e a compressão sobe as partes baixas, inclusive o ruído da sala, o que pode levar o ruído de fundo acima desse limiar e impedir que as pausas sejam detectadas. Corte primeiro, comprima depois e ajuste o nível final por último.',
    },
  ],
  ui: {
    suffix: 'comprimido',
    title: 'Compressor',
    titleHint: 'A curva mostra o que as suas configurações fazem com um nível.',
    factMaterial: 'Seu material',
    factReduction: 'Redução de ganho',
    factOut: 'Saída, após makeup',
    factPeak: 'Pico na exportação',
    preset: 'Predefinição',
    presetVoice: 'Voz / podcast',
    presetMusic: 'Música',
    presetGentle: 'Suave',
    presetHeavy: 'Pesado',
    presetCustom: 'Personalizado',
    threshold: 'Threshold',
    thresholdAria: 'Threshold em decibéis',
    thresholdHint:
      'Onde o compressor começa a agir. O que é mais alto que isso é abaixado; o que é mais baixo passa sem mudança.',
    ratio: 'Ratio',
    ratioAria: 'Razão de compressão',
    ratioHint:
      'Com que firmeza ele segura. A 4:1, quatro decibéis acima do threshold saem como um. Acima de 10:1 você tem um limitador.',
    attack: 'Attack',
    attackAria: 'Tempo de attack em milissegundos',
    attackHint:
      'Quanto tempo ele espera antes de segurar. Rápido tira a mordida das consoantes e das batidas; de 15 a 30 ms mantém o impacto.',
    release: 'Release',
    releaseAria: 'Tempo de release em milissegundos',
    releaseHint:
      'Quanto tempo ele leva para soltar. Curto demais e o ruído de fundo respira entre as palavras; longo demais e um momento alto abaixa tudo o que vem depois.',
    knee: 'Knee',
    kneeAria: 'Largura do knee em decibéis',
    kneeHint:
      'O quão aos poucos o ratio entra em volta do threshold. 0 dB liga de repente; 10 dB ou mais entra suave e combina com voz.',
    makeup: 'Makeup gain',
    makeupAria: 'Makeup gain em decibéis',
    makeupHint:
      'A compressão abaixa os picos, então isto devolve o nível. Uns dois terços da redução de ganho mantêm o arquivo tão alto quanto era; a redução inteira pode clipar um arquivo alto.',
    curveThreshold: 'threshold',
    clipFix: 'Baixe o makeup gain em {by} dB, para {to}.',
    clipOver: 'A exportação chega a um pico de {peak}, então vai clipar. {fix}',
    clipNear: 'A exportação chega a um pico de {peak}, perto o bastante para clipar depois de codificada. {fix}',
    noteIdle:
      'O threshold está acima do nível desta gravação, então nada está sendo comprimido. Baixe-o até o ponto cruzar a dobra.',
    noteHeavy:
      'Mais de 12 dB de redução é um efeito pesado, não uma correção. Espere ouvir o compressor trabalhando.',
    noteNormal:
      'O ponto mostra onde esta gravação fica na curva, e a queda em relação à linha tracejada é o que ela perde.',
  },
  prose: `<h2>O que um compressor faz</h2>
<p>Esta página é um compressor de voz, ou seja, um compressor de dinâmica: ele nivela o volume de uma gravação e não muda o tamanho do arquivo. Se o que você precisa é de um arquivo menor, use a ferramenta para <a href="/audio-compressor">comprimir áudio</a>.</p>
<p>Um compressor é um controle de volume automático com uma regra. Ele observa o nível do sinal e, sempre que esse nível passa do <strong>threshold</strong> (limiar), abaixa o sinal. Não até o fim, só na proporção definida pelo <strong>ratio</strong>. A 4:1, quatro decibéis de entrada acima do threshold saem como um. Abaixo do threshold nada acontece, então os trechos baixos passam exatamente como chegaram.</p>
<p>A consequência é que a distância entre as partes mais altas e mais baixas da gravação diminui. É esse o objetivo. Um arquivo em que alguém se aproxima do microfone e depois se afasta não é inútil por ser alto demais ou baixo demais, mas por ser as duas coisas no mesmo arquivo. Abaixe os picos, use o <strong>makeup gain</strong> para levantar o arquivo todo de novo, e as partes baixas terminam mais altas do que começaram, enquanto as partes altas ficam mais ou menos onde estavam.</p>
<h2>Attack e release, os dois que as pessoas erram</h2>
<p>O attack é quanto tempo o compressor espera antes de segurar quando o sinal cruza o threshold. O release é quanto tempo ele leva para soltar depois. Os dois são medidos em milissegundos, e os dois mudam o caráter de uma gravação muito mais que o ratio.</p>
<p>Um attack muito rápido, de um a três milissegundos, pega o transiente inicial de cada consoante, batida de bateria e palhetada. É nesse transiente que mora a maior parte da clareza percebida, e é por isso que material muito comprimido soa macio e distante. Um attack de 15 a 30 ms deixa o transiente escapar e comprime só o corpo do som que vem atrás, o que controla o nível e mantém o impacto.</p>
<p>O release é de onde vêm os defeitos audíveis. Curto demais, e o compressor se recupera por completo em cada pausa, então o ruído da sala por baixo da voz sobe e desce a cada sílaba, o efeito chamado de pumping ou respiração. Longo demais, e ele nunca se recupera, então um único momento alto segura tudo o que vem depois por segundos. Para fala, de 100 a 250 ms é uma faixa confiável. Para música, um release mais ou menos no ritmo do andamento evita que o compressor brigue com o groove.</p>
<h2>Quando não comprimir</h2>
<p>Se o único problema é que o arquivo está baixo do começo ao fim, compressão é a ferramenta errada: isso é trabalho para ganho ou para normalização de loudness, e não custa nada da dinâmica. Use <a href="/volume-booster">aumentar volume do áudio</a> ou <a href="/audio-normalizer">normalizar áudio</a>. Se uma gravação é dinâmica de propósito, como uma peça clássica, um efeito sonoro ou qualquer coisa em que o contraste é o conteúdo, comprimir tira exatamente o que fazia ela funcionar.</p>
<p>E se você vai entregar para uma plataforma de streaming, ela normaliza o loudness na reprodução, então comprimir mais para ficar mais alto não deixa você mais alto. Deixa você mais achatado, no mesmo volume de todo mundo. O processamento acontece no seu navegador, e o arquivo não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
