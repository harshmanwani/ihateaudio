import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/audio-transcriber.strings';

export default {
  slug: 'transcrever-audio',
  name: 'Transcrever áudio em texto',
  title: 'Transcrever áudio em texto online grátis',
  description:
    'Transcreva áudio em texto no navegador com IA: entrevistas, aulas e áudios de WhatsApp. Grátis, sem cadastro e nada é enviado para um servidor.',
  tagline: 'Transforme uma gravação em texto, com o modelo de IA rodando no seu próprio dispositivo.',
  short: 'Converta áudio em texto com IA, sem enviar a gravação.',
  keywords: [
    'transcrever áudio',
    'transcrever audio',
    'transcrever áudio em texto',
    'áudio para texto',
    'audio para texto',
    'converter áudio em texto',
    'converter audio em texto',
    'transcrição de áudio grátis',
    'transcricao de audio',
    'transcrever áudio do whatsapp',
  ],
  steps: [
    'Solte a gravação na página. Na primeira vez, a ferramenta baixa o modelo de IA, de cerca de 41 MB, uma vez só. Depois disso, funciona sem internet.',
    'Confira o idioma falado. Ele já vem em português, e você pode escolher outro idioma ou deixar a detecção automática.',
    'Clique em Transcrever. O modelo ouve em janelas de trinta segundos com uma pequena sobreposição, para que as palavras não sejam cortadas ao meio nas emendas.',
    'Leia e corrija o que precisar. Nomes, termos técnicos e siglas são onde todo reconhecedor de fala tropeça, e corrigir quatro palavras é mais rápido do que digitar quatrocentas.',
    'Copie para a área de transferência ou baixe como arquivo de texto. Se você quer os tempos em vez de texto corrido, o gerador de legendas faz a mesma transcrição em SRT.',
  ],
  faq: [
    {
      q: 'Qual a precisão?',
      a: 'Em fala clara numa sala silenciosa, o resultado é bom para palavras comuns. Numa gravação de celular num café, fica bem pior. Esta página usa o modelo Whisper tiny multilíngue, escolhido porque, com cerca de 41 MB, ele cabe num download único sem que o download vire o motivo de ninguém usar a ferramenta. Por ser pequeno, ele é mais fraco que os modelos grandes com sotaques fortes, ruído de fundo, pessoas falando ao mesmo tempo e nomes próprios. Os modelos maiores acertam mais, mas têm centenas de megabytes, o que é outro produto.',
    },
    {
      q: 'Quais idiomas ele entende?',
      a: 'Nesta página o modelo é multilíngue e já vem configurado para português. No seletor de idioma falado você pode escolher inglês, espanhol, alemão ou francês, ou deixar a detecção automática. Escolher o idioma certo ajuda, porque a detecção automática pode errar nos primeiros segundos. O modelo tiny é menor que os grandes, então em português ele erra mais que um serviço com modelo grande, principalmente com sotaque carregado e gírias.',
    },
    {
      q: 'Minha gravação é enviada?',
      a: 'Não. A única requisição de rede é o modelo vindo até você, e ele é servido por este domínio, não pelo Hugging Face nem por outro terceiro. Nada sobre o áudio, o conteúdo dele ou mesmo o fato de você ter aberto esta página chega a ninguém. Esse é o motivo para usar isto numa consulta médica, numa ligação com advogado, numa entrevista sob embargo ou em qualquer coisa que você não colaria num site.',
    },
    {
      q: 'Ele inventou uma frase que ninguém disse.',
      a: 'Esse é um comportamento conhecido, e um pouco inquietante, chamado alucinação, e acontece mais no silêncio. O Whisper foi treinado com fala, então quando recebe um trecho sem fala (uma pausa longa, um zumbido de fundo, música), às vezes escreve a coisa mais provável que alguém poderia ter dito. Passar a gravação antes pela ferramenta de remover silêncio ajuda de verdade, porque ela apaga os trechos em que não há nada para transcrever.',
    },
    {
      q: 'Duas pessoas falam e ele junta as falas.',
      a: 'O Whisper transcreve a fala. Ele não identifica quem está falando. Separar uma gravação por pessoa é outra tarefa, chamada diarização, e precisa de outro modelo. O que você recebe aqui é um registro do que foi dito sem indicar por quem, então numa entrevista você mesmo vai acrescentar os nomes.',
    },
    {
      q: 'Qual a duração máxima da gravação?',
      a: 'Não há limite fixo, e o áudio é processado em blocos, então a memória fica estável seja qual for a duração. O limite real é o tempo: a transcrição roda várias vezes mais rápido que o tempo real, então uma hora de áudio leva minutos, não uma hora. Gravações longas são o caso em que esta ferramenta mais vale a pena em relação aos serviços pagos, porque não há cobrança por minuto nem envio.',
    },
    {
      q: 'Dá para transcrever um vídeo?',
      a: 'Dá. Solte o arquivo de vídeo direto e o áudio é extraído dele. Se o arquivo for muito grande, é mais rápido passar antes pela ferramenta de vídeo para áudio e transcrever o resultado, porque isso evita decodificar o vídeo duas vezes.',
    },
    {
      q: 'Funciona com áudio do WhatsApp?',
      a: 'Funciona. Exporte ou salve o áudio da conversa no celular ou no computador e solte o arquivo aqui. As mensagens de voz do WhatsApp são gravadas com qualidade de fala, e isso basta para o modelo, que trabalha a 16 kHz em mono de qualquer forma.',
    },
  ],
  ui: {
    suffix: 'transcricao',
    action: 'Transcrever',
    title: 'Transcrição',
    hint: 'Roda no seu dispositivo. Uma gravação de dez minutos leva uns dois minutos.',
    paragraphs: 'Dividir em parágrafos onde a pessoa faz pausa',
    paragraphsHint:
      'Desligado, você recebe um bloco contínuo, mais fácil de colar em algo que vai reorganizar o texto de qualquer forma.',
    aiWhat:
      'É um modelo de IA que ouve a fala e escreve o que escuta, e ele roda no seu dispositivo, não num servidor. É o mesmo que o gerador de legendas usa.',
    aiSpeed: 'A transcrição é rápida: uma gravação de dez minutos leva uns dois minutos.',
    runLabel: 'Transcrever',
    runBusy: 'Ouvindo',
    runHint: 'Roda no seu dispositivo. Nada é baixado até você copiar ou salvar o texto.',
    runDone: 'Pronto. A transcrição está abaixo. Leia e depois copie ou salve.',
    copy: 'Copiar',
    downloadTxt: 'Baixar .txt',
    settingUp: 'Preparando o estúdio de IA',
    starting: 'Iniciando o motor',
    listening: 'Ouvindo',
    listeningRecording: 'Ouvindo a gravação',
    noSpeech:
      'Nenhuma fala foi encontrada nesse arquivo. Se for música ou ruído, e não alguém falando, não há nada para transcrever.',
    meta: '{words} palavras, {segments} segmentos',
    copied: 'Transcrição copiada para a área de transferência.',
    copyFailed: 'O navegador não deixou gravar na área de transferência. Selecione o texto e copie.',
    language: 'Idioma falado',
    detectLanguage: 'Detectar automaticamente',
  },
  prose: `<h2>O que o modelo faz de verdade</h2>
<p>Esta ferramenta transcreve áudio em texto corrido, com parágrafos, pronto para virar ata, artigo ou anotação. Se você precisa de legendas com tempo para um vídeo, use o <a href="/subtitle-generator">gerador de legendas</a>, que usa o mesmo modelo e entrega um arquivo SRT.</p>
<p>O Whisper não reconhece palavras como os sistemas antigos, comparando sons com um dicionário de pronúncias. Ele foi treinado com uma quantidade enorme de áudio junto com a transcrição, e o que aprendeu se parece mais com tradução: dado este trecho de som, qual texto mais provavelmente o acompanha. É por isso que ele pontua, usa maiúsculas e escreve números sem que ninguém peça: isso estava nas transcrições com que ele aprendeu.</p>
<p>Isso também explica o ponto forte e a falha típica do modelo. Como ele prevê o texto provável em vez de decodificar fonemas, ele lida bem com fala enrolada e algum ruído, completando pelo contexto como faz quem ouve. E como ele prevê o texto provável, quando não há nada para ouvir ele ainda assim prevê alguma coisa. A entrada perigosa é o silêncio, não o ruído.</p>
<p>Nesta página roda o modelo tiny multilíngue, que entende português e outros idiomas. Ele é pequeno de propósito, para caber num download único, e por isso erra mais que os modelos grandes com sotaques regionais carregados, barulho de fundo e nomes. Se a gravação estiver em outro idioma, troque no seletor de idioma falado.</p>
<h2>Como conseguir uma transcrição melhor</h2>
<p>Limpe o áudio antes de transcrever, não depois. Tudo o que deixa a fala mais fácil de acompanhar para uma pessoa deixa mais fácil para o modelo também: o <a href="/noise-remover">removedor de ruído</a> para uma gravação com chiado ou eco de sala, a ferramenta para <a href="/silence-remover">remover silêncio do áudio</a> para apagar os trechos em que ninguém fala, e a ferramenta para <a href="/volume-booster">aumentar o volume</a> se a gravação estiver tão baixa que a fala fica perto do ruído de fundo.</p>
<p>Se houver música por baixo da fala, passar antes pelo <a href="/vocal-remover">removedor de voz</a> parece uma ideia estranha e funciona surpreendentemente bem, porque ele foi feito para separar uma voz de um arranjo.</p>
<p>Não vale a pena converter para um bitrate ou uma taxa de amostragem maior antes. O modelo trabalha a 16 kHz em mono, e o áudio é reamostrado para isso de qualquer jeito, então tudo acima disso é descartado antes de o modelo ouvir. Um arquivo impecável de 96 kHz e um MP3 decente dão a mesma transcrição.</p>
<h2>O que conferir antes de confiar</h2>
<p>Primeiro os nomes próprios. Nomes de pessoas, lugares, empresas e produtos são onde os erros se concentram, porque o modelo escolhe a grafia mais provável de um som, e um nome incomum é, por definição, pouco provável.</p>
<p>Depois os números, principalmente quando importam. “Sessenta” e “setenta” soam parecidos numa gravação ruim e os dois fazem sentido, então vale conferir no áudio qualquer número de que algo dependa.</p>
<p>Por fim, leia com atenção qualquer trecho que pareça fluente demais para o lugar onde aparece. Uma frase bem formada surgindo onde você lembra de uma pausa longa é o sinal de que o modelo preencheu um vazio em vez de registrar o que foi dito.</p>`,
} satisfies ToolLocale<Ui>;
