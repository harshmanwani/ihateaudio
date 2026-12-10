import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/sample-rate-converter.strings';

export default {
  slug: 'converter-taxa-de-amostragem',
  name: 'Converter a taxa de amostragem',
  title: 'Converter taxa de amostragem de áudio: 44,1 e 48 kHz',
  description:
    'Mude a taxa de amostragem de um áudio para 16, 44,1 ou 48 kHz com filtro anti-aliasing. Grátis, no navegador, sem enviar o arquivo.',
  tagline: 'Troque a taxa de amostragem sem aliasing e veja o que cada taxa consegue guardar.',
  short: 'Converta um áudio para 8, 16, 22,05, 44,1, 48 ou 96 kHz sem enviar o arquivo.',
  keywords: [
    'converter taxa de amostragem',
    'mudar taxa de amostragem de áudio',
    'taxa de amostragem 44.1 ou 48 kHz',
    'taxa de amostragem de áudio',
    'converter 48khz para 44.1khz',
    'converter audio para 16khz',
    'resample audio',
    'sample rate',
  ],
  steps: [
    'Solte o arquivo de áudio na página. A taxa de amostragem atual é lida do cabeçalho do arquivo e aparece logo abaixo.',
    'Escolha a taxa de que o destino precisa: 16 kHz para modelos de fala, 44,1 kHz para CD e música, 48 kHz para qualquer coisa que vai para vídeo.',
    'Leia os avisos. Escolher uma taxa maior que a original não acrescenta detalhe, e a página diz isso em vez de deixar você achar o contrário.',
    'Exporte em WAV ou FLAC para manter exatamente a taxa escolhida e clique em Converter e baixar. O MP3 aceita só uma lista fixa de taxas e muda para a mais próxima.',
  ],
  faq: [
    {
      q: 'Converter para uma taxa maior melhora a qualidade?',
      a: 'Não. Subir a taxa interpola entre amostras que já existem; inventa valores plausíveis, mas não recupera nada. Uma gravação de 22 kHz convertida para 96 kHz continua sem nada acima de 11 kHz, porque nada acima de 11 kHz foi captado. O único motivo para subir a taxa é um programa ou aparelho que recusa a taxa menor.',
    },
    {
      q: 'Que taxa os modelos de reconhecimento de fala querem?',
      a: '16 kHz em mono, quase sempre. O Whisper e a maioria dos modelos de fala convertem tudo para 16 kHz internamente como primeiro passo, então entregar um arquivo de 48 kHz em estéreo só dá trabalho a eles. Converter antes deixa o arquivo de três a seis vezes menor, sem efeito na transcrição.',
    },
    {
      q: 'Por que 44,1 kHz é um número tão estranho?',
      a: 'Ele vem da fita de vídeo. Antes de existirem gravadores de áudio digital, engenheiros guardavam áudio digital como se fosse vídeo em fitas U-matic, usando um adaptador PCM. Três amostras por linha útil davam 245 linhas a 60 campos por segundo no NTSC e 294 linhas a 50 campos no PAL, e as duas contas dão exatamente 44.100. O padrão do CD herdou esse número em 1980 e ele nunca mais saiu.',
    },
    {
      q: 'O que é aliasing, e esta ferramenta evita isso?',
      a: 'Quando você baixa a taxa, as frequências acima do novo teto não têm para onde ir e voltam para a faixa audível como assobios e chiados sem relação harmônica. Conversores corretos aplicam antes um filtro passa-baixa íngreme para removê-las, e este também: um filtro windowed-sinc plano dentro de 0,05 dB até 18 kHz nas taxas de CD. O que fica acima do novo teto é removido, então uma mixagem brilhante levada a 22,05 kHz perde a oitava de cima, mas isso não vira ruído.',
    },
    {
      q: 'Mudar a taxa de amostragem muda o tom ou a duração?',
      a: 'Aqui, não. A conversão recalcula os valores das amostras para que o áudio ocupe o mesmo tempo na nova taxa. O que as pessoas costumam ter em mente é ler um arquivo numa taxa diferente sem recalcular, o que muda o tom e a duração ao mesmo tempo. Isso é o que faz a ferramenta de mudar a velocidade do áudio, que é outra página.',
    },
    {
      q: 'Escolhi 96 kHz, mas o MP3 saiu com 48 kHz. Por quê?',
      a: 'O MP3 aceita só nove taxas de amostragem: 8; 11,025; 12; 16; 22,05; 24; 32; 44,1 e 48 kHz. Qualquer outra é convertida para a taxa permitida mais próxima durante a codificação, e 96 kHz vira 48 kHz. Exporte em WAV ou FLAC se você precisa manter a taxa exata; os dois aceitam qualquer taxa.',
    },
    {
      q: 'O que motores de jogo e sistemas de telefonia esperam?',
      a: 'Unity e Godot trabalham bem com 44,1 ou 48 kHz e muitas vezes reduzem sozinhos a taxa de efeitos curtos para economizar memória. O Asterisk e a maioria dos sistemas VoIP querem 8 kHz para codecs de banda estreita ou 16 kHz para banda larga. Aparelhos embarcados e bibliotecas de áudio para microcontroladores costumam exigir 22,05 kHz ou 16 kHz em mono e recusam qualquer outra coisa.',
    },
  ],
  ui: {
    suffix: 'reamostrado',
    action: 'Converter e baixar',
    title: 'Taxa de amostragem',
    titleHint: 'Lida do arquivo quando ele carrega.',
    readingSpectrum: 'Lendo o espectro…',
    convertTo: 'Converter para',
    rate8000: '8 kHz, telefone, VoIP de banda estreita',
    rate16000: '16 kHz, modelos de fala, voz em banda larga',
    rate22050: '22,05 kHz, metade do CD, áudio embarcado',
    rate32000: '32 kHz, transmissão e DAT de longa duração',
    rate44100: '44,1 kHz, padrão do CD e da música',
    rate48000: '48 kHz, vídeo, cinema e áudio profissional',
    rate96000: '96 kHz, produção em alta resolução',
    highestFrequency: 'Frequência mais alta que ela consegue guardar',
    nyquist: 'Metade da taxa de amostragem, ou seja, {half} a {rate}.',
    upsampleTitle: 'Isto é aumentar a taxa',
    mp3Title: 'O MP3 não aceita esta taxa',
    ceilingLabel: 'teto de {value} kHz',
    thisFileIs: 'Este arquivo está em {rate}.',
    emptyRoom:
      'Este arquivo não tem nada acima de {half}, então o espaço extra que {ceiling} oferece fica vazio. Nada se perde e nada se ganha.',
    notMoving: 'O teto não muda, então o espectro passa intacto.',
    sharedAbove:
      '{percent}% deste arquivo fica acima de {ceiling}. O conversor filtra essa parte antes de mudar a taxa, então ela é removida em vez de voltar para a faixa audível. {verdict}',
    inaudibleLoss: 'Neste nível nada audível se perde, e por isso a fala converte de forma limpa.',
    audibleLoss: 'Isso já basta para ouvir os agudos mais abafados.',
    upsampleText:
      'O arquivo foi gravado em {source}, então não contém nada acima de {half}. Converter para {rate} cria novas amostras entre as existentes. O arquivo fica maior e não ganha nenhum detalhe que não foi gravado. Faça isso só se algo depois exigir a taxa maior.',
    mp3Text:
      'O MP3 aceita só um conjunto fixo de taxas de amostragem, e {rate} não está entre elas. O codificador vai converter o arquivo de novo, para {nearest}. Escolha WAV ou FLAC na barra de exportação para manter a taxa escolhida.',
  },
  prose: `<h2>O que o número significa</h2>
<p>Uma gravação digital é uma lista de medidas de amplitude feitas em intervalos fixos. A taxa de amostragem é quantas dessas medidas acontecem por segundo, e o teorema de Nyquist-Shannon define a consequência: a frequência mais alta que uma gravação consegue representar é exatamente metade da taxa. A 44,1 kHz, o teto é 22,05 kHz, com folga acima dos cerca de 20 kHz que uma audição jovem e boa alcança. A 8 kHz, o teto é 4 kHz, e é por isso que numa ligação telefônica o “S” e o “F” soam quase iguais: a energia que diferencia essas consoantes fica acima de 4 kHz e simplesmente não está lá.</p>
<p>Todo o resto vem daí. Dobrar a taxa não deixa o áudio duas vezes melhor; só afasta ainda mais um teto que já estava acima da sua audição, enquanto dobra o espaço ocupado e o custo de processamento. Onde taxas maiores ajudam de verdade é na produção, porque efeitos que geram novos harmônicos, como distorção, saturação e compressão pesada, têm espaço para colocá-los antes que eles voltem para baixo.</p>
<h2>Por que as taxas padrão são esses números</h2>
<p>O 44,1 kHz é herança do hardware de vídeo dos anos 1970. Não havia gravadores de áudio digital, então engenheiros usavam um adaptador PCM para gravar áudio digital em fita U-matic como se fosse imagem. Três amostras por linha útil davam 44.100 amostras por segundo, tanto no NTSC quanto no PAL, e quando o padrão do CD foi escrito, em 1980, ele adotou a taxa em que os masters já estavam gravados.</p>
<p>O 48 kHz veio do vídeo e do cinema profissional, onde se divide bem com as taxas de quadros e deixa um pouco mais de margem para os filtros anti-aliasing; continua sendo o padrão de todo editor de vídeo. O 32 kHz serviu à transmissão e ao modo de longa duração do DAT. O 22,05 kHz, metade exata de 44,1, foi a taxa mais comum da multimídia dos anos 1990 e ainda aparece em sistemas embarcados. O 16 kHz é a taxa da fala em banda larga, adotada pelo AMR-WB e hoje por praticamente todo modelo de reconhecimento de fala. E o 8 kHz é a rede telefônica, igual desde que a transmissão digital chegou nos anos 1960.</p>
<h2>O que baixar a taxa custa</h2>
<p>Baixar a taxa não é de graça. Todo conteúdo acima do novo teto precisa ser removido antes; se não for, ele não desaparece, mas volta para a faixa audível como tons sem relação harmônica. Um prato brilhante vira um tremido metálico, e o chiado das consoantes vira aspereza. Conversores corretos aplicam um filtro passa-baixa íngreme antes de descartar amostras justamente para evitar isso.</p>
<p>Esta ferramenta faz isso. Ela converte com um filtro windowed-sinc, plano dentro de 0,05 dB até 18 kHz nas taxas de CD, que remove o que a nova taxa não consegue guardar antes de qualquer amostra ser descartada. O que ela não consegue é manter essa faixa: música brilhante levada a 22,05 kHz ou menos perde tudo acima de uns 10 kHz. Para fala, mensagens de voz e qualquer coisa que vai para um modelo de transcrição, como o <a href="/audio-transcriber">transcritor de áudio</a>, não há nada lá em cima para perder.</p>
<p>Se você quer mudar o tom ou a duração de propósito, use a ferramenta para <a href="/speed-changer">mudar a velocidade do áudio</a>. Aqui o arquivo é processado no seu navegador e não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
