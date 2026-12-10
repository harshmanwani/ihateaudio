import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-widener.strings';

export default {
  slug: 'abrir-estereo',
  name: 'Abrir o estéreo',
  title: 'Abrir o estéreo online grátis: stereo widener por mid/side',
  description:
    'Abra o estéreo de uma mixagem ou estreite o som em direção ao mono. Processamento mid/side, grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Deixe uma mixagem estéreo mais larga ou mais estreita, sem tirar o centro do lugar.',
  short: 'Abre ou fecha a imagem estéreo de uma mixagem com mid/side.',
  keywords: [
    'abrir o estéreo',
    'abrir estereo',
    'stereo widener online',
    'stereo widener',
    'ampliar o estéreo',
    'efeito stereo',
    'mid side',
  ],
  steps: [
    'Solte um arquivo estéreo na página. A ferramenta precisa de dois canais diferentes entre si. Um arquivo mono não tem nada para abrir, e ela avisa.',
    'Mova o controle Largura do estéreo. 1 é o original, acima de 1 empurra as laterais para fora e 0 junta a mixagem inteira no centro.',
    'Observe a linha embaixo do controle: ela mostra quanto do som some quando o resultado é somado em mono, que é o que acontece na maioria dos celulares e caixas inteligentes.',
    'Toque o resultado abaixo dos controles para ouvir a mudança. Recue até a imagem ficar larga com o centro ainda firme, e baixe.',
  ],
  faq: [
    {
      q: 'O que o número de largura multiplica de fato?',
      a: 'O sinal lateral (side). A ferramenta reconstrói o arquivo como um canal central, ou mid (tudo o que os dois canais têm em comum), e um canal lateral, que é a diferença entre eles. Depois multiplica o lateral pela largura antes de refazer esquerda e direita. Em 1, o lateral fica intacto e o arquivo é, na intenção, igual ao original. Em 0, o lateral some. Em 3, ele fica três vezes mais alto em relação ao centro.',
    },
    {
      q: 'Por que a minha mixagem soa oca quando toca em mono?',
      a: 'Porque somar em mono junta os dois canais, e tudo o que estava no sinal lateral aparece neles com sinais opostos, então se anula por completo. Abrir o estéreo não muda o volume da versão mono. Muda quanto do som total fica na parte que vai sumir. Essa diferença entre a versão estéreo e a mono é o que a linha embaixo do controle mede.',
    },
    {
      q: 'Onde as pessoas vão ouvir isto em mono?',
      a: 'Em mais lugares do que se imagina. Todo alto-falante de celular, quase toda caixa Bluetooth portátil, caixas inteligentes com um alto-falante só, notebooks com alto-falantes tão próximos que agem como uma fonte única, o som de teto de mercados e cafés e a saída de subwoofer de qualquer sistema de balada. Se a faixa vai para vídeo em rede social, conte com uma boa parte do público ouvindo a soma em mono.',
    },
    {
      q: 'O controle não muda nada no meu arquivo. O que está errado?',
      a: 'O arquivo provavelmente é mono duplo: dois canais com o mesmo áudio, o que é comum quando uma gravação mono é exportada como estéreo. Canais iguais querem dizer que o sinal lateral é silêncio, e silêncio multiplicado por três continua silêncio. A ferramenta detecta isso e avisa quando o arquivo carrega.',
    },
    {
      q: 'Largura 0 é o mesmo que a ferramenta de estéreo para mono?',
      a: 'Soa igual, mas não é o mesmo arquivo. Largura 0 deixa dois canais com o mesmo áudio, então a exportação ainda tem tamanho de estéreo. A ferramenta de estéreo para mono gera um arquivo de um canal de verdade, com cerca de metade do tamanho, que é a escolha certa para gravações de voz e podcasts.',
    },
    {
      q: 'Por que abrir o estéreo faz o arquivo distorcer?',
      a: 'O canal esquerdo reconstruído é o central mais o lateral multiplicado, então triplicar o lateral pode empurrar um pico além do máximo, mesmo que nenhum dos canais originais chegasse lá. As amostras que passariam do teto são cortadas, e isso se ouve como estalos nas partes mais altas. O aviso embaixo do controle aparece quando a largura atual vai distorcer, e baixar o nível da fonte antes de abrir evita o problema.',
    },
    {
      q: 'Até onde posso abrir antes de soar errado?',
      a: 'Em música, de 1,2 a 1,5 costuma ser a faixa útil. Além disso, o centro (onde normalmente ficam a voz principal, o bumbo e o baixo) começa a parecer escavado e a mixagem ganha um ar de fase desfocada nos fones. O sinal de alerta: a faixa impressiona por dez segundos e cansa depois de um minuto.',
    },
  ],
  ui: {
    suffix: 'largo',
    width: 'Largura',
    widthHint: '1 é o original. Abaixo de 1 estreita em direção ao centro.',
    correlation: 'Correlação',
    corrNegative:
      'Abaixo de zero, os canais estão parcialmente fora de fase. Qualquer coisa que some isto em mono (um alto-falante de celular, o sistema de uma balada, uma caixa Bluetooth) vai anular parte da mixagem.',
    corrVeryWide:
      'Muito largo. Sobrevive em mono, mas o centro está fino e a imagem está perto do ponto em que deixa de se sustentar.',
    corrMono:
      'Praticamente mono: quase tudo está no centro, então há pouco sinal lateral para abrir.',
    corrHealthy:
      'Uma imagem estéreo saudável. O centro continua firme e a soma em mono mantém a mixagem inteira.',
    monoTitle: 'Este arquivo é mono',
    monoBody:
      'Não há sinal lateral para abrir, então os controles estão desligados. Converta o arquivo para estéreo antes, ou use a ferramenta de áudio 8D, que cria uma imagem estéreo a partir de uma fonte mono em vez de esticar uma que já existe.',
    dualMonoTitle: 'Os dois canais são iguais',
    dualMonoBody:
      'Este é um arquivo mono duplo: dois canais com o mesmo áudio. O sinal lateral é silêncio, e multiplicar silêncio não tem efeito, então abrir o estéreo não consegue fazer nada com ele.',
    stereoWidth: 'Largura do estéreo',
    stereoWidthNum: 'Multiplicador da largura do estéreo',
    jumpTo: 'Ir para',
    presetMono: 'Mono',
    presetOriginal: 'Original',
    presetWide: 'Largo',
    monoLoss: 'Somado em mono, isto perde {n} dB do que um ouvinte em estéreo escuta.',
    clipWarning:
      'Nesta largura, os picos mais altos passam {level} do máximo e vão distorcer. Diminua a largura, ou baixe o nível com a ferramenta de volume antes de abrir o estéreo.',
  },
  prose: `<h2>Mid e side, os dois sinais escondidos em todo arquivo estéreo</h2>
<p>Abrir o estéreo deixa mais larga uma mixagem que já é estéreo. Se o seu arquivo é mono, ou se você quer um som que gira em volta da cabeça, use o <a href="/8d-audio-maker">criador de áudio 8D</a>.</p>
<p>Um arquivo estéreo é guardado como um canal esquerdo e um direito, mas esse não é o único jeito de descrevê-lo. Some os dois e divida por dois e você tem o <strong>mid</strong>, o sinal central: tudo em que os dois canais concordam, o que numa mixagem típica é a voz principal, o bumbo, a caixa e o baixo. Subtraia um do outro e divida por dois e você tem o <strong>side</strong>, o sinal lateral: tudo em que os canais discordam, como o reverb, a sala, os sintetizadores abertos e as guitarras jogadas para as pontas. Os dois juntos guardam exatamente a mesma informação que esquerda e direita, e um par pode ser reconstruído a partir do outro sem perder nada.</p>
<p>Esse é o mecanismo inteiro desta ferramenta, que muita gente procura como stereo widener. O arquivo é convertido em mid e side, o side é multiplicado pela largura, e esquerda e direita são reconstruídas como mid mais side e mid menos side. Suba o multiplicador e as diferenças entre os canais ficam exageradas, o que o ouvido entende como uma imagem mais larga. Ponha em zero e o side some, deixando o mid nos dois canais: um arquivo centrado, que soa mono. Nada é atrasado, nada tem a fase invertida e nada é acrescentado; só muda a proporção entre o que os canais dividem e o que não dividem.</p>
<h2>Compatibilidade com mono, e por que ela ainda importa</h2>
<p>Há uma pegadinha na própria conta. Somar em mono é esquerda mais direita, e o sinal lateral aparece nos dois com sinais opostos, então se anula por completo. O que você empurrou para as laterais não fica mais baixo em mono: some. Abrir o estéreo nunca deixa a versão mono maior; só aumenta a distância entre o que um ouvinte em estéreo escuta e o que um ouvinte em mono escuta.</p>
<p>Isso seria só teoria se a reprodução em mono fosse rara, e não é. Alto-falantes de celular, a maioria das caixas Bluetooth portáteis e as caixas inteligentes com um alto-falante só são mono. Lojas e academias usam som de teto em mono, e os sistemas de balada somam os graves antes do subwoofer, porque dois subwoofers com graves diferentes brigam entre si na sala.</p>
<p>A linha embaixo do controle deixa isso concreto: ela compara o nível da soma em mono com o resultado estéreo na largura atual. Menos de um decibel é normal numa mixagem comercial. Quatro ou cinco querem dizer que metade da energia percebida da faixa está num material que um alto-falante de celular nunca vai reproduzir.</p>
<h2>Até onde abrir, e quando ir para o outro lado</h2>
<p>Em música, pouco funciona. Entre 1,1 e 1,4 a imagem se abre sem o centro perder firmeza. Acima de 1,5 a voz e o baixo começam a soar escavados, e a faixa inteira ganha um ar de fase nos fones que impressiona por alguns segundos e cansa depois de um minuto. O extremo da faixa existe para efeitos de propósito, e não para masterização.</p>
<p>Estreitar é a direção esquecida. Baixar a largura para 0,7 ou 0,8 aperta uma mixagem gravada com microfones muito afastados e muitas vezes faz o som funcionar melhor em alto-falantes pequenos. Para fala, é quase sempre a escolha certa: a voz pertence ao centro, e qualquer abertura nela é som de sala que você preferia não ter. Para fala, considere ir até um arquivo mono de verdade com a ferramenta de <a href="/stereo-to-mono">estéreo para mono</a>: mesmo resultado, metade do tamanho.</p>`,
} satisfies ToolLocale<Ui>;
