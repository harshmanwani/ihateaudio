import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ogg-converter.strings';

export default {
  slug: 'converter-para-ogg',
  name: 'Converter para OGG',
  title: 'Converter para OGG online grátis: MP3 para OGG Vorbis',
  description:
    'Converta MP3, WAV, FLAC, M4A e Opus para OGG Vorbis no navegador, pronto para Unity, Godot e a web. Grátis, sem cadastro e sem enviar o arquivo.',
  tagline: 'Gere arquivos OGG Vorbis prontos para jogos e para a web.',
  short: 'Converta MP3, WAV, FLAC ou M4A para OGG Vorbis, o formato de Unity e Godot.',
  keywords: [
    'converter para ogg',
    'converter para ogg online',
    'converter mp3 para ogg',
    'converter áudio mp3 para ogg',
    'converter audio mp3 para ogg',
    'converter wav para ogg',
    'ogg vorbis',
    'conversor ogg',
  ],
  steps: [
    'Solte um arquivo MP3, WAV, FLAC, M4A ou Opus na página. A decodificação acontece na aba, então nada é enviado.',
    'Escolha o bitrate na barra de exportação. O Vorbis é eficiente no meio da escala: de 128 a 192 kbps cobre bem a maioria das músicas.',
    'Clique em Converter para OGG. O primeiro OGG da sessão carrega o codificador Vorbis, de cerca de 31 MB, mostrado como uma etapa de progresso própria.',
    'Coloque o .ogg direto no Unity, no Godot ou num projeto web. Os dois motores tratam o arquivo como um recurso de áudio comprimido nativo.',
  ],
  faq: [
    {
      q: 'OGG é um formato ou um contêiner?',
      a: 'Ogg é um contêiner, e o Vorbis é o codec dentro dele. Os dois andam juntos com tanta frequência que “OGG” virou sinônimo de “Ogg Vorbis” no dia a dia, mas um arquivo .ogg também pode levar Opus, FLAC, Speex ou vídeo Theora. Esta ferramenta grava Vorbis, que é o que quase todo programa que pede OGG espera. Os áudios de voz do WhatsApp são Ogg com Opus, e esta página não gera esse tipo.',
    },
    {
      q: 'Por que o OGG existe se o MP3 já existia?',
      a: 'Porque o MP3 tinha patente. Em setembro de 1998, Fraunhofer e Thomson anunciaram que iam cobrar royalties sobre codificadores e decodificadores de MP3, o que deixou o formato inviável para software livre e caro para todo o resto. A Xiph.Org criou o Vorbis como substituto livre e lançou a versão 1.0 em julho de 2002, com uma licença no estilo BSD.',
    },
    {
      q: 'Quais programas preferem OGG?',
      a: 'O Unity comprime o áudio importado em Vorbis por padrão, e o Godot usa Ogg Vorbis como recurso padrão de áudio comprimido. O Minecraft distribui os sons em .ogg. A Wikipédia e o Wikimedia Commons exigem formatos sem patente, então o áudio lá é Ogg ou WebM. O streaming do Spotify usa Ogg Vorbis há muito tempo, a cerca de 96, 160 e 320 kbps conforme a qualidade escolhida.',
    },
    {
      q: 'Um arquivo OGG toca no iPhone?',
      a: 'Não com segurança. A Apple foi a última grande empresa a resistir ao Ogg, e o suporte só chegou ao Safari há relativamente pouco tempo, então qualquer versão mais antiga recusa o arquivo. Se você vai mandar áudio para alguém com aparelho da Apple e não sabe qual versão a pessoa usa, mande M4A ou MP3.',
    },
    {
      q: 'O Vorbis é melhor que o MP3 no mesmo bitrate?',
      a: 'Sim, em geral com margem perceptível abaixo de uns 160 kbps, e ele nunca aplica o filtro passa-baixa agressivo que deixa o MP3 de bitrate baixo abafado. No meio da escala ele fica mais ou menos no nível do AAC. O Opus ganha dos dois, e por isso o Vorbis hoje está quase só em manutenção, fora dos motores de jogo que o adotaram como padrão.',
    },
    {
      q: 'Por que o Vorbis normalmente tem bitrate variável?',
      a: 'O codificador foi desenhado em torno de uma escala de qualidade de -1 a 10, não de uma taxa fixa: ele gasta bits onde a música é complexa e economiza onde não é. O bitrate que você escolhe aqui define a qualidade que resulta, em média, nessa taxa num áudio típico, então música densa pode sair até 28% maior a 44,1 ou 48 kHz, e fala costuma sair menor. O Vorbis também consegue segurar a taxa de forma rígida, mas isso codificou de três a oito vezes mais devagar nos nossos testes, então esta página não usa esse modo. O tamanho mostrado antes do download já considera o caso maior.',
    },
  ],
  ui: {
    suffix: 'ogg',
    action: 'Converter para OGG',
    panelHint:
      'A qualidade do Vorbis fica perto da do AAC. 128 kbps é a escolha comum para áudio de jogos e da web.',
    title: 'Saída Vorbis',
    titleHint: 'O bitrate é definido na barra de exportação abaixo.',
    noteTitle: 'O codificador Vorbis carrega uma vez',
    noteText:
      'Nenhum navegador tem codificador Vorbis, então o primeiro OGG da sua sessão baixa deste site um conversor de cerca de 31 MB. O áudio em si nunca sai da aba, e todos os OGG depois do primeiro são codificados sem nenhuma espera extra.',
    enginesNote:
      'Motores de jogo são o destino mais comum desses arquivos. Unity e Godot aceitam .ogg direto e não comprimem de novo, então o que você exporta aqui é o que vai no jogo.',
  },
  prose: `<h2>Um codec feito para ser livre</h2>
<p>O Vorbis existe por causa de um anúncio de licenciamento. Em setembro de 1998, Fraunhofer e Thomson deixaram claro que codificadores e decodificadores de MP3 estavam sujeitos a royalties, o que tirou o formato dominante do alcance do software livre e virou um custo fixo para todo o resto. Christopher Montgomery, que já fazia experiências com codificação de áudio havia alguns anos, redirecionou o trabalho para um codec livre de propósito e fundou em torno dele o que viria a ser a Xiph.Org Foundation. O Vorbis 1.0 saiu em julho de 2002, com licença no estilo BSD e sem nenhuma patente envolvida. Se o seu destino é um iPhone ou um som de carro, o caminho mais seguro é <a href="/mp3-converter">converter para MP3</a> ou <a href="/m4a-converter">converter para M4A</a>.</p>
<p>O Ogg é a outra peça: um contêiner de streaming de uso geral do mesmo projeto, desenhado para que um decodificador encontre os limites dos quadros num fluxo em que entrou pela metade. Ele leva Vorbis na maioria das vezes, mas também Opus, FLAC sem perdas, Speex e o codec de vídeo Theora. Chamar um arquivo de “um OGG” é, portanto, um pouco impreciso, do mesmo jeito que chamar um MP4 de “um vídeo”. É por isso que um áudio de voz do WhatsApp, que é Ogg com Opus, não é o mesmo que o arquivo que esta página gera.</p>
<h2>Como o Vorbis funciona por dentro</h2>
<p>O Vorbis divide cada bloco do espectro em duas partes e codifica cada uma separadamente: um “piso” grosseiro que descreve o contorno geral do espectro, e um “resíduo” com a estrutura fina que fica por cima. As duas partes são codificadas com dicionários de quantização vetorial, e, de um jeito incomum, esses dicionários não são fixados pelo padrão. Eles são gravados no cabeçalho de cada arquivo. Essa decisão permitiu que os codificadores melhorassem por anos sem quebrar nenhum decodificador existente, e é por isso que um arquivo Vorbis feito hoje toca num decodificador de 2003.</p>
<p>Isso também faz o Vorbis ter bitrate variável por natureza. O controle nativo dele é um número de qualidade de -1 a 10, em que 3 fica perto de 112 kbps, 5 perto de 160 e 8 perto de 256, variando conforme o material. Esta página pede um bitrate, e o codificador o transforma na qualidade que dá, em média, essa taxa num áudio típico, então o arquivo continua acompanhando a música. Nos nossos testes a 44,1 kHz, música densa saiu até 28% acima do número e a maior parte da fala ficou abaixo. O Vorbis também tem um modo gerenciado que segura a taxa dentro de poucos por cento, mas ele codificou de três a oito vezes mais devagar, então esta página deixa esse modo desligado. O tamanho mostrado antes do download já considera essa diferença.</p>
<h2>Onde o OGG faz sentido, e onde não faz</h2>
<p>Motores de jogo são o caso mais forte. A compressão padrão do Unity para áudio importado é Vorbis, o Godot trata Ogg Vorbis como recurso padrão de áudio comprimido, e os dois decodificam com leveza suficiente para tocar dezenas de sons ao mesmo tempo. Plataformas abertas vêm em segundo: os projetos da Wikimedia exigem formatos sem patente, então o áudio que você encontra lá é Ogg, e boa parte do desktop Linux conta com ele.</p>
<p>Fora desses mundos, pense duas vezes. A Apple resistiu ao Ogg por duas décadas, e iPhones e iPads mais antigos simplesmente não abrem o arquivo. Sons de carro e players dedicados quase nunca abrem. Celulares não têm decodificador Vorbis em hardware, então tocar por muito tempo gasta mais bateria que AAC. E para um trabalho novo em que você controla as duas pontas, o Opus é o melhor codec em quase todos os critérios. A vantagem real do Vorbis hoje é a enorme quantidade de software já feito esperando por ele. Para outros formatos, use o <a href="/audio-converter">conversor de áudio</a>.</p>`,
} satisfies ToolLocale<Ui>;
