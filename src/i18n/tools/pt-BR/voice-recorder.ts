import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-recorder.strings';

export default {
  slug: 'gravador-de-voz',
  name: 'Gravador de voz online',
  title: 'Gravador de voz online grátis: gravar áudio no navegador',
  description:
    'Grave áudio online pelo microfone e baixe em MP3, WAV ou no formato original. Nada é enviado nem guardado num servidor, e não precisa de cadastro.',
  tagline: 'Grave a sua voz pelo microfone e baixe o arquivo. Nada sai do seu aparelho.',
  short: 'Grava pelo microfone e baixa em MP3, WAV ou no formato original.',
  keywords: [
    'gravador de voz online',
    'gravar áudio online',
    'gravar audio online',
    'gravar áudio online grátis',
    'gravar audio online gratis e baixar',
    'gravador de voz online mp3',
    'gravador de áudio',
    'gravar voz pelo microfone',
  ],
  steps: [
    'Clique em Começar a gravar. O navegador pede permissão para usar o microfone nesse momento, e não antes. A página não toca no microfone ao carregar, então nada está ouvindo até você decidir.',
    'Observe o medidor de nível enquanto fala. O ideal é que ele chegue a uns dois terços nas frases mais altas; um medidor que nunca se mexe indica que a entrada errada está selecionada, e um que fica grudado no fim está distorcendo.',
    'Pause e retome quantas vezes precisar. O cronômetro conta só o tempo gravado, então uma pausa não aparece no arquivo final.',
    'Clique em Parar. A gravação aparece como uma forma de onda que você pode ouvir, percorrer e conferir antes de decidir.',
    'Baixe no formato original (WebM), em MP3 ou em WAV. Ou mande direto para a ferramenta de cortar áudio ou de remover silêncio, sem salvar nada antes.',
  ],
  faq: [
    {
      q: 'Onde a gravação fica guardada?',
      a: 'Nesta aba, na memória, e em nenhum outro lugar. Não há envio, nem conta, nem cópia num servidor, o que também quer dizer que fechar ou recarregar a aba apaga a gravação para sempre. Baixe antes de sair da página.',
    },
    {
      q: 'Por que o navegador pede permissão toda vez?',
      a: 'Isso é o navegador, e não a página. O Chrome e o Edge lembram a permissão por site em HTTPS; o Firefox pergunta a cada sessão, a menos que você marque “Lembrar esta decisão”; o Safari pergunta a cada sessão por padrão, e isso pode ser mudado nos ajustes do site. Seja como for, a permissão só é pedida quando você aperta o botão de gravar.',
    },
    {
      q: 'Por que a gravação é um arquivo WebM?',
      a: 'WebM com Opus é o que o Chrome, o Edge e o Firefox produzem por padrão com a API de gravação. É eficiente, tem ótima qualidade nos bitrates de fala e não passa por nova codificação. O Safari produz MP4 com AAC. As opções MP3 e WAV daqui decodificam esse original e codificam de novo, e por isso demoram um pouco mais.',
    },
    {
      q: 'Aparece que o microfone está em uso por outro aplicativo.',
      a: 'Alguns apps tomam controle exclusivo do dispositivo de entrada. Zoom, Teams, Discord, OBS e a maioria dos programas de produção musical fazem isso. Feche o outro aplicativo por completo, e não só a reunião, e tente de novo. No Windows, confira em Configurações → Privacidade → Microfone se nenhum app em segundo plano está segurando o dispositivo.',
    },
    {
      q: 'Dá para gravar o som do computador ou o outro lado de uma chamada?',
      a: 'Não. A API do microfone dá à página a entrada do microfone e nada mais, de propósito. Uma página da web que pudesse capturar em silêncio o que sai das suas caixas de som seria um problema sério de segurança. Para gravar algo que toca no computador, você precisa de um dispositivo de loopback, como o BlackHole no macOS ou o VB-Cable no Windows, escolhido como entrada.',
    },
    {
      q: 'Existe limite de duração?',
      a: 'Não na gravação em si, que vai sendo salva em pedaços comprimidos e ocupa só alguns megabytes por hora. O limite está na reprodução: para desenhar a forma de onda e oferecer MP3 ou WAV, o arquivo precisa ser decodificado na memória, e isso falha depois de uns quarenta minutos num celular ou de umas duas horas num computador. Se acontecer, o arquivo original continua disponível para baixar, intacto.',
    },
    {
      q: 'Por que a minha voz soa processada ou baixa demais?',
      a: 'Os navegadores aplicam cancelamento de eco, supressão de ruído e controle automático de ganho ao microfone padrão. O controle de ganho, em especial, sobe e desce o seu volume, o que ajuda numa chamada e se ouve numa gravação. Falar sempre a uma distância de 15 a 20 centímetros dá menos trabalho para ele.',
    },
  ],
  ui: {
    suffix: 'gravacao',
    stateIdle: 'Nada gravado ainda',
    stateWaiting: 'Aguardando permissão do microfone',
    stateRecording: 'Gravando',
    statePaused: 'Pausado',
    statePreparing: 'Preparando a gravação',
    stateDone: 'Gravado. Aperte gravar de novo para substituir.',
    startRecording: 'Começar a gravar',
    pause: 'Pausar',
    resume: 'Retomar',
    stop: 'Parar',
    discardAria: 'Descartar esta gravação e começar de novo',
    discard: 'Descartar',
    decodeTitle: 'Longa demais para abrir e ouvir',
    decodeBody:
      'A gravação em si está boa e pode ser baixada do jeito que foi capturada. Ela só é grande demais para ser decodificada na memória deste aparelho, e é disso que a reprodução, o MP3 e o WAV precisam. Baixe o original e divida com a ferramenta de dividir áudio se precisar editar.',
    waveformAria: 'Forma de onda da gravação',
    play: 'Reproduzir',
    jumpToStart: 'Ir para o início',
    format: 'Formato',
    formatOriginal: 'Original (sem nova codificação)',
    quality: 'Qualidade',
    download: 'Baixar',
    chainLabel: 'Gravado. Quer dar uma limpada?',
    mono: 'Mono',
    stereo: 'Estéreo',
    sizeAbout: 'cerca de {size}',
    blockedTitle: 'O acesso ao microfone foi bloqueado.',
    blockedBody:
      'O navegador recusou o pedido, porque a permissão foi negada agora ou foi negada aqui antes e ficou registrada. Clique no cadeado ou no ícone de câmera na barra de endereço, mude Microfone para Permitir e recarregue a página. No macOS, confira também Ajustes do Sistema → Privacidade e Segurança → Microfone e veja se o seu navegador está na lista.',
    notFoundTitle: 'Nenhum microfone foi encontrado.',
    notFoundBody:
      'O navegador não encontrou nenhum dispositivo de entrada de áudio. Conecte um headset ou um microfone externo, ou confira nas configurações de som do sistema se existe uma entrada, e tente de novo.',
    inUseTitle: 'O microfone está em uso por outro aplicativo.',
    inUseBody:
      'Outro programa tomou controle exclusivo do dispositivo, em geral uma chamada de vídeo, um gravador ou um programa de áudio. Feche esse aplicativo por completo, e não só a chamada, e tente de novo.',
    failedTitle: 'Não foi possível começar a gravar.',
    failedBody:
      'O navegador recusou o microfone sem dizer o motivo. Recarregar a página resolve a maioria das causas passageiras; se continuar, tente outro navegador.',
    insecureTitle: 'Esta página precisa de uma conexão segura.',
    insecureBody:
      'Os navegadores só liberam o microfone para páginas servidas por HTTPS, ou para localhost durante o desenvolvimento. Abra a versão https:// deste endereço e tente de novo.',
    unsupportedTitle: 'Este navegador não consegue gravar áudio.',
    unsupportedBody:
      'Ele não oferece as APIs de gravação de microfone de que esta página precisa. As versões atuais do Chrome, Edge, Firefox e Safari oferecem. Atualizar ou trocar de navegador resolve.',
    recorderBody:
      'O navegador aceitou o microfone, mas recusou abrir um gravador para ele. Recarregue a página e tente de novo.',
    emptyTitle: 'Nada foi gravado.',
    emptyBody:
      'O microfone abriu, mas não produziu áudio. Confira se a entrada certa está selecionada nas configurações de som do sistema e se ela não está silenciada no próprio aparelho.',
    encodeTitle: 'Não foi possível codificar a gravação.',
    encodeBody:
      'Baixar o original sempre funciona, porque não precisa de conversão nenhuma.',
  },
  prose: `<h2>O que o navegador faz quando você grava</h2>
<p>Este gravador de voz online grava pelo microfone e entrega o arquivo para você baixar, sem enviar nada. Se você já tem a gravação e quer mudar a voz, use o <a href="/voice-changer">modificador de voz</a>.</p>
<p>Apertar o botão de gravar pede ao navegador um fluxo do microfone. Quem decide se libera é o navegador, e não esta página. É por isso que o pedido de permissão é desenhado pelo próprio navegador, que uma página não consegue escondê-lo e que o indicador de gravação na aba fica aceso enquanto o fluxo estiver aberto. Esta página fecha o fluxo no instante em que você clica em Parar, então o indicador apaga na hora.</p>
<p>O fluxo alimenta duas coisas ao mesmo tempo. Um ramo vai para o gravador, que codifica pedaços comprimidos conforme a gravação avança em vez de guardar áudio bruto, então uma hora de fala ocupa alguns megabytes, e não centenas. O outro vai para um analisador que lê a forma de onda sessenta vezes por segundo só para mover o medidor de nível. Ele nunca é ligado às suas caixas de som, e é isso que impede a gravação de realimentar a si mesma.</p>
<p>O acesso ao microfone também exige uma conexão segura. Em HTTP simples, o navegador nem mostra o pedido, porque uma página sem criptografia pode ter sido alterada no caminho por qualquer um entre você e o servidor. Ou HTTPS e localhost, ou nada de microfone.</p>
<h2>Como conseguir um nível que vale a pena guardar</h2>
<p>O nível de gravação é o erro mais comum, e quase sempre é o mesmo: gravar baixo demais e corrigir depois subindo o volume. Amplificar uma gravação baixa amplifica junto a sala, o ventilador e o chiado do pré-amplificador, e nada disso pode ser separado depois.</p>
<p>O ideal é o medidor chegar a uns dois terços nas frases mais altas e se mexer de forma visível nas mais baixas. Fique a uns 15 a 20 centímetros do microfone: perto o bastante para a voz dominar a sala, longe o bastante para os “p” e “b” não estourarem. Falar de lado para o microfone, e não direto nele, também ajuda com esses estouros.</p>
<p>Lembre que o microfone padrão do navegador vem com cancelamento de eco, supressão de ruído e controle automático de ganho aplicados antes de o áudio chegar à página. O controle de ganho é o que você vai notar: ele sobe as partes baixas e desce as altas, o que favorece uma chamada de vídeo e pode fazer uma gravação “respirar” de um jeito estranho. Distância constante e voz constante dão menos para ele corrigir.</p>
<h2>O que fazer com o arquivo depois</h2>
<p>Fique com o original se você só precisa arquivar ou enviar. São os dados capturados, sem nova codificação, e WebM com Opus é bem melhor que MP3 nos bitrates de fala. Escolha MP3 quando o programa de quem vai receber for antigo ou desconhecido, porque é o formato que tudo abre. Escolha WAV quando a gravação vai para um editor, porque cada edição seguinte parte de um áudio sem perda.</p>
<p>A maioria das gravações de fala melhora com duas passadas rápidas antes de ir para qualquer lugar: tirar o tempo morto no começo e no fim, quando você estava procurando o mouse, com a ferramenta de <a href="/silence-remover">remover silêncio</a>, e nivelar o resultado com o <a href="/audio-normalizer">normalizador de áudio</a> para tocar num volume constante. As duas estão a um clique, logo abaixo, e a gravação é passada direto, sem você precisar salvar e abrir de novo.</p>`,
} satisfies ToolLocale<Ui>;
