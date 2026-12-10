import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/wav-converter.strings';

export default {
  slug: 'converter-para-wav',
  name: 'Converter para WAV',
  title: 'Converter para WAV online grátis: MP3 para WAV',
  description:
    'Converta MP3, M4A, OGG, FLAC e Opus para WAV em 16, 24 ou 32 bits, direto no navegador. Grátis, instantâneo e sem enviar o arquivo.',
  tagline: 'Gere um WAV sem compressão em 16, 24 ou 32 bits, na hora.',
  short: 'Converta MP3, M4A, OGG ou FLAC para WAV em 16, 24 ou 32 bits.',
  keywords: [
    'converter para wav',
    'converter para wav online',
    'converter mp3 para wav',
    'converter mp3 para wav online',
    'converter para wav 16 bits',
    'converter para wav 44.1 khz',
    'converter m4a para wav',
    'conversor wav',
  ],
  steps: [
    'Solte um arquivo MP3, M4A, OGG, FLAC ou Opus na página. Ele é decodificado na aba: nada é enviado.',
    'Escolha a profundidade de bits. 16 bits é o padrão do CD e o que a maioria dos programas espera. 24 bits é o padrão de estúdio. 32 bits grava ponto flutuante IEEE.',
    'Confira o tamanho previsto. O WAV não tem compressão, então cresce rápido, e o número abaixo mostra exatamente quanto.',
    'Clique em Converter para WAV. O WAV não precisa de codificador, então o arquivo é gravado no momento do clique e não há nada para esperar.',
  ],
  faq: [
    {
      q: 'Converter MP3 para WAV melhora o som?',
      a: 'Não, e não tem como melhorar. O WAV guarda exatamente as amostras que recebe, e as amostras que saem de um decodificador de MP3 ainda carregam cada defeito que o codificador de MP3 introduziu. Você fica com um arquivo umas dez vezes maior que soa exatamente igual. Converta para WAV porque um programa exige, não para consertar nada.',
    },
    {
      q: 'Escolho 16, 24 ou 32 bits?',
      a: 'Escolha 16 bits, a não ser que algo peça outra coisa: é aceito em todo lugar e é o padrão do CD. Escolha 24 bits ao entregar arquivos para um estúdio ou um engenheiro de masterização, que é a norma profissional. Escolha 32 bits flutuante quando o arquivo vai direto de volta para uma DAW e você quer os valores internos do motor de áudio preservados exatamente, inclusive o que passou da escala máxima.',
    },
    {
      q: 'Exportar uma fonte de 16 bits em 24 bits melhora o áudio?',
      a: 'Não. Os bits a mais são só enchimento. A profundidade de bits define com que precisão as amplitudes podem ser descritas, e o detalhe fino que um arquivo de 24 bits poderia guardar foi descartado quando a fonte foi feita. Uma profundidade maior só ajuda em áudio que ainda vai ser processado, em que a folga extra impede o acúmulo de erros de arredondamento.',
    },
    {
      q: 'Qual vai ser o tamanho do arquivo?',
      a: 'Estéreo sem compressão a 44,1 kHz ocupa cerca de 10,1 MB por minuto em 16 bits, 15,1 MB em 24 bits e 20,2 MB em 32 bits flutuante. Isso dá uns 600 MB para uma entrevista de uma hora em qualidade de CD. Se você só precisa de sem perdas, e não de sem compressão, o FLAC guarda o mesmo áudio em mais ou menos metade do espaço.',
    },
    {
      q: 'Por que o meu WAV falha perto de 4 GB?',
      a: 'O WAV herdou os tamanhos de bloco do contêiner RIFF, e esses tamanhos são inteiros de 32 bits sem sinal, então o formato para um pouco abaixo de 4 GB. São umas seis horas e três quartos de estéreo em 16 bits a 44,1 kHz. Extensões como RF64 e Wave64 aumentam esse teto, mas não são muito aceitas. Para algo tão longo, divida a gravação ou use FLAC.',
    },
    {
      q: 'As tags e a capa são mantidas?',
      a: 'Não. O WAV não tem um padrão de tags confiável. Alguns programas gravam blocos ID3 ou LIST e a maioria ignora. O arquivo gerado aqui é áudio mais um cabeçalho de 44 bytes e nada mais. Se os metadados importam, FLAC ou M4A são contêineres muito melhores para isso.',
    },
    {
      q: 'A taxa de amostragem é mantida?',
      a: 'É. O WAV aceita qualquer taxa de amostragem, então o arquivo final declara a mesma taxa da fonte: 44,1 kHz continua 44,1 kHz e 96 kHz continua 96 kHz. Esse é um dos motivos de o WAV ser um formato intermediário seguro, e de o MP3, limitado a 48 kHz, não ser.',
    },
  ],
  ui: {
    suffix: 'wav',
    action: 'Converter para WAV',
    title: 'Configurações do WAV',
    titleHint: 'PCM sem compressão. Sem codificador, sem espera.',
    bitDepth: 'Profundidade de bits',
    depth16: '16 bits',
    depth24: '24 bits',
    depth32: '32 bits flutuante',
    dynamicRange: 'Faixa dinâmica',
    note16:
      'Inteiro de 16 bits. Cerca de 96 dB de faixa, o mesmo do CD. O padrão seguro para tudo o que vai para outro programa.',
    note24:
      'Inteiro de 24 bits. Cerca de 144 dB de faixa. O padrão de entrega em estúdio, e vale a pena quando o arquivo ainda vai passar por mais processamento.',
    note32:
      'Ponto flutuante IEEE de 32 bits. Guarda exatamente o que o motor de áudio do navegador tem, inclusive o que passa da escala máxima, mas alguns equipamentos e programas antigos não abrem.',
  },
  prose: `<h2>O WAV é um envelope, não um codec</h2>
<p>Um arquivo WAV é um cabeçalho de 44 bytes seguido das amostras brutas, em ordem, sem mudança nenhuma. A Microsoft e a IBM definiram o formato em 1991 como parte da especificação Multimedia PC, a partir do RIFF, a adaptação da Microsoft do Interchange File Format da Electronic Arts. O cabeçalho diz quantos canais existem, quantas amostras por segundo e quantos bits cada amostra usa. Depois disso, são só números. Se o que você procura é converter para outro formato, use o <a href="/audio-converter">conversor de áudio</a>. Se o objetivo é mudar a taxa de amostragem, a ferramenta de <a href="/sample-rate-converter">converter taxa de amostragem</a> faz isso.</p>
<p>É por isso que o WAV abre em qualquer coisa e que gravar um não leva tempo nenhum: não há compressão para desfazer nem codec para negociar. É também por isso que o formato é fraco em todo o resto. Não existe um lugar combinado para título ou artista, não há capa, não há indicação para reprodução sem pausa, e há um teto rígido perto de 4 GB porque os tamanhos de bloco do RIFF são inteiros de 32 bits sem sinal.</p>
<h2>O que a profundidade de bits controla</h2>
<p>A profundidade de bits é a resolução de cada medida de amplitude, e ela corresponde quase exatamente à faixa dinâmica: cerca de 6,02 dB por bit. Dezesseis bits dão uns 96 dB entre o sinal mais alto possível e o ruído de fundo, o que passa com folga do que qualquer ambiente de escuta fora de uma câmara anecoica consegue resolver. Vinte e quatro bits dão cerca de 144 dB, que nenhum microfone ou conversor entrega. O valor deles é a folga durante a produção, não a fidelidade na hora de ouvir.</p>
<p>Trinta e dois bits flutuante é outra história. Em vez de inteiros, ele guarda valores de ponto flutuante IEEE, então uma amostra pode passar do limite nominal da escala e voltar sem ser cortada. É exatamente assim que os motores de áudio digital funcionam por dentro, inclusive o do seu navegador, então um WAV de 32 bits flutuante é um retrato exato do que o motor tinha na memória. É a escolha certa para entregar áudio a uma DAW e a errada para um sampler de hardware, metade dos quais simplesmente recusa o arquivo.</p>
<h2>Quando o WAV compensa o tamanho, e quando não</h2>
<p>Use WAV quando um programa ou equipamento exige PCM sem compressão: a maioria dos samplers e baterias eletrônicas, sistemas de atendimento telefônico mais antigos, autoria de CD, motores de jogo que carregam efeitos curtos que não podem gastar processador para decodificar, e fluxos de broadcast baseados em BWF, que é um WAV com um bloco extra de timecode e origem. Use também como formato de trabalho entre edições, em que a falta de compressão é uma vantagem: nada se degrada, não importa quantas vezes você salve.</p>
<p>Não use para distribuir. Dez megabytes por minuto é demais para qualquer coisa que precisa viajar pela rede, e o FLAC entrega as mesmas amostras, verificáveis bit a bit, com mais ou menos metade do tamanho e suporte de verdade a metadados. O único argumento a favor do WAV sobre o FLAC hoje é a compatibilidade com equipamentos antigos ou teimosos, e esse argumento ainda vale vezes suficientes para o formato estar em todo lugar. Para enviar o áudio a alguém, <a href="/mp3-converter">converter para MP3</a> costuma ser o caminho mais simples.</p>`,
} satisfies ToolLocale<Ui>;
