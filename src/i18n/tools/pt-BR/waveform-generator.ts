import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/waveform-generator.strings';

export default {
  slug: 'gerador-de-waveform',
  name: 'Gerador de imagem de forma de onda',
  title: 'Gerador de waveform online: imagem PNG da forma de onda',
  description:
    'Crie uma imagem PNG da forma de onda de qualquer áudio, em barras, preenchida ou em linha, com fundo transparente. Grátis e sem enviar o arquivo.',
  tagline: 'Transforme um áudio numa imagem PNG da forma de onda, no tamanho e nas cores que você escolher.',
  short: 'Gere uma imagem PNG da forma de onda para banner, post ou vídeo.',
  keywords: [
    'gerador de waveform',
    'waveform generator',
    'imagem de forma de onda do áudio',
    'imagem da forma de onda',
    'onda sonora imagem',
    'waveform em PNG',
    'waveform png',
    'forma de onda',
  ],
  steps: [
    'Solte um arquivo de áudio na página. A forma de onda é desenhada a partir das amostras decodificadas, não de uma imagem de prévia, então o desenho é o formato real da gravação.',
    'Escolha um tamanho. Os tamanhos predefinidos cobrem os formatos que as pessoas realmente usam (um banner largo, um post quadrado, um quadro de vídeo inteiro), e você também pode digitar qualquer largura e altura.',
    'Escolha Barras, Preenchida ou Linha e defina as duas cores. Ative o fundo Transparente se a imagem for ficar por cima de outra coisa.',
    'A prévia muda conforme você ajusta e é exatamente a imagem que você recebe. Quando estiver do seu jeito, clique em Baixar PNG.',
  ],
  faq: [
    {
      q: 'Que tamanho devo exportar?',
      a: 'O do lugar onde a imagem vai ficar. 1600 × 400 serve para o topo de uma página ou um banner de podcast, 1080 × 1080 é um post quadrado para redes sociais, e 1920 × 1080 é um quadro de vídeo inteiro para um editor. Exporte no tamanho final de exibição ou maior. Ampliar um PNG pequeno depois deixa as bordas visivelmente borradas, enquanto reduzir um grande fica bom.',
    },
    {
      q: 'O fundo transparente é transparente de verdade?',
      a: 'Sim. O PNG tem canal alfa e o fundo não é pintado, então a forma de onda fica por cima do que estiver atrás dela num editor de vídeo ou num programa de design. Duas coisas para observar: converter o resultado para JPEG transforma a transparência em preto, e uma forma de onda clara some sobre um fundo claro. Escolha a cor pensando no destino, não na prévia desta página.',
    },
    {
      q: 'A imagem mostra os canais esquerdo e direito separados?',
      a: 'Não. Cada coluna pega o mínimo e o máximo de todos os canais juntos, então um arquivo estéreo gera um desenho só. É o que quase toda imagem de forma de onda que você já viu faz. Se precisar dos canais separados, divida o arquivo com a ferramenta de estéreo para mono e gere uma imagem por canal.',
    },
    {
      q: 'Por que a música inteira fica espremida numa imagem só?',
      a: 'A imagem sempre cobre o arquivo inteiro, de ponta a ponta, não importa a duração. Uma gravação de uma hora vira uma imagem com uma hora de largura, em que cada palavra ocupa uma fração de pixel. Se você quer detalhe, corte antes o trecho que interessa e gere a imagem a partir dele.',
    },
    {
      q: 'Qual a diferença entre os três estilos?',
      a: 'Barras desenha uma coluna arredondada por fatia, com espaço entre elas. É o visual conhecido dos apps de áudio e o mais legível em tamanhos pequenos. Preenchida desenha uma forma sólida que passa por todos os picos, e fica melhor em tamanhos grandes e na impressão. Linha traça só o contorno de cima com um traço, é o estilo mais leve e funciona bem sobre uma foto ou um vídeo.',
    },
    {
      q: 'Qual o tamanho máximo da imagem?',
      a: 'Esta página permite até 4000 pixels em cada lado, bem dentro do que os navegadores conseguem reservar para um canvas. Acima de uns 16384 pixels, um canvas falha sem aviso na maioria dos navegadores e gera uma imagem em branco, então o limite daqui deixa você bem longe desse ponto.',
    },
    {
      q: 'Dá para animar ou fazer um vídeo com ela?',
      a: 'Aqui não. Esta ferramenta gera um único PNG estático. Mas ele é um bom ponto de partida: exporte na resolução do seu vídeo com fundo transparente, coloque no seu editor e anime uma máscara ou um cursor de reprodução por cima dele lá.',
    },
  ],
  ui: {
    suffix: 'forma-de-onda',
    presetBanner: '1600 × 400, banner',
    presetSquare: '1080 × 1080, post quadrado',
    presetVideo: '1920 × 1080, quadro de vídeo',
    presetLink: '1200 × 630, prévia de link',
    presetStrip: '800 × 200, faixa pequena',
    presetCustom: 'Tamanho personalizado',
    title: 'Imagem',
    hint: 'A prévia é o arquivo que você baixa, pixel por pixel.',
    sizePreset: 'Tamanho predefinido',
    width: 'Largura (px)',
    height: 'Altura (px)',
    style: 'Estilo',
    bars: 'Barras',
    filled: 'Preenchida',
    line: 'Linha',
    waveColour: 'Cor da forma de onda',
    backgroundColour: 'Cor do fundo',
    background: 'Fundo',
    transparent: 'Transparente',
    transparentHint:
      'A prévia aparece sobre esta página, então uma forma de onda clara parece fraca aqui e mesmo assim fica certa sobre um vídeo escuro.',
    downloadPng: 'Baixar PNG',
    previewAria: 'Prévia da imagem da forma de onda',
  },
  prose: `<h2>O que uma imagem de forma de onda mostra</h2>
<p>Este gerador de waveform transforma um áudio numa imagem PNG para usar num banner, num post ou num vídeo. Ele não altera o som. Se você quer só ver a forma de onda enquanto edita, a ferramenta para <a href="/audio-trimmer">cortar áudio</a> já mostra uma.</p>
<p>Uma imagem de forma de onda não é o áudio desenhado em tamanho pequeno. Uma gravação tem muito mais amostras do que uma imagem tem pixels de largura: uma música estéreo de três minutos tem cerca de dezesseis milhões delas. Por isso cada coluna precisa resumir milhares de amostras de uma vez.</p>
<p>O resumo usado aqui é o par de extremos: para cada coluna, o menor e o maior valor de amostra daquela fatia. Desenhar entre os dois faz com que um ataque curto e forte ainda apareça como uma ponta visível, em vez de sumir na média do silêncio em volta, e é por isso que essas imagens têm a cara que têm. Também quer dizer que a imagem mostra amplitude e mais nada. Dá para ver onde estão as partes altas, onde caem os silêncios e mais ou menos o quanto o material foi comprimido. Não dá para ver tom, instrumentos ou palavras, por mais que as formas de onda dos filmes deem a entender o contrário.</p>
<p>Uma consequência surpreende muita gente: um master moderno com muito limitador parece um tijolo sólido, e uma gravação dinâmica parece viva e variada. É uma diferença real no áudio, não um defeito do desenho, e é o jeito mais rápido de ver o quanto um arquivo foi esmagado.</p>
<h2>Como escolher um tamanho que aguente a plataforma</h2>
<p>Exporte no tamanho em que a imagem vai aparecer, ou maior. Ampliar um PNG depois amolece todas as bordas, e uma forma de onda é só borda. Reduzir não tem problema.</p>
<p>A proporção importa mais do que a quantidade de pixels. Uma forma de onda num quadrado de 1080 × 1080 fica baixa e encorpada, e passa uma impressão forte. O mesmo áudio em 1600 × 400 vira uma fita fina, mais decorativa. Nenhum dos dois é melhor, mas são imagens diferentes, então escolha o formato antes de se preocupar com as cores. Se a imagem vai para um vídeo, use exatamente o tamanho do quadro do vídeo e deixe o editor posicionar. Isso evita uma reamostragem que borraria as barras.</p>
<h2>Barras, preenchida e linha</h2>
<p>Barras deixa um espaço entre as colunas, o que troca detalhe por legibilidade. Em tamanhos pequenos é o único estilo que continua legível, porque uma forma sólida com 200 pixels de altura vira um borrão. É também o estilo que as pessoas reconhecem como áudio, já que todo editor e todo player de podcast usa.</p>
<p>Preenchida desenha uma forma contínua que passa por todos os picos, de cima e de baixo. Guarda mais detalhe e fica melhor quanto maior for, o que faz dela a escolha certa para impressão, banners grandes e tudo em que a textura da forma de onda é o assunto.</p>
<p>Linha traça só o contorno de cima, com um traço que acompanha a altura da imagem. É de longe o estilo mais leve, então funciona sobre uma foto ou um quadro de vídeo, onde uma forma preenchida dominaria. Com fundo transparente, é o que mais se aproxima de um elemento gráfico para sobrepor.</p>`,
} satisfies ToolLocale<Ui>;
