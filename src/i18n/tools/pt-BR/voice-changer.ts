import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/voice-changer.strings';

export default {
  slug: 'modificador-de-voz',
  name: 'Modificador de voz',
  title: 'Modificador de voz online grátis: mude a voz de um áudio',
  description:
    'Modificador de voz online: deixe uma gravação mais grossa, mais fina, com voz de robô, de telefone ou de rádio. Grátis, na hora e sem enviar o áudio.',
  tagline: 'Mude a voz de qualquer gravação com efeitos prontos, direto no navegador.',
  short: 'Voz grossa, fina, de robô, de telefone ou de rádio em qualquer gravação.',
  keywords: [
    'modificador de voz',
    'modificador de voz online',
    'mudar voz de áudio online grátis',
    'mudar voz de audio online gratis',
    'trocador de voz',
    'voz de robô online',
    'voz de robo online',
    'voz grossa',
  ],
  steps: [
    'Solte uma gravação na página: um áudio do WhatsApp, um take do celular, qualquer coisa que o seu navegador consiga decodificar. Ela fica no seu aparelho.',
    'Escolha uma predefinição. A linha logo abaixo explica o que ela faz com o som e se muda a duração da gravação.',
    'Acrescente uma mudança manual de tom se a predefinição sozinha não bastar. Ela roda depois da predefinição, então você pode deixar o Telefone mais grave ou subir um pouco o Rádio.',
    'Clique em Ouvir prévia da voz para processar a cadeia. O resultado aparece num player próprio abaixo dos controles. Mudar o tom é pesado, então o cálculo roda quando você pede.',
    'Baixe o resultado. O nome do arquivo indica a predefinição usada, por exemplo gravacao-robot.mp3.',
  ],
  faq: [
    {
      q: 'Isto me deixa irreconhecível?',
      a: 'Não com segurança. Uma mudança de tom altera o registro da voz, mas mantém o que as pessoas de fato reconhecem: ritmo, sotaque, jeito de falar, respiração, escolha de palavras e a sala em que você gravou. Mudanças simples também podem ser desfeitas com a mudança contrária. Use estes efeitos para conteúdo, e não para ficar anônimo quando isso importa.',
    },
    {
      q: 'Por que Esquilo e Gigante mudam a duração da gravação?',
      a: 'Porque esses dois mudam a taxa de reprodução, como um gravador de fita. Esquilo toca o arquivo a 1,5x, então termina um terço antes e cada frequência sobe cerca de sete semitons. Gigante toca a 0,7x, então fica mais longo e desce cerca de seis. Mais grossa e Mais fina usam esticamento de tempo e deixam a duração exatamente igual.',
    },
    {
      q: 'Então qual a diferença entre Mais grossa e Gigante?',
      a: 'Mais grossa move só o tom: as palavras saem na mesma velocidade, quatro semitons abaixo, então ainda soa como alguém falando normalmente num registro mais grave. Gigante desacelera tudo, então a fala arrasta além de descer. É a diferença entre uma voz grave e uma voz enorme e lenta. Escolha Mais grossa para um resultado natural e Gigante quando quiser um personagem.',
    },
    {
      q: 'Como a predefinição Telefone chega naquele som?',
      a: 'Ela limita a gravação à faixa de cerca de 300 Hz a 3,4 kHz, que é a largura de banda real de uma linha telefônica tradicional, e dá um pequeno reforço perto de 1,8 kHz, onde fica a clareza da fala. Tudo abaixo e acima some. É a falta de grave que deixa a voz de telefone fina, e é por isso que o efeito é reconhecido numa fração de segundo.',
    },
    {
      q: 'Por que a predefinição Robô soa metálica, e não só atrasada?',
      a: 'Ela passa o sinal por um atraso de cerca de dezoito milissegundos com muita realimentação. Com esse espaçamento as repetições ficam perto demais para serem ouvidas como eco; em vez disso, elas interferem com o original e criam um filtro em pente com picos a cada cinquenta e poucos hertz. O ouvido entende esse padrão fixo de ressonâncias como uma peça de metal, e não como uma garganta.',
    },
    {
      q: 'Posso usar isto numa chamada ao vivo ou num jogo?',
      a: 'Não. Esta página processa um arquivo que você já tem e devolve um arquivo novo. Mudar a voz durante uma chamada exige um dispositivo de áudio virtual instalado no computador, e uma página da web não consegue oferecer isso. Grave primeiro, processe aqui e depois envie o resultado.',
    },
    {
      q: 'A qualidade da gravação original importa?',
      a: 'Muito, principalmente no Rádio. Essa predefinição comprime bastante, e a compressão levanta o que está baixo: ruído da sala, ar-condicionado e chiado sobem junto com a voz. Grave perto do microfone, no lugar mais silencioso que você tiver. Uma gravação limpa aguenta processamento pesado; uma com ruído piora a cada etapa.',
    },
  ],
  ui: {
    suffix: 'voz',
    dropHint: 'um áudio de voz ou uma gravação do celular funciona bem',
    voice: 'Voz',
    voiceHint: 'A predefinição roda primeiro, depois a mudança manual de tom.',
    preset: 'Predefinição',
    presetDeeper: 'Mais grossa',
    presetHigher: 'Mais fina',
    presetChipmunk: 'Esquilo',
    presetGiant: 'Gigante',
    presetRobot: 'Robô',
    presetTelephone: 'Telefone',
    presetRadio: 'Rádio',
    presetNone: 'Nenhuma, só o tom manual',
    noteDeeper: 'Quatro semitons abaixo, mesma duração.',
    noteHigher: 'Quatro semitons acima, mesma duração.',
    noteChipmunk: 'Tocada a 1,5x, então fica mais aguda e cerca de um terço mais curta.',
    noteGiant: 'Tocada a 0,7x, então fica mais grave e bem mais longa.',
    noteRobot: 'Um atraso muito curto realimentado nele mesmo, mais um filtro passa-baixa. Metálico.',
    noteTelephone: 'Limitada a 300 Hz–3,4 kHz, como uma linha telefônica antiga.',
    noteRadio: 'Estreitada, reforçada perto de 2 kHz e comprimida como numa transmissão de rádio.',
    noteNone: 'Sem predefinição. Só a mudança manual de tom abaixo é aplicada.',
    manualPitch: 'Tom manual',
    manualPitchNum: 'Mudança manual de tom em semitons',
    semitonesOne: '{n} semitom',
    semitonesOther: '{n} semitons',
    runLabel: 'Ouvir prévia da voz',
    runBusy: 'Processando a cadeia',
    runHint:
      'A cadeia é pesada de processar, então o cálculo roda quando você pede, e não a cada mudança. O download funciona de qualquer jeito.',
    runDone: 'Pronto. A voz modificada tem um player próprio abaixo; o original continua acima.',
    previewLabel: 'Modificada',
    bandBuzz: 'a vibração: aqui fica o tom',
    bandWords: 'as ressonâncias: aqui ficam as palavras',
    mapStays: 'uma voz de {hz} Hz fica onde está',
    mapBecomes: 'uma voz de {hz} Hz vira {to} Hz',
    captionMovesUp: 'a vibração sobe {n} semitons',
    captionMovesDown: 'a vibração desce {n} semitons',
    captionDiscarded: 'tudo fora de {low} Hz a {high} é descartado',
    captionLength: 'e o arquivo muda de duração junto',
    captionNothing: 'Nada está mudando ainda. Escolha uma predefinição ou mova o tom.',
    captionBuzzGone:
      'Essa faixa começa acima da frequência fundamental da maioria das vozes adultas, então a vibração em si some; as palavras ainda passam porque as ressonâncias que as carregam continuam.',
  },
  prose: `<h2>Do que uma voz é feita</h2>
<p>Este modificador de voz aplica efeitos prontos a uma gravação: mais grossa, mais fina, robô, telefone, rádio. Se você só quer subir ou descer o tom de uma voz ou de uma música, sem efeito nenhum, use a ferramenta de <a href="/pitch-shifter">mudar o tom da música</a>. Para gravar a voz antes, use o <a href="/voice-recorder">gravador de voz online</a>.</p>
<p>A fala tem duas partes independentes, e cada efeito desta página age numa delas. A primeira é a fonte: as pregas vocais abrem e fecham num certo ritmo e produzem uma vibração. Esse ritmo é o tom, em geral de 85 a 180 Hz em homens adultos e de 165 a 255 Hz em mulheres adultas. A segunda é o filtro: garganta, boca, língua e nariz formam cavidades que reforçam algumas faixas e abafam outras. Essas faixas reforçadas são os formantes, e são elas que transformam uma vibração numa vogal reconhecível.</p>
<p>A posição dos formantes depende sobretudo do tamanho e da forma das cavidades, e não da nota cantada. É por isso que você reconhece a mesma pessoa falando agudo ou grave, e é por isso que só mover o tom nunca cria outra pessoa. Cria a mesma pessoa transposta. É um ótimo efeito, mas é diferente de um disfarce.</p>
<h2>Duas famílias de efeito</h2>
<p>Mais grossa, Mais fina, Esquilo e Gigante movem o tom. Mais grossa e Mais fina usam esticamento de tempo, então o ritmo da fala fica intacto e só o registro muda. Esquilo e Gigante mudam a taxa de reprodução, então tom e velocidade se movem juntos e a gravação fica mais curta ou mais longa. É essa ligação que faz o Esquilo soar como desenho animado, e não só agudo: a fala fica apressada além de mais alta, exatamente como numa fita girando rápido.</p>
<p>Telefone, Rádio e Robô deixam o tom em paz e mudam o filtro. O Telefone joga fora tudo o que fica fora de cerca de 300 Hz a 3,4 kHz, a banda que uma linha telefônica de fato transmitia, o que tira a ressonância do peito e deixa o som fino e próximo que todo mundo reconhece. O Rádio estreita a banda com menos força, reforça a região de presença e depois comprime bastante, perto do que uma cadeia de transmissão faz para manter a voz num nível constante. O Robô acrescenta um atraso muito curto com muita realimentação, o que cria um pente fixo de ressonâncias que o ouvido atribui a uma máquina, e não a uma boca.</p>
<h2>Como combinar efeitos sem embolar o som</h2>
<p>O controle de tom manual roda depois da predefinição, o que permite juntar as famílias: Telefone com quatro semitons abaixo dá a voz de alguém bem maior numa linha ruim, e Rádio com dois acima põe um narrador um pouco mais à frente. Mantenha a mudança manual pequena quando já usou uma predefinição que mexe no tom, porque duas passagens de esticamento somam os artefatos uma da outra.</p>
<p>Além de uns sete semitons para qualquer lado, o resultado deixa de ser uma pessoa e vira um efeito. Muitas vezes é isso que você quer, mas decida de propósito, e não por acúmulo. E faça a limpeza básica antes: corte o silêncio do começo, acerte o volume e tire o ruído de fundo evidente com a ferramenta de <a href="/noise-remover">remover ruído de fundo</a> antes de processar. Todo efeito desta página trata o ruído de uma gravação com o mesmo cuidado com que trata a voz.</p>`,
} satisfies ToolLocale<Ui>;
