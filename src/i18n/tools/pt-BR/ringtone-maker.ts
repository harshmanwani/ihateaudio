import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/ringtone-maker.strings';

export default {
  slug: 'criar-toque-iphone',
  name: 'Criar toque para iPhone',
  title: 'Criar toque para iPhone online grátis: toque M4R',
  description:
    'Crie um toque para iPhone a partir de qualquer música e baixe em M4R. Limite de 30 segundos aplicado e passo a passo para instalar. Grátis e sem envio.',
  tagline: 'Transforme qualquer música num toque M4R para iPhone, com o limite de 30 segundos já aplicado.',
  short: 'Corta uma música e gera um toque M4R pronto para o iPhone.',
  keywords: [
    'criar toque para iPhone',
    'criar toque iphone',
    'fazer toque para iPhone',
    'transformar música em toque no iPhone',
    'transformar musica em toque iphone',
    'toque M4R para iPhone',
    'criar ringtone iphone',
    'm4r',
  ],
  steps: [
    'Solte a música na página. Ela é lida direto do seu disco, então uma mixagem ainda não lançada fica tão privada aqui quanto na sua pasta de músicas.',
    'Arraste as alças sobre a parte que você quer. A seleção vai até 30 segundos porque o iOS recusa qualquer coisa mais longa, e a ferramenta corta para você em vez de deixar você descobrir isso depois de sincronizar.',
    'Toque com a repetição ligada e ouça o primeiro segundo. Um toque é julgado quase só pelo começo, então comece numa batida, e não no meio de uma palavra.',
    'Ligue o fade out no fim se o trecho parar no meio de uma frase e clique em Baixar toque para receber um arquivo M4R.',
    'Sincronize o M4R com o iPhone pelo Finder no macOS ou pelo iTunes no Windows. As instruções completas aparecem embaixo da ferramenta depois que o arquivo é salvo.',
  ],
  faq: [
    {
      q: 'Por que o limite é de 30 segundos?',
      a: 'Quem impõe o limite é o iOS, e não esta página. Um toque com mais de 30 segundos é aceito na sincronização, mas nunca aparece em Ajustes → Sons e Tato, e você acaba tentando consertar um arquivo que nunca ia funcionar. Por isso a ferramenta limita a seleção, e a alça do fim para de seguir o cursor quando chega a meio minuto.',
    },
    {
      q: 'O que é, de fato, um arquivo M4R?',
      a: 'Um fluxo de áudio AAC dentro de um contêiner MP4, byte a byte a mesma coisa que um M4A. O iOS decide se um arquivo é música ou toque só pela extensão, e é por isso que renomear um M4A para M4R funciona e renomear um MP3 não. O contêiner precisa ser MP4 desde o começo.',
    },
    {
      q: 'Posso instalar o toque direto no iPhone?',
      a: 'Não, e ninguém pode. O Safari no iOS baixa o .m4r para o app Arquivos sem problema, mas o iOS não oferece caminho do Arquivos para a lista de toques. Os dois únicos caminhos aceitos são sincronizar a partir de um computador ou importar o áudio no GarageBand do próprio iPhone e usar Compartilhar → Toque. Qualquer site que diga outra coisa está descrevendo um passo que não existe.',
    },
    {
      q: 'Por que esta ferramenta demora mais que a de cortar áudio?',
      a: 'Os navegadores trazem um decodificador AAC, mas não um codificador, então gravar um M4R de verdade exige um codificador próprio. A primeira exportação baixa uma versão WebAssembly do ffmpeg (cerca de 31 MB), e o navegador guarda essa versão em cache, então um segundo toque sai na hora. Um iPhone com iOS anterior ao 16.4 não roda essa versão; nele, a página usa só o codificador AAC do ffmpeg, um download de cerca de 200 KB que grava o mesmo M4R. O áudio continua sem sair do seu aparelho: é o código que vem até o arquivo.',
    },
    {
      q: 'De onde vem o nome na lista de toques?',
      a: 'Do nome do arquivo, sem a extensão. O download leva o nome do arquivo original com “-toque” no fim, então renomeie antes de sincronizar se quiser algo mais limpo na lista. Renomear depois, no iPhone, não é possível sem sincronizar de novo.',
    },
    {
      q: 'Um M4R funciona num celular Android?',
      a: 'Não. O Android não reconhece a extensão, e a maioria dos seletores de toque nem mostra o arquivo. Use a ferramenta de criar toque para Android, que gera um MP3 e não tem limite de duração.',
    },
    {
      q: 'Posso usar o mesmo arquivo como som de mensagem ou alarme?',
      a: 'Sim. Os toques sincronizados com o iPhone aparecem em todas as listas de sons, então o mesmo M4R pode ser escolhido em Toque, Tom de Mensagem ou Novo Correio de Voz. Para mensagens, corte algo mais perto de dois ou três segundos. Um alerta de 30 segundos repetido o dia inteiro cansa rápido.',
    },
  ],
  ui: {
    suffix: 'toque',
    action: 'Baixar toque',
    title: 'Toque',
    selectionHint: 'Arraste as alças ou digite os tempos exatos.',
    start: 'Início',
    end: 'Fim',
    length: 'Duração',
    lengthHint: 'Máximo de 30 segundos. O iOS não mostra um toque mais longo.',
    fadeOut: 'Fade out no fim',
    fadeLength: 'Duração do fade',
    fadeLengthAria: 'Duração do fade out em segundos',
    limitTitle: 'Cortado em 30 segundos',
    limitBody:
      'O iOS só instala toques de 30 segundos ou menos. Qualquer coisa mais longa sincroniza sem erro e depois nunca aparece na lista de toques, então a seleção é limitada aqui. Mova a alça do início para escolher quais 30 segundos ficam.',
    encoderNote:
      'O M4R precisa de um codificador AAC de verdade, que os navegadores não trazem. A primeira exportação baixa um (cerca de 31 MB, ou 200 KB em iPhones com iOS anterior ao 16.4) e o guarda em cache, então o próximo toque sai na hora. O seu áudio continua sem ser enviado.',
    installHeading: 'Como instalar o toque no iPhone',
    installWarn:
      'Não existe jeito de instalar um toque personalizado a partir de um navegador no iOS. O Safari consegue salvar o .m4r no Arquivos, mas o iOS não dá ao Arquivos nenhum caminho até a lista de toques. Você precisa de um computador ou do GarageBand. Os dois métodos estão abaixo.',
    macHeading: 'Com um Mac (macOS Catalina 10.15 ou mais recente)',
    macSteps: [
      'Passe o arquivo .m4r para o Mac, se você o baixou em outro lugar.',
      'Conecte o iPhone pelo cabo e abra o Finder. O iPhone aparece na barra lateral, em Localizações; clique nele e confie no computador se aparecer o pedido.',
      'Arraste o arquivo .m4r do Finder direto para o iPhone na barra lateral. A cópia leva um ou dois segundos; no Finder não existe uma aba Toques separada.',
      'No iPhone, abra Ajustes → Sons e Tato → Toque. O novo toque fica no topo da lista, acima dos que vêm com o aparelho.',
    ],
    windowsHeading: 'Com Windows, ou macOS Mojave e anteriores',
    windowsSteps: [
      'Instale o iTunes, ou o app Dispositivos Apple no Windows 11, e abra.',
      'Conecte o iPhone e clique no ícone do aparelho na barra de ferramentas.',
      'Selecione Toques na barra lateral e arraste o arquivo .m4r para a lista de toques.',
      'Clique em Sincronizar. Quando terminar, escolha o toque em Ajustes → Sons e Tato → Toque no iPhone.',
    ],
    phoneHeading: 'Sem computador nenhum',
    phoneSteps: [
      'Instale o GarageBand pela App Store. Ele é grátis, e este é o único caminho aceito pela Apple que não envolve cabo.',
      'O GarageBand não importa arquivos .m4r. Converta o seu trecho para M4A ou MP3 antes com o conversor de áudio e salve no Arquivos.',
      'Crie um projeto vazio de Gravador de Áudio, abra o navegador de loops (o ícone de loop), escolha Arquivos e traga o trecho.',
      'Volte para Minhas Músicas, mantenha o dedo sobre o projeto, escolha Compartilhar → Toque, dê um nome e toque em Exportar. O GarageBand aplica o mesmo limite de 30 segundos e oferece cortar para você.',
    ],
    renameHint:
      'O nome mostrado na lista de toques é o nome do arquivo sem a extensão, então renomeie o arquivo antes de sincronizar se quiser algo mais curto.',
  },
  prose: `<h2>O que um arquivo M4R é de verdade</h2>
<p>Esta página serve para criar toque para iPhone, em M4R. Se o seu celular é Android, use a ferramenta de <a href="/android-ringtone-maker">criar toque para Android</a>, que gera um MP3 comum.</p>
<p>Um M4R é um fluxo de áudio AAC dentro de um contêiner MP4, a mesma coisa que um M4A, com três letras diferentes no fim. O iOS nunca olha dentro do arquivo para decidir o que ele é; olha a extensão. É por isso que renomear um M4A para M4R funciona, que renomear um MP3 para M4R não funciona, e que o formato de toque é menos um formato e mais uma convenção de nome que pegou.</p>
<p>A consequência é uma etapa de codificação. Todo navegador decodifica AAC, porque precisa tocar vídeo, mas nenhum oferece um codificador AAC para o JavaScript. Gerar um M4R de verdade exige um codificador real, e esta página carrega uma versão WebAssembly do ffmpeg na primeira vez que você exporta. É um download grande e acontece uma vez só; depois o navegador guarda em cache. Decodificar, cortar e aplicar o fade acontecem na hora, antes disso, e o áudio continua sem sair da aba: o codificador vem até o seu arquivo, e não o seu arquivo até um servidor.</p>
<h2>Como escolher 30 segundos que funcionam como toque</h2>
<p>Um toque não é uma música curta. Ele é ouvido de dentro de um bolso, em geral do outro lado da sala, e quase sempre por menos tempo do que dura: a maioria das pessoas atende ou silencia uma ligação em cinco ou seis segundos. Tudo o que importa está no começo.</p>
<p>Por isso vale começar num tempo forte, com algo reconhecível logo de cara: um refrão, um riff, uma virada. Introduções longas, notas sustentadas e crescendos lentos são desperdício, porque a ligação é atendida antes de eles chegarem. Evite começar numa respiração ou num silêncio, que soa como um atraso do celular, e não como parte da música. Repita a seleção enquanto escuta (o botão de repetição do player existe para isso) e preste atenção na emenda em que o fim encontra o começo de novo.</p>
<p>O fade out importa menos do que parece, porque o toque raramente chega ao fim, mas vale ligar quando o trecho para no meio de uma frase. Dois segundos bastam para um corte qualquer soar intencional sem engolir a parte que você escolheu.</p>
<h2>Por que o iOS complica mais do que deveria</h2>
<p>O Android trata um toque como um arquivo de áudio comum: ponha um MP3 em qualquer lugar que o celular enxergue, aponte o seletor para ele e pronto. O iOS trata os toques como uma biblioteca sincronizada, então um arquivo no iPhone não é um toque até que algo diga ao sistema que ele é. E nada no iOS faz isso. O app Arquivos não faz, o Safari não faz, e nenhuma página da web faz, diga o que disser nas instruções.</p>
<p>Os dois caminhos que a Apple aceita são sincronizar a partir de um computador, o que funciona igual num Mac e num PC depois que você acha a janela certa, e o GarageBand no próprio iPhone, que exporta qualquer projeto como toque. Nenhum dos dois é difícil. Os dois são etapas desnecessárias, que existem porque os toques continuam sendo um dos últimos cantos do iOS presos ao modelo de sincronizar pelo computador. Se precisar converter o trecho para o GarageBand, use o <a href="/audio-converter">conversor de áudio</a>.</p>`,
} satisfies ToolLocale<Ui>;
