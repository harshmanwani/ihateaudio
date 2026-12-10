import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-compressor.strings';

export default {
  slug: 'comprimir-audio',
  name: 'Comprimir áudio',
  title: 'Comprimir áudio online grátis: reduzir tamanho do MP3',
  description:
    'Comprima áudio online e reduza o tamanho de MP3, WAV ou M4A até caber no limite. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Diminua o tamanho de qualquer áudio e veja o resultado antes de baixar.',
  short: 'Reduza o tamanho de um MP3, WAV ou M4A até ele caber no limite que você precisa.',
  keywords: [
    'comprimir áudio',
    'comprimir audio',
    'reduzir tamanho de áudio',
    'diminuir tamanho do áudio mp3',
    'compressor de áudio mp3',
    'comprimir mp3',
    'compactar audio',
    'reduzir tamanho mp3',
  ],
  steps: [
    'Solte na página o arquivo grande demais. O tamanho real aparece na tabela abaixo assim que ele é decodificado.',
    'Baixe o bitrate alvo até o tamanho previsto ficar abaixo do limite que você precisa respeitar. O número muda enquanto você ajusta.',
    'Se a gravação é de fala, mude para mono e baixe a taxa de amostragem. As duas coisas fazem o mesmo bitrate descrever muito menos, então o resultado soa melhor do que o número sugere.',
    'Reproduza antes de decidir. Configurações agressivas aparecem na música muito antes de aparecerem numa voz.',
    'Clique em Baixar arquivo menor quando o tamanho previsto e o som estiverem aceitáveis.',
  ],
  faq: [
    {
      q: 'Por que baixar a taxa de amostragem não diminui o MP3?',
      a: 'Porque um arquivo com perdas de bitrate constante tem exatamente o bitrate vezes a duração, dividido por oito, seja qual for o conteúdo. Baixar a taxa de amostragem não economiza bytes. Ela reduz a faixa de frequências que o codificador precisa descrever com os bytes que já tem, então o mesmo tamanho soa mais limpo. Use-a para ganhar qualidade, não tamanho.',
    },
    {
      q: 'Quanto uma gravação de uma hora pode encolher?',
      a: 'Uma hora de fala a 64 kbps em mono tem cerca de 29 MB e fica perfeitamente compreensível. A 96 kbps, são uns 43 MB com som bom. Música precisa de mais: 128 kbps dá uns 58 MB por hora e é o ponto em que a maioria das pessoas deixa de notar diferença. Abaixo de 64 kbps o MP3 se desfaz, e o Opus é a única escolha sensata.',
    },
    {
      q: 'Isto é o mesmo que um compressor de áudio de um programa de mixagem?',
      a: 'Não, e a palavra igual causa confusão o tempo todo. Esta página reduz o tamanho do arquivo em bytes. Um compressor de dinâmica aproxima as partes altas e baixas de uma gravação e não muda o tamanho do arquivo. Se você quer que a gravação soe mais uniforme, e não que ocupe menos espaço, a ferramenta certa é o compressor de voz.',
    },
    {
      q: 'Devo converter para mono?',
      a: 'Para entrevistas, aulas, mensagens de voz e a maioria dos podcasts, sim. Quase nunca há informação estéreo útil, e o codificador gasta todos os bits num canal em vez de dois, o que dá um grande ganho de qualidade em qualquer bitrate. Para música, não. A mixagem depende da posição dos instrumentos no estéreo, e juntar os canais pode fazer instrumentos sumirem onde os dois lados se cancelam.',
    },
    {
      q: 'Qual formato dá o menor arquivo que ainda presta?',
      a: 'Opus, com folga, principalmente para fala. Opus a 32 kbps é mais compreensível que MP3 a 96 kbps. O M4A vem em seguida. O MP3 é o menos eficiente dos três, mas é o único que você pode mandar para qualquer pessoa sem perguntar o que ela consegue abrir. Escolha pelo destino do arquivo e depois ajuste o bitrate para caber.',
    },
    {
      q: 'O arquivo continua grande demais. O que mais posso fazer?',
      a: 'Encurtar. A duração multiplica todo o resto, então cortar uma gravação pela metade economiza mais do que qualquer mudança de bitrate que você aceitaria fazer. Corte as partes que ninguém precisa ou tire os silêncios de uma entrevista, e depois volte aqui para comprimir o que sobrou.',
    },
    {
      q: 'Comprimir um arquivo que já é comprimido piora o som?',
      a: 'Sim. Codificar um MP3 de novo com bitrate menor soma uma segunda camada de defeitos à primeira, e o resultado fica pior do que um arquivo codificado uma vez só no bitrate menor. Mesmo assim, muitas vezes é a troca certa quando há um limite rígido de tamanho. Só comece pela gravação original, se você ainda tiver.',
    },
  ],
  ui: {
    suffix: 'menor',
    action: 'Baixar arquivo menor',
    dropTitle: 'Solte aqui o arquivo grande demais',
    dropHint: 'qualquer tamanho. Nada é enviado, então não há limite de envio',
    title: 'Configurações de tamanho',
    titleHint: 'O bitrate é o controle que muda a quantidade de bytes.',
    waiting: 'Esperando um arquivo.',
    targetBitrate: 'Bitrate alvo',
    sampleRate: 'Taxa de amostragem',
    keepOriginal: 'Manter a original',
    rate48000: '48 kHz, vídeo e transmissão',
    rate44100: '44,1 kHz, padrão do CD',
    rate32000: '32 kHz, faixa do rádio FM',
    rate22050: '22,05 kHz, aceitável para voz',
    rate16000: '16 kHz, fala em banda larga',
    rate11025: '11,025 kHz, bem rústico',
    rate8000: '8 kHz, qualidade de telefone',
    channels: 'Canais',
    unchanged: 'Sem mudança',
    mono: 'Mono',
    originalFile: 'Arquivo original',
    projectedOutput: 'Resultado previsto',
    saved: 'Economia',
    byteNote:
      'A taxa de amostragem e o número de canais não mudam a quantidade de bytes de um arquivo com perdas; só o bitrate decide isso. O que eles mudam é quanto o codificador precisa descrever com esses bytes, e por isso uma gravação de voz em mono a 16 kHz soa muito melhor a 64 kbps do que uma em estéreo a 44,1 kHz.',
    plotSize: 'Tamanho do resultado',
    plotBitrate: 'bitrate, kbps',
    plotOriginal: 'Original',
    mailServer: 'Servidor de e-mail',
    sourceInfo: 'Fonte: {rate} kHz, {channels}.',
    sourceMono: 'mono',
    sourceStereo: 'estéreo',
    limitAttached: '{label} {nominal} ({limit} depois de anexado)',
    fitsUpTo: '{name}: até {kbps} kbps',
    outOfReach: '{name}: fora de alcance em qualquer bitrate, o arquivo é longo demais',
    fitsSummary: 'Maior configuração que ainda cabe: {lines}.',
    underEvery:
      'Este arquivo já está abaixo de todos os limites comuns de compartilhamento, então escolha pela qualidade, não pelo tamanho.',
    aboutSize: 'cerca de {size}',
    smaller: '{n}% menor',
    same: 'quase o mesmo',
    larger: '{n}% maior',
  },
  prose: `<h2>Comprimir áudio é reduzir bytes, não nivelar volume</h2>
<p>Esta página serve para comprimir áudio no sentido de diminuir o tamanho do arquivo. Se o que você quer é aproximar as partes altas e baixas de uma voz, a ferramenta certa é o <a href="/dynamic-compressor">compressor de voz</a>. E se o arquivo precisa caber no WhatsApp, a página <a href="/send-audio-on-whatsapp">enviar áudio grande no WhatsApp</a> já calcula tudo para o limite de 16 MB.</p>
<h2>Quatro coisas decidem o tamanho de um áudio</h2>
<p>Duração, bitrate, taxa de amostragem e número de canais. Num formato com perdas a conta é direta: bytes são o bitrate vezes os segundos, dividido por oito, mais um cabeçalho. Um arquivo de 128 kbps ocupa 16 kilobytes por segundo, seja uma sinfonia ou uma tosse. Isso faz do bitrate o único controle desta página que mexe diretamente no número, e da duração a única coisa que mexe ainda mais.</p>
<p>Os outros dois agem de forma indireta, e isso não é um defeito. A taxa de amostragem define a frequência mais alta que o arquivo consegue guardar, metade da taxa, pelo teorema de Nyquist. Baixar de 44,1 kHz para 16 kHz diz ao codificador que ele não precisa mais descrever nada acima de 8 kHz. Mudar para mono corta pela metade o número de sinais a descrever. Nenhum dos dois economiza um byte, mas os dois entregam ao codificador um problema muito mais fácil, e com bitrate fixo um problema mais fácil soa melhor. É por isso que a fala com qualidade de telefone sobrevive a taxas que destruiriam uma música.</p>
<h2>Trabalhar de trás para a frente a partir do limite</h2>
<p>A maioria das pessoas chega aqui porque algum lugar recusou um arquivo. O Gmail para em 25 MB por mensagem, muitos servidores de e-mail de empresas em 10 MB, e plataformas de cursos e fóruns costumam ter limites próprios menores. Calcular a partir do limite é simples: 10 MB para uma gravação de 40 minutos são 10 megabytes divididos por 2400 segundos, cerca de 4,2 kilobytes por segundo, ou seja, 33 kbps. Baixo demais para MP3, tranquilo para Opus, e um sinal de que mono e 16 kHz não são opcionais.</p>
<p>Para e-mail, mire mais ou menos um quarto abaixo: o limite conta o anexo depois de codificado para envio, o que acrescenta cerca de um terço, então os 25 MB do Gmail comportam um arquivo de uns 18 MB. A página <a href="/send-audio-by-email">enviar áudio por e-mail</a> faz essa conta por você.</p>
<p>Alguns pontos de referência: uma hora de fala em mono tem cerca de 29 MB a 64 kbps e 43 MB a 96 kbps. Uma hora de música em estéreo tem uns 58 MB a 128 kbps e 86 MB a 192 kbps. Se esses números não ficam abaixo do limite, a resposta é deixar a gravação mais curta, e não continuar baixando o bitrate. Tirar os silêncios de uma entrevista com o <a href="/silence-remover">removedor de silêncio</a> costuma eliminar um quinto da duração sem tocar na qualidade.</p>
<h2>Duas coisas diferentes chamadas compressão</h2>
<p>A palavra tem dois sentidos no áudio, e eles não têm nada a ver um com o outro. Esta página faz compressão de dados: menos bytes no disco, com alguma perda de fidelidade. Um compressor de dinâmica é uma ferramenta de mixagem que reduz a distância entre as partes mais altas e mais baixas de uma performance, para que a gravação fique num nível mais constante. Ele muda o som e deixa o tamanho do arquivo exatamente onde estava.</p>
<p>Fazer as duas coisas é um fluxo razoável: nivele primeiro e comprima o tamanho depois, porque uma dinâmica mais estreita também fica um pouco mais barata de codificar. Tudo acontece no seu navegador, e o arquivo não é enviado para nenhum servidor.</p>`,
} satisfies ToolLocale<Ui>;
