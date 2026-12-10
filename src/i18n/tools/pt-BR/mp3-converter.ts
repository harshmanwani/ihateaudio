import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/mp3-converter.strings';

export default {
  slug: 'converter-para-mp3',
  name: 'Converter para MP3',
  title: 'Converter para MP3 online grátis: WAV, M4A e OGG',
  description:
    'Converta WAV, M4A, OGG, FLAC e Opus para MP3 no navegador, com o bitrate que você escolher. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Transforme qualquer áudio em MP3, o formato que toca em todo lugar.',
  short: 'Converta WAV, M4A, OGG ou FLAC para MP3 com o bitrate que você escolher.',
  keywords: [
    'converter para mp3',
    'converter para mp3 online',
    'converter wav para mp3',
    'converter m4a para mp3',
    'converter ogg para mp3',
    'converter audio ogg para mp3',
    'converter flac para mp3',
    'conversor mp3',
  ],
  steps: [
    'Solte um arquivo WAV, M4A, OGG, FLAC, Opus ou WebM na página. Ele é decodificado na aba, não é enviado para lugar nenhum.',
    'Leia a tabela de bitrate abaixo e decida quanta qualidade você aceita trocar por tamanho.',
    'Defina o bitrate no campo Qualidade da barra de exportação. O tamanho estimado do MP3 muda assim que você altera.',
    'Clique em Converter para MP3. O codificador LAME roda no seu navegador e grava o MP3 direto na sua pasta de downloads.',
  ],
  faq: [
    {
      q: 'Qual bitrate devo escolher?',
      a: 'Para música, 192 kbps é a resposta que quase nunca dá problema. A diferença para 320 não se ouve num equipamento comum, e o arquivo fica mais de 40 por cento menor. Para fala pura, 96 kbps sobra e 64 kbps dá para usar. Vá para 320 só quando estiver arquivando e os megabytes a mais não fizerem falta.',
    },
    {
      q: 'Por que o meu MP3 soa um pouco pior que o arquivo original?',
      a: 'Porque o MP3 tem perdas por definição. O codificador monta um modelo psicoacústico do seu áudio, descobre quais partes ficam encobertas por sons mais altos por perto e não guarda essas partes. É essa a ideia do formato, e é por isso que um MP3 tem mais ou menos um décimo do tamanho do WAV de origem.',
    },
    {
      q: 'Converter um MP3 para MP3 com bitrate maior melhora o som?',
      a: 'Não. Ir de 128 kbps para 320 kbps gera um arquivo duas vezes e meia maior que soa um pouco pior, porque a segunda codificação acrescenta as próprias perdas às da primeira. O único motivo para recodificar um MP3 para cima é um programa que não aceita nada abaixo de certo bitrate.',
    },
    {
      q: 'A taxa de amostragem muda?',
      a: 'Só se precisar. O MP3 aceita 8, 11,025, 12, 16, 22,05, 24, 32, 44,1 e 48 kHz. Uma fonte de 44,1 kHz continua em 44,1 kHz. Uma fonte de 96 kHz é reamostrada para 48 kHz automaticamente, porque o formato não comporta 96 kHz. Se você precisa manter uma taxa alta, exporte em WAV ou FLAC.',
    },
    {
      q: 'O MP3 ainda tem patente?',
      a: 'Não. As últimas patentes relevantes expiraram em 2017, e o Fraunhofer encerrou oficialmente o programa de licenciamento em abril daquele ano. Hoje o MP3 é livre para codificar, decodificar e distribuir, e isso explica boa parte de ele continuar em todo lugar mesmo com formatos tecnicamente melhores.',
    },
    {
      q: 'Por que alguns MP3 têm um pequeno silêncio no começo da faixa?',
      a: 'O codificador acrescenta um preenchimento no início e no fim do fluxo porque trabalha em quadros fixos de 1152 amostras. O LAME grava o tamanho exato desse preenchimento numa tag de informação para um bom player pular, mas muitos players ignoram. Se a reprodução sem pausa importa (um disco ao vivo, um set de DJ), M4A ou FLAC resolvem isso com mais confiança.',
    },
  ],
  ui: {
    suffix: 'mp3',
    action: 'Converter para MP3',
    panelHint:
      'Se a sua fonte já é um MP3, usar o mesmo bitrate mantém o tamanho parecido sem pagar uma segunda perda de qualidade.',
    title: 'Como escolher o bitrate',
    titleHint: 'Tamanhos por minuto de áudio estéreo.',
    colBitrate: 'Bitrate',
    colPerMinute: 'Por minuto',
    colUse: 'Para que serve',
    bitrateUses: [
      'Só fala. Música soa oca e borbulhante.',
      'Áudios de voz, aulas, audiolivros.',
      'O antigo padrão para copiar CDs. Dá para ouvir nos pratos.',
      'Confortável para ouvir música no dia a dia.',
      'O padrão sensato para música. Difícil achar defeito.',
      'Na prática, transparente na maioria dos materiais.',
      'O teto do MP3. Use quando o espaço não importa.',
    ],
    cbrNote:
      'Aqui o MP3 usa bitrate constante, então o tamanho depende só do bitrate e da duração. Uma faixa acústica tranquila e uma mix densa a 192 kbps saem exatamente do mesmo tamanho.',
  },
  prose: `<h2>Por que o MP3 não morre</h2>
<p>O MPEG-1 Audio Layer III foi padronizado em 1993, a partir de um trabalho feito no Fraunhofer IIS e na Universidade de Erlangen no fim dos anos 1980. Em qualquer medida técnica ele já foi superado várias vezes: o AAC faz o mesmo trabalho com uns dois terços dos bits, o Opus é ainda melhor abaixo de 96 kbps, e os dois lidam melhor com ataques e agudos. Nada disso abalou o MP3, porque compatibilidade se acumula. Um formato que toca em todo player, celular, som de carro, controladora de DJ, caixa inteligente e TV box há um quarto de século é um formato que você manda para qualquer pessoa sem perguntar o que ela tem. Esta página converte arquivos de áudio. Para tirar o som de um MP4, use <a href="/video-to-audio">extrair áudio de vídeo</a>, e para outros formatos de saída, o <a href="/audio-converter">conversor de áudio</a>.</p>
<p>As patentes que faziam dos codificadores de MP3 um produto licenciado expiraram em 2017. Isso tirou o último argumento prático contra ele para quem escreve software, e é por isso que existe um codificador de MP3 pequeno o bastante para carregar numa página web.</p>
<h2>O que o codificador joga fora</h2>
<p>A compressão do MP3 se apoia no mascaramento auditivo. Quando dois sons estão próximos em frequência e um é bem mais alto, o mais baixo fica inaudível: o ouvido simplesmente não registra. O codificador divide o sinal em blocos de 576 amostras, transforma cada um numa representação em frequência, estima quanto ruído cada faixa consegue esconder e distribui os bits de acordo. As partes do sinal que você não ouviria são guardadas de forma grosseira ou nem são guardadas.</p>
<p>O modelo falha em dois pontos conhecidos. Ataques muito secos, como uma castanhola, uma batida no aro da caixa ou uma corda de cravo, podem espalhar ruído para trás no tempo dentro do bloco que os contém. É o pré-eco, um leve sopro logo antes da batida. E em bitrates baixos o codificador costuma aplicar um filtro passa-baixa que descarta tudo acima de uns 16 kHz, o que deixa um arquivo de 128 kbps um pouco abafado nos pratos e nos “s” em comparação com o original.</p>
<h2>Quando o MP3 é a escolha errada</h2>
<p>Evite o MP3 se você precisa de mais de dois canais, de uma taxa de amostragem acima de 48 kHz ou de reprodução sem pausa confiável num álbum inteiro. Evite para fala que precisa ficar o menor possível, em que o Opus a 32 kbps ganha do MP3 a 96 kbps. Evite se o arquivo vai para um projeto Unity ou Godot, em que o formato esperado é o <a href="/ogg-converter">OGG Vorbis</a> e decodificar MP3 é complicado.</p>
<p>Evite, acima de tudo, como etapa intermediária. Se você ainda vai cortar, normalizar ou aplicar efeitos, mantenha a cópia de trabalho sem perdas, em <a href="/wav-converter">WAV</a> ou FLAC, e codifique em MP3 uma vez só, no final. Cada passada com perdas se acumula, e na terceira ou quarta a diferença deixa de ser sutil.</p>`,
} satisfies ToolLocale<Ui>;
