import type { SharedStrings } from './en';

export default {
  site: {
    privacyLine: 'Seu arquivo fica no seu aparelho. Sempre.',
    skipLink: 'Pular para a ferramenta',
    homeLabel: 'ihateaudio, página inicial',
  },
  categories: {
    cut: {
      name: 'Cortar e juntar',
      blurb:
        'Corte, divida, junte trechos e tire os silêncios. Tudo acontece na hora em que você pede.',
    },
    convert: {
      name: 'Converter',
      blurb:
        'Coloque seu arquivo no formato que o app ou aparelho exige. MP3 e WAV saem na hora; os formatos mais raros baixam um conversor uma vez e depois ficam rápidos.',
    },
    send: {
      name: 'Enviar para outro lugar',
      blurb:
        'Todo app tem um limite de tamanho e nenhum diz o que fazer com ele. Estas ferramentas calculam o que cabe e depois fazem caber.',
    },
    volume: {
      name: 'Volume e loudness',
      blurb:
        'Para gravações que ficaram baixas demais, altas demais ou com o volume irregular. Inclui os números reais de loudness que o Spotify e as plataformas de podcast conferem.',
    },
    speed: {
      name: 'Velocidade e tom',
      blurb:
        'Mais rápido, mais lento, mais agudo, mais grave. As que mantêm o tom usam time-stretching de verdade, então ninguém fica com voz de esquilo.',
    },
    effects: {
      name: 'Efeitos',
      blurb:
        'Reverb, eco, equalizador e aquele efeito 8D que gira. Tudo processado pelo motor de áudio do próprio navegador, que faz isso melhor do que você imagina.',
    },
    utility: {
      name: 'Utilitários e análise',
      blurb:
        'Toques de celular, gravação direto do microfone e um jeito de descobrir o que existe de fato dentro de um arquivo.',
    },
    ai: {
      name: 'Estúdio de IA',
      blurb:
        'Tire a voz de uma música, separe as faixas (stems) ou transforme fala em texto. Os modelos são baixados uma vez e rodam no seu computador: por isso são grátis e por isso nada do que você abre é enviado.',
    },
  },
  header: {
    menuLabel: 'Menu com todas as ferramentas',
    allTools: 'Todas as ferramentas',
    loudnessTargets: 'Metas de loudness',
    formatGuide: 'Guia de formatos',
    about: 'Sobre',
    menuPrivacy: 'Nada do que você abre aqui é enviado',
    install: 'Instalar',
    mainNav: 'Principal',
  },
  footer: {
    reference: 'Referência',
    loudnessTargets: 'Metas de loudness por plataforma',
    formatGuide: 'Guia de formatos de áudio',
    privacy: 'Privacidade',
    terms: 'Termos',
    support: 'Suporte',
    about: 'Sobre',
    brokenTitle: 'Algo quebrado?',
    brokenText: 'Avise a gente e nós corrigimos.',
    builtBy: 'Feito por',
    languages: 'Idiomas',
  },
  toolPage: {
    breadcrumb: 'Trilha de navegação',
    allTools: 'Todas as ferramentas',
    howToUse: 'Como usar',
    howToName: 'Como usar: {name}',
    questions: 'Perguntas',
    worksWellWith: 'Combina bem com',
    moreIn: 'Mais em {category}',
    reference: 'Referência',
    loudnessTargets: 'Metas de loudness por plataforma',
    formatGuide: 'Qual formato devo usar?',
    englishOnly: 'em inglês',
    webBrowser: 'Um navegador',
    operatingSystem: 'Qualquer navegador',
    features: [
      'Funciona inteiramente no navegador',
      'Sem envio de arquivos',
      'Sem cadastro',
      'Sem limite de tamanho de arquivo',
    ],
  },
  shell: {
    dropOne: 'Solte um arquivo de áudio aqui',
    dropMany: 'Solte seus arquivos de áudio aqui',
    dropVideo: 'Solte um arquivo de vídeo ou áudio aqui',
    dropHint: 'ou cole da área de transferência',
    chooseOne: 'Escolher arquivo',
    chooseMany: 'Escolher arquivos',
    formatsAudio: 'MP3 · WAV · M4A · AAC · OGG · FLAC e outros',
    formatsVideo: 'MP4 · MOV · MKV · WEBM · MP3 · WAV e outros',
    dismiss: 'Fechar',
    addFiles: 'Adicionar arquivos',
    addFilesLong: 'Adicionar mais arquivos aos que já estão carregados',
    clear: 'Limpar',
    clearLong: 'Remover o arquivo e começar de novo',
    waveform: 'Forma de onda do áudio',
    selectionStart: 'Início da seleção',
    selectionEnd: 'Fim da seleção',
    cutPoints: 'Pontos de corte',
    play: 'Reproduzir',
    pause: 'Pausar',
    jumpStart: 'Ir para o início',
    jumpEnd: 'Ir para o fim',
    loop: 'Repetir a reprodução',
    keysPlay: 'reproduzir',
    keysZoom: 'role para dar zoom',
    keysCut: 'clique duas vezes para cortar',
    zoom: 'Zoom',
    zoomOut: 'Diminuir o zoom',
    zoomOutTitle: 'Diminuir o zoom (-)',
    zoomFitTitle: 'Mostrar o arquivo inteiro (0)',
    zoomIn: 'Aumentar o zoom',
    zoomInTitle: 'Aumentar o zoom (+)',
    zoomSelection: 'Zoom na seleção',
    zoomSelectionTitle: 'Zoom na seleção (S)',
    format: 'Formato',
    quality: 'Qualidade',
    download: 'Baixar',
    chainLabel: 'Salvo. Continuar?',
    dropOverlay: 'Solte o arquivo em qualquer lugar',
  },
  conversion: {
    have: 'Você tem',
    get: 'Você vai receber',
    length: 'Duração',
    sampleRate: 'Taxa de amostragem',
    channels: 'Canais',
    size: 'Tamanho',
  },
  send: {
    title: 'Como ficar abaixo do limite',
    yourLimit: 'Seu limite real',
    waiting: 'Aguardando um arquivo.',
    howToSend: 'Como enviar',
    hearFirst: 'Ouvir antes',
    hearFirstNote:
      'Codifica quinze segundos com estas configurações exatas, para você conferir antes de decidir.',
  },
  runner: {
    busy: 'Processando',
    done: 'Pronto. Ouça abaixo e depois baixe.',
    stale: 'As configurações mudaram. Processe de novo para ouvir o resultado.',
    cancel: 'Cancelar',
    again: 'Aplicar de novo',
  },
  ai: {
    needsDownload: 'Esta ferramenta precisa de um download de {mb} MB, uma única vez',
    runsOnDevice: 'Esta ferramenta usa uma IA que roda no seu aparelho',
    savedOnce:
      'Depois ele fica salvo, então isso acontece só uma vez, e a partir daí a ferramenta funciona até sem internet.',
    setUp: 'Preparar',
    setUpSize: 'Preparar ({mb} MB)',
    settingUp: 'Preparando o estúdio de áudio com IA',
    oneTime:
      'Só desta vez. Nada está sendo enviado: é o modelo de IA sendo baixado para o seu aparelho.',
    ready:
      'A IA está pronta no seu aparelho. Ela funciona sem internet, e nada do que você abre aqui sai do navegador.',
  },
  stems: {
    playAll: 'Reproduzir todas as faixas',
    timeline:
      'Linha do tempo das faixas. As setas percorrem o áudio, Home e End vão para o início e o fim.',
    soloHint:
      'Use o solo em uma faixa para ouvi-la sozinha. O que você ouve é o que entra na mixagem final.',
    downloadFormat: 'Formato do download',
    downloadMix: 'Baixar a mixagem',
  },
  install: {
    title: 'Deixe na sua tela inicial',
    text: 'Abre como um app de verdade, e todas as ferramentas continuam funcionando sem internet.',
    textIos:
      'Toque em Compartilhar e depois em Adicionar à Tela de Início. Todas as ferramentas continuam funcionando sem internet.',
    install: 'Instalar',
    notNow: 'Agora não',
  },
  home: {
    agentFailed: 'Não foi possível registrar as ferramentas para agentes',
    agentReady: '{n} ferramentas para agentes prontas',
  },
  runtime: {
    readingFile: 'Lendo o arquivo',
    readingNamed: 'Lendo {name}',
    processing: 'Processando',
    starting: 'Iniciando',
    encoding: 'Codificando',
    encodingPart: 'Codificando {i} de {n}',
    loadingConverter: 'Carregando o conversor (uma vez, cerca de 10 MB)',
    loadingDecoder: 'Carregando o decodificador de {name} (uma vez, cerca de 10 MB)',
    audioDecoder: 'áudio',
    decoding: 'Decodificando',
    decodingNamed: 'Decodificando {name}',
    preview: 'Prévia',
    files: '{n} arquivos',
    mono: 'Mono',
    stereo: 'Estéreo',
    aboutSize: 'cerca de {size}',
    notInBrowser: '{format} (não disponível neste navegador)',
    cutPoint: 'Ponto de corte {n}',
    removeCutPoint: 'Remover o ponto de corte {n}',
    play: 'Reproduzir',
    pause: 'Pausar',
    runAgain: 'Aplicar de novo',
    previewOfBitrate: 'Prévia em {kbps}k',
  },
  formats: {
    m4rLabel: 'M4R (toque de iPhone)',
  },
  errors: {
    codes: {
      'unsupported-format': {
        message: 'Este navegador não consegue ler esse tipo de arquivo.',
        fix: 'Tente converter para MP3 ou WAV antes, ou abra esta página no Chrome ou no Firefox.',
      },
      'decode-failed': {
        message: 'Não foi possível decodificar o arquivo.',
        fix: 'Ele pode estar corrompido ou ter sido baixado só em parte. Tente exportar ou baixar o original de novo.',
      },
      'drm-protected': {
        message: 'Este arquivo tem proteção contra cópia.',
        fix: 'As faixas compradas no iTunes e no Apple Music são criptografadas e nenhuma ferramenta de navegador consegue editá-las.',
      },
      'empty-file': {
        message: 'Esse arquivo está vazio.',
        fix: 'Confira se o arquivo foi transferido por completo e solte-o de novo.',
      },
      'too-large': {
        message: 'Esse arquivo é grande demais para este aparelho.',
        fix: 'Celulares ficam sem memória mais rápido que notebooks. Tente um arquivo mais curto, ou o mesmo arquivo em um computador.',
      },
      'too-long': {
        message: 'Essa gravação é longa demais para caber na memória.',
        fix: 'Divida em partes mais curtas antes e depois processe cada parte.',
      },
      'out-of-memory': {
        message: 'O navegador ficou sem memória.',
        fix: 'Feche outras abas e tente de novo, ou use um arquivo mais curto.',
      },
      'no-audio-track': {
        message: 'Esse arquivo não tem nenhum áudio.',
        fix: 'Se for um vídeo, confira se ele tem mesmo uma trilha de som.',
      },
      'encode-failed': {
        message: 'Algo deu errado ao gravar o arquivo final.',
        fix: 'Tente outro formato de saída. O WAV é o mais confiável.',
      },
      'ffmpeg-load-failed': {
        message: 'Não foi possível carregar o conversor.',
        fix: 'Confira sua conexão e recarregue a página. Nada é enviado: só o código do conversor é baixado.',
      },
      'ffmpeg-unsupported': {
        message: 'Este navegador não consegue rodar o conversor que este formato exige.',
        fix: 'MP3 e WAV funcionam aqui sem ele. Para outros formatos, use uma versão atual do Chrome, Firefox, Edge ou Safari.',
      },
      'model-load-failed': {
        message: 'Não foi possível carregar o modelo de IA.',
        fix: 'Confira sua conexão e recarregue a página. Nada é enviado: só o modelo é baixado.',
      },
      cancelled: {
        message: 'Cancelado.',
        fix: 'Nada foi alterado.',
      },
      'unknown-error': {
        message: 'Algo deu errado ao processar esse arquivo.',
        fix: 'Tente outro arquivo, ou recarregue a página e tente mais uma vez.',
      },
    },
    fallbackFix: 'Tente recarregar a página.',
    fixes: {
      lowMemory:
        'Este aparelho tem pouca memória para o conversor. MP3 e WAV funcionam aqui sem ele.',
      iosVersion:
        'O conversor precisa do iOS 16.4 ou mais recente. MP3 e WAV funcionam neste iPhone sem ele.',
      converterStalled:
        'O download do conversor parou. Confira sua conexão e aperte o botão de novo. Nada é enviado: só o código do conversor é baixado.',
      converterWontStart:
        'O conversor foi baixado, mas não inicia neste aparelho. MP3 e WAV funcionam sem ele.',
      converterDidNotStart:
        'O conversor foi baixado, mas não iniciou. Aperte o botão de novo para tentar outra vez: ele não será baixado de novo. MP3 e WAV funcionam sem ele.',
      mp3EncoderLoad: 'O codificador MP3 não carregou. Confira sua conexão e recarregue a página, ou exporte em WAV.',
      wavTooBig: 'Um arquivo WAV não pode passar de 4 GB. Exporte em MP3, ou divida o arquivo antes.',
      aacLoad:
        'Não foi possível carregar o codificador AAC. Confira sua conexão e aperte o botão de novo, ou escolha MP3.',
      browsersCantDecode:
        'Os navegadores não decodificam .{ext} diretamente. Use o conversor de áudio, que carrega um decodificador mais completo quando precisa.',
      browserCouldNotDecode:
        'Este navegador não conseguiu decodificar este arquivo .{ext}. Abra no Chrome ou no Firefox em um computador, ou converta para MP3 antes.',
      tooLongForDevice:
        'Este aparelho consegue segurar cerca de {canHold} minutos deste arquivo de uma vez, e ele tem {minutes} minutos. Divida em partes mais curtas antes.',
      overBudget:
        'Com estas configurações, o arquivo não ficaria abaixo de {size}. Diminua o bitrate ou escolha um formato menor.',
    },
    ai: {
      denoiseSilence:
        'O redutor de ruído gerou silêncio em vez de áudio limpo, então nada foi alterado. A falha é da ferramenta, não do seu arquivo.',
      separationStalled:
        'A separação parou de responder no meio do caminho. Em uma faixa longa, quase sempre é o navegador ficando sem memória. Tente um trecho mais curto, ou feche outras abas e comece de novo.',
      engineNoStart:
        'O motor de IA não iniciou. Normalmente é falta de memória ou uma extensão bloqueando o WebAssembly. Feche outras abas e tente de novo.',
      engineFailed: 'O motor de IA não conseguiu iniciar.',
      handBackFailed: 'Não foi possível devolver o áudio separado a partir do worker.',
      transcriberFailed: 'O transcritor não conseguiu iniciar.',
      checksum:
        '{file} não foi baixado corretamente (o checksum não confere). Confira sua conexão e tente de novo.',
      stemEncode: 'Não foi possível codificar essa faixa.',
      stemMix: 'Não foi possível mixar essas faixas.',
      outOfMemory: 'A memória acabou no meio do processo. A faixa é longa demais para o navegador guardar inteira. Tente um trecho menor ou feche outras abas.',
      wasmBlocked: 'O mecanismo de IA não conseguiu iniciar neste navegador. Ele precisa de WebAssembly, que todo navegador atual tem, então quase sempre uma extensão está bloqueando.',
      separationFailed: 'A separação falhou. Tente de novo, ou use um trecho menor.',
      transcriptionFailed: 'A transcrição falhou. Tente de novo, ou use um arquivo menor.',
      download: 'Não foi possível baixar {file} (HTTP {status}). Confira sua conexão e tente de novo.',
      denoiserLoad: 'Não foi possível carregar o redutor de ruído (HTTP {status}). Confira sua conexão e tente de novo.',
      nothingAudible: 'Não há nada audível para mixar. Ative pelo menos uma faixa de novo.',
    },
  },
  aiPanel: {
    checking: 'Verificando {file}',
    stored: 'Salvo neste aparelho. Da próxima vez ele inicia na hora.',
    running:
      'Rodando no seu computador. Nada é enviado, e é também por isso que leva um momento.',
  },
  stemsRuntime: {
    mute: 'Silenciar {name}',
    solo: 'Solo em {name}',
    hearAlone: 'Ouvir {name} sozinho',
    level: 'Nível de {name}',
    download: 'Baixar {name}',
    pauseAll: 'Pausar todas as faixas',
    playAll: 'Reproduzir todas as faixas',
  },
  sendRuntime: {
    recommended: 'Recomendado',
    whatYouHave: 'O que você tem',
    whatYouWouldSend: 'O que você enviaria',
    nothingFits:
      'Nenhuma opção deixa isto abaixo de {budget} sem soar mal. É melhor cortar o áudio antes.',
    theLimit: 'O limite',
    tax: '{name}: {size}, mas os anexos são codificados no envio, então o teto real é {budget}.',
    alreadyUnder: 'Isto já está abaixo de {budget}.',
    parts:
      '{n} arquivos, cada um abaixo de {budget}, cortados nas pausas para que nenhum comece no meio de uma palavra.',
    oneFile: 'Um arquivo de cerca de {size}, abaixo dos {budget} que cabem.',
    overBudget: 'acima dos {budget} que cabem',
    smallEnough: 'já está pequeno o bastante',
    soundsLike: 'Parece {kind}: {reasons}.',
    notSure: 'Não dá para saber se isto é fala ou música, então está sendo tratado como {kind}.',
    speech: 'fala',
    music: 'música',
    itsMusic: 'É música',
    itsSpeech: 'É fala',
    findingPauses: 'Procurando as pausas',
    ranLarger:
      'O codificador gerou um arquivo maior que o previsto para este áudio, então ele sai em {n} arquivos em vez de {planned}, cada um abaixo de {budget}.',
    one: 'um',
    previewFailed:
      'Não foi possível decodificar essa prévia para reprodução, mas isso não impede o download de funcionar.',
    hearFirst: 'Ouvir antes',
    reasons: {
      'short gaps between words': 'pausas curtas entre palavras',
      'no gaps in the sound': 'nenhuma pausa no som',
      'a steady beat': 'uma batida constante',
      'a bass line': 'uma linha de baixo',
      'real stereo width': 'abertura estéreo real',
      'too short to tell': 'curto demais para saber',
      'too quiet to tell': 'baixo demais para saber',
      'not certain': 'sem certeza',
      'you said so': 'você indicou',
    },
    routes: {
      oneFile: 'Um arquivo',
      parts: '{n} partes',
      mono: 'mono',
      asIs: 'Enviar como está',
      asIsWhy: 'Já está pequeno o bastante. Não é preciso fazer nada.',
      rough: 'Cabe, mas com uma qualidade tão baixa vai soar ruim.',
      onlyWay: 'A única forma de caber em um arquivo só.',
      instantOne: 'Cabe em um arquivo, sem nada para baixar.',
      smaller: 'Fica menor, mas baixa um conversor antes.',
      better: 'Soa melhor no mesmo tamanho, depois de um download único.',
      instantParts: 'Sem nada para baixar, mas chega em {n} arquivos.',
      betterParts: 'Soa melhor, mas chega em {n} arquivos.',
      noneFit: 'Nada cabe em um arquivo só. {n} partes, cortadas nas pausas.',
    },
    destinations: {
      whatsapp: {
        hint: 'O WhatsApp limita o áudio a 16 MB. Acima disso, ele precisa ficar menor ou chegar em partes.',
        escapeTitle: 'Enviar como documento',
        escapeReason:
          'Sem alterações, mas chega como um cartão de arquivo, não como uma mensagem que toca direto.',
      },
      discord: {
        hint: 'Seu limite depende do seu plano Nitro e do nível de impulso do servidor, então escolha o seu caso antes.',
      },
      email: {
        hint: 'Os anexos são codificados no envio, então o teto real fica cerca de um quarto abaixo do anunciado.',
      },
    },
    ceilings: {
      media: {
        label: 'Enviado como áudio, 16 MB',
        note: 'O limite para tudo o que chega como uma mensagem que você toca para ouvir.',
      },
      free: {
        label: 'Grátis, 10 MB',
        note: '',
      },
      boost2: {
        label: 'Servidor com impulso nível 2, 50 MB',
        note: 'Um servidor impulsionado aumenta o limite para todos nele, paguem ou não.',
      },
      basic: {
        label: 'Nitro Basic, 50 MB',
        note: '',
      },
      boost3: {
        label: 'Servidor com impulso nível 3, 100 MB',
        note: 'Um servidor impulsionado aumenta o limite para todos nele, paguem ou não.',
      },
      nitro: {
        label: 'Nitro, 500 MB',
        note: '',
      },
      gmail: {
        label: 'Gmail, 25 MB',
        note: '',
      },
      outlook: {
        label: 'Outlook, 20 MB',
        note: '',
      },
      work: {
        label: 'Um endereço de trabalho, considere 10 MB',
        note: 'Os servidores de e-mail de empresas costumam ser mais rígidos que os grandes provedores, e quase nunca avisam.',
      },
    },
  },
} satisfies SharedStrings;
