import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-converter.strings';

export default {
  slug: 'conversor-de-audio',
  name: 'Conversor de áudio',
  title: 'Conversor de áudio online grátis: MP3, WAV, M4A, FLAC',
  description:
    'Conversor de áudio grátis: converta entre MP3, WAV, M4A, OGG, FLAC, Opus e outros formatos no navegador, sem cadastro e sem enviar o arquivo.',
  tagline: 'Converta áudio para qualquer formato comum, sem enviar o arquivo para lugar nenhum.',
  short: 'Converta áudio entre MP3, WAV, M4A, OGG, FLAC, Opus e outros formatos.',
  keywords: [
    'conversor de áudio',
    'conversor de audio',
    'conversor de áudio grátis',
    'conversor de audio gratis',
    'converter áudio online grátis',
    'converter audio online',
    'converter formato de áudio',
    'mudar formato de áudio',
  ],
  steps: [
    'Solte o arquivo de áudio na página ou clique para escolher. O arquivo é lido direto do seu disco e nunca vai para um servidor.',
    'Veja a forma de onda e ouça o áudio, para ter certeza de que o arquivo decodificou direito antes de gastar tempo codificando.',
    'Escolha o formato de saída. MP3 e WAV codificam na hora. Os outros formatos carregam um conversor uma vez, e a página avisa antes de começar.',
    'Nos formatos com perdas, escolha um bitrate. O tamanho estimado do arquivo muda conforme você ajusta.',
    'Clique em Converter e baixar. O arquivo final é gravado na aba e salvo direto na sua pasta de downloads.',
  ],
  faq: [
    {
      q: 'Quais formatos ele abre e quais ele grava?',
      a: 'Ele abre tudo o que o seu navegador decodifica: MP3, WAV, M4A, AAC, OGG, Opus, FLAC, WebM e a faixa de áudio da maioria dos arquivos MP4 e MOV. Ele grava MP3, WAV, M4A, AAC, OGG, Opus, FLAC, AIFF, WMA e M4R. Alguns formatos de entrada (WMA, AIFF, AMR, APE) não são decodificados por nenhum navegador e são recusados com uma explicação, não com uma falha silenciosa.',
    },
    {
      q: 'Por que alguns formatos baixam um conversor e outros não?',
      a: 'Nenhum navegador traz um codificador de MP3, mas o WAV é simples de escrever à mão e o MP3 tem um codificador pequeno em JavaScript puro, de cerca de 110 KB. Todo o resto (AAC, Vorbis, Opus, FLAC, WMA) precisa de um codec de verdade, que chega como uma versão WebAssembly do ffmpeg com cerca de 31 MB. Ela é baixada uma vez por sessão e reaproveitada em todas as exportações seguintes.',
    },
    {
      q: 'Converter MP3 para outro formato com perdas piora a qualidade?',
      a: 'Piora, e não tem como evitar. O MP3 é decodificado de volta para amostras brutas, com os defeitos junto, e um segundo codificador joga fora outro conjunto de informações. Isso se chama perda de geração. Converter MP3 para M4A no mesmo bitrate sempre soa um pouco pior que o MP3, nunca melhor.',
    },
    {
      q: 'Converter um arquivo com perdas para FLAC ou WAV recupera a qualidade?',
      a: 'Não. Formatos sem perdas guardam exatamente o que recebem, e o que você está entregando já é um áudio danificado. Você ganha um arquivo de três a oito vezes maior que soa igual ao MP3 de origem. Converta para FLAC só quando a fonte já for sem perdas, ou quando um aparelho exigir.',
    },
    {
      q: 'Existe limite de tamanho de arquivo?',
      a: 'Não há limite imposto, porque nada é enviado. O teto é a memória do seu aparelho: áudio decodificado ocupa cerca de 0,35 MB por segundo em estéreo a 44,1 kHz, então um celular aguenta uns 40 minutos e um computador várias horas. A página confere a duração antes de decodificar e recusa com educação em vez de travar a aba.',
    },
    {
      q: 'As tags, a capa e os capítulos são mantidos?',
      a: 'Não. É um caminho de decodificar e codificar de novo, então o arquivo final tem áudio e mais nada. Sem tags ID3, sem capa, sem marcadores de capítulo, sem valores de ReplayGain. Coloque as tags de novo no seu player de música ou num editor de tags depois.',
    },
    {
      q: 'Devo usar esta página ou as páginas de cada formato?',
      a: 'Use esta quando você não tem certeza do que quer, ou quando quer testar dois formatos e comparar os tamanhos. As páginas dedicadas a MP3, WAV, M4A, OGG e FLAC fazem a mesma codificação, mas explicam em detalhe as vantagens e desvantagens de cada formato.',
    },
  ],
  ui: {
    suffix: 'convertido',
    action: 'Converter e baixar',
    panelHint:
      'Mude o formato na barra abaixo e isto se atualiza. WAV e MP3 não precisam de download. Todos os outros formatos carregam um conversor uma vez.',
    output: 'Saída',
    outputHint: 'Escolha o formato e o bitrate na barra abaixo.',
    tierTitle: '{label} precisa do conversor',
    tierText:
      'Nenhum navegador codifica este formato sozinho, então a primeira exportação da sua sessão baixa deste site um conversor de cerca de 31 MB. Ele é reaproveitado em todas as conversões seguintes, e nada é enviado em nenhum caso. Escolha MP3 ou WAV se preferir evitar o download.',
    instantTitle: '{label} codifica na hora',
    instantWav:
      'O WAV é gravado direto das amostras decodificadas, então o arquivo aparece tão rápido quanto o disco consegue receber. Não há nada para baixar e nada para esperar.',
    instantMp3:
      'O codificador de MP3 tem cerca de 110 KB e carrega quando precisa, então a codificação começa logo depois do clique. Este caminho não tem o download grande do conversor.',
  },
  prose: `<h2>O que uma conversão faz de verdade</h2>
<p>Não existe mudar o formato de um arquivo de áudio no lugar. Toda conversão são duas operações separadas: um decodificador transforma o fluxo comprimido de volta numa simples lista de números, um valor de amplitude por canal, dezenas de milhares de vezes por segundo, e depois um codificador empacota esses números de novo usando um conjunto de regras totalmente diferente. A etapa do meio é o mesmo sinal bruto, seja qual for a origem, e é por isso que um arquivo que passou por vários formatos carrega as marcas de todos eles. Se você já sabe que quer MP3, a página de <a href="/mp3-converter">converter para MP3</a> explica a escolha do bitrate em detalhe.</p>
<p>Essa etapa do meio também explica por que o arquivo convertido sai sem metadados. Tags, capa, capítulos e as indicações para reprodução sem pausa ficam no contêiner, não no áudio, e o contêiner é descartado quando o áudio é decodificado. Nada aqui lê nem grava essas informações. Se um episódio de podcast chega com capítulos e você converte, os capítulos somem.</p>
<h2>Sem perdas, com perdas e o sentido da conversão</h2>
<p>WAV, AIFF e FLAC são sem perdas: decodifique um e você recebe exatamente os números que entraram. MP3, AAC, Vorbis, Opus e WMA são com perdas. Eles funcionam modelando o que a audição humana não percebe, principalmente sons baixos ao lado de sons altos em frequências próximas, e simplesmente não guardam isso. A informação descartada some para sempre.</p>
<p>Por isso o sentido da conversão importa muito. De sem perdas para com perdas é uma operação normal e sensata: você escolhe quanto jogar fora. De com perdas para sem perdas quase sempre é um erro, porque preserva fielmente o estrago e multiplica o tamanho do arquivo. De um formato com perdas para outro é o pior caso, porque o segundo codificador gasta bits descrevendo os defeitos do primeiro como se fossem música. Se precisar fazer isso, dê ao segundo codificador mais folga que o primeiro teve: um MP3 de 128 kbps recodificado em AAC a 192 kbps sobrevive melhor que um recodificado a 128.</p>
<h2>Por que alguns formatos são instantâneos e um download não é</h2>
<p>O WAV não precisa de codificador nenhum. É um cabeçalho de 44 bytes seguido das amostras brutas, então ele é gravado no instante do clique. O MP3 usa uma versão compacta em JavaScript do codificador LAME, de uns 110 KB, que carrega mais rápido que a maioria das imagens de uma página comum.</p>
<p>AAC, Vorbis, Opus, FLAC, AIFF e WMA não têm nada parecido. Para levar esses formatos ao navegador é preciso uma versão WebAssembly do ffmpeg, com cerca de 31 MB. Ela vem do domínio deste site, é baixada uma vez e fica na memória pelo resto da sessão, então a segunda conversão em diante é tão rápida quanto a primeira foi lenta. Escolher um formato que precisa dela é sempre uma decisão sua, e a página avisa antes do download começar, não depois. Para formatos específicos, veja também <a href="/wav-converter">converter para WAV</a>, <a href="/m4a-converter">converter para M4A</a> e <a href="/ogg-converter">converter para OGG</a>.</p>`,
} satisfies ToolLocale<Ui>;
