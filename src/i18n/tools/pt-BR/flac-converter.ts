import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/flac-converter.strings';

export default {
  slug: 'converter-para-flac',
  name: 'Converter para FLAC',
  title: 'Converter para FLAC online grátis, sem perda de qualidade',
  description:
    'Converta WAV ou AIFF para FLAC no navegador, sem perda de qualidade. Grátis, sem cadastro e sem enviar o arquivo para nenhum servidor.',
  tagline: 'Áudio sem perdas com metade do tamanho de um WAV, feito no seu navegador.',
  short: 'Converta WAV e AIFF para FLAC sem perder nenhuma amostra do original.',
  keywords: [
    'converter para flac',
    'converter wav para flac',
    'converter mp3 para flac',
    'converter para flac 16 bits',
    'conversor flac',
    'wav para flac online',
    'audio sem perdas',
  ],
  steps: [
    'Solte um arquivo WAV, AIFF ou outro formato sem perdas na página. Vale a pena converter para FLAC a partir de uma fonte sem perdas; a partir de um MP3, só gasta espaço.',
    'Não há qualidade para escolher. O FLAC é gravado em 16 bits, a resolução do CD, e guarda exatamente cada amostra de uma fonte de 16 bits. Uma fonte de 24 bits é arredondada para 16 bits, e o painel avisa quando isso acontece.',
    'Clique em Converter para FLAC. O primeiro FLAC da sessão carrega o codificador, de cerca de 31 MB, e esse passo aparece com o próprio progresso.',
    'Espere mais ou menos metade do tamanho do WAV equivalente. Gravações calmas ou com silêncio comprimem mais; masters densos e altos comprimem menos.',
  ],
  faq: [
    {
      q: 'O FLAC é mesmo sem perdas ou só tem qualidade muito alta?',
      a: 'É sem perdas de verdade, e isso pode ser provado. Decodificar um FLAC devolve exatamente os mesmos valores de amostra que entraram, e o formato guarda no cabeçalho um checksum MD5 do áudio original para que o decodificador confira. É uma garantia matemática, não uma opinião de ouvido.',
    },
    {
      q: 'Quanto menor que o WAV ele fica?',
      a: 'Em geral, de 50 a 60 por cento do original para pop, rock e música eletrônica atuais. Masters altos e densos comprimem pior, às vezes só até 70 por cento. Piano solo, gravações acústicas, audiolivros e tudo que tem silêncio de verdade podem cair para 30 ou 40 por cento. Ruído puro quase não comprime, porque não há padrão para prever.',
    },
    {
      q: 'Devo converter minha coleção de MP3 para FLAC?',
      a: 'Não, e esse é o erro mais comum com o formato. O FLAC preserva fielmente cada defeito que o codificador do MP3 criou e entrega um arquivo de três a cinco vezes maior. O áudio não melhora nem um decibel. Só vale a pena criar FLAC a partir de uma fonte que já é sem perdas.',
    },
    {
      q: 'Por que não há um controle de qualidade?',
      a: 'Porque não há nada a trocar. O FLAC tem níveis de compressão de 0 a 8, mas eles só mudam o esforço que o codificador faz para achar uma previsão melhor. O áudio decodificado é idêntico em todos os níveis. O nível 8 costuma economizar menos de um por cento em relação ao nível 5 e demora várias vezes mais, e por isso o nível 5 é o padrão quase universal.',
    },
    {
      q: 'O FLAC toca no meu celular e no carro?',
      a: 'O Android tem suporte nativo a FLAC há anos, assim como o Windows, a maioria das smart TVs atuais e os players de rede. A Apple é o caso difícil: o iOS toca FLAC no app Arquivos ou em players de terceiros, mas o app Música espera ALAC, o formato sem perdas da própria Apple. Centrais multimídia de carro variam muito. Na dúvida, guarde o FLAC como arquivo e faça um MP3 ou M4A para ouvir no dia a dia.',
    },
    {
      q: 'Quem distribui música em FLAC?',
      a: 'Bandcamp, Qobuz e o plano sem perdas do Tidal oferecem FLAC, assim como a maioria das lojas de download em alta resolução. A coleção de música ao vivo do Internet Archive é baseada nele, e instituições culturais usam FLAC para masters de preservação porque a especificação é aberta, livre de patentes e hoje é um padrão formal da IETF.',
    },
    {
      q: 'O FLAC guarda as tags e a capa?',
      a: 'O formato guarda: ele aceita comentários Vorbis e imagens embutidas, uma das vantagens dele sobre o WAV. Esta ferramenta não guarda, porque decodifica para áudio bruto e codifica de novo, descartando o contêiner original. Coloque as tags de novo depois, no seu player de música ou num editor de tags.',
    },
  ],
  ui: {
    suffix: 'flac',
    action: 'Converter para FLAC',
    panelHint:
      'O tamanho do FLAC depende do material. Gravações calmas ou com pouco conteúdo comprimem muito mais que as densas, então trate a estimativa como aproximada.',
    title: 'Saída sem perdas',
    titleHint: 'Não há bitrate para escolher e nada é descartado.',
    noteTitle: 'O codificador FLAC carrega uma vez',
    noteText:
      'Nenhum navegador grava FLAC sozinho, então a primeira conversão da sessão baixa deste site um codificador de cerca de 31 MB. Seu arquivo fica na aba o tempo todo. As conversões seguintes reutilizam o codificador e começam na hora.',
    warnTitle: 'Só vale a pena a partir de uma fonte sem perdas',
    warnText:
      'Se o arquivo que você soltou é MP3, M4A, OGG ou Opus, o áudio já passou por um codificador com perdas e o dano é permanente. O FLAC vai preservar esse áudio com perfeição e entregar um arquivo muito maior sem nenhum ganho. Converta a partir de WAV, AIFF ou de uma cópia de CD.',
  },
  prose: `<h2>Como é possível comprimir sem perder nada</h2>
<p>Os codecs com perdas, como MP3 e AAC, reduzem o áudio decidindo do que você não vai sentir falta. O FLAC reduz o áudio de outro jeito: ele percebe que o som é muito previsível de uma amostra para a seguinte. O codificador pega um bloco de amostras, ajusta a ele um preditor matemático (um polinômio simples ou um preditor linear com coeficientes calculados para aquele bloco) e guarda apenas a diferença entre o que o preditor esperava e o que realmente aconteceu.</p>
<p>Essas diferenças ficam muito próximas de zero, e é exatamente esse o caso em que a codificação Rice funciona bem: números pequenos ganham códigos curtos, números grandes ganham códigos longos. Nada é descartado em nenhum momento; o preditor e as diferenças, juntos, reconstroem o original sem erro. É também por isso que a taxa de compressão varia tanto com o material. Um violoncelo solo é fácil de prever e comprime muito. Um master alto, limitado e cheio de pratos se parece muito mais com ruído, e ruído, por definição, não se prevê.</p>
<h2>De onde veio o FLAC e por que ele venceu</h2>
<p>Josh Coalson começou o FLAC em 2000 e lançou a versão 1.0 em julho de 2001, com a implementação de referência sob licença BSD e a especificação livre de patentes desde o início. A Xiph.Org assumiu o projeto em 2003, ao lado do Vorbis e, mais tarde, do Opus. Em 2024 o formato ganhou finalmente uma especificação formal da IETF, a RFC 9639, o que importa para arquivos e instituições que exigem um documento de padrão antes de confiar coleções inteiras a um formato.</p>
<p>Havia outros codecs sem perdas, e alguns comprimiam um pouco melhor, mas eram proprietários, lentos para decodificar ou as duas coisas. O FLAC decodifica rápido o bastante para hardware barato, permite pular para qualquer ponto graças à tabela de busca e não custa nada para implementar. Essa combinação o levou ao Android, aos players de rede, aos downloads do Bandcamp e aos fluxos de preservação, enquanto os concorrentes ficaram pelo caminho.</p>
<h2>Para que o FLAC não serve</h2>
<p>Ele não conserta nada. Tudo o que o FLAC faz é preservar o que recebeu, então um FLAC feito a partir de um MP3 de 192 kbps é uma cópia grande e fiel de um MP3 de 192 kbps. Se a sua fonte é MP3, M4A ou OGG, o melhor é manter o arquivo como está ou usar o <a href="/audio-converter">conversor de áudio</a> para outro formato com perdas.</p>
<p>Ele também não é um formato para compartilhar no dia a dia. Metade de um WAV ainda são cinco ou seis megabytes por minuto, o que não combina com aplicativos de mensagem e e-mail. Para isso, <a href="/mp3-converter">converter para MP3</a> faz mais sentido.</p>
<p>E não é o formato sem perdas que o ecossistema da Apple espera. O Apple Music e o app Música do iOS foram feitos em torno do ALAC, que é tecnicamente parecido e igualmente sem perdas, mas é outro arquivo. Se a sua biblioteca fica em software da Apple, o FLAC funciona bem como arquivo de backup no disco e mal como o arquivo que você ouve. Guarde o FLAC e faça uma cópia com perdas para o aparelho.</p>
<p>Tudo isso acontece no seu navegador: o arquivo não é enviado para nenhum servidor, e só o codificador é baixado deste site uma vez.</p>`,
} satisfies ToolLocale<Ui>;
