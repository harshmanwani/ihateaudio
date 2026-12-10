import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/m4a-converter.strings';

export default {
  slug: 'converter-para-m4a',
  name: 'Converter para M4A',
  title: 'Converter para M4A online grátis: MP3 para M4A (AAC)',
  description:
    'Converta MP3, WAV, FLAC, OGG e Opus para M4A (AAC) no navegador, com o bitrate que você escolher. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Gere arquivos M4A em AAC, com mais qualidade que um MP3 do mesmo tamanho.',
  short: 'Converta MP3, WAV, FLAC ou OGG para M4A (AAC) com o bitrate que você quiser.',
  keywords: [
    'converter para m4a',
    'converter para m4a online',
    'converter mp3 para m4a',
    'converter mp3 para m4a online',
    'converter para aac',
    'converter wav para m4a',
    'conversor m4a',
    'converter flac para m4a',
  ],
  steps: [
    'Solte um arquivo MP3, WAV, FLAC, OGG ou Opus na página. Ele é decodificado no seu navegador, não é enviado para lugar nenhum.',
    'Escolha o bitrate na barra de exportação. AAC a 128 kbps tem mais ou menos a qualidade de um MP3 a 192 kbps, então você pode descer um degrau em relação ao que escolheria para MP3.',
    'Clique em Converter para M4A. O primeiro M4A da sessão baixa o codificador AAC, de cerca de 31 MB, e a página mostra isso como uma etapa de progresso separada.',
    'Depois que o codificador carrega, ele fica na memória, então os próximos M4A começam na hora.',
  ],
  faq: [
    {
      q: 'Qual a diferença entre M4A, MP4, M4B e M4R?',
      a: 'Nenhuma na estrutura. São o mesmo contêiner MPEG-4 com extensões diferentes que indicam o conteúdo. M4A quer dizer só áudio. MP4 normalmente também tem vídeo. M4B é audiolivro, que os players tratam com marcador de posição. M4R é toque de celular, o único formato que o iOS aceita para isso. M4P é uma compra protegida com FairPlay e não pode ser convertida por nada.',
    },
    {
      q: 'O AAC é mesmo melhor que o MP3 ou isso é marketing?',
      a: 'É melhor de forma mensurável, e os motivos são estruturais. O AAC usa um único banco de filtros MDCT limpo, enquanto o MP3 usa um desenho híbrido que vaza energia entre as faixas. Ele tem modelagem temporal de ruído para conter o pré-eco em ataques secos, e não precisa manter compatibilidade com um padrão de 1991. Em testes de audição, AAC a 128 kbps empata com MP3 entre 160 e 192 kbps.',
    },
    {
      q: 'Um M4A toca no Android e no Windows?',
      a: 'Toca. A decodificação de AAC vem em todas as versões de Android e Windows que alguém ainda usa, além de todo navegador, videogame e aparelho de streaming atuais. A falta de compatibilidade dos anos 2000 acabou. Os únicos que resistem são players de MP3 baratos e sons de carro anteriores a 2010, mais ou menos.',
    },
    {
      q: 'Vale converter minha coleção de MP3 para M4A para economizar espaço?',
      a: 'Não. O AAC é mais eficiente que o MP3 para comprimir uma gravação original, mas os seus MP3 não são mais originais. Recodificar acrescenta uma segunda geração de perda à primeira, e o resultado soa pior que o MP3 em qualquer bitrate. Converta para M4A a partir de fontes sem perdas, ou não converta.',
    },
    {
      q: 'O M4A toca sem pausa entre as faixas?',
      a: 'Toca, e melhor que o MP3. O contêiner MPEG-4 tem listas de edição e o iTunes grava valores explícitos de atraso do codificador, então um player compatível sabe exatamente quais amostras são enchimento e pula. Discos ao vivo e sets contínuos passam de uma faixa para outra sem o pequeno clique que o MP3 muitas vezes produz.',
    },
    {
      q: 'Qual bitrate corresponde ao Apple Music?',
      a: 'O Apple Music transmite AAC a 256 kbps, e a iTunes Store vende AAC a 256 kbps desde a mudança para o “iTunes Plus”, sem DRM, em 2007. Escolher 256 aqui iguala o que a Apple considera bom o bastante para o próprio catálogo. 192 chega perto o suficiente para quase todo mundo, e 128 serve para ouvir no alto-falante do celular ou em fones simples.',
    },
    {
      q: 'Por que a primeira conversão demora tanto?',
      a: 'Nenhum navegador oferece um codificador AAC às páginas, só um decodificador. Por isso a codificação exige uma versão WebAssembly do ffmpeg de cerca de 31 MB, servida por este site e não por terceiros. Ela é baixada uma vez por sessão, e todo M4A depois disso sai rápido. MP3 e WAV não precisam desse download.',
    },
  ],
  ui: {
    suffix: 'm4a',
    action: 'Converter para M4A',
    panelHint:
      'O AAC se sai melhor que o MP3 no mesmo bitrate, então 128 kbps aqui equivale mais ou menos a 160–192 kbps de MP3.',
    title: 'Saída AAC',
    titleHint: 'Defina o bitrate na barra de exportação abaixo.',
    noteTitle: 'Um download, depois é rápido',
    noteText:
      'Os navegadores decodificam AAC, mas nenhum codifica, então o primeiro M4A que você faz carrega deste site um conversor de cerca de 31 MB. O seu áudio continua sem sair da aba. Depois disso o conversor fica na memória e as próximas exportações começam na hora.',
    ruleOfThumb:
      'Como regra prática, AAC um degrau abaixo do bitrate que você usaria em MP3 soa mais ou menos igual: 128 kbps aqui se compara a um MP3 de 192 kbps, e 256 kbps é o que o Apple Music transmite.',
  },
  prose: `<h2>O AAC nasceu para substituir o MP3, e tecnicamente conseguiu</h2>
<p>O Advanced Audio Coding foi padronizado em 1997 como MPEG-2 Parte 7 e ampliado dois anos depois no MPEG-4 Parte 3, por um grupo que incluía Fraunhofer IIS, Dolby, Sony, AT&amp;T e Nokia, várias das mesmas pessoas que tinham criado o MP3. A missão era desenhar um codec perceptual moderno sem nenhuma obrigação de compatibilidade com o passado, e essa liberdade aparece no resultado. Se você precisa do caminho inverso, a página de <a href="/mp3-converter">converter para MP3</a> faz isso, e para um toque de iPhone em M4R existe a ferramenta de <a href="/ringtone-maker">criar toque para iPhone</a>.</p>
<p>O MP3 herdou um banco de filtros polifásico de 32 faixas das camadas MPEG anteriores e colocou uma MDCT por cima, um híbrido que vaza energia entre faixas vizinhas e gasta bits corrigindo a si mesmo. O AAC usa uma única MDCT limpa, com janelas de 1024 amostras que mudam para 128 quando o sinal fica percussivo. Ele acrescenta a modelagem temporal de ruído, que empurra o ruído de quantização para a parte alta do ataque em vez de espalhá-lo para trás como pré-eco. Aceita taxas de amostragem de 8 kHz a 96 kHz e até 48 canais, enquanto o MP3 para em 48 kHz e dois canais na prática. O resultado é que o AAC precisa de uns dois terços do bitrate do MP3 para a mesma qualidade percebida.</p>
<h2>M4A é um nome de arquivo, não um formato</h2>
<p>O arquivo que esta ferramenta grava é um contêiner MPEG-4 Parte 14, o formato de mídia base da ISO, que descende direto da estrutura .mov do QuickTime da Apple. Tudo lá dentro fica organizado em caixas aninhadas: uma guarda as amostras de áudio, outras guardam a descrição da faixa, a tabela de tempo, a lista de edição e os metadados.</p>
<p>A Apple criou a extensão .m4a com o iTunes 4, em 2003, só para que pessoas e programas diferenciassem um MP4 só de áudio de um com vídeo, e a convenção pegou. O mesmo contêiner com .m4b diz ao player que o arquivo é um audiolivro e que ele deve lembrar a posição. Com .m4r diz ao iOS que é um toque. Com .m4p é uma compra protegida com FairPlay. Renomeie um para outro e, tirando o DRM, os players costumam aceitar. É exatamente assim que as ferramentas de toque funcionam.</p>
<h2>Quando escolher outro formato</h2>
<p>Escolha MP3 se o arquivo vai para um som de carro ou um player dedicado de antes de 2010, mais ou menos, ou se você simplesmente não quer pensar se o aparelho de quem recebe vai dar conta. Escolha <a href="/ogg-converter">OGG Vorbis</a> se o áudio é um recurso de um projeto Unity ou Godot, em que esse é o formato esperado. Escolha Opus se o conteúdo é fala e você quer o menor arquivo possível: abaixo de 96 kbps ele ganha do AAC com folga. Escolha FLAC ou ALAC se o objetivo é arquivar, porque o AAC descarta informação para sempre, não importa o bitrate.</p>
<p>E não converta uma coleção com perdas para M4A esperando ganhar espaço. A vantagem de eficiência vale para codificar uma gravação original. Aplicada a um MP3, ela comprime os defeitos junto com a música e deixa você pior do que estava.</p>`,
} satisfies ToolLocale<Ui>;
