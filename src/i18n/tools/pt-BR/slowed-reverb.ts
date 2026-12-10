import type { ToolLocale } from '../types';
import type { Ui } from '../../../tools/slowed-reverb.strings';

export default {
  slug: 'slowed-reverb',
  name: 'Criador de slowed + reverb',
  title: 'Slowed reverb online grátis: deixe qualquer música slowed',
  description:
    'Transforme qualquer música numa versão slowed + reverb, com prévia na hora. Grátis, sem marca d’água, sem cadastro e sem enviar o arquivo.',
  tagline: 'Deixe qualquer música mais lenta, mais grave e com reverb, direto no navegador.',
  short: 'Deixa a música mais lenta e com reverb, no estilo slowed + reverb.',
  keywords: [
    'slowed reverb',
    'slowed and reverb online',
    'slowed + reverb',
    'deixar música slowed',
    'deixar musica slowed reverb',
    'slowed reverb maker',
    'música lenta com reverb',
  ],
  steps: [
    'Solte a música na página. Ela é lida direto do seu aparelho. Nada é enviado, então não há fila nem marca d’água.',
    'Escolha uma predefinição ou arraste o controle Intensidade. Um único controle move a lentidão e o reverb juntos, que é como os dois funcionam nesse estilo.',
    'Clique em Ouvir prévia para processar e toque o resultado abaixo dos controles. Ouça um refrão, e não a introdução, porque é ali que o excesso de reverb aparece primeiro.',
    'Abra Controles avançados se quiser separar os dois: a velocidade sozinha, a quantidade de reverb sozinha e por quanto tempo a cauda soa.',
    'Baixe em MP3. O arquivo mantém o nome original com -slowed-reverb no fim (por exemplo, musica-slowed-reverb.mp3), pronto para entrar no seu editor de vídeo.',
  ],
  faq: [
    {
      q: 'O que faz uma música ser “slowed + reverb”?',
      a: 'Duas coisas e nada mais. A faixa toca a cerca de 80 a 90% da velocidade original, o que baixa o tom em dois ou três semitons, e recebe reverb para borrar as bordas e soar como se tocasse numa sala grande e vazia. Todo o resto que as pessoas acrescentam (grave reforçado, chiado de vinil, som abafado) é decoração em cima desses dois passos.',
    },
    {
      q: 'O tom deve cair ou devo mantê-lo?',
      a: 'Deve cair. A voz mais grave é o som do estilo, e não um defeito a corrigir. Esta ferramenta desacelera o áudio do jeito antigo, como um disco tocado na rotação errada, então o tom desce junto com o andamento. Se você mantiver o tom e só esticar o tempo, o resultado soa processado com cuidado, e não nostálgico, que é o contrário do efeito.',
    },
    {
      q: 'Que velocidade a maioria das versões usa?',
      a: 'Cerca de 0,85x é o centro. É lento o bastante para se notar nos primeiros dois segundos, sem arrastar a voz. 0,9x soa sutil e funciona bem embaixo de vídeos com alguém falando. Abaixo de 0,8x a voz começa a borrar e a faixa parece outro gênero; é ali que ficam as versões “deep” e “super slowed”.',
    },
    {
      q: 'Quanto reverb é demais?',
      a: 'Preste atenção nas consoantes. Quando você deixa de ouvir com clareza o fim das palavras, a mistura do reverb está alta demais para aquela música. Faixas com muito espaço vazio aguentam 45% e uma cauda longa. Uma mixagem cheia, com produção em camadas, costuma desmontar acima de uns 30%, porque o reverb não tem onde ficar e só levanta o ruído de fundo.',
    },
    {
      q: 'Por que o arquivo final é mais longo que o original?',
      a: 'Os dois efeitos acrescentam tempo. Desacelerar para 0,85x deixa a música cerca de 18% mais longa, e a cauda do reverb precisa continuar soando depois da última nota, senão seria cortada no meio. Uma música de três minutos a 0,85x com uma cauda de três segundos sai com cerca de três minutos e meio.',
    },
    {
      q: 'Posso fazer só um dos dois?',
      a: 'Sim. Abra Controles avançados e ponha a mistura do reverb em 0 para ter só a lentidão, ou ponha a velocidade em 1,00 para ter só o reverb. Se o que você quer é só reverb, a ferramenta de adicionar reverb dá mais controle sobre a sala do que esta página.',
    },
    {
      q: 'Uma versão slowed escapa de reivindicação de direitos autorais no TikTok ou no YouTube?',
      a: 'Não conte com isso. Os sistemas automáticos de identificação lidam com mudanças de tom e velocidade há anos, e versões slowed são reconhecidas o tempo todo. Se a identificação vira áudio silenciado, reivindicação ou nada depende do que o dono dos direitos escolheu para aquela gravação, e não de quanto você desacelerou.',
    },
  ],
  ui: {
    suffix: 'slowed-reverb',
    intensity: 'Intensidade',
    intensityHint: 'Um controle só para a lentidão e o reverb.',
    howSlowed: 'Quanto mais lenta',
    intensityNum: 'Intensidade de 0 a 100',
    presets: 'Predefinições',
    presetSubtle: 'Sutil, 0,92x com reverb leve',
    presetClassic: 'Slowed clássico, 0,85x com reverb médio',
    presetDeep: 'Slowed profundo, 0,80x com reverb pesado',
    levelBarely: 'Quase nada',
    levelSubtle: 'Sutil',
    levelClassic: 'Clássico',
    levelDeep: 'Profundo',
    levelVeryDeep: 'Muito profundo',
    newLength: 'Nova duração',
    dropHint: 'O tom desce junto com a velocidade.',
    dropNone: 'Sem lentidão. O tom fica onde está.',
    dropAmount: 'O tom desce cerca de {n} semitons. Antes: {time}.',
    runLabel: 'Ouvir prévia',
    runBusy: 'Processando',
    runHint:
      'Desacelerar e pôr reverb numa faixa inteira é pesado, então o cálculo roda quando você pede. O download funciona de qualquer jeito.',
    runDone: 'Pronto. A versão slowed tem um player próprio abaixo; o original continua acima.',
    previewLabel: 'Slowed + reverb',
    advancedShow: 'Controles avançados',
    advancedHide: 'Ocultar controles avançados',
    advanced: 'Avançado',
    advancedHint: 'Mover a Intensidade reescreve estes três. Editar um deles aqui substitui o valor.',
    speed: 'Velocidade',
    speedNum: 'Multiplicador da velocidade de reprodução',
    reverbMix: 'Mistura do reverb',
    reverbMixNum: 'Porcentagem da mistura do reverb',
    tailLength: 'Duração da cauda',
    tailLengthNum: 'Duração da cauda do reverb em segundos',
  },
  prose: `<h2>De onde veio o som slowed + reverb</h2>
<p>Esta página faz as duas coisas do estilo de uma vez: desacelera e põe reverb. Se você quer só reverb, com controle do tipo de sala, use a ferramenta de <a href="/reverb-adder">adicionar reverb em áudio</a>. Se quer só acelerar ou desacelerar, use a de <a href="/speed-changer">mudar a velocidade do áudio</a>.</p>
<p>Desacelerar discos não foi invenção do TikTok. DJ Screw já fazia isso em Houston no começo dos anos noventa, arrastando fitas até quase parar e criando o estilo chopped and screwed, que marcou uma geração do rap do sul dos Estados Unidos. O vaporwave retomou a ideia nos anos 2010 e a aplicou a pop antigo e música de lounge. A versão “slowed + reverb” como a conhecemos, uma música normal, uns quinze por cento mais lenta, mergulhada em reverb de sala e publicada inteira, se espalhou pelo SoundCloud e pelo YouTube por volta de 2016 e virou um dos jeitos padrão de criar clima em vídeos curtos.</p>
<p>O que todas essas versões têm em comum é que o tom cai. Esse é o ponto. Uma voz dois semitons mais grave soa mais pesada, mais cansada, mais distante. O reverb faz o resto, tirando a gravação dos seus fones e levando para uma sala em que você está lá no fundo. Juntos, os dois transformam uma música conhecida em algo que soa lembrado, e não tocado.</p>
<h2>O que os controles fazem com o áudio</h2>
<p>A velocidade aqui é uma mudança real na taxa de reprodução, a mesma operação de um toca-discos girando devagar. A 0,85x cada frequência da gravação cai para 85% do valor original, o que dá uma queda de cerca de 2,8 semitons, um pouco menos que uma terça menor. A 0,8x são cerca de 3,9 semitons, perto de uma terça maior. Nada é esticado nem reconstruído, então não há artefatos de processamento: é só uma versão mais grave e mais longa do mesmo arquivo.</p>
<p>O reverb é de convolução. Um curto ruído que decai e escurece aos poucos faz o papel da resposta de uma sala, e cada amostra da sua música passa por ele. A <em>mistura do reverb</em> define quanto desse sinal com efeito volta junto com a faixa original. 20% sugere um espaço; 45% soa como uma caverna. A <em>duração da cauda</em> define por quanto tempo a sala continua soando depois que um som para. Caudas longas combinam com músicas lentas e vazias; qualquer coisa movimentada precisa de uma cauda curta, senão o reverb de um compasso ainda vai soar por cima do seguinte.</p>
<h2>Como fazer um slowed que soa bem, e não só lento</h2>
<p>O erro mais comum é achar que, nos dois controles, mais é melhor. Reverb acima de uns 45% deixa de soar atmosférico e passa a soar como uma gravação ruim numa sala ruim, porque as consoantes que carregam as palavras ficam enterradas na cauda. Se a voz está perdendo clareza, baixe a mistura antes de subir a velocidade. A lentidão faz o trabalho pesado; o reverb está ali para apoiar.</p>
<p>O áudio desacelerado também sai mais baixo, em parte porque o reverb espalha a energia no tempo. Se o resultado parece fraco perto do original, passe-o depois pelo <a href="/audio-normalizer">normalizador de áudio</a> em vez de aumentar o efeito. E sempre ouça a prévia antes de baixar: um ajuste que soa perfeito na introdução muitas vezes passa do ponto quando o arranjo completo entra.</p>`,
} satisfies ToolLocale<Ui>;
