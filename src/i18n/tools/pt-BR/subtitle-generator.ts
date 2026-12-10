import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/subtitle-generator.strings';

export default {
  slug: 'gerador-de-legendas',
  name: 'Gerador de legendas',
  title: 'Gerador de legendas grátis: legenda SRT automática',
  description:
    'Gere legendas automáticas em SRT ou VTT a partir de um vídeo ou áudio, com IA no navegador. Grátis, sem cadastro e o vídeo nunca é enviado.',
  tagline: 'Crie legendas SRT a partir da fala de um vídeo, sem enviar o arquivo para lugar nenhum.',
  short: 'Gere legendas automáticas em SRT ou VTT a partir de vídeo ou áudio.',
  keywords: [
    'gerador de legendas',
    'gerador de legenda online grátis',
    'gerador de legenda online gratis',
    'gerar legenda SRT',
    'gerar legenda srt',
    'legenda automática grátis',
    'legenda automatica gratis',
    'legendas para vídeo',
    'arquivo srt',
  ],
  steps: [
    'Solte o arquivo de áudio ou de vídeo na página. Vídeo funciona direto: o áudio é tirado dele, e o vídeo em si nunca é enviado nem alterado.',
    'Confira o idioma falado. Ele já vem em português, e você pode escolher outro idioma ou deixar a detecção automática.',
    'Clique em Gerar legendas. O Whisper ouve em janelas que se sobrepõem e registra quando cada frase começa e termina, e é isso que transforma uma transcrição em legendas.',
    'Confira as legendas na lista. O tempo é onde as legendas automáticas erram, e as duas coisas a procurar são legendas que se sobrepõem e legendas que passam rápido demais para ler.',
    'Baixe em SRT para quase tudo, ou em VTT para a web. Os dois têm as mesmas legendas: os formatos só mudam na pontuação e numa linha de cabeçalho.',
  ],
  faq: [
    {
      q: 'SRT ou VTT?',
      a: 'SRT, se você estiver em dúvida. É o formato mais antigo e mais aceito: YouTube, Premiere, Resolve, VLC e todas as redes sociais aceitam. VTT é o formato que o vídeo em HTML pede, então use se as legendas forem para um elemento track numa página da web. As legendas são idênticas nos dois: o VTT acrescenta um cabeçalho WEBVTT e separa a fração de segundo com ponto, onde o SRT usa vírgula.',
    },
    {
      q: 'Qual a precisão dos tempos?',
      a: 'Boa o bastante para acompanhar a leitura, mas não exata ao quadro. O Whisper gera os tempos emitindo marcas de tempo enquanto transcreve, com resolução de uns vinte milissegundos, e ele acerta mais onde a fala começa do que onde ela termina. Na prática, as legendas tendem a entrar um pouco cedo e durar um pouco demais, que é a direção mais tolerável: uma legenda que aparece um instante antes quase não se nota, e uma que aparece tarde parece errada na hora.',
    },
    {
      q: 'As legendas estão longas demais para ler.',
      a: 'O Whisper quebra nas pausas naturais da fala, não num tamanho confortável de leitura, então uma frase longa sem pausa vira uma legenda longa. A prática da televisão é de cerca de duas linhas de quarenta caracteres, na tela por pelo menos um segundo e pouco. Se você está legendando algo com cuidado, dividir as legendas longas à mão depois é o passo que separa legendas legíveis de uma transcrição com tempos.',
    },
    {
      q: 'Posso usar isto num vídeo sem recodificar?',
      a: 'Pode, e deve. Um arquivo de legenda fica ao lado do vídeo, não dentro dele, então nada no vídeo é mexido. A maioria dos players carrega um .srt sozinho se ele tiver o mesmo nome do vídeo e estiver na mesma pasta. Gravar as legendas na imagem é outro passo, sem volta, e vale ter certeza do texto antes.',
    },
    {
      q: 'Apareceu um texto num trecho em silêncio.',
      a: 'Isso é alucinação, e o silêncio é onde ela acontece. O modelo foi treinado com fala e às vezes escreve a coisa mais provável que alguém poderia ter dito quando recebe um trecho sem fala. Numa legenda isso aparece mais do que numa transcrição, porque o texto surge na tela sobre uma cena silenciosa. Remover o silêncio antes ajuda, mas muda todos os tempos, então para legendas costuma ser melhor gerar primeiro e apagar as legendas falsas depois.',
    },
    {
      q: 'Ele indica quem está falando?',
      a: 'Não. Identificar quem fala é outra tarefa, chamada diarização, e precisa de outro modelo. Numa entrevista com duas pessoas, você mesmo vai acrescentar os travessões ou os nomes, o que é rápido em qualquer editor de texto, já que as legendas já vêm divididas nas pausas onde as pessoas costumam trocar a vez.',
    },
    {
      q: 'Quais idiomas?',
      a: 'Nesta página o modelo é o Whisper tiny multilíngue, já configurado para português. No seletor de idioma falado você pode escolher inglês, espanhol, alemão ou francês, ou deixar a detecção automática. Ele é pequeno, com cerca de 41 MB, então é mais fraco que os modelos grandes com sotaques fortes, ruído de fundo e nomes próprios. Revise o texto antes de publicar.',
    },
  ],
  ui: {
    suffix: 'legendas',
    action: 'Gerar legendas',
    title: 'Legendas',
    hint: 'O arquivo nunca sai do navegador, nem o vídeo.',
    runLabel: 'Gerar legendas',
    runBusy: 'Ouvindo os tempos',
    runHint: 'Roda no seu dispositivo. Nada é baixado até você escolher .srt ou .vtt.',
    runDone: 'Pronto. As legendas estão abaixo. Confira os tempos e depois baixe em .srt ou .vtt.',
    aiWhat:
      'É um modelo de IA que ouve a fala e escreve o que escuta, e ele roda no seu dispositivo, não num servidor. É o mesmo que a ferramenta de transcrever áudio usa.',
    aiSpeed: 'Gerar as legendas é rápido: um arquivo de dez minutos leva uns dois minutos.',
    downloadSrt: 'Baixar .srt',
    settingUp: 'Preparando o estúdio de IA',
    starting: 'Iniciando o motor',
    listening: 'Ouvindo',
    listeningTimings: 'Ouvindo os tempos',
    noSpeech:
      'Nenhuma fala com tempos utilizáveis foi encontrada. Se o arquivo for música ou ruído, e não alguém falando, não há nada para legendar.',
    tooQuick: 'Cerca de {cps} caracteres por segundo, rápido demais para ler',
    metaTightOne: '{n} legenda, {tight} com leitura rápida demais',
    metaTightOther: '{n} legendas, {tight} com leitura rápida demais',
    metaReadableOne: '{n} legenda, legível',
    metaReadableOther: '{n} legendas, todas legíveis',
    language: 'Idioma falado',
    detectLanguage: 'Detectar automaticamente',
  },
  prose: `<h2>De onde vêm os tempos</h2>
<p>Este gerador de legendas cria um arquivo SRT ou VTT com o texto e os tempos de cada fala, pronto para carregar junto com o vídeo. Se você só quer o texto, sem tempos, use a ferramenta para <a href="/audio-transcriber">transcrever áudio</a>, que usa o mesmo modelo e entrega texto corrido com parágrafos.</p>
<p>O Whisper foi treinado para escrever não só as palavras, mas também marcas de tempo, no mesmo fluxo de texto. Então, enquanto transcreve, ele de tempos em tempos prevê algo como “agora estamos mais ou menos aqui” junto com o texto. É por isso que um único modelo produz as palavras e as legendas, sem precisar de uma segunda etapa de alinhamento.</p>
<p>Esse desenho tem uma consequência que vale conhecer. Como as marcas de tempo são previsões e não medições, elas são influenciadas pelo que o modelo espera que a fala seja, e não só pelo que ele ouviu. Por isso os tempos escorregam um pouco em material incomum (fala muito rápida, sotaque carregado, vozes sobrepostas), do mesmo jeito que as palavras. Quando a transcrição está certa, os tempos quase sempre também estão, e quando as palavras começam a errar, os tempos vão junto.</p>
<p>Nesta página roda o modelo tiny multilíngue, que entende português. Ele é pequeno para caber num download único, e por isso erra mais que os modelos grandes com sotaques regionais, barulho de fundo e nomes. Se o vídeo estiver em outro idioma, escolha esse idioma no seletor de idioma falado.</p>
<h2>O que deixa uma legenda legível, e não só correta</h2>
<p>A velocidade de leitura é o limite em que ninguém pensa até ver as próprias legendas na tela. Uma legenda precisa ficar tempo suficiente para ser lida a uns quinze a vinte caracteres por segundo, o que quer dizer que uma linha de quarenta caracteres pede pelo menos dois segundos. As legendas automáticas seguem a fala, então uma frase dita depressa ganha uma legenda tecnicamente certa e fisicamente impossível de ler.</p>
<p>O tamanho da linha é o outro limite. Duas linhas de uns quarenta caracteres é a convenção da televisão, e ela existe porque o olho lê uma linha curta num movimento só. Uma linha única e longa obriga a uma varredura horizontal que compete com a imagem.</p>
<p>Nenhum dos dois é algo que um modelo resolva por você, porque os dois trocam fidelidade por leitura: deixar a legenda legível significa resumir o que foi dito. Essa é uma decisão editorial, e é por isso que legendar bem é um ofício e não uma conversão.</p>
<h2>Acertar o texto primeiro</h2>
<p>Áudio limpo dá legendas melhores, e os ganhos mais baratos são os mesmos da transcrição: o <a href="/noise-remover">removedor de ruído</a> se a gravação tiver chiado ou eco de sala, e a ferramenta para <a href="/volume-booster">aumentar o volume</a> se a fala estiver perto do ruído de fundo. Se houver música por baixo dos diálogos, o <a href="/vocal-remover">removedor de voz</a> funciona surpreendentemente bem, já que separar uma voz de um arranjo é exatamente o que ele faz.</p>`,
} satisfies ToolLocale<Ui>;
