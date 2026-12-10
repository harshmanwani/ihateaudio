import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/stereo-to-mono.strings';

export default {
  slug: 'stereo-para-mono',
  name: 'Converter estéreo para mono',
  title: 'Stereo para mono online grátis, e mono para estéreo',
  description:
    'Converta áudio stereo para mono, mono para estéreo ou separe os canais esquerdo e direito. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Junte, duplique ou separe os canais de um áudio e veja antes o que um downmix perde.',
  short: 'Converta estéreo para mono, mono para estéreo ou separe os canais em dois arquivos.',
  keywords: [
    'stereo para mono',
    'converter estéreo para mono',
    'converter estereo para mono',
    'converter mono para estéreo',
    'converter mono para stereo',
    'áudio stereo para mono',
    'separar canais de audio',
    'separar canal esquerdo e direito',
  ],
  steps: [
    'Solte o arquivo na página. A ferramenta lê quantos canais ele tem de verdade e desativa as conversões que não fazem sentido para ele.',
    'Escolha uma direção: juntar estéreo em mono, duplicar mono num par estéreo ou separar um arquivo estéreo em dois arquivos de um canal cada.',
    'Reproduza antes de decidir. Um downmix às vezes revela um cancelamento de fase que era totalmente inaudível em estéreo, e o player toca a versão convertida.',
    'Escolha um formato e baixe. Separar os canais gera dois arquivos, cada um listado abaixo com o próprio botão de download.',
  ],
  faq: [
    {
      q: 'Converter para mono corta o tamanho do arquivo pela metade?',
      a: 'Em formatos sem compressão como WAV, sim, quase exatamente: metade dos canais, metade das amostras. Em MP3, AAC e Opus a economia é menor, normalmente de 30 a 45 por cento, porque esses codificadores já aproveitam a semelhança entre os dois canais. O ganho maior é de qualidade: um arquivo mono num certo bitrate gasta todo o bitrate num canal só.',
    },
    {
      q: 'Posso perder alguma coisa no downmix?',
      a: 'Sim. O mono é a soma dos canais, então qualquer som presente nos dois com polaridade oposta se cancela. Pads de sintetizador largos, algumas caudas de reverb e tudo o que passou por um alargador de estéreo podem perder volume ou sumir por completo. Ouça o downmix antes de baixar. É o único teste confiável.',
    },
    {
      q: 'Por que eu iria querer mono?',
      a: 'Uma voz gravada num único microfone não tem informação estéreo que valha a pena guardar, e a maioria das plataformas de podcast prefere mono por isso. Também é a escolha mais segura para qualquer coisa tocada num único alto-falante (celulares, a maioria das caixas Bluetooth, sistemas de som ambiente), já que esses aparelhos juntam em mono de qualquer jeito, e fazer isso você mesmo permite ouvir o resultado antes.',
    },
    {
      q: 'Converter mono para estéreo me dá som estéreo de verdade?',
      a: 'Não. A conversão grava o mesmo áudio nos dois canais, então o arquivo é estéreo na estrutura e mono no conteúdo. Isso satisfaz programas e aparelhos que recusam entrada de um canal só, mas nada no som muda. Se você quer uma imagem estéreo real a partir de uma fonte mono, a ferramenta de abrir o estéreo também não ajuda: não há informação lateral para alargar.',
    },
    {
      q: 'Quando separar os canais é útil?',
      a: 'Quando os dois canais nunca foram uma imagem estéreo: uma entrevista com duas pessoas gravada com um microfone em cada canal, um gravador de campo com um lapela na entrada esquerda e um shotgun na direita, ou um playback com uma voz guia num lado só. Separar entrega cada fonte como um arquivo próprio para editar separadamente.',
    },
    {
      q: 'Isto separa a voz do instrumental?',
      a: 'Não. Esquerdo e direito são a única divisão que um arquivo estéreo tem. Não existe um canal de voz dentro dele. O truque antigo de subtrair um canal do outro remove tudo o que está no centro, o que normalmente leva o baixo e o bumbo junto com a voz e deixa um resultado inutilizável. Isso é outro tipo de ferramenta.',
    },
    {
      q: 'O que acontece com um arquivo de mais de dois canais?',
      a: 'Juntar em mono faz a média de todos os canais. Separar entrega os dois primeiros, que na ordem padrão são o frontal esquerdo e o frontal direito. Arquivos surround são raros nos formatos que estas ferramentas exportam, então, se você tem um, converter para estéreo num editor de verdade antes dá mais controle sobre o downmix.',
    },
  ],
  ui: {
    suffix: 'mono',
    suffixStereo: 'estereo',
    suffixLeft: 'esquerdo',
    suffixRight: 'direito',
    title: 'Canais',
    titleHint: 'A prévia toca a versão convertida.',
    conversion: 'Conversão',
    modeMono: 'Estéreo para mono',
    modeStereo: 'Mono para estéreo',
    modeSplit: 'Separar os canais',
    thisFile: 'Este arquivo',
    reading: 'Lendo a disposição dos canais…',
    plotCorrelation: 'Correlação de fase ao longo do arquivo',
    plotBands: 'Parte de cada banda que um downmix descarta',
    readoutMono:
      'Este arquivo é mono, com um canal. Ele pode ser duplicado num par estéreo, mas isso acrescenta estrutura, não informação estéreo.',
    readoutStereo:
      'Este arquivo é estéreo, com dois canais. Ele pode ser juntado em mono, ou separado para que esquerdo e direito virem arquivos diferentes.',
    readoutMany:
      'Este arquivo tem {n} canais. Juntar em mono faz a média de todos; separar entrega os dois primeiros, que são o frontal esquerdo e o frontal direito.',
    verdictSame:
      'Os dois canais são praticamente idênticos, então juntar em mono não muda nada audível e corta o arquivo pela metade.',
    verdictNarrow:
      'Cerca de {percent}% deste arquivo é diferença entre os canais. Juntar em mono perde a largura e pouca coisa além disso.',
    verdictCancel:
      '{percent}% deste arquivo está na diferença entre os canais, e a correlação fica negativa em alguns trechos; esses trechos vão se cancelar em parte, e não só estreitar. A banda de {band} é a mais afetada.',
    verdictWide:
      '{percent}% deste arquivo está na diferença entre os canais, a maior parte em torno de {band}. Essa parte desaparece num downmix. Separar mantém os dois lados, ou fique com um canal em vez de fazer a média.',
    verdictOtherMode:
      '{verdict} Nada se perde neste modo; a leitura descreve o que juntar em mono custaria.',
  },
  prose: `<h2>O que um downmix faz</h2>
<p>Converter stereo para mono é uma soma. Cada amostra do canal esquerdo é somada à amostra correspondente do canal direito, e o resultado é dividido por dois para o nível geral continuar onde estava. Parece inofensivo, e na maior parte das vezes é, mas a soma tem um ponto fraco. Onde os dois canais têm o mesmo som com polaridade oposta, somá-los produz silêncio.</p>
<p>Na prática isso aparece como partes que somem sem aviso. Pads largos de sintetizador, tudo o que passou por um alargador de estéreo, algumas caudas de reverb e qualquer efeito que funciona deixando esquerdo e direito opostos de propósito dependem dessa diferença. Tire a diferença e a parte vai junto. O cancelamento parcial é mais comum que o total: um único microfone gravado em dois canais com um pequeno atraso entre eles cancela em algumas frequências e reforça em outras, o que soa oco e filtrado, e não só mais estreito. Se um downmix soa fraco, é por isso, e a solução é ficar com um canal em vez de fazer a média dos dois, que é o que o modo de separar entrega.</p>
<h2>Quando o mono é a resposta certa</h2>
<p>Para fala, quase sempre. Uma voz gravada num único microfone não tem informação estéreo para preservar, e guardar dois canais idênticos dobra os dados por nada. A maioria das plataformas de podcast prefere mono exatamente por isso, e os codificadores com perdas recompensam a escolha: num bitrate fixo, um arquivo mono gasta todo o orçamento num canal e sai mais limpo que a versão estéreo na mesma configuração. Se o objetivo é diminuir o arquivo, combine o mono com a ferramenta para <a href="/audio-compressor">comprimir áudio</a>.</p>
<p>O mono também é a escolha mais segura para qualquer coisa que vai tocar num único alto-falante: um celular, a maioria das caixas Bluetooth, um sistema de som ambiente, um vídeo que toca sozinho num feed. Esses aparelhos juntam em mono por conta própria, sem perguntar. Fazer isso antes, de propósito, permite descobrir qualquer cancelamento enquanto ainda dá para fazer algo, e não depois de publicar.</p>
<h2>Separar canais não é separar instrumentos</h2>
<p>O modo de separar grava cada canal como um arquivo próprio. Isso é útil de verdade quando os dois canais nunca foram uma imagem estéreo: uma entrevista com duas pessoas e um microfone em cada canal, um gravador de campo com um lapela na entrada esquerda e um shotgun na direita, ou um playback com uma voz guia num lado só. Cada fonte vira um arquivo que você pode cortar, nivelar e limpar de forma independente.</p>
<p>Isso não é separar instrumentos. Esquerdo e direito são a única divisão que um arquivo estéreo tem; não existe um canal de bateria ou de voz escondido numa música comum, e nenhum filtro consegue inventar um. Para isso, use <a href="/stem-splitter">separar instrumentos da música</a> ou o <a href="/vocal-remover">removedor de voz</a>. O mesmo limite vale ao contrário: duplicar uma gravação mono em dois canais idênticos gera um arquivo estéreo na estrutura e mono no conteúdo, que é exatamente o que alguns programas e aparelhos exigem, e nada além disso. Tudo é feito no seu navegador, sem enviar o arquivo.</p>`,
} satisfies ToolLocale<Ui>;
