import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/video-to-audio.strings';

export default {
  slug: 'extrair-audio-de-video',
  name: 'Extrair áudio de vídeo',
  title: 'Extrair áudio de vídeo online: converter MP4 para MP3',
  description:
    'Extraia o áudio de um vídeo MP4, MOV ou WEBM e salve em MP3 ou WAV. Grátis, sem cadastro, e o vídeo não sai do seu dispositivo.',
  tagline: 'Tire a trilha sonora de qualquer vídeo sem enviar o arquivo para lugar nenhum.',
  short: 'Converta MP4, MOV ou WEBM em MP3 ou WAV mantendo só o som do vídeo.',
  keywords: [
    'extrair áudio de vídeo',
    'extrair audio de video',
    'converter mp4 para mp3',
    'vídeo para áudio',
    'video para audio',
    'extrair áudio de vídeo online grátis',
    'tirar audio de video',
    'mp4 para mp3',
  ],
  steps: [
    'Solte um arquivo de vídeo na página. MP4, MOV, M4V e WEBM passam direto, porque o seu navegador já sabe ler a faixa de áudio dentro deles.',
    'A trilha sonora é decodificada e desenhada como forma de onda. A imagem é ignorada por completo; só a faixa de áudio é lida.',
    'Reproduza para confirmar que é o arquivo certo e a faixa certa antes de gastar tempo codificando.',
    'Escolha um formato de saída e clique em Extrair áudio. MP3 e WAV são gravados na hora; M4A, OGG e FLAC carregam um conversor uma vez.',
  ],
  faq: [
    {
      q: 'Quais vídeos funcionam sem baixar nada?',
      a: 'Tudo o que o seu navegador já consegue reproduzir: MP4, M4V e MOV com áudio AAC, o que cobre gravações de iPhone e Android, câmeras GoPro e drones, gravações de tela do QuickTime e quase todo MP4 baixado da internet; e também WEBM com Vorbis ou Opus, o que cobre a maioria dos gravadores de tela feitos para navegador. Nesses casos o áudio sai na hora, sem baixar conversor nenhum.',
    },
    {
      q: 'Quais precisam do conversor?',
      a: 'MKV, AVI, WMV, FLV e MPEG, que nenhum navegador abre. Também arquivos MP4 e MOV com uma faixa de áudio incomum: AC-3 ou E-AC-3 de uma cópia de Blu-ray, DTS ou PCM sem compressão num master ProRes. Se um arquivo não pode ser lido, a página avisa em vez de falhar em silêncio, e o conversor de áudio carrega um decodificador mais completo quando necessário.',
    },
    {
      q: 'O vídeo é enviado para algum servidor?',
      a: 'Não. O arquivo é lido do seu disco para esta aba e o áudio é decodificado ali mesmo. Você pode conferir abrindo o painel de rede do navegador enquanto usa a página, ou desligando a internet: a extração continua funcionando. Isso importa mais aqui do que em outras ferramentas, porque vídeos costumam ser gravações pessoais.',
    },
    {
      q: 'Existe limite de duração?',
      a: 'O limite é a memória do seu aparelho, porque o áudio decodificado fica sem compressão na RAM, a cerca de 0,35 MB por segundo. Um computador costuma aguentar mais ou menos uma hora; um iPhone ou iPad recusa por volta de oito ou nove minutos. A página confere a duração antes de decodificar e avisa, em vez de travar a aba no meio do caminho.',
    },
    {
      q: 'Meu vídeo tem vários gigabytes. Vai funcionar?',
      a: 'Provavelmente não. O arquivo inteiro precisa ser lido na memória antes que a faixa de áudio seja encontrada, então um vídeo enorme ocupa o tamanho todo na RAM, mesmo que a imagem seja descartada. Arquivos acima de cerca de 2 GB são recusados. Corte o vídeo num editor antes, ou extraia o áudio com um programa de computador.',
    },
    {
      q: 'Extrair o áudio faz uma nova codificação?',
      a: 'Sim. A faixa de áudio é decodificada em amostras brutas e depois codificada no formato que você escolher, então um vídeo com trilha AAC de 128 kbps transformado em MP3 de 128 kbps perde um pouco mais. Escolha um bitrate igual ou maior que o da fonte, ou exporte em WAV ou FLAC se for editar o resultado antes de comprimir.',
    },
    {
      q: 'A ferramenta diz que não há áudio. O que isso quer dizer?',
      a: 'O contêiner foi lido, mas nenhuma faixa de áudio foi encontrada nele. Gravações de tela sem som são a causa mais comum, porque muitos programas de captura vêm sem áudio do sistema e sem microfone por padrão. Alguns vídeos baixados também chegam só com a imagem, com o áudio num arquivo separado que precisa ser juntado antes.',
    },
  ],
  ui: {
    suffix: 'audio',
    action: 'Extrair áudio',
    dropTitle: 'Solte um arquivo de vídeo aqui',
    dropHint: 'só a trilha sonora é lida, a imagem é ignorada',
    panelHint:
      'Só a trilha sonora é lida, a imagem é descartada. A duração do áudio é exatamente a mesma do vídeo.',
    title: 'Extração',
    titleHint: 'A imagem é ignorada; só a faixa de áudio é lida.',
    noteTitle: 'A maioria dos vídeos não precisa baixar o conversor',
    noteText:
      'MP4, M4V, MOV e WEBM são lidos pelo próprio motor de mídia do navegador, então a trilha sonora sai na hora. MKV, AVI, WMV e FLV não são, nem arquivos MP4 com áudio AC-3 ou DTS; para esses, o conversor de áudio carrega um decodificador mais completo quando necessário.',
    pickNote:
      'Escolha MP3 se você só quer ouvir, ou WAV se o áudio vai para um editor em seguida. Os dois são gravados sem baixar nada.',
  },
  prose: `<h2>Um vídeo é uma caixa com duas coisas dentro</h2>
<p>Esta página tira a trilha sonora de um vídeo: é o que muita gente procura como “converter MP4 para MP3”. Se o seu arquivo já é áudio, como WAV, M4A ou OGG, a ferramenta certa é <a href="/mp3-converter">converter para MP3</a>.</p>
<p>A extensão de um vídeo diz qual é o contêiner, não qual é o áudio. Um .mp4 é uma estrutura de caixas encaixadas que guarda uma ou mais faixas, cada uma comprimida com o próprio codec, mais uma tabela que diz qual pedaço pertence a qual momento. Extrair o som é ler essa tabela, ir até a faixa de áudio e ignorar todo o resto. Os quadros de vídeo nunca são decodificados, e é por isso que tirar o áudio de uma gravação de vinte minutos leva um ou dois segundos, e não os minutos de uma conversão completa.</p>
<p>Os navegadores já têm um separador de faixas e um conjunto de decodificadores de áudio, porque reproduzir vídeo na web exige os dois. Entregar um MP4 à função de decodificação de áudio do navegador aproveita essa mesma estrutura: ela encontra a faixa AAC, decodifica e devolve as amostras. Não é preciso código extra nem baixar nada grande. O mesmo vale para WEBM, em que o áudio é Vorbis ou Opus.</p>
<h2>Onde o navegador deixa de ajudar</h2>
<p>O suporte é menor do que a maioria das pessoas imagina, e não tem a ver com arquivos exóticos. O Matroska é o exemplo mais claro: o WEBM é uma versão restrita do Matroska que os navegadores implementam, mas um .mkv completo, o formato padrão de muitos gravadores e cópias de filmes, nenhum navegador abre, mesmo quando o áudio dentro é AAC comum. AVI, WMV e FLV são contêineres antigos que nenhum navegador nunca suportou.</p>
<p>O outro caso é um contêiner suportado com um codec não suportado dentro. Um MP4 copiado de um Blu-ray muitas vezes traz áudio surround AC-3 ou DTS, que os navegadores não licenciam. Um master ProRes de uma ilha de edição costuma trazer PCM sem compressão num MOV, que alguns navegadores leem e outros não. Nos dois casos o contêiner abre, mas a faixa de áudio não, e a resposta honesta é usar o caminho do conversor, que carrega uma versão completa do ffmpeg quando necessário.</p>
<h2>Como escolher o formato de saída</h2>
<p>Qualquer formato que você escolher significa codificar a trilha de novo, porque não há como colocar um sinal decodificado num novo contêiner sem comprimir outra vez. Se o áudio do vídeo já era com perdas, e numa gravação de celular ou num download com certeza era, você está na segunda geração. Mantenha o bitrate de saída igual ou acima do que a fonte usava; MP3 a 192 kbps é um piso seguro para um vídeo com AAC de 128 ou 160 kbps.</p>
<p>Se o áudio vai para um editor, uma ferramenta de transcrição ou um podcast, exporte em WAV e comprima só uma vez, no final. E se você só precisa de um trecho (uma fala, uma música, um efeito sonoro), extraia tudo aqui e depois use <a href="/audio-trimmer">cortar áudio</a>, em vez de tentar adivinhar os limites pela linha do tempo do vídeo.</p>`,
} satisfies ToolLocale<Ui>;
